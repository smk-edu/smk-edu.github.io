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

  // Isolate BOTH localStorage AND sessionStorage so embedded modules NEVER affect parent portal login
  // AND every module keeps its own completely independent data!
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

  // Non-blocking per-module/per-user IndexedDB namespace isolation (prototype-safe; never replaces window.indexedDB)
  try {
    if (
      window.indexedDB &&
      typeof window.IDBFactory === 'function' &&
      window.IDBFactory.prototype &&
      typeof window.IDBFactory.prototype.open === 'function' &&
      !window.__smIdbIsolated
    ) {
      var idbRolePart = ctx.as_admin
        ? 'adm_'
        : (isReadOnly ? ('ro_u' + String(ctx.preview_student_id || ctx.user_id || 0) + '_') : ('u' + String(ctx.user_id || 0) + '_'));
      var idbPrefix = 'sm_' + String(ctx.module_key || 'mod') + '_' + idbRolePart;
      var scopeDbName = function (name) {
        var s = String(name || 'default');
        return s.indexOf(idbPrefix) === 0 ? s : (idbPrefix + s);
      };
      var origProtoOpen = window.IDBFactory.prototype.open;
      var origProtoDel = window.IDBFactory.prototype.deleteDatabase;
      window.IDBFactory.prototype.open = function (name, version) {
        try {
          return arguments.length >= 2
            ? origProtoOpen.call(this, scopeDbName(name), version)
            : origProtoOpen.call(this, scopeDbName(name));
        } catch (eOpen) {
          return origProtoOpen.apply(this, arguments);
        }
      };
      if (typeof origProtoDel === 'function') {
        window.IDBFactory.prototype.deleteDatabase = function (name) {
          try {
            return origProtoDel.call(this, scopeDbName(name));
          } catch (eDel) {
            return origProtoDel.apply(this, arguments);
          }
        };
      }
      window.__smIdbIsolated = true;
    }
  } catch (e) {}

  window.addEventListener('pagehide', function () {
    if (!isReadOnly && isDirty) pushToParent(false);
  });
  window.addEventListener('beforeunload', function () {
    if (!isReadOnly && isDirty) pushToParent(false);
  });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') {
      if (!isReadOnly && isDirty) pushToParent(false);
    }
  });

  var isMasterAdminCtx = Boolean(ctx.as_admin && (ctx.is_master || ctx.auto_enter_admin));
  if (isMasterAdminCtx) {
    try { window.__SM_MASTER_ADMIN__ = true; } catch (e) {}
  }

  var sdk = {
    hubVersion: ctx.hub_version || '30579',
    moduleKey: ctx.module_key,
    moduleVersion: ctx.module_version,
    context: ctx,
    isAutoSave: function () { return autoSaveEnabled; },
    isMasterAdmin: function () { return isMasterAdminCtx; },
    getAllStudentRecords: function () { return ctx.student_records || []; },
    // Cross-module user profile sharing is intentionally disabled — each module manages its own fields independently
    getUserProfile: function () { return null; },
    updateUserProfile: function () {},
    rescanProfileFields: function () {},
    onProfileChange: function () {},
    exitToPortal: function () { if (autoSaveEnabled) pushToParent(false); postToParent('request_exit_module', {}); },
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
      if (isReadOnly) return null;
      if (!isDirty && !forceEvenIfClean) return null;
      if (syncTimer) { clearTimeout(syncTimer); syncTimer = null; }
      return buildSaveKvEnvelope(true);
    },
    forceSync: function () { pushToParent(true); },
    onThemeChange: function (cb) { if (typeof cb === 'function') themeListeners.push(cb); }
  };
  window.SMHub = sdk;
  window.SMCloudBridge = sdk;

  // =================================================================
  // UNIFIED MASTER & AUTHORIZED SUB-ADMIN ZERO-PASSWORD ENTRY ENGINE
  // Works on ALL existing active modules AND all future modules!
  // Zero interference for regular users/students!
  // =================================================================
  var masterEntryRunning = false;
  var masterEntrySucceeded = false;
  var masterPromptBypassUntil = isMasterAdminCtx ? (Date.now() + 5000) : 0;

  if (isMasterAdminCtx && ctx.master_session_seed && typeof ctx.master_session_seed === 'object') {
    for (var ssk in ctx.master_session_seed) {
      if (Object.prototype.hasOwnProperty.call(ctx.master_session_seed, ssk)) {
        memSessionStore[ssk] = String(ctx.master_session_seed[ssk]);
      }
    }
  }

  if (isMasterAdminCtx && typeof window.prompt === 'function') {
    var origWindowPrompt = window.prompt;
    window.prompt = function (msg, defVal) {
      var mStr = String(msg || '');
      if (Date.now() <= masterPromptBypassUntil && /رمز|کد|پسورد|pass|code|pin|مدیریت|ورود/i.test(mStr)) {
        var hList = Array.isArray(ctx.master_hints) ? ctx.master_hints : [];
        return hList.length ? String(hList[0]) : 'admin';
      }
      return origWindowPrompt.apply(window, arguments);
    };
  }

  function isVisEl(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.classList && (el.classList.contains('hidden') || el.classList.contains('d-none'))) return false;
    if (el.style && el.style.display === 'none') return false;
    try {
      var cs = window.getComputedStyle(el);
      if (cs && (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0')) return false;
    } catch (e) {}
    return !!(el.offsetWidth || el.offsetHeight || (el.getClientRects && el.getClientRects().length));
  }

  function findModuleAdminPanelEl() {
    var sels = ['#adminPanelView', '#coachPanelView', '#adminView', '#adminPanel', '#panelAdmin', '#viewAdmin', '#adminDashboard', '#adminSection', '#managerPanel', '[data-view="admin"]', '[data-panel="admin"]'];
    for (var i = 0; i < sels.length; i++) {
      try {
        var el = document.querySelector(sels[i]);
        if (el) return el;
      } catch (e) {}
    }
    return null;
  }

  function findVisibleLoginBox() {
    var pwInputs = document.querySelectorAll('input[type="password"], input[id*="pass" i], input[id*="code" i][id*="admin" i], input[id*="adminLogin" i]');
    for (var i = 0; i < pwInputs.length; i++) {
      var inp = pwInputs[i];
      if (!isVisEl(inp) || inp.disabled || inp.readOnly) continue;
      var cur = inp.parentElement;
      var box = null;
      var inSettings = false;
      var depth = 0;
      while (cur && cur !== document.body && depth < 9) {
        var cid = String(cur.id || '').toLowerCase();
        var ccls = String(cur.className || '').toLowerCase();
        if (cid.indexOf('settings') !== -1 || cid.indexOf('changepass') !== -1 || cid.indexOf('profile') !== -1 || cid.indexOf('backup') !== -1) {
          inSettings = true;
          break;
        }
        if (
          ccls.indexOf('modal') !== -1 || ccls.indexOf('overlay') !== -1 || ccls.indexOf('backdrop') !== -1 ||
          ccls.indexOf('login') !== -1 || ccls.indexOf('auth') !== -1 || ccls.indexOf('gate') !== -1 ||
          cid.indexOf('login') !== -1 || cid.indexOf('auth') !== -1 || cid.indexOf('pass') !== -1 ||
          cid.indexOf('gate') !== -1 || cid.indexOf('lock') !== -1
        ) {
          box = cur;
        }
        cur = cur.parentElement;
        depth++;
      }
      if (!inSettings && box && isVisEl(box)) {
        return { box: box, input: inp };
      }
    }
    return null;
  }

  function buildMasterCandidates() {
    var out = [];
    var seen = {};
    var add = function (v) {
      var s = String(v || '').trim();
      if (s && !seen[s]) { seen[s] = 1; out.push(s); }
    };
    if (Array.isArray(ctx.master_hints)) {
      for (var i = 0; i < ctx.master_hints.length; i++) add(ctx.master_hints[i]);
    }
    var fallbacks = ['admin', 'AdMin', '1234', '12345', '123456', 'admin123', '1404', '1405', '0000'];
    for (var j = 0; j < fallbacks.length; j++) add(fallbacks[j]);
    return out;
  }

  function tryNativeLoginBoxUnlock(loginInfo) {
    if (!loginInfo || !loginInfo.box || !loginInfo.input) return false;
    var box = loginInfo.box;
    var inp = loginInfo.input;
    var form = inp.form || (box.querySelector ? box.querySelector('form') : null);
    var submitBtn = null;
    var btns = box.querySelectorAll('button, input[type="submit"]');
    for (var b = 0; b < btns.length; b++) {
      var bt = btns[b];
      if (!isVisEl(bt) || bt.disabled) continue;
      var txt = String(bt.textContent || bt.value || '').trim();
      var bcls = String(bt.className || '').toLowerCase();
      var bid = String(bt.id || '').toLowerCase();
      if (/بستن|انصراف|لغو|cancel|close|✕|×|👁/.test(txt) || bcls.indexOf('close') !== -1 || bcls.indexOf('eye') !== -1) continue;
      if (bt.type === 'submit' || /ورود|تأیید|تایید|باز|enter|login|submit|ok/i.test(txt) || /login|submit|confirm|unlock|admin/i.test(bid)) {
        submitBtn = bt;
        break;
      }
    }
    if (!submitBtn && !form) return false;

    var cands = buildMasterCandidates();
    var origAlert = window.alert;
    window.alert = function () {};
    var unlocked = false;
    try {
      for (var c = 0; c < cands.length; c++) {
        if (!isVisEl(box) || !isVisEl(inp)) { unlocked = true; break; }
        inp.value = cands[c];
        dispatchSyntheticEvents(inp);
        if (submitBtn) {
          try { submitBtn.click(); } catch (e1) {}
        } else if (form) {
          try {
            var ev = document.createEvent('Event');
            ev.initEvent('submit', true, true);
            form.dispatchEvent(ev);
          } catch (e2) {}
        }
        var admEl = findModuleAdminPanelEl();
        if (!isVisEl(box) || (admEl && isVisEl(admEl) && !isVisEl(box))) {
          unlocked = true;
          break;
        }
      }
    } finally {
      setTimeout(function () { window.alert = origAlert; }, 120);
    }
    if (!unlocked) {
      inp.value = '';
    }
    return unlocked;
  }

  function softRevealModuleAdminFallback(loginInfo) {
    var admEl = findModuleAdminPanelEl();
    if (loginInfo && loginInfo.box) {
      if (loginInfo.box.classList) loginInfo.box.classList.add('hidden');
      loginInfo.box.style.display = 'none';
    }
    if (admEl) {
      var stuSels = ['#studentPanelView', '#studentView', '#userPanelView', '#studentAuthGateView', '#loginView', '#authView', '#loginScreen', '#authScreen'];
      for (var i = 0; i < stuSels.length; i++) {
        try {
          var sv = document.querySelector(stuSels[i]);
          if (sv && sv !== admEl && !sv.contains(admEl)) {
            if (sv.classList) sv.classList.add('hidden');
            sv.style.display = 'none';
          }
        } catch (e) {}
      }
      if (admEl.classList) admEl.classList.remove('hidden', 'd-none');
      if (admEl.style && admEl.style.display === 'none') admEl.style.display = '';
      try {
        if (window.getComputedStyle(admEl).display === 'none') admEl.style.display = 'block';
      } catch (e) {}
      var bAdm = document.getElementById('btnSwitchAdmin');
      var bStu = document.getElementById('btnSwitchStudent');
      if (bAdm && bAdm.classList) bAdm.classList.add('active');
      if (bStu && bStu.classList) bStu.classList.remove('active');
      return true;
    }
    if (loginInfo && loginInfo.box) {
      var shellSels = ['#viewShell', '#appShell', '#mainApp', '#appView', '#mainPanel', '#dashboardView', 'main'];
      for (var s = 0; s < shellSels.length; s++) {
        try {
          var sh = document.querySelector(shellSels[s]);
          if (sh && sh !== loginInfo.box && !sh.contains(loginInfo.box) && !isVisEl(sh)) {
            if (sh.classList) sh.classList.remove('hidden', 'd-none');
            if (sh.style && sh.style.display === 'none') sh.style.display = '';
            return true;
          }
        } catch (e) {}
      }
    }
    return false;
  }

  var masterBootPollTries = 0;

  function finalizeMasterEntered() {
    masterEntrySucceeded = true;
    try {
      var ce = document.createEvent('CustomEvent');
      ce.initCustomEvent('sm:master_admin_enter', false, false, { is_master: Boolean(ctx.is_master), as_admin: true });
      window.dispatchEvent(ce);
    } catch (e3) {}
    postToParent('master_admin_entered', { direct: true });
  }

  function runSafeMasterAdminEntry(isRetry) {
    if (!isMasterAdminCtx || !document.body) return;
    if (masterEntrySucceeded && isRetry) {
      var lateGate = document.getElementById('unifiedEntryGate');
      var lateCoach = document.getElementById('coachPanelView');
      var lateChessLogin = document.getElementById('loginScreen');
      var lateChessShell = document.getElementById('appShell');
      var lateRvAdm = document.getElementById('adminView');
      if (lateCoach && (document.body.classList.contains('app-gate-locked') || (lateGate && !lateGate.classList.contains('hidden')) || !isVisEl(lateCoach))) {
        masterEntrySucceeded = false;
      } else if (lateChessLogin && lateChessShell && (!lateChessLogin.classList.contains('hidden') || lateChessShell.classList.contains('hidden'))) {
        masterEntrySucceeded = false;
      } else if (lateRvAdm && !isVisEl(lateRvAdm)) {
        masterEntrySucceeded = false;
      } else {
        return;
      }
    }
    if (masterEntryRunning) return;

    if (document.body.classList.contains('app-boot-pending') && masterBootPollTries < 22) {
      masterBootPollTries++;
      setTimeout(function () { runSafeMasterAdminEntry(false); }, 160);
      return;
    }

    masterEntryRunning = true;
    masterPromptBypassUntil = Date.now() + 3500;

    try {
      var flags = [
        'isAdminAuthenticated', 'isAdminLoggedIn', 'adminAuthenticated', 'adminLoggedIn',
        'isAdminUnlocked', 'adminUnlocked', 'isAdminAuthed', 'adminAuthed',
        'adminAuth', 'isAdminAuth', 'isAdminSession', 'adminSessionActive', 'adminVerified'
      ];
      for (var i = 0; i < flags.length; i++) {
        try {
          if (window[flags[i]] === false) window[flags[i]] = true;
        } catch (e) {}
      }

      if (typeof window.requestAdminPanel === 'function' && document.getElementById('adminView')) {
        try {
          window.requestAdminPanel();
          var rvAdm = document.getElementById('adminView');
          if (rvAdm && isVisEl(rvAdm) && !findVisibleLoginBox()) {
            finalizeMasterEntered();
            masterEntryRunning = false;
            return;
          }
        } catch (eRv) {}
      }

      if (typeof window.switchRole === 'function' && document.getElementById('coachPanelView')) {
        try {
          if (typeof window.unlockShellAfterAuth === 'function') window.unlockShellAfterAuth();
          else {
            var uGate = document.getElementById('unifiedEntryGate');
            if (uGate && uGate.classList) uGate.classList.add('hidden');
            document.body.classList.remove('app-gate-locked', 'app-boot-pending');
          }
          window.switchRole('admin');
          if (typeof window.syncSessionControlsVisibility === 'function') window.syncSessionControlsVisibility();
          if (typeof window.syncQuickEntryGateBarButton === 'function') window.syncQuickEntryGateBarButton();
          var fpAdm = document.getElementById('coachPanelView');
          if (fpAdm && isVisEl(fpAdm) && !findVisibleLoginBox()) {
            finalizeMasterEntered();
            masterEntryRunning = false;
            return;
          }
        } catch (eFp) {}
      }

      // Dedicated safe Master auto-entry for Chess Master Pro (waits cleanly for loginScreen/appShell)
      if (document.getElementById('loginScreen') && document.getElementById('appShell') && document.getElementById('accessCodeInput')) {
        try {
          var cLogin = document.getElementById('loginScreen');
          var cShell = document.getElementById('appShell');
          var cInp = document.getElementById('accessCodeInput');
          if (cShell && !cShell.classList.contains('hidden') && (!cLogin || cLogin.classList.contains('hidden'))) {
            finalizeMasterEntered();
            masterEntryRunning = false;
            return;
          }
          if (cLogin && !cLogin.classList.contains('hidden') && cInp) {
            var cCands = buildMasterCandidates();
            if (cCands.indexOf('MaMareza') === -1) cCands.unshift('MaMareza');
            var cForm = document.getElementById('loginForm');
            for (var ci = 0; ci < cCands.length; ci++) {
              cInp.value = cCands[ci];
              dispatchSyntheticEvents(cInp);
              if (typeof window.handleLoginSubmit === 'function') {
                try { window.handleLoginSubmit({ preventDefault: function () {} }); } catch (eCh1) {}
              } else if (cForm) {
                try {
                  var evCh = document.createEvent('Event');
                  evCh.initEvent('submit', true, true);
                  cForm.dispatchEvent(evCh);
                } catch (eCh2) {}
              }
              if (cShell && !cShell.classList.contains('hidden') && cLogin.classList.contains('hidden')) {
                finalizeMasterEntered();
                masterEntryRunning = false;
                return;
              }
            }
          }
          masterEntryRunning = false;
          return;
        } catch (eChess) {}
      }

      var initLogin = findVisibleLoginBox();
      if (initLogin) {
        if (!tryNativeLoginBoxUnlock(initLogin)) {
          softRevealModuleAdminFallback(initLogin);
        }
      }

      var admEl = findModuleAdminPanelEl();
      if (admEl && isVisEl(admEl) && !findVisibleLoginBox()) {
        finalizeMasterEntered();
        masterEntryRunning = false;
        return;
      }

      var invoked = false;
      var isChessModule = !!(document.getElementById('loginScreen') && document.getElementById('appShell'));
      if (!isChessModule) {
        var nativeHooks = ['setAdminAuthenticated', 'unlockAdmin', 'enterAdminMode', 'openAdminPanel', 'showAdminPanel'];
        for (var h = 0; h < nativeHooks.length; h++) {
          try {
            var hName = nativeHooks[h];
            if (typeof window[hName] === 'function') {
              if (hName === 'openAdminPanel' || hName === 'showAdminPanel') window[hName]();
              else window[hName](true);
              invoked = true;
              break;
            }
          } catch (e) {}
        }
      }
      if (!invoked && admEl) {
        if (typeof window.switchMode === 'function') {
          try { window.switchMode('admin'); invoked = true; } catch (e) {}
        } else {
          var swBtn = document.getElementById('btnSwitchAdmin') ||
            document.getElementById('btnPanelModeToggle') ||
            document.getElementById('btnPanelToggle') ||
            document.getElementById('btnRoleToggleSingle') ||
            document.querySelector('[data-mode="admin"], [onclick*="switchMode(\'admin\')"], [onclick*="openAdmin"]');
          if (swBtn && isVisEl(swBtn)) {
            try { swBtn.click(); invoked = true; } catch (e) {}
          }
        }
      }

      setTimeout(function () {
        try {
          var modalLogin = findVisibleLoginBox();
          var unlockedNow = false;
          if (modalLogin) {
            unlockedNow = tryNativeLoginBoxUnlock(modalLogin);
            if (!unlockedNow) unlockedNow = softRevealModuleAdminFallback(modalLogin);
          } else {
            var a2 = findModuleAdminPanelEl();
            if (a2 && !isVisEl(a2)) unlockedNow = softRevealModuleAdminFallback(null);
            else if (a2 && isVisEl(a2)) unlockedNow = true;
          }
          if (unlockedNow) finalizeMasterEntered();
        } finally {
          masterEntryRunning = false;
        }
      }, 90);
    } catch (err) {
      masterEntryRunning = false;
    }
  }

  function applyStudentIsolation() {
    if (ctx.as_admin) return;
    var universalHide = [
      'btnSwitchAdmin', 'btnPanelModeToggle', 'headerModeSwitcher', 'adminPanelView', 'portableControlBar',
      'btnPanelToggle', 'adminView',
      'btnRoleToggleSingle', 'headerRoleSwitchWrap', 'coachPanelView',
      'btnAdminPanel', 'adminModal'
    ];
    var seenHide = {};
    var hideList = [];
    var addHide = function (item) {
      var s = String(item || '').trim();
      if (!s || seenHide[s]) return;
      seenHide[s] = 1;
      hideList.push(s);
    };
    if (Array.isArray(ctx.hide_for_student)) {
      for (var c = 0; c < ctx.hide_for_student.length; c++) addHide(ctx.hide_for_student[c]);
    }
    for (var u = 0; u < universalHide.length; u++) addHide(universalHide[u]);

    for (var h = 0; h < hideList.length; h++) {
      var sel = hideList[h];
      if (!sel || sel === 'stuTabBtn_account' || sel === 'studentAuthGateView' || sel === 'adminLoginModal' || sel === 'adminPasswordModal') continue;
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
    if (typeof window.switchRole === 'function' && !window.__smWrappedSwitchRole) {
      var origSwitchRole = window.switchRole;
      window.switchRole = function (role) {
        if (role === 'admin') return;
        return origSwitchRole.apply(this, arguments);
      };
      window.__smWrappedSwitchRole = true;
    }
    var blockedFns = ['requestAdminPanel', 'openAdminPanel', 'toggleRoleSwitchV38', 'togglePanelMode', 'togglePanelModeQuick'];
    for (var bf = 0; bf < blockedFns.length; bf++) {
      var fnName = blockedFns[bf];
      if (typeof window[fnName] === 'function' && !window['__smWrap_' + fnName]) {
        window[fnName] = function () {};
        window['__smWrap_' + fnName] = true;
      }
    }
  }

  // =================================================================
  // SUB-MODULE ADMIN CODE INTERCEPTOR -> GLOBAL HUB SESSION ESCALATION
  // When logged in as User/Student and entering Master/Primary/Sub-Admin
  // code inside ANY sub-module, escalate the ENTIRE Hub & all modules!
  // =================================================================
  var lastEscalationCodeSent = '';
  var lastEscalationSentAt = 0;

  function dispatchAdminEscalationCandidate(rawCode) {
    if (ctx.as_admin) return;
    var codeStr = String(rawCode || '').trim();
    if (!codeStr || codeStr.length < 3 || codeStr.length > 80) return;
    var now = Date.now();
    if (codeStr === lastEscalationCodeSent && (now - lastEscalationSentAt) < 900) return;
    lastEscalationCodeSent = codeStr;
    lastEscalationSentAt = now;
    postToParent('try_admin_escalate', {
      code: codeStr,
      module_key: ctx.module_key
    });
  }

  function isSubModuleAuthInput(el) {
    if (!el || el.nodeType !== 1) return false;
    var tag = (el.tagName || '').toUpperCase();
    if (tag !== 'INPUT') return false;
    if (el.getAttribute('data-sm-was-pw') === '1') return true;
    var tp = String(el.type || '').toLowerCase();
    var idl = String(el.id || '').toLowerCase();
    var nam = String(el.name || '').toLowerCase();
    if (tp === 'password') {
      try { el.setAttribute('data-sm-was-pw', '1'); } catch (e) {}
      return true;
    }
    if (
      idl === 'entrygatecodeinput' ||
      idl === 'adminloginpassinput' ||
      idl === 'admpassinp' ||
      idl.indexOf('adminpass') !== -1 ||
      idl.indexOf('adminlogin') !== -1 ||
      idl.indexOf('gatecode') !== -1 ||
      nam.indexOf('adminpass') !== -1
    ) {
      return true;
    }
    return false;
  }

  function findNearbyAuthCodeValue(container) {
    if (!container || !container.querySelectorAll) return '';
    var inputs = container.querySelectorAll('input');
    for (var i = 0; i < inputs.length; i++) {
      var inp = inputs[i];
      if (!isSubModuleAuthInput(inp) || !isVisEl(inp)) continue;
      var v = String(inp.value || '').trim();
      if (v.length >= 3) return v;
    }
    return '';
  }

  function markPasswordInputsOnce() {
    if (!document.body) return;
    var pws = document.querySelectorAll('input[type="password"]');
    for (var i = 0; i < pws.length; i++) {
      try { pws[i].setAttribute('data-sm-was-pw', '1'); } catch (e) {}
    }
  }

  function setupSubModuleAdminEscalation() {
    if (ctx.as_admin) return;
    markPasswordInputsOnce();

    document.addEventListener('focusin', function (ev) {
      var t = ev && ev.target;
      if (t && t.tagName && t.tagName.toUpperCase() === 'INPUT' && String(t.type || '').toLowerCase() === 'password') {
        try { t.setAttribute('data-sm-was-pw', '1'); } catch (e) {}
      }
    }, true);

    if (typeof window.prompt === 'function' && !window.__smEscPromptWrapped) {
      var origStuPrompt = window.prompt;
      window.__smEscPromptWrapped = true;
      window.prompt = function (msg, defVal) {
        var res = origStuPrompt.apply(this, arguments);
        if (typeof res === 'string' && res.trim().length >= 3) {
          var mStr = String(msg || '');
          if (/رمز|کد|پسورد|pass|code|pin|مدیریت|ورود|admin/i.test(mStr)) {
            dispatchAdminEscalationCandidate(res);
          }
        }
        return res;
      };
    }

    document.addEventListener('submit', function (ev) {
      var form = ev && ev.target;
      if (!form) return;
      var val = findNearbyAuthCodeValue(form);
      if (val) dispatchAdminEscalationCandidate(val);
    }, true);

    document.addEventListener('keydown', function (ev) {
      if (!ev || (ev.key !== 'Enter' && ev.keyCode !== 13)) return;
      var t = ev.target;
      if (isSubModuleAuthInput(t)) {
        var v = String(t.value || '').trim();
        if (v.length >= 3) dispatchAdminEscalationCandidate(v);
      }
    }, true);

    document.addEventListener('click', function (ev) {
      var t = ev && ev.target;
      var btn = (t && t.closest) ? t.closest('button, input[type="submit"], [role="button"]') : t;
      if (!btn) return;
      var txt = String(btn.textContent || btn.value || '').trim();
      var bcls = String(btn.className || '').toLowerCase();
      var bid = String(btn.id || '').toLowerCase();
      if (/بستن|انصراف|لغو|cancel|close|✕|×|👁/.test(txt) || bcls.indexOf('close') !== -1 || bcls.indexOf('eye') !== -1 || bid.indexOf('eye') !== -1 || bid.indexOf('toggle') !== -1) {
        return;
      }
      var cur = btn.parentElement;
      var depth = 0;
      while (cur && cur !== document.body && depth < 7) {
        var v = findNearbyAuthCodeValue(cur);
        if (v) {
          dispatchAdminEscalationCandidate(v);
          return;
        }
        cur = cur.parentElement;
        depth++;
      }
    }, true);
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

  var currentPortalTheme = (ctx.theme === 'dark' || ctx.theme === 'eyecare') ? ctx.theme : 'light';
  var moduleFullyLoaded = false;

  function applyTheme(mode, cssOnly) {
    var m = (mode === 'dark' || mode === 'eyecare') ? mode : 'light';
    currentPortalTheme = m;
    var hasNativeEyeCare = false;
    try {
      if (!cssOnly && moduleFullyLoaded) {
        if (typeof window.setDisplayThemeMode === 'function') {
          hasNativeEyeCare = true;
          try { window.setDisplayThemeMode(m === 'eyecare' ? 'eye' : m); } catch (e1) {}
        }
        if (typeof window.setMode === 'function' && window.appState && window.appState.appearance) {
          hasNativeEyeCare = true;
          try { window.setMode(m === 'eyecare' ? 'comfort' : m); } catch (e2) {}
        }
        if (typeof window.setDisplayMode === 'function' && typeof window.applyThemeAndAppearance === 'function' && window.appState) {
          hasNativeEyeCare = true;
          try { window.setDisplayMode(m === 'eyecare' ? 'eye' : m); } catch (e3) {}
        }
        if (typeof window.applyDisplayModePreset === 'function' && document.getElementById('appearanceModal')) {
          hasNativeEyeCare = true;
          var origToast = window.showToast;
          try {
            if (typeof origToast === 'function') window.showToast = function () {};
            window.applyDisplayModePreset(m);
          } catch (e4) {
          } finally {
            if (typeof origToast === 'function') window.showToast = origToast;
          }
        }
        if (typeof window.setJalasehUiTheme === 'function') {
          hasNativeEyeCare = true;
          try { window.setJalasehUiTheme(m); } catch (e5) {}
        }
      }
      if (document.documentElement && document.documentElement.hasAttribute('data-ui-theme')) {
        hasNativeEyeCare = true;
        try { document.documentElement.setAttribute('data-ui-theme', m === 'eyecare' ? 'comfort' : m); } catch (e6) {}
      }
      if (document.body) {
        document.body.classList.remove('mode-light', 'mode-dark', 'mode-eyecare');
        document.body.classList.add('mode-' + m);
      }
      syncEyeCareOverlay(m === 'eyecare' && !hasNativeEyeCare);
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
    if (msg.type === 'set_theme' && msg.theme) applyTheme(msg.theme, false);
    else if (msg.type === 'force_sync') { pushToParent(true); }
    else if (msg.type === 'set_auto_save') {
      autoSaveEnabled = !!msg.enabled;
      if (autoSaveEnabled && isDirty) pushToParent(false);
    }
  });


  // =================================================================
  // UNIVERSAL ANDROID 6 (NOTE 4) & MOBILE RIGHT SIDEBAR SCROLL FIX
  // Ensures bottom menu items inside EVERY sub-module scroll cleanly!
  // =================================================================
  function isBackdropOrOverlayEl(el) {
    if (!el) return true;
    var cls = String(el.className || '').toLowerCase();
    var id  = String(el.id || '').toLowerCase();
    if (
      cls.indexOf('backdrop') !== -1 || id.indexOf('backdrop') !== -1 ||
      cls.indexOf('overlay') !== -1 || id.indexOf('overlay') !== -1 ||
      cls.indexOf('modal') !== -1 || id.indexOf('modal') !== -1 ||
      cls.indexOf('toast') !== -1 || id.indexOf('toast') !== -1 ||
      cls.indexOf('veil') !== -1 || id.indexOf('veil') !== -1
    ) {
      return true;
    }
    return false;
  }

  function injectSubmoduleSidebarScrollCssOnce() {
    try {
      if (document.getElementById('sm-android6-submod-sidebar-fix')) return;
      var st = document.createElement('style');
      st.id = 'sm-android6-submod-sidebar-fix';
      st.type = 'text/css';
      st.appendChild(document.createTextNode(
        '@media (max-width: 1024px) {' +
        '  aside, [class*="sidebar"], [id*="sidebar"], [id*="Sidebar"], [class*="side-nav"], [class*="sidenav"], [class*="drawer"]:not([class*="backdrop"]):not([class*="overlay"]), [id*="drawer"]:not([id*="backdrop"]):not([id*="Backdrop"]):not([id*="overlay"]) {' +
        '    max-height: 100% !important;' +
        '    box-sizing: border-box !important;' +
        '  }' +
        '  aside .sb-nav, aside nav, [class*="sidebar"] nav, [class*="sidebar"] [class*="nav-list"], [class*="sidebar"] [class*="menu"], [class*="drawer"]:not([class*="backdrop"]) nav, [class*="drawer"]:not([class*="backdrop"]) [class*="body"] {' +
        '    min-height: 0 !important;' +
        '    overflow-y: auto !important;' +
        '    overflow-x: hidden !important;' +
        '    -webkit-overflow-scrolling: touch !important;' +
        '    touch-action: pan-y !important;' +
        '    padding-bottom: 110px !important;' +
        '  }' +
        '}'
      ));
      (document.head || document.documentElement).appendChild(st);
    } catch (e) {}
  }

  function fixSubmoduleSidebarsPx() {
    try {
      var winW = window.innerWidth || document.documentElement.clientWidth || 360;
      var winH = window.innerHeight || document.documentElement.clientHeight || 560;
      if (winW > 1024 || winH < 180) return;

      injectSubmoduleSidebarScrollCssOnce();
      var q = 'aside, [class*="sidebar"], [id*="sidebar"], [id*="Sidebar"], [class*="side-nav"], [class*="sidenav"], [class*="drawer"], [id*="drawer"], [id*="Drawer"]';
      var nodes = document.querySelectorAll(q);
      for (var i = 0; i < nodes.length; i++) {
        var el = nodes[i];
        if (!el || el.nodeType !== 1 || isBackdropOrOverlayEl(el)) continue;
        var cs = window.getComputedStyle ? window.getComputedStyle(el) : null;
        if (!cs || cs.display === 'none') continue;
        var pos = cs.position;
        if (pos !== 'fixed' && pos !== 'absolute') continue;
        var rectW = el.offsetWidth || 0;
        if (rectW < 120 || rectW > winW) continue;

        el.style.top = '0px';
        el.style.bottom = '0px';
        el.style.height = winH + 'px';
        el.style.maxHeight = winH + 'px';
        el.style.boxSizing = 'border-box';

        // Check if there is a dedicated inner scrollable nav/menu child inside a flex column sidebar
        var innerNav = null;
        var innerCands = el.querySelectorAll('nav, .sb-nav, .sidebar-nav, .nav-list, .menu-list, .drawer-body, .sidebar-body, [class*="nav-items"], [class*="menu-body"]');
        for (var j = 0; j < innerCands.length; j++) {
          var cand = innerCands[j];
          if (cand && cand.parentElement === el) {
            innerNav = cand;
            break;
          }
        }

        if (innerNav) {
          var usedH = 0;
          var kids = el.children;
          for (var k = 0; k < kids.length; k++) {
            if (kids[k] !== innerNav && kids[k].offsetHeight) {
              usedH += kids[k].offsetHeight;
            }
          }
          var navH = Math.max(180, winH - usedH - 6);
          innerNav.style.height = navH + 'px';
          innerNav.style.maxHeight = navH + 'px';
          innerNav.style.minHeight = '0px';
          innerNav.style.overflowY = 'auto';
          innerNav.style.overflowX = 'hidden';
          innerNav.style.webkitOverflowScrolling = 'touch';
          innerNav.style.touchAction = 'pan-y';
          innerNav.style.paddingBottom = '115px';
          innerNav.style.boxSizing = 'border-box';
        } else {
          el.style.overflowY = 'auto';
          el.style.overflowX = 'hidden';
          el.style.webkitOverflowScrolling = 'touch';
          el.style.touchAction = 'pan-y';
          el.style.paddingBottom = '115px';
        }
      }
    } catch (e) {}
  }

  document.addEventListener('DOMContentLoaded', function () {
    // Only apply lightweight CSS theme classes at DOMContentLoaded so we NEVER interfere with module initState/initPortableApp/hydratePortableStorageOnBoot!
    applyTheme(currentPortalTheme, true);
    applyStudentIsolation();
    if (!ctx.as_admin) setupSubModuleAdminEscalation();

    if (!ctx.as_admin && ctx.security_policy && window.SMShield) {
      window.SMShield.activate(ctx.security_policy, function (evtType) {
        postToParent('security_event', { event_type: evtType, module_key: ctx.module_key });
      });
    }

    document.addEventListener('click', pingActivity, true);
    document.addEventListener('keydown', pingActivity, true);
    document.addEventListener('touchstart', pingActivity, true);

    setTimeout(function () { applyStudentIsolation(); }, 450);
    if (!ctx.as_admin && typeof MutationObserver !== 'undefined') {
      var moTimer = null;
      var observer = new MutationObserver(function () {
        if (moTimer) clearTimeout(moTimer);
        moTimer = setTimeout(function () {
          applyStudentIsolation();
          markPasswordInputsOnce();
        }, 320);
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }
    fixSubmoduleSidebarsPx();
    postToParent('module_ready', { version: ctx.module_version, module_key: ctx.module_key, auto_save: autoSaveEnabled, is_master: isMasterAdminCtx });
  });

  window.addEventListener('load', function () {
    moduleFullyLoaded = true;
    setTimeout(function () { applyTheme(currentPortalTheme, false); }, 320);
    setTimeout(fixSubmoduleSidebarsPx, 200);
    setTimeout(fixSubmoduleSidebarsPx, 900);
    window.addEventListener('resize', fixSubmoduleSidebarsPx);
    window.addEventListener('orientationchange', function () { setTimeout(fixSubmoduleSidebarsPx, 240); });
    document.addEventListener('click', function () { setTimeout(fixSubmoduleSidebarsPx, 90); setTimeout(fixSubmoduleSidebarsPx, 320); }, true);
    if (isMasterAdminCtx) {
      setTimeout(function () { runSafeMasterAdminEntry(false); }, 180);
      setTimeout(function () { runSafeMasterAdminEntry(true); }, 750);
      setTimeout(function () { runSafeMasterAdminEntry(true); }, 1650);

      document.addEventListener('click', function (ev) {
        var t = ev && ev.target;
        var btn = (t && t.closest) ? t.closest('button, a, [role="button"]') : t;
        if (!btn) return;
        var bid = String(btn.id || '').toLowerCase();
        var bon = String((btn.getAttribute && btn.getAttribute('onclick')) || '').toLowerCase();
        if (
          bid.indexOf('switchadmin') !== -1 ||
          bid === 'btnpaneltoggle' ||
          bid === 'btnpanelmodetoggle' ||
          bid === 'btnroletogglesingle' ||
          bon.indexOf("switchmode('admin'") !== -1 ||
          bon.indexOf('switchmode("admin"') !== -1 ||
          bon.indexOf("switchrole('admin'") !== -1 ||
          bon.indexOf('switchrole("admin"') !== -1 ||
          bon.indexOf('togglepanelmode') !== -1 ||
          bon.indexOf('toggleroleswitch') !== -1 ||
          bon.indexOf('requestadminpanel') !== -1 ||
          bon.indexOf('openadmin') !== -1
        ) {
          masterPromptBypassUntil = Date.now() + 3000;
          setTimeout(function () {
            var ml = findVisibleLoginBox();
            if (ml) {
              if (!tryNativeLoginBoxUnlock(ml)) softRevealModuleAdminFallback(ml);
            }
          }, 80);
        }
      }, true);
    }
  });
})();
