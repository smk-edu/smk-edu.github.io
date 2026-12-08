(function () {
  'use strict';

  var activeRecorder = null;
  var activeStream = null;
  var activeChunks = [];
  var activeTimer = null;
  var activeStartedAt = 0;
  var activeMaxSec = 180;
  var activeMaxAudioBytes = 1500 * 1024;
  var activeDoneCb = null;
  var activeTickCb = null;
  var activeErrCb = null;
  var activeCancelled = false;

  function pickAudioMimeType() {
    if (typeof MediaRecorder === 'undefined' || !MediaRecorder.isTypeSupported) return '';
    var candidates = [
      'audio/webm;codecs=opus',
      'audio/webm',
      'audio/mp4',
      'audio/ogg;codecs=opus',
      'audio/ogg'
    ];
    for (var i = 0; i < candidates.length; i++) {
      try {
        if (MediaRecorder.isTypeSupported(candidates[i])) return candidates[i];
      } catch (e) {}
    }
    return '';
  }

  function resolveBitrate(quality, maxSec) {
    if (quality === 'high') return 32000;
    if (quality === 'low') return 16000;
    // Balanced default: automatically use efficient 16kbps for very long recordings (> 5 min)
    return (maxSec > 300) ? 16000 : 24000;
  }

  function stopTracks() {
    if (activeStream) {
      try {
        var tracks = activeStream.getTracks();
        for (var i = 0; i < tracks.length; i++) tracks[i].stop();
      } catch (e) {}
      activeStream = null;
    }
  }

  function clearTimer() {
    if (activeTimer) {
      clearInterval(activeTimer);
      activeTimer = null;
    }
  }

  function cleanupRecorder() {
    clearTimer();
    stopTracks();
    activeRecorder = null;
    activeChunks = [];
  }

  function formatSec(sec) {
    var s = Math.max(0, Math.floor(sec || 0));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  }

  function isRecording() {
    return Boolean(activeRecorder && activeRecorder.state === 'recording');
  }

  function startRecording(optsOrMaxSec, onTick, onDone, onError) {
    if (isRecording()) {
      stopRecording();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      if (onError) onError('مرورگر این دستگاه از ضبط مستقیم صدا پشتیبانی نمی‌کند؛ می‌توانید از دکمه «فایل صوتی» استفاده کنید.');
      return;
    }

    var optsObj = (optsOrMaxSec && typeof optsOrMaxSec === 'object')
      ? optsOrMaxSec
      : { maxSec: Number(optsOrMaxSec || 180) };

    activeMaxSec = Math.min(600, Math.max(15, Math.round(Number(optsObj.maxSec || 180))));
    var maxKb = Math.min(3000, Math.max(250, Math.round(Number(optsObj.maxAudioKb || 1500))));
    activeMaxAudioBytes = maxKb * 1024;
    var maxDataUrlChars = Math.min(4400000, Math.ceil(activeMaxAudioBytes * 1.42));
    var bitrate = resolveBitrate(String(optsObj.quality || 'medium'), activeMaxSec);

    activeTickCb = onTick || null;
    activeDoneCb = onDone || null;
    activeErrCb = onError || null;
    activeCancelled = false;
    activeChunks = [];

    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, channelCount: 1 } }).then(function (stream) {
      activeStream = stream;
      var mime = pickAudioMimeType();
      var recOpts = { audioBitsPerSecond: bitrate };
      if (mime) recOpts.mimeType = mime;

      try {
        activeRecorder = new MediaRecorder(stream, recOpts);
      } catch (e1) {
        try {
          activeRecorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
        } catch (e2) {
          cleanupRecorder();
          if (activeErrCb) activeErrCb('امکان شروع ضبط صدا در این مرورگر وجود ندارد.');
          return;
        }
      }

      activeRecorder.ondataavailable = function (ev) {
        if (ev && ev.data && ev.data.size > 0) activeChunks.push(ev.data);
      };

      activeRecorder.onstop = function () {
        var wasCancelled = activeCancelled;
        var chunks = activeChunks.slice();
        var recMime = (activeRecorder && activeRecorder.mimeType) || mime || 'audio/webm';
        var doneCb = activeDoneCb;
        var errCb = activeErrCb;
        var durSec = Math.max(1, Math.round((Date.now() - activeStartedAt) / 1000));
        cleanupRecorder();

        if (wasCancelled || !chunks.length) return;
        var blob = new Blob(chunks, { type: recMime });
        if (blob.size > activeMaxAudioBytes) {
          if (errCb) errCb('حجم فایل صوتی (' + Math.round(blob.size / 1024) + ' KB) از سقف مجاز (' + maxKb + ' KB) بیشتر شد؛ لطفاً کمی کوتاه‌تر ضبط کنید.');
          return;
        }
        var reader = new FileReader();
        reader.onload = function (e) {
          var dataUrl = String(e.target.result || '');
          if (dataUrl.length > maxDataUrlChars) {
            if (errCb) errCb('حجم فایل صوتی بیش از سقف مجاز (' + maxKb + ' KB) است؛ لطفاً کوتاه‌تر ضبط کنید.');
            return;
          }
          if (doneCb) doneCb({ dataUrl: dataUrl, sizeKb: Math.max(1, Math.round(blob.size / 1024)), durationSec: durSec });
        };
        reader.onerror = function () {
          if (errCb) errCb('خطا در آماده‌سازی فایل صوتی ضبط‌شده.');
        };
        reader.readAsDataURL(blob);
      };

      activeStartedAt = Date.now();
      activeRecorder.start(500);
      if (activeTickCb) activeTickCb(0, activeMaxSec);

      clearTimer();
      activeTimer = setInterval(function () {
        var elapsed = Math.floor((Date.now() - activeStartedAt) / 1000);
        if (activeTickCb) activeTickCb(elapsed, activeMaxSec);
        if (elapsed >= activeMaxSec) {
          stopRecording();
        }
      }, 300);
    }).catch(function () {
      cleanupRecorder();
      if (activeErrCb) activeErrCb('دسترسی به میکروفون داده نشد یا میکروفون یافت نشد. می‌توانید از «فایل صوتی» استفاده کنید.');
    });
  }

  function stopRecording() {
    clearTimer();
    if (activeRecorder && activeRecorder.state === 'recording') {
      try { activeRecorder.stop(); } catch (e) { cleanupRecorder(); }
    } else {
      cleanupRecorder();
    }
  }

  function cancelRecording() {
    activeCancelled = true;
    stopRecording();
  }

  function readAudioFile(file, maxAudioKb, onDone, onError) {
    if (typeof maxAudioKb === 'function') {
      onError = onDone;
      onDone = maxAudioKb;
      maxAudioKb = 1500;
    }
    if (!file) return;
    var limKb = Math.min(3000, Math.max(250, Math.round(Number(maxAudioKb || 1500))));
    var limBytes = limKb * 1024;
    var limChars = Math.min(4400000, Math.ceil(limBytes * 1.42));
    if (file.size > limBytes) {
      if (onError) onError('حجم فایل صوتی نباید بیشتر از ' + limKb + ' کیلوبایت باشد.');
      return;
    }
    var reader = new FileReader();
    reader.onload = function (e) {
      var dataUrl = String(e.target.result || '');
      if (!/^data:audio\//i.test(dataUrl) || dataUrl.length > limChars) {
        if (onError) onError('فرمت یا حجم فایل صوتی معتبر نیست.');
        return;
      }
      if (onDone) onDone({ dataUrl: dataUrl, sizeKb: Math.max(1, Math.round(file.size / 1024)), durationSec: 0 });
    };
    reader.onerror = function () {
      if (onError) onError('خطا در خواندن فایل صوتی.');
    };
    reader.readAsDataURL(file);
  }

  function compressImageFile(file, maxImageKb, onDone, onError) {
    if (typeof maxImageKb === 'function') {
      onError = onDone;
      onDone = maxImageKb;
      maxImageKb = 250;
    }
    if (!file) return;
    if (!/^image\//i.test(file.type || '')) {
      if (onError) onError('لطفاً یک فایل تصویری معتبر (JPG / PNG / WebP) انتخاب کنید.');
      return;
    }
    var limKb = Math.min(800, Math.max(100, Math.round(Number(maxImageKb || 250))));
    var targetChars = Math.ceil(limKb * 1024 * 1.33);
    var hardChars   = Math.min(1200000, Math.ceil(limKb * 1024 * 1.42));

    var reader = new FileReader();
    reader.onload = function (e) {
      var img = new Image();
      img.onload = function () {
        try {
          var maxDim = limKb >= 450 ? 1280 : 960;
          var ratio = Math.min(maxDim / img.width, maxDim / img.height, 1);
          var w = Math.max(1, Math.round(img.width * ratio));
          var h = Math.max(1, Math.round(img.height * ratio));
          var canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          var ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);

          var qualities = [0.80, 0.68, 0.56, 0.44, 0.34];
          var out = '';
          for (var i = 0; i < qualities.length; i++) {
            out = canvas.toDataURL('image/jpeg', qualities[i]);
            if (out.length <= targetChars) break;
          }
          if (out.length > hardChars) {
            var c2 = document.createElement('canvas');
            var w2 = Math.max(1, Math.round(w * 0.65));
            var h2 = Math.max(1, Math.round(h * 0.65));
            c2.width = w2;
            c2.height = h2;
            var ctx2 = c2.getContext('2d');
            ctx2.fillStyle = '#ffffff';
            ctx2.fillRect(0, 0, w2, h2);
            ctx2.drawImage(canvas, 0, 0, w2, h2);
            out = c2.toDataURL('image/jpeg', 0.52);
            w = w2; h = h2;
          }
          if (out.length > hardChars) {
            if (onError) onError('حجم تصویر پس از فشرده‌سازی هنوز از سقف ' + limKb + ' کیلوبایت بیشتر است؛ لطفاً تصویر ساده‌تری انتخاب کنید.');
            return;
          }
          var estKb = Math.max(1, Math.round((out.length * 0.75) / 1024));
          if (onDone) onDone({ dataUrl: out, sizeKb: estKb, width: w, height: h });
        } catch (err) {
          if (onError) onError('خطا در فشرده‌سازی تصویر.');
        }
      };
      img.onerror = function () {
        if (onError) onError('فایل تصویری انتخاب‌شده قابل خواندن نیست.');
      };
      img.src = String(e.target.result || '');
    };
    reader.onerror = function () {
      if (onError) onError('خطا در خواندن فایل تصویری.');
    };
    reader.readAsDataURL(file);
  }

  window.SMMsgMedia = {
    isRecording: isRecording,
    formatSec: formatSec,
    startRecording: startRecording,
    stopRecording: stopRecording,
    cancelRecording: cancelRecording,
    readAudioFile: readAudioFile,
    compressImageFile: compressImageFile
  };
})();
