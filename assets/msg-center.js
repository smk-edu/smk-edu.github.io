(function () {
  'use strict';

  var activeRecorder = null;
  var activeStream = null;
  var activeChunks = [];
  var activeTimer = null;
  var activeStartedAt = 0;
  var activeMaxSec = 60;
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

  function startRecording(maxSec, onTick, onDone, onError) {
    if (isRecording()) {
      stopRecording();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      if (onError) onError('مرورگر این دستگاه از ضبط مستقیم صدا پشتیبانی نمی‌کند؛ می‌توانید از دکمه «فایل صوتی» استفاده کنید.');
      return;
    }

    activeMaxSec = Math.min(90, Math.max(15, Number(maxSec || 60)));
    activeTickCb = onTick || null;
    activeDoneCb = onDone || null;
    activeErrCb = onError || null;
    activeCancelled = false;
    activeChunks = [];

    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }).then(function (stream) {
      activeStream = stream;
      var mime = pickAudioMimeType();
      var opts = { audioBitsPerSecond: 20000 };
      if (mime) opts.mimeType = mime;

      try {
        activeRecorder = new MediaRecorder(stream, opts);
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
        if (blob.size > 350000) {
          if (errCb) errCb('حجم فایل صوتی بیش از حد مجاز (۳۵۰ کیلوبایت) شد؛ لطفاً پیام صوتی کوتاه‌تری ضبط کنید.');
          return;
        }
        var reader = new FileReader();
        reader.onload = function (e) {
          var dataUrl = String(e.target.result || '');
          if (dataUrl.length > 480000) {
            if (errCb) errCb('حجم فایل صوتی بیش از حد مجاز است؛ لطفاً کوتاه‌تر ضبط کنید.');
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
      activeRecorder.start(250);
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

  function readAudioFile(file, onDone, onError) {
    if (!file) return;
    if (file.size > 350000) {
      if (onError) onError('حجم فایل صوتی نباید بیشتر از ۳۵۰ کیلوبایت باشد (حدود ۴۵ تا ۶۰ ثانیه صدای فشرده).');
      return;
    }
    var reader = new FileReader();
    reader.onload = function (e) {
      var dataUrl = String(e.target.result || '');
      if (!/^data:audio\//i.test(dataUrl) || dataUrl.length > 480000) {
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

  function compressImageFile(file, onDone, onError) {
    if (!file) return;
    if (!/^image\//i.test(file.type || '')) {
      if (onError) onError('لطفاً یک فایل تصویری معتبر (JPG / PNG / WebP) انتخاب کنید.');
      return;
    }
    var reader = new FileReader();
    reader.onload = function (e) {
      var img = new Image();
      img.onload = function () {
        try {
          var maxDim = 920;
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

          var qualities = [0.72, 0.58, 0.45, 0.34];
          var out = '';
          for (var i = 0; i < qualities.length; i++) {
            out = canvas.toDataURL('image/jpeg', qualities[i]);
            if (out.length <= 265000) break;
          }
          if (out.length > 275000) {
            // Downscale once more if image was extremely dense
            var c2 = document.createElement('canvas');
            c2.width = Math.max(1, Math.round(w * 0.65));
            c2.height = Math.max(1, Math.round(h * 0.65));
            var ctx2 = c2.getContext('2d');
            ctx2.fillStyle = '#ffffff';
            ctx2.fillRect(0, 0, c2.width, c2.height);
            ctx2.drawImage(canvas, 0, 0, c2.width, c2.height);
            out = c2.toDataURL('image/jpeg', 0.55);
          }
          if (out.length > 280000) {
            if (onError) onError('حجم تصویر پس از فشرده‌سازی هنوز زیاد است؛ لطفاً عکس ساده‌تری انتخاب کنید.');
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
