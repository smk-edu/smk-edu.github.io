(function () {
  'use strict';

  var activeRecorder = null;
  var activeStream = null;
  var activeChunks = [];
  var activeTimer = null;
  var activeSegmentStart = 0;
  var activeAccumulatedMs = 0;
  var activePaused = false;
  var activeMaxSec = 180;
  var activeMaxAudioBytes = 5 * 1024 * 1024;
  var activeMaxAudioMb = 5;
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

  function resolveBitrate(quality) {
    if (quality === 'high') return 32000;
    if (quality === 'low') return 16000;
    return 24000;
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
    activePaused = false;
    activeAccumulatedMs = 0;
    activeSegmentStart = 0;
  }

  function formatSec(sec) {
    var s = Math.max(0, Math.floor(sec || 0));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  }

  function getElapsedMs() {
    if (!activeRecorder) return 0;
    if (activePaused || !activeSegmentStart) return activeAccumulatedMs;
    return activeAccumulatedMs + Math.max(0, Date.now() - activeSegmentStart);
  }

  function emitTick() {
    if (!activeTickCb) return;
    var elapsedSec = Math.min(activeMaxSec, Math.floor(getElapsedMs() / 1000));
    var remSec = Math.max(0, activeMaxSec - elapsedSec);
    var pct = activeMaxSec > 0 ? Math.min(100, Math.round((elapsedSec / activeMaxSec) * 1000) / 10) : 0;
    activeTickCb(elapsedSec, activeMaxSec, remSec, pct, activePaused);
  }

  function isRecording() {
    return Boolean(activeRecorder && (activeRecorder.state === 'recording' || activeRecorder.state === 'paused'));
  }

  function isPaused() {
    return Boolean(activeRecorder && activePaused);
  }

  function canPause() {
    return Boolean(activeRecorder && typeof activeRecorder.pause === 'function' && typeof activeRecorder.resume === 'function');
  }

  function togglePause() {
    if (!activeRecorder || !canPause()) return false;
    try {
      if (activeRecorder.state === 'recording') {
        activeAccumulatedMs += Math.max(0, Date.now() - activeSegmentStart);
        activeSegmentStart = 0;
        activePaused = true;
        activeRecorder.pause();
        emitTick();
        return true;
      } else if (activeRecorder.state === 'paused') {
        activeSegmentStart = Date.now();
        activePaused = false;
        activeRecorder.resume();
        emitTick();
        return true;
      }
    } catch (e) {
      return false;
    }
    return false;
  }

  function startRecording(optsOrMaxSec, onTick, onDone, onError) {
    if (isRecording()) {
      stopRecording();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      if (onError) onError('مرورگر این دستگاه از ضبط مستقیم صدا پشتیبانی نمی‌کند؛ می‌توانید از دکمه «آپلود صوت» استفاده کنید.');
      return;
    }

    var optsObj = (optsOrMaxSec && typeof optsOrMaxSec === 'object')
      ? optsOrMaxSec
      : { maxSec: Number(optsOrMaxSec || 180) };

    activeMaxSec = Math.min(3600, Math.max(15, Math.round(Number(optsObj.maxSec || 180))));
    activeMaxAudioMb = Math.min(30, Math.max(1, Math.round(Number(optsObj.maxAudioMb || 5))));
    activeMaxAudioBytes = activeMaxAudioMb * 1024 * 1024;
    var maxDataUrlChars = Math.min(43000000, Math.ceil(activeMaxAudioBytes * 1.42));
    var bitrate = resolveBitrate(String(optsObj.quality || 'medium'));

    activeTickCb = onTick || null;
    activeDoneCb = onDone || null;
    activeErrCb = onError || null;
    activeCancelled = false;
    activeChunks = [];
    activePaused = false;
    activeAccumulatedMs = 0;
    activeSegmentStart = 0;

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
        var limBytes = activeMaxAudioBytes;
        var limMb = activeMaxAudioMb;
        var durSec = Math.max(1, Math.round(getElapsedMs() / 1000));
        cleanupRecorder();

        if (wasCancelled || !chunks.length) return;
        var blob = new Blob(chunks, { type: recMime });
        if (blob.size > limBytes) {
          var gotMb = (Math.round((blob.size / (1024 * 1024)) * 10) / 10);
          if (errCb) errCb('حجم فایل صوتی (' + gotMb + ' MB) از سقف مجاز (' + limMb + ' MB) بیشتر شد؛ لطفاً کوتاه‌تر ضبط کنید یا کیفیت را روی «فوق‌فشرده» بگذارید.');
          return;
        }
        var reader = new FileReader();
        reader.onload = function (e) {
          var dataUrl = String(e.target.result || '');
          if (dataUrl.length > maxDataUrlChars) {
            if (errCb) errCb('حجم فایل صوتی بیش از سقف مجاز (' + limMb + ' MB) است؛ لطفاً کوتاه‌تر ضبط کنید.');
            return;
          }
          if (doneCb) doneCb({ dataUrl: dataUrl, sizeKb: Math.max(1, Math.round(blob.size / 1024)), durationSec: durSec, source: 'record' });
        };
        reader.onerror = function () {
          if (errCb) errCb('خطا در آماده‌سازی فایل صوتی ضبط‌شده.');
        };
        reader.readAsDataURL(blob);
      };

      activeSegmentStart = Date.now();
      activeRecorder.start(1000);
      emitTick();

      clearTimer();
      activeTimer = setInterval(function () {
        if (!activeRecorder) { clearTimer(); return; }
        emitTick();
        if (!activePaused && (getElapsedMs() / 1000) >= activeMaxSec) {
          stopRecording();
        }
      }, 250);
    }).catch(function () {
      cleanupRecorder();
      if (activeErrCb) activeErrCb('دسترسی به میکروفون داده نشد یا میکروفون یافت نشد. می‌توانید از «آپلود صوت» استفاده کنید.');
    });
  }

  function stopRecording() {
    clearTimer();
    if (activeRecorder && (activeRecorder.state === 'recording' || activeRecorder.state === 'paused')) {
      try {
        if (activeRecorder.state === 'recording' && activeSegmentStart) {
          activeAccumulatedMs += Math.max(0, Date.now() - activeSegmentStart);
          activeSegmentStart = 0;
        }
        activeRecorder.stop();
      } catch (e) { cleanupRecorder(); }
    } else {
      cleanupRecorder();
    }
  }

  function cancelRecording() {
    activeCancelled = true;
    stopRecording();
  }

  function readAudioFile(file, maxAudioMb, onDone, onError) {
    if (typeof maxAudioMb === 'function') {
      onError = onDone;
      onDone = maxAudioMb;
      maxAudioMb = 5;
    }
    if (!file) return;
    var limMb = Math.min(30, Math.max(1, Math.round(Number(maxAudioMb || 5))));
    var limBytes = limMb * 1024 * 1024;
    var limChars = Math.min(43000000, Math.ceil(limBytes * 1.42));
    if (file.size > limBytes) {
      if (onError) onError('حجم فایل صوتی نباید بیشتر از ' + limMb + ' مگابایت باشد.');
      return;
    }
    var reader = new FileReader();
    reader.onload = function (e) {
      var dataUrl = String(e.target.result || '');
      if (!/^data:audio\//i.test(dataUrl) || dataUrl.length > limChars) {
        if (onError) onError('فرمت یا حجم فایل صوتی معتبر نیست.');
        return;
      }
      if (onDone) onDone({ dataUrl: dataUrl, sizeKb: Math.max(1, Math.round(file.size / 1024)), durationSec: 0, source: 'upload' });
    };
    reader.onerror = function () {
      if (onError) onError('خطا در خواندن فایل صوتی.');
    };
    reader.readAsDataURL(file);
  }

  function resolveImagePreset(presetOrKb) {
    if (presetOrKb === 'low')  return { maxKb: 150, maxDim: 840,  qualities: [0.68, 0.56, 0.44, 0.34] };
    if (presetOrKb === 'high') return { maxKb: 450, maxDim: 1440, qualities: [0.86, 0.76, 0.66, 0.54, 0.42] };
    if (presetOrKb === 'medium') return { maxKb: 250, maxDim: 1024, qualities: [0.78, 0.66, 0.54, 0.42, 0.34] };
    var numKb = Math.min(600, Math.max(100, Math.round(Number(presetOrKb || 250))));
    return { maxKb: numKb, maxDim: numKb >= 400 ? 1440 : (numKb <= 160 ? 840 : 1024), qualities: [0.82, 0.70, 0.58, 0.46, 0.34] };
  }

  function compressImageFile(file, presetOrKb, onDone, onError) {
    if (typeof presetOrKb === 'function') {
      onError = onDone;
      onDone = presetOrKb;
      presetOrKb = 'medium';
    }
    if (!file) return;
    if (!/^image\//i.test(file.type || '')) {
      if (onError) onError('لطفاً یک فایل تصویری معتبر (JPG / PNG / WebP) انتخاب کنید.');
      return;
    }
    var spec = resolveImagePreset(presetOrKb);
    var limKb = spec.maxKb;
    var targetChars = Math.ceil(limKb * 1024 * 1.33);
    var hardChars   = Math.min(900000, Math.ceil(limKb * 1024 * 1.44));

    var reader = new FileReader();
    reader.onload = function (e) {
      var img = new Image();
      img.onload = function () {
        try {
          var ratio = Math.min(spec.maxDim / img.width, spec.maxDim / img.height, 1);
          var w = Math.max(1, Math.round(img.width * ratio));
          var h = Math.max(1, Math.round(img.height * ratio));
          var canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          var ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);

          var out = '';
          for (var i = 0; i < spec.qualities.length; i++) {
            out = canvas.toDataURL('image/jpeg', spec.qualities[i]);
            if (out.length <= targetChars) break;
          }
          if (out.length > hardChars) {
            var c2 = document.createElement('canvas');
            var w2 = Math.max(1, Math.round(w * 0.68));
            var h2 = Math.max(1, Math.round(h * 0.68));
            c2.width = w2;
            c2.height = h2;
            var ctx2 = c2.getContext('2d');
            ctx2.fillStyle = '#ffffff';
            ctx2.fillRect(0, 0, w2, h2);
            ctx2.drawImage(canvas, 0, 0, w2, h2);
            out = c2.toDataURL('image/jpeg', 0.54);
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
    isPaused: isPaused,
    canPause: canPause,
    togglePause: togglePause,
    formatSec: formatSec,
    startRecording: startRecording,
    stopRecording: stopRecording,
    cancelRecording: cancelRecording,
    readAudioFile: readAudioFile,
    compressImageFile: compressImageFile
  };
})();
