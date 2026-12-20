(function () {
  'use strict';

  var ctx = window.__SM_CLOUD_BOOT__;
  if (!ctx) return;

  var isReadOnly = Boolean(ctx.read_only);
  var autoSaveEnabled = !isReadOnly && (ctx.auto_save !== false);
  var bridgeNonce = String(ctx.bridge_nonce || '');

  var initialKv = {};
  if (ctx.as_admin && ctx.admin_state && ctx.admin_state.kv) {
    initialKv = ctx.admin_state.kv;
  } else if (!ctx.as_admin && ctx.saved_payload && ctx.saved_payload.kv) {
    initialKv = ctx.saved_payload.kv;
  }

  var memStore = {};
  for (var k in initialKv) {
    if (Object.prototype.hasOwnProperty.call(initialKv, k)) {
      memStore[k] = String(initialKv[k]);
    }
  }
  var memSessionStore = {};

  var syncTimer = null;
  var isDirty = false;
  var removedKeysMap = {};
  var explicitClearPending = false;
  var hasUserInteracted = false;
  var themeListeners = [];
  var profileListeners = [];

  var currentProfile = (ctx.user_profile && typeof ctx.user_profile === 'object') ? cloneSimpleObj(ctx.user_profile) : null;
  if (currentProfile && (!currentProfile.custom_fields || typeof currentProfile.custom_fields !== 'object')) {
    currentProfile.custom_fields = {};
  }
  var profileRevision = 1;
  var isHydratingProfile = false;
  var pendingProfilePatch = { fields: {}, custom_fields: {} };
  var profilePatchTimer = null;

  function cloneSimpleObj(obj) {
    if (!obj || typeof obj !== 'object') return {};
    try { return JSON.parse(JSON.stringify(obj)); } catch (e) { return {}; }
  }

  function postToParent(type, payload) {
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({
          source: 'SM_CLOUD_BRIDGE',
          nonce: bridgeNonce,
          module: ctx.module_key,
          type: type,
          payload: payload || {}
        }, '*');
      }
    } catch (e) {}
  }

  function buildSummary() {
    var keys = Object.keys(memStore);
    var totalSize = 0;
    for (var i = 0; i < keys.length; i++) totalSize += (memStore[keys[i]] || '').length;
    return { keys_count: keys.length, bytes: totalSize, updated_client: new Date().toISOString() };
  }

  function buildSaveKvEnvelope(consumeDirty) {
    var kvCopy = {};
    for (var k in memStore) {
      if (Object.prototype.hasOwnProperty.call(memStore, k)) {
        kvCopy[k] = String(memStore[k]);
      }
    }
    var remArr = Object.keys(removedKeysMap);
    var expClr = Boolean(explicitClearPending);
    if (consumeDirty) {
      isDirty = false;
      removedKeysMap = {};
      explicitClearPending = false;
    }
    return {
      module_key: ctx.module_key,
      as_admin: !!ctx.as_admin,
      read_only: false,
      payload: { kv: kvCopy, version: ctx.module_version },
      removed_keys: remArr,
      explicit_clear: expClr,
      summary: buildSummary()
    };
  }

  function pushToParent(forceEvenIfClean) {
    if (isReadOnly) {
      isDirty = false;
      removedKeysMap = {};
      explicitClearPending = false;
      postToParent('sync_status', { status: 'read_only' });
      return;
    }
    if (!isDirty && !forceEvenIfClean) return;
    if (syncTimer) { clearTimeout(syncTimer); syncTimer = null; }
    postToParent('save_kv', buildSaveKvEnvelope(true));
  }

  function scheduleSync() {
    if (isReadOnly) {
      postToParent('sync_status', { status: 'read_only' });
      return;
    }
    isDirty = true;
    if (!autoSaveEnabled) {
      postToParent('sync_status', { status: 'manual_pending' });
      return;
    }
    postToParent('sync_status', { status: 'pending' });
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(function () { pushToParent(false); }, 450);
  }

  // =================================================================
  // UNIVERSAL UNIFIED PROFILE AUTO-FILL & TWO-WAY AUTO-CAPTURE ENGINE
  // =================================================================
  function normText(str) {
    return String(str || '')
      .replace(/ي/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/[\u200c\u200f\u200e\ufeff]/g, ' ')
      .replace(/[_\-.:()\[\]{}،,*?!؟:：]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  function toEnDigits(str) {
    var fa = '۰۱۲۳۴۵۶۷۸۹';
    var ar = '٠١٢٣٤٥٦٧٨٩';
    var s = String(str || '');
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var c = s.charAt(i);
      var fi = fa.indexOf(c);
      var ai = ar.indexOf(c);
      if (fi !== -1) out += String(fi);
      else if (ai !== -1) out += String(ai);
      else out += c;
    }
    return out;
  }

  function isExcludedElement(el) {
    if (!el || el.nodeType !== 1) return true;
    var tag = (el.tagName || '').toUpperCase();
    if (tag !== 'INPUT' && tag !== 'SELECT' && tag !== 'TEXTAREA') return true;
    if (el.getAttribute('data-sm-profile-ignore') === '1') return true;
    if (el.disabled) return true;
    var tp = String(el.type || '').toLowerCase();
    if (tag === 'INPUT' && (tp === 'hidden' || tp === 'password' || tp === 'file' || tp === 'checkbox' || tp === 'radio' || tp === 'submit' || tp === 'button' || tp === 'reset' || tp === 'color' || tp === 'range' || tp === 'search')) {
      return true;
    }
    var cur = el;
    var depth = 0;
    while (cur && depth < 7) {
      var cid = String(cur.id || '').toLowerCase();
      var ccls = String(cur.className || '').toLowerCase();
      if (cid.indexOf('admin') !== -1 || cid.indexOf('login') !== -1 || cid.indexOf('password') !== -1 || cid.indexOf('search') !== -1 || cid.indexOf('filter') !== -1) {
        return true;
      }
      if (ccls.indexOf('toolbar') !== -1 || ccls.indexOf('search') !== -1 || ccls.indexOf('filter') !== -1) {
        return true;
      }
      cur = cur.parentElement;
      depth++;
    }
    return false;
  }

  function getFieldLabelText(el) {
    var parts = [];
    if (el.id) {
      try {
        var lbl = document.querySelector('label[for="' + el.id.replace(/"/g, '') + '"]');
        if (lbl) parts.push(lbl.textContent || '');
      } catch (e) {}
    }
    var p = el.parentElement;
    if (p) {
      if ((p.tagName || '').toUpperCase() === 'LABEL') parts.push(p.textContent || '');
      else {
        var pLbl = p.querySelector('label');
        if (pLbl && (!pLbl.getAttribute('for') || pLbl.getAttribute('for') === el.id)) {
          parts.push(pLbl.textContent || '');
        } else if (p.parentElement) {
          var gpLbl = p.parentElement.querySelector('label');
          if (gpLbl && p.parentElement.querySelectorAll('input,select,textarea').length === 1) {
            parts.push(gpLbl.textContent || '');
          }
        }
      }
    }
    var prev = el.previousElementSibling;
    if (prev && ((prev.tagName || '').toUpperCase() === 'LABEL' || (prev.tagName || '').toUpperCase() === 'SPAN')) {
      parts.push(prev.textContent || '');
    }
    return normText(parts.join(' '));
  }

  function detectProfileField(el) {
    if (isExcludedElement(el)) return null;

    var explicitStd = String(el.getAttribute('data-profile-field') || '').trim();
    if (explicitStd) return { kind: 'std', key: explicitStd };
    var explicitCustom = String(el.getAttribute('data-sm-profile-key') || '').trim();
    if (explicitCustom) return { kind: 'custom', key: explicitCustom };

    var idName = normText((el.id || '') + ' ' + (el.name || ''));
    var lblTxt = getFieldLabelText(el);
    var phTxt  = normText((el.getAttribute('placeholder') || '') + ' ' + (el.getAttribute('aria-label') || ''));
    var allTxt = normText(idName + ' ' + lblTxt + ' ' + phTxt);
    if (!allTxt) return null;

    if (/(جستجو|فیلتر|رمز|پسورد|کلمه عبور|کد ورود|search|filter|query|password|token|otp|توضیحات|یادداشت|پیام|موضوع پیام|نام درس|عنوان درس|نام آزمون|عنوان آزمون|نام کتاب|ساعت مطالعه|مدت مطالعه|تعداد تست)/.test(allTxt)) {
      return null;
    }

    var tag = (el.tagName || '').toUpperCase();

    if (/(کد ملی|کدملی|شناسه ملی|شماره ملی|nationalid|national id|melli)/.test(allTxt) || /(^|\s)(nid|nationalid)(\s|$)/.test(idName)) {
      return { kind: 'std', key: 'nationalId' };
    }
    if (/(نام پدر|اسم پدر|fathername|father name)/.test(allTxt)) {
      return { kind: 'std', key: 'fatherName' };
    }
    if (/(تماس ولی|موبایل ولی|شماره ولی|تلفن ولی|همراه ولی|شماره پدر|موبایل پدر|تلفن پدر|شماره مادر|موبایل مادر|تلفن مادر|والدین|سرپرست|parentmobile|parent mobile|parentphone|parent phone)/.test(allTxt)) {
      return { kind: 'std', key: 'parentMobile' };
    }
    if (/(تلفن ثابت|تلفن منزل|شماره منزل|homephone|home phone|landline)/.test(allTxt)) {
      return { kind: 'custom', key: 'homePhone' };
    }
    if (/(تلفن همراه|موبایل|شماره همراه|شماره تماس|تماس کاربر|تماس دانش آموز|شماره تلفن|studentmobile|student mobile|mobile|cellphone)/.test(allTxt) || /(^|\s)(phone|tel|mob)(\s|$)/.test(idName)) {
      return { kind: 'std', key: 'studentMobile' };
    }
    if (/(تاریخ تولد|تولد|birthdate|birth date|dob)/.test(allTxt)) {
      return { kind: 'std', key: 'birthDate' };
    }
    if (/(نام و نام خانوادگی|نام کامل|اسم و فامیل|نام کاربر|نام دانش آموز|fullname|full name|studentname|student name|username)/.test(allTxt)) {
      return { kind: 'std', key: 'fullName' };
    }
    if (/(نام خانوادگی|فامیل|فامیلی|شهرت|lastname|last name|surname|lname)/.test(allTxt)) {
      return { kind: 'std', key: 'lastName' };
    }
    if (
      /(firstname|first name|fname|نام کوچک)/.test(allTxt) ||
      lblTxt === 'نام' || lblTxt === 'اسم' || lblTxt === 'نام کوچک' ||
      phTxt === 'نام' || phTxt === 'نام کوچک' ||
      /(^|\s)(firstname|first name|fname|stu first|user first)(\s|$)/.test(idName)
    ) {
      return { kind: 'std', key: 'firstName' };
    }
    if (/(نام مدرسه|مدرسه|آموزشگاه|دبیرستان|هنرستان|نام مرکز|schoolname|school name|school)/.test(allTxt)) {
      return { kind: 'std', key: 'schoolName' };
    }
    if (/(رشته هدف|رشته مورد علاقه|هدف تحصیلی|targetmajor|target major)/.test(allTxt)) {
      return { kind: 'custom', key: 'targetMajor' };
    }
    if (/(دانشگاه هدف|دانشگاه مورد علاقه|targetuniversity|target university)/.test(allTxt)) {
      return { kind: 'custom', key: 'targetUniversity' };
    }
    if (/(رتبه هدف|رتبه مورد نظر|targetrank|target rank)/.test(allTxt)) {
      return { kind: 'custom', key: 'targetRank' };
    }
    if (/(پایه تحصیلی|پایه|مقطع تحصیلی|مقطع|grade)/.test(allTxt)) {
      return { kind: 'std', key: 'grade' };
    }
    if (/(رشته تحصیلی|گرایش|رشته|major)/.test(allTxt)) {
      return { kind: 'std', key: 'major' };
    }
    if (/(معدل|معدل کل|معدل سال|gpa)/.test(allTxt)) {
      return { kind: 'std', key: 'gpa' };
    }
    if (/(محل سکونت|آدرس|نشانی|address)/.test(allTxt)) {
      return { kind: 'std', key: 'address' };
    }
    if (tag !== 'TEXTAREA') {
      if (/(استان|province)/.test(allTxt)) return { kind: 'custom', key: 'province' };
      if (/(شهرستان|شهر|city)/.test(allTxt)) return { kind: 'custom', key: 'city' };
      if (/(ایمیل|پست الکترونیک|email)/.test(allTxt)) return { kind: 'custom', key: 'email' };
      if (/(کد پستی|کدپستی|postalcode|postal code|zip)/.test(allTxt)) return { kind: 'custom', key: 'postalCode' };
      if (/(نام مشاور|مشاور|counselor)/.test(allTxt)) return { kind: 'custom', key: 'counselorName' };
      if (/(شماره کلاس|نام کلاس|کلاس|classname|class name)/.test(allTxt)) return { kind: 'custom', key: 'className' };
      if (/(جنسیت|gender)/.test(allTxt)) return { kind: 'custom', key: 'gender' };
    }
    return null;
  }

  function getProfileValueForMatch(match, prof) {
    if (!prof || !match) return '';
    if (match.kind === 'custom') {
      var cf = (prof.custom_fields && typeof prof.custom_fields === 'object') ? prof.custom_fields : {};
      return String(cf[match.key] || '').trim();
    }
    if (match.key === 'fullName') {
      var fn = ((prof.firstName || '') + ' ' + (prof.lastName || '')).trim();
      return fn || String(prof.fullName || '').trim();
    }
    return String(prof[match.key] || '').trim();
  }

  function matchSelectOptionValue(sel, desiredRaw, fieldKey) {
    var desired = normText(desiredRaw);
    if (!desired || !sel || !sel.options) return null;
    var desiredEn = toEnDigits(desired);

    for (var i = 0; i < sel.options.length; i++) {
      var o = sel.options[i];
      if (!o.value && i === 0) continue;
      if (normText(o.value) === desired || normText(o.text) === desired) return o.value;
    }
    for (var j = 0; j < sel.options.length; j++) {
      var o2 = sel.options[j];
      if (!o2.value && j === 0) continue;
      var ov = normText(o2.value);
      var ot = normText(o2.text);
      if ((ov && (ov.indexOf(desired) !== -1 || desired.indexOf(ov) !== -1)) ||
          (ot && (ot.indexOf(desired) !== -1 || desired.indexOf(ot) !== -1))) {
        return o2.value;
      }
    }
    if (fieldKey === 'grade') {
      var gTok = '';
      if (/دهم|10/.test(desiredEn)) gTok = 'دهم|10';
      else if (/یازدهم|11/.test(desiredEn)) gTok = 'یازدهم|11';
      else if (/دوازدهم|12/.test(desiredEn)) gTok = 'دوازدهم|12';
      else if (/نهم|9/.test(desiredEn)) gTok = 'نهم|9';
      else if (/هشتم|8/.test(desiredEn)) gTok = 'هشتم|8';
      else if (/هفتم|7/.test(desiredEn)) gTok = 'هفتم|7';
      if (gTok) {
        var gRe = new RegExp(gTok);
        for (var g = 0; g < sel.options.length; g++) {
          var og = sel.options[g];
          if (og.value && (gRe.test(toEnDigits(normText(og.value))) || gRe.test(toEnDigits(normText(og.text))))) {
            return og.value;
          }
        }
      }
    }
    if (fieldKey === 'major') {
      var mTok = '';
      if (/ریاضی/.test(desired)) mTok = 'ریاضی';
      else if (/تجربی/.test(desired)) mTok = 'تجربی';
      else if (/انسانی/.test(desired)) mTok = 'انسانی';
      else if (/فنی|حرفه|کاردانش/.test(desired)) mTok = 'فنی|کاردانش';
      if (mTok) {
        var mRe = new RegExp(mTok);
        for (var m = 0; m < sel.options.length; m++) {
          var om = sel.options[m];
          if (om.value && (mRe.test(normText(om.value)) || mRe.test(normText(om.text)))) {
            return om.value;
          }
        }
      }
    }
    return null;
  }

  function dispatchSyntheticEvents(el) {
    try {
      var ev1 = document.createEvent('Event');
      ev1.initEvent('input', true, true);
      el.dispatchEvent(ev1);
    } catch (e) {}
    try {
      var ev2 = document.createEvent('Event');
      ev2.initEvent('change', true, true);
      el.dispatchEvent(ev2);
    } catch (e) {}
  }

  function applyUnifiedProfileToDom(forceOverwrite) {
    if (!currentProfile || ctx.as_admin) return;
    if (!document.body) return;
    var els = document.querySelectorAll('input, select, textarea');
    if (!els || !els.length) return;

    isHydratingProfile = true;
    try {
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        var match = detectProfileField(el);
        if (!match) continue;
        el.dataset.smProfileBound = match.kind + ':' + match.key;

        var val = getProfileValueForMatch(match, currentProfile);
        if (!val) continue;

        var tag = (el.tagName || '').toUpperCase();
        var curVal = String(el.value || '').trim();
        var alreadyRev = Number(el.dataset.smProfileRev || 0);

        if (tag === 'SELECT') {
          var optVal = matchSelectOptionValue(el, val, match.key);
          if (optVal !== null && (forceOverwrite || !curVal || el.selectedIndex <= 0 || alreadyRev < profileRevision)) {
            if (el.value !== optVal) {
              el.value = optVal;
              el.dataset.smProfileRev = String(profileRevision);
              dispatchSyntheticEvents(el);
            }
          }
        } else {
          var shouldFill = forceOverwrite || !curVal || (match.key === 'nationalId' && curVal !== val);
          if (shouldFill && el.value !== val) {
            el.value = val;
            el.dataset.smProfileRev = String(profileRevision);
            if (match.key === 'nationalId') {
              try { el.readOnly = true; } catch (e) {}
            }
            dispatchSyntheticEvents(el);
          }
        }
      }
    } finally {
      setTimeout(function () { isHydratingProfile = false; }, 60);
    }
  }

  function flushProfilePatch() {
    if (isReadOnly || ctx.as_admin || !currentProfile) return;
    var fKeys = Object.keys(pendingProfilePatch.fields);
    var cKeys = Object.keys(pendingProfilePatch.custom_fields);
    if (!fKeys.length && !cKeys.length) return;

    var sendFields = cloneSimpleObj(pendingProfilePatch.fields);
    var sendCustom = cloneSimpleObj(pendingProfilePatch.custom_fields);
    pendingProfilePatch = { fields: {}, custom_fields: {} };

    postToParent('profile_patch', {
      fields: sendFields,
      custom_fields: sendCustom
    });
  }

  function queueProfileCapture(match, rawVal) {
    if (isReadOnly || ctx.as_admin || !currentProfile || !match) return;
    if (match.key === 'nationalId') return;
    var val = String(rawVal || '').trim();
    if (!val || val.length > 240) return;

    if (match.kind === 'custom') {
      if (!currentProfile.custom_fields) currentProfile.custom_fields = {};
      if (String(currentProfile.custom_fields[match.key] || '').trim() === val) return;
      currentProfile.custom_fields[match.key] = val;
      pendingProfilePatch.custom_fields[match.key] = val;
    } else {
      var prevVal = getProfileValueForMatch(match, currentProfile);
      if (prevVal === val) return;
      if (match.key === 'fullName') {
        currentProfile.fullName = val;
      } else {
        currentProfile[match.key] = val;
      }
      pendingProfilePatch.fields[match.key] = val;
    }
    profileRevision++;
    if (profilePatchTimer) clearTimeout(profilePatchTimer);
    profilePatchTimer = setTimeout(flushProfilePatch, 750);
  }

  function onProfileFieldEvent(ev) {
    if (isHydratingProfile || isReadOnly || ctx.as_admin || !currentProfile) return;
    var el = ev && ev.target;
    if (!el || el.nodeType !== 1) return;
    var match = detectProfileField(el);
    if (!match) return;
    var tag = (el.tagName || '').toUpperCase();
    var val = '';
    if (tag === 'SELECT') {
      var opt = el.options && el.selectedIndex >= 0 ? el.options[el.selectedIndex] : null;
      if (!opt || (!opt.value && el.selectedIndex === 0)) return;
      val = String(opt.text || opt.value || '').trim();
    } else {
      val = String(el.value || '').trim();
    }
    if (val) queueProfileCapture(match, val);
  }

  function notifyProfileListeners(eventName) {
    var copy = currentProfile ? cloneSimpleObj(currentProfile) : null;
    for (var i = 0; i < profileListeners.length; i++) {
      try { profileListeners[i](copy); } catch (e) {}
    }
    try {
      var ce = document.createEvent('CustomEvent');
      ce.initCustomEvent(eventName || 'sm:profile_updated', false, false, copy);
      window.dispatchEvent(ce);
    } catch (e) {}
  }

  // Isolate BOTH localStorage AND sessionStorage so embedded modules NEVER clear parent portal login!
  // Supports both standard Storage methods AND direct property access (via Proxy when available, ES5 fallback)!
  try {
    var virtualStorageCore = {
      getItem: function (key) {
        key = String(key);
        return Object.prototype.hasOwnProperty.call(memStore, key) ? memStore[key] : null;
      },
      setItem: function (key, value) {
        key = String(key);
        var valStr = String(value);
        if (Object.prototype.hasOwnProperty.call(removedKeysMap, key)) delete removedKeysMap[key];
        if (memStore[key] !== valStr) {
          memStore[key] = valStr;
          scheduleSync();
        }
      },
      removeItem: function (key) {
        key = String(key);
        if (Object.prototype.hasOwnProperty.call(memStore, key)) {
          delete memStore[key];
          removedKeysMap[key] = 1;
          scheduleSync();
        }
      },
      clear: function () {
        // Protect saved cloud data from accidental boot-time clear() during version upgrades!
        if (!hasUserInteracted) return;
        memStore = {};
        removedKeysMap = {};
        explicitClearPending = true;
        scheduleSync();
      },
      key: function (index) {
        var keys = Object.keys(memStore);
        return keys[index] !== undefined ? keys[index] : null;
      },
      get length() { return Object.keys(memStore).length; }
    };
    var reservedStorageProps = { getItem: 1, setItem: 1, removeItem: 1, clear: 1, key: 1, length: 1, toString: 1, valueOf: 1 };
    var virtualStorage = virtualStorageCore;
    if (typeof window.Proxy === 'function') {
      virtualStorage = new window.Proxy(virtualStorageCore, {
        get: function (target, prop) {
          if (typeof prop === 'string' && !reservedStorageProps[prop]) {
            return Object.prototype.hasOwnProperty.call(memStore, prop) ? memStore[prop] : undefined;
          }
          var val = target[prop];
          return typeof val === 'function' ? val.bind(target) : val;
        },
        set: function (target, prop, value) {
          if (typeof prop === 'string' && !reservedStorageProps[prop]) {
            target.setItem(prop, value);
            return true;
          }
          return true;
        },
        deleteProperty: function (target, prop) {
          if (typeof prop === 'string' && !reservedStorageProps[prop]) {
            target.removeItem(prop);
          }
          return true;
        },
        has: function (target, prop) {
          if (typeof prop === 'string' && !reservedStorageProps[prop]) {
            return Object.prototype.hasOwnProperty.call(memStore, prop);
          }
          return prop in target;
        },
        ownKeys: function () {
          return Object.keys(memStore);
        },
        getOwnPropertyDescriptor: function (target, prop) {
          if (typeof prop === 'string' && Object.prototype.hasOwnProperty.call(memStore, prop)) {
            return { enumerable: true, configurable: true, writable: true, value: memStore[prop] };
          }
          return undefined;
        }
      });
    }
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      enumerable: true,
      get: function () { return virtualStorage; }
    });
  } catch (e) {}

  try {
    var virtualSessionStorage = {
      getItem: function (key) {
        key = String(key);
        return Object.prototype.hasOwnProperty.call(memSessionStore, key) ? memSessionStore[key] : null;
      },
      setItem: function (key, value) {
        memSessionStore[String(key)] = String(value);
      },
      removeItem: function (key) {
        delete memSessionStore[String(key)];
      },
      clear: function () {
        memSessionStore = {};
      },
      key: function (index) {
        var keys = Object.keys(memSessionStore);
        return keys[index] !== undefined ? keys[index] : null;
      },
      get length() { return Object.keys(memSessionStore).length; }
    };
    Object.defineProperty(window, 'sessionStorage', {
      configurable: true,
      enumerable: true,
      get: function () { return virtualSessionStorage; }
    });
  } catch (e) {}

  window.addEventListener('pagehide', function () {
    flushProfilePatch();
    if (!isReadOnly && isDirty) pushToParent(false);
  });
  window.addEventListener('beforeunload', function () {
    flushProfilePatch();
    if (!isReadOnly && isDirty) pushToParent(false);
  });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') {
      flushProfilePatch();
      if (!isReadOnly && isDirty) pushToParent(false);
    }
  });

  var isMasterAdminCtx = Boolean(ctx.as_admin && (ctx.is_master || ctx.auto_enter_admin));
  if (isMasterAdminCtx) {
    try { window.__SM_MASTER_ADMIN__ = true; } catch (e) {}
  }

  var sdk = {
    hubVersion: ctx.hub_version || '25789',
    moduleKey: ctx.module_key,
    moduleVersion: ctx.module_version,
    context: ctx,
    isAutoSave: function () { return autoSaveEnabled; },
    isMasterAdmin: function () { return isMasterAdminCtx; },
    getAllStudentRecords: function () { return ctx.student_records || []; },
    getUserProfile: function () { return currentProfile ? cloneSimpleObj(currentProfile) : null; },
    updateUserProfile: function (fields, customFields) {
      if (isReadOnly || ctx.as_admin || !currentProfile) return;
      if (fields && typeof fields === 'object') {
        for (var fk in fields) {
          if (Object.prototype.hasOwnProperty.call(fields, fk) && fk !== 'nationalId') {
            queueProfileCapture({ kind: 'std', key: fk }, fields[fk]);
          }
        }
      }
      if (customFields && typeof customFields === 'object') {
        for (var ck in customFields) {
          if (Object.prototype.hasOwnProperty.call(customFields, ck)) {
            queueProfileCapture({ kind: 'custom', key: ck }, customFields[ck]);
          }
        }
      }
      flushProfilePatch();
    },
    rescanProfileFields: function (forceOverwrite) { applyUnifiedProfileToDom(!!forceOverwrite); },
    onProfileChange: function (cb) { if (typeof cb === 'function') profileListeners.push(cb); },
    exitToPortal: function () { flushProfilePatch(); if (autoSaveEnabled) pushToParent(false); postToParent('request_exit_module', {}); },
    saveData: function (obj) {
      memStore['__sm_hub_app_data__'] = JSON.stringify(obj || {});
      isDirty = true;
      pushToParent(true);
    },
    loadData: function () {
      try { return JSON.parse(memStore['__sm_hub_app_data__'] || 'null'); } catch (e) { return null; }
    },
    isDirty: function () { return !!isDirty; },
    getPendingPayload: function (forceEvenIfClean) {
      flushProfilePatch();
      if (isReadOnly) return null;
      if (!isDirty && !forceEvenIfClean) return null;
      if (syncTimer) { clearTimeout(syncTimer); syncTimer = null; }
      return buildSaveKvEnvelope(true);
    },
    forceSync: function () { flushProfilePatch(); pushToParent(true); },
    onThemeChange: function (cb) { if (typeof cb === 'function') themeListeners.push(cb); }
  };
  window.SMHub = sdk;
  window.SMCloudBridge = sdk;

  // =================================================================
  // SAFE, NON-DESTRUCTIVE MASTER DIRECT ADMIN ENTRY
  // Never locks modals with !important, never breaks single-panel apps,
  // never runs inside MutationObserver!
  // =================================================================
  var masterEntryAttempted = false;

  function runSafeMasterAdminEntry() {
    if (!isMasterAdminCtx || masterEntryAttempted || !document.body) return;
    masterEntryAttempted = true;

    // 1. Gently flip common global boolean admin auth flags if strictly false
    var flags = ['isAdminAuthenticated', 'isAdminLoggedIn', 'adminAuthenticated', 'adminLoggedIn', 'isAdminUnlocked', 'adminUnlocked', 'adminAuthed'];
    for (var i = 0; i < flags.length; i++) {
      try {
        if (window[flags[i]] === false) window[flags[i]] = true;
      } catch (e) {}
    }

    // 2. Call native module hooks ONLY if present (zero DOM hacking on single-panel modules!)
    var entered = false;
    var nativeHooks = ['setAdminAuthenticated', 'unlockAdmin', 'enterAdminMode', 'openAdminPanel', 'showAdminPanel'];
    for (var h = 0; h < nativeHooks.length; h++) {
      try {
        if (typeof window[nativeHooks[h]] === 'function') {
          window[nativeHooks[h]](true);
          entered = true;
          break;
        }
      } catch (e) {}
    }

    var adminViewEl = document.getElementById('adminPanelView');
    if (!entered && typeof window.switchMode === 'function' && adminViewEl) {
      try {
        window.switchMode('admin');
        entered = true;
      } catch (e) {}
    }

    // 3. If module only had explicit adminLoginModal/adminPasswordModal open over adminPanelView, close it softly
    if (adminViewEl) {
      var softModals = ['adminLoginModal', 'adminPasswordModal'];
      for (var m = 0; m < softModals.length; m++) {
        try {
          var mel = document.getElementById(softModals[m]);
          if (mel && !mel.classList.contains('hidden')) {
            mel.classList.add('hidden');
            if (mel.style && mel.style.display && mel.style.display !== 'none') mel.style.display = 'none';
          }
        } catch (e) {}
      }
    }

    // 4. Notify modules that listen for the official Master event
    try {
      var ce = document.createEvent('CustomEvent');
      ce.initCustomEvent('sm:master_admin_enter', false, false, { is_master: true, as_admin: true });
      window.dispatchEvent(ce);
    } catch (e) {}

    if (entered) {
      postToParent('master_admin_entered', { direct: true });
    }
  }

  function applyStudentIsolation() {
    if (ctx.as_admin) return;
    var hideList = Array.isArray(ctx.hide_for_student) && ctx.hide_for_student.length
      ? ctx.hide_for_student
      : ['btnSwitchAdmin', 'headerModeSwitcher', 'adminPanelView', 'portableControlBar', 'adminLoginModal', 'adminPasswordModal'];

    for (var h = 0; h < hideList.length; h++) {
      var sel = String(hideList[h] || '').trim();
      if (!sel || sel === 'stuTabBtn_account' || sel === 'studentAuthGateView') continue;
      var node = (sel.charAt(0) === '#' || sel.charAt(0) === '.' || sel.charAt(0) === '[')
        ? document.querySelector(sel)
        : document.getElementById(sel);
      if (node) {
        node.style.display = 'none';
        node.setAttribute('aria-hidden', 'true');
      }
    }

    if (typeof window.switchMode === 'function' && !window.__smWrappedSwitchMode) {
      var origSwitch = window.switchMode;
      window.switchMode = function (mode) {
        if (mode === 'admin') return;
        return origSwitch.apply(this, arguments);
      };
      window.__smWrappedSwitchMode = true;
    }
  }

  function syncEyeCareOverlay(enabled) {
    try {
      var id = '__sm_eyecare_tint__';
      var el = document.getElementById(id);
      if (enabled) {
        if (!el && document.body) {
          el = document.createElement('div');
          el.id = id;
          el.setAttribute('aria-hidden', 'true');
          el.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483640;background:rgba(255,196,110,0.16);mix-blend-mode:multiply;';
          document.body.appendChild(el);
        }
      } else if (el && el.parentNode) {
        el.parentNode.removeChild(el);
      }
    } catch (e) {}
  }

  function applyTheme(mode) {
    var m = (mode === 'dark' || mode === 'eyecare') ? mode : 'light';
    try {
      var nativeMode = (m === 'dark') ? 'dark' : 'light';
      if (typeof window.setDisplayThemeMode === 'function') window.setDisplayThemeMode(nativeMode);
      if (document.body) {
        document.body.classList.remove('mode-light', 'mode-dark', 'mode-eyecare');
        document.body.classList.add('mode-' + m);
      }
      syncEyeCareOverlay(m === 'eyecare');
    } catch (e) {}
    for (var i = 0; i < themeListeners.length; i++) {
      try { themeListeners[i](m); } catch (e) {}
    }
  }

  var lastActivityPing = 0;
  function pingActivity() {
    hasUserInteracted = true;
    var now = Date.now();
    if (now - lastActivityPing > 15000) {
      lastActivityPing = now;
      postToParent('user_activity', {});
    }
  }

  document.addEventListener('keydown', function (ev) {
    if (ev.altKey && (ev.key === 'Backspace' || ev.key === 'Home' || ev.keyCode === 8 || ev.keyCode === 36)) {
      ev.preventDefault();
      sdk.exitToPortal();
    }
  }, true);

  window.addEventListener('message', function (ev) {
    var msg = ev.data || {};
    if (msg.source !== 'SM_PORTAL') return;
    if (bridgeNonce && msg.nonce && msg.nonce !== bridgeNonce) return;
    if (msg.type === 'set_theme' && msg.theme) applyTheme(msg.theme);
    else if (msg.type === 'force_sync') { flushProfilePatch(); pushToParent(true); }
    else if (msg.type === 'set_auto_save') {
      autoSaveEnabled = !!msg.enabled;
      if (autoSaveEnabled && isDirty) pushToParent(false);
    } else if (msg.type === 'profile_updated' && msg.profile && typeof msg.profile === 'object') {
      currentProfile = cloneSimpleObj(msg.profile);
      if (!currentProfile.custom_fields || typeof currentProfile.custom_fields !== 'object') currentProfile.custom_fields = {};
      profileRevision++;
      applyUnifiedProfileToDom(true);
      notifyProfileListeners('sm:profile_updated');
    }
  });

  document.addEventListener('DOMContentLoaded', function () {
    applyTheme(ctx.theme || 'light');
    applyStudentIsolation();

    if (!ctx.as_admin && ctx.security_policy && window.SMShield) {
      window.SMShield.activate(ctx.security_policy, function (evtType) {
        postToParent('security_event', { event_type: evtType, module_key: ctx.module_key });
      });
    }

    document.addEventListener('click', pingActivity, true);
    document.addEventListener('keydown', pingActivity, true);
    document.addEventListener('touchstart', pingActivity, true);

    if (currentProfile && !ctx.as_admin) {
      document.addEventListener('change', onProfileFieldEvent, true);
      document.addEventListener('blur', onProfileFieldEvent, true);
      applyUnifiedProfileToDom(false);
      notifyProfileListeners('sm:profile_ready');
      setTimeout(function () { applyUnifiedProfileToDom(false); }, 320);
      setTimeout(function () { applyUnifiedProfileToDom(false); }, 950);
    }

    setTimeout(function () { applyStudentIsolation(); applyTheme(ctx.theme || 'light'); }, 380);
    if (!ctx.as_admin && typeof MutationObserver !== 'undefined') {
      var moTimer = null;
      var observer = new MutationObserver(function () {
        if (moTimer) clearTimeout(moTimer);
        moTimer = setTimeout(function () {
          applyStudentIsolation();
          if (currentProfile) applyUnifiedProfileToDom(false);
        }, 320);
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }
    postToParent('module_ready', { version: ctx.module_version, module_key: ctx.module_key, auto_save: autoSaveEnabled, is_master: isMasterAdminCtx });
  });

  // Run safe Master direct admin entry ONLY after full module load (zero race with module init!)
  window.addEventListener('load', function () {
    if (isMasterAdminCtx) {
      setTimeout(runSafeMasterAdminEntry, 160);
    }
  });
})();
