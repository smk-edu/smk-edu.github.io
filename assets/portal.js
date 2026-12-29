(function () {
  'use strict';

  var HUB_FRONTEND_VERSION = '35384';
  var SESSION_KEY = 'sm_gh_vault_session_v4';
  var SESSION_ROLE_KEY = 'sm_gh_vault_role_v4';
  var APPEARANCE_CACHE_KEY = 'sm_hub_appearance_cache_v9_7';

  var FONT_CDN_MAP = {
    Vazirmatn: '',
    Sahel: 'https://cdn.jsdelivr.net/gh/rastikerdar/sahel-font@v3.4.0/dist/font-face.css',
    Shabnam: 'https://cdn.jsdelivr.net/gh/rastikerdar/shabnam-font@v5.0.1/dist/font-face.css',
    Tanha: 'https://cdn.jsdelivr.net/gh/rastikerdar/tanha-font@v0.9/dist/font-face.css',
    Estedad: 'https://cdn.jsdelivr.net/gh/aminabedi68/Estedad@v7.3/dist/font-face.css',
    Tahoma: ''
  };

  var THEME_PRESETS = [
    { id: 'classic_indigo',   name: 'نیلی کلاسیک',     accent: '#4f46e5', accent_2: '#2563eb', header_start: '#1e1b4b', header_end: '#4338ca', hero_start: '#1e3a8a', hero_end: '#0f766e' },
    { id: 'official_emerald', name: 'زمردی رسمی',      accent: '#059669', accent_2: '#0d9488', header_start: '#064e3b', header_end: '#0f766e', hero_start: '#065f46', hero_end: '#1d4ed8' },
    { id: 'ocean_sky',        name: 'اقیانوسی مدرن',   accent: '#0284c7', accent_2: '#2563eb', header_start: '#0c4a6e', header_end: '#0284c7', hero_start: '#0369a1', hero_end: '#0f766e' },
    { id: 'royal_violet',     name: 'سلطنتی بنفش',     accent: '#7c3aed', accent_2: '#9333ea', header_start: '#2e1065', header_end: '#6d28d9', hero_start: '#4c1d95', hero_end: '#be185d' },
    { id: 'warm_amber',       name: 'کهربایی گرم',     accent: '#d97706', accent_2: '#ea580c', header_start: '#78350f', header_end: '#b45309', hero_start: '#9a3412', hero_end: '#d97706' },
    { id: 'ruby_crimson',     name: 'یاقوتی پرانرژی',  accent: '#e11d48', accent_2: '#be123c', header_start: '#4c0519', header_end: '#be123c', hero_start: '#881337', hero_end: '#4338ca' },
    { id: 'minimal_slate',    name: 'گرافیتی مینیمال', accent: '#334155', accent_2: '#475569', header_start: '#0f172a', header_end: '#334155', hero_start: '#1e293b', hero_end: '#0f766e' },
    { id: 'midnight_aurora',  name: 'شب‌تاب نئون',     accent: '#6366f1', accent_2: '#06b6d4', header_start: '#090d24', header_end: '#312e81', hero_start: '#1e1b4b', hero_end: '#0e7490' }
  ];

  var DEFAULT_APPEARANCE = {
    preset_id: 'classic_indigo',
    default_mode: 'light',
    accent: '#4f46e5',
    accent_2: '#2563eb',
    header_start: '#1e1b4b',
    header_end: '#4338ca',
    hero_start: '#1e3a8a',
    hero_end: '#0f766e',
    font_family: 'Vazirmatn',
    base_font_size: 14,
    mobile_scale: 100,
    heading_weight: 900,
    density: 'normal',
    field_size: 'normal',
    radius_style: 'rounded',
    shadow_style: 'soft',
    header_height: 50,
    sidebar_width: 232,
    mob_nav_height: 52,
    mob_nav_mode: 'bar_and_drawer',
    auto_compact_mobile: true,
    hide_hero_mobile: false,
    show_logo: true,
    show_install_btn: true,
    show_theme_btn: true,
    logo_data_url: '',
    logo_size: 34,
    logo_radius: 11,
    app_name: 'سامانه جامع',
    login_subtitle: 'کد ورود اختصاصی خود را وارد کنید',
    login_hint: '🔑 کاربران با کد ملی و مدیریت با کد مدیریتی وارد می‌شوند.',
    login_btn_text: 'ورود به سامانه ←',
    login_footer_text: '',
    student_welcome_title: 'سلام {name}، خوش آمدید!',
    student_welcome_sub: 'سامانه مورد نظر خود را از منوی راست، نوار پایین یا کارت‌های زیر انتخاب کنید.',
    admin_hero_title: 'داشبورد مرکزی',
    admin_hero_sub: 'مدیریت سریع کاربران، دسترسی سامانه‌ها، فضای ابری، پوسته و آمار ورود و خروج.',
    sidebar_modules_label: 'سامانه‌ها',
    custom_texts: {},
    custom_titles: {},
    custom_styles: {},
    custom_icons: {},
    standard_mobile_v81: true
  };

  var DEFAULT_SECURITY_POLICY = {
    single_session_student: true,
    single_session_admin: false,
    admin_2fa_enabled: false,
    ua_binding_enabled: false,
    max_login_attempts: 5,
    lockout_minutes: 15,
    idle_timeout_min: 25,
    session_storage_mode: 'remember',
    block_right_click: true,
    block_shortcuts: true,
    block_text_select: true,
    devtools_guard: true,
    privacy_blur: true,
    iframe_sandbox_strict: true,
    global_session_not_before: 0
  };

  var DEFAULT_ADMIN_PERMISSIONS = {
    tab_dashboard: true, dash_kpis: true, dash_cloud_card: true, dash_autosave_toggle: true, dash_modules_launch: true, dash_stats_dist: true, dash_student_preview: true,
    tab_students: true, stu_create: true, stu_edit: true, stu_import: true, stu_demo_seed: true, stu_toggle_lock: true, stu_revoke_session: true,
    stu_toggle_modules: true, stu_delete_one: true, stu_delete_all: true, stu_export_excel: true, stu_export_word: true, stu_export_pdf: true,
    tab_modules: true, mod_open_admin: true, mod_create: true, mod_edit: true, mod_toggle_visible: true, mod_update_core: true, mod_rollback: true, mod_delete: true,
    tab_appearance: true, ap_colors_theme: true, ap_fonts_layout: true, ap_logo_texts: true, ap_visual_studio: true, ap_export_import: true,
    tab_hubupdate: true, hub_live_patch: true, hub_backup_export: true, hub_backup_restore: true,
    tab_security: true, sec_edit_policy: true, sec_revoke_all: true, sec_view_alerts: true,
    tab_settings: true, set_change_admin_code: true, set_change_vault_pass: true, set_view_audit: true,
    tab_messages: true, msg_reply: true, msg_delete: false,
    tab_intelligence: false, ai_cmd_console: false, ai_health_insights: false, ai_users_risk_top: false,
    ai_modules_schools: false, ai_sec_radar_heatmap: false, ai_admins_report: false, ai_dossier_analysis: false, ai_msg_smart_reply: false,
    allowed_admin_modules: {},
    allowed_schools: []
  };

  var ADMIN_PERM_GROUPS = [
    {
      id: 'dashboard', icon: '📊', title: 'داشبورد مرکزی', tabKey: 'tab_dashboard',
      items: [
        { key: 'dash_kpis',           label: 'کارت‌های آماری کلیدی (KPI)',            sub: 'نمایش تعداد کل کاربران، کدهای فعال، سامانه‌ها و جمع ورود/خروج' },
        { key: 'dash_cloud_card',     label: 'کارت فضای ابری و پینگ سرور',            sub: 'مشاهده حجم سامانه‌ها، پرونده‌های ابری و دکمه همگام‌سازی' },
        { key: 'dash_autosave_toggle',label: 'تغییر حالت ذخیره خودکار / دستی',        sub: 'امکان روشن و خاموش کردن کلید ذخیره خودکار ابری' },
        { key: 'dash_modules_launch', label: 'کارت ورود سریع به سامانه‌های متصل',     sub: 'نمایش کارت‌های ورود مستقیم به پنل سامانه‌ها در داشبورد' },
        { key: 'dash_stats_dist',     label: 'نمودار تفکیک مدرسه، پایه، رشته و امنیت',sub: 'نمایش ۴ کارت آماری پایین داشبورد مرکزی' },
        { key: 'dash_student_preview',label: 'تغییر حالت به نمای کاربر (بدون کد)', sub: 'دکمه ورود مستقیم به پنل کاربر در هدر برای بررسی تمام بخش‌ها و سامانه‌ها' }
      ]
    },
    {
      id: 'students', icon: '🎓', title: 'کاربران و کدهای ورود', tabKey: 'tab_students',
      items: [
        { key: 'stu_create',         label: 'ثبت کاربر جدید (دستی)',               sub: 'دکمه «➕ جدید» و ثبت پرونده کاربر جدید' },
        { key: 'stu_edit',           label: 'ویرایش مشخصات کاربران',               sub: 'دکمه «✏️» برای تغییر نام، کد ملی، مدرسه و سایر فیلدها' },
        { key: 'stu_import',         label: 'ورود گروهی / تکی از فایل (Excel / Word / PDF)',sub: 'دکمه «📥 ورود از فایل» و تکمیل خودکار فرم از فایل' },
        { key: 'stu_demo_seed',      label: 'افزودن کاربران آزمایشی (+۱/+۵/+۵۰)',  sub: 'دکمه‌های تولید کاربر تستی در داشبورد و فهرست' },
        { key: 'stu_toggle_lock',    label: 'مسدود / فعال کردن کد ورود کاربر',     sub: 'دکمه قفل و باز کردن کد ملی کاربران' },
        { key: 'stu_revoke_session', label: 'قطع فوری نشست فعال کاربر (⚡)',       sub: 'خروج اجباری تکی یک کاربر از دستگاه متصل' },
        { key: 'stu_toggle_modules', label: 'تغییر دسترسی سامانه‌ها (تکی و گروهی)',    sub: 'فعال/غیرفعال کردن سامانه‌ها روی هر کاربر و نوار گروهی' },
        { key: 'stu_delete_one',     label: 'حذف تکی پرونده کاربر',                sub: 'دکمه حذف در ردیف هر کاربر', danger: true },
        { key: 'stu_delete_all',     label: 'پاک کردن کل کاربران (یکجا)',          sub: 'دکمه حساس «🗑️ پاک کردن همه» در داشبورد و فهرست', danger: true },
        { key: 'stu_export_excel',   label: 'خروجی Excel',                      sub: 'دانلود فایل اکسل رنگی فهرست کاربران' },
        { key: 'stu_export_word',    label: 'خروجی Word',                        sub: 'دانلود فایل Word فهرست کلی و پرونده فردی' },
        { key: 'stu_export_pdf',     label: 'خروجی PDF / Print',      sub: 'باز کردن پنجره پیش‌نمایش چاپ و ذخیره پی‌دی‌اف' }
      ]
    },
    {
      id: 'modules', icon: '🧩', title: 'مدیریت سامانه‌ها', tabKey: 'tab_modules',
      items: [
        { key: 'mod_open_admin',     label: 'ورود به پنل مدیریت سامانه‌های متصل',      sub: 'نمایش سامانه‌ها در منوی راست و دکمه ورود به پنل داخلی آن‌ها' },
        { key: 'mod_create',         label: 'اتصال سامانه جدید',                       sub: 'فرم اتصال و بارگذاری سامانه HTML جدید' },
        { key: 'mod_edit',           label: 'ویرایش مشخصات، آیکون و لوگوی سامانه‌ها',  sub: 'دکمه «✏️ ویرایش» روی کارت هر سامانه' },
        { key: 'mod_toggle_visible', label: 'فعال / مخفی کردن سامانه‌ها',              sub: 'دکمه مخفی یا فعال کردن سامانه برای کاربران' },
        { key: 'mod_update_core',    label: 'بروزرسانی هسته و جایگزینی فایل HTML',     sub: 'فرم بروزرسانی مجزا و آپلود فایل جدید روی سامانه‌ها' },
        { key: 'mod_rollback',       label: 'بازگردانی به نقاط بازیابی قبلی',          sub: 'دسترسی به بخش نقاط بازیابی خودکار سامانه‌ها' },
        { key: 'mod_delete',         label: 'حذف تکی یا حذف همه سامانه‌ها',            sub: 'دکمه حذف روی کارت سامانه و دکمه «حذف همه سامانه‌ها»', danger: true }
      ]
    },
    {
      id: 'appearance', icon: '🎨', title: 'پوسته، فونت و ظاهر', tabKey: 'tab_appearance',
      items: [
        { key: 'ap_colors_theme',    label: 'پوسته‌های آماده، رنگ‌بندی و حالت روز/شب', sub: 'بخش ۱ و ۲ استودیوی پوسته (رنگ‌ها، گوشه‌ها و سایه)' },
        { key: 'ap_fonts_layout',    label: 'فونت، سایز، تراکم و ابعاد هدر/منو',       sub: 'بخش ۳ و ۴ (فونت فارسی، اسلایدرها و نمایش اجزا)' },
        { key: 'ap_logo_texts',      label: 'آپلود لوگو و ویرایش ۱۰ متن اصلی',         sub: 'تغییر لوگوی سایت و فیلدهای نوشتاری اصلی' },
        { key: 'ap_visual_studio',   label: 'استودیوی ویرایش زنده + ویرایشگر جامع متن',sub: 'ویرایش مستقیم با کلیک روی صفحه و فهرست کامل متون' },
        { key: 'ap_export_import',   label: 'خروجی/درون‌ریزی پوسته و بازگردانی پیش‌فرض',sub: 'دکمه‌های خروجی JSON، درون‌ریزی و بازگشت به پیش‌فرض', danger: true }
      ]
    },
    {
      id: 'hubupdate', icon: '☁️', title: 'فضای ابری، اطلاعیه و بکاپ', tabKey: 'tab_hubupdate',
      items: [
        { key: 'hub_live_patch',     label: 'ثبت اطلاعیه سراسری، CSS و حالت نگهداری',  sub: 'فرم اعمال تغییرات زنده و قفل موقت ورود کاربران' },
        { key: 'hub_backup_export',  label: 'دانلود بکاپ کامل رمزنگاری‌شده (.smbak)',  sub: 'تهیه نسخه پشتیبان کامل از دیتابیس ابری' },
        { key: 'hub_backup_restore', label: 'بازیابی دیتابیس از فایل پشتیبان',         sub: 'جایگزینی کل دیتابیس با فایل .smbak (بسیار حساس)', danger: true }
      ]
    },
    {
      id: 'security', icon: '🛡️', title: 'سپر امنیتی', tabKey: 'tab_security',
      items: [
        { key: 'sec_edit_policy',    label: 'تغییر تنظیمات سپر امنیتی و ضدکپی',       sub: 'ویرایش قفل تک‌دستگاهی، 2FA، کلیک راست و DevTools' },
        { key: 'sec_revoke_all',     label: 'خروج اجباری همه کاربران متصل',        sub: 'قطع اضطراری نشست تمامی کاربران روی همه دستگاه‌ها', danger: true },
        { key: 'sec_view_alerts',    label: 'مشاهده هشدارهای امنیتی اخیر',             sub: 'فهرست تلاش‌های ناموفق، DevTools و ورود هم‌زمان' }
      ]
    },
    {
      id: 'settings', icon: '⚙️', title: 'کد ورود و تاریخچه (لاگ)', tabKey: 'tab_settings',
      items: [
        { key: 'set_change_admin_code', label: 'تغییر کد ورود عادی مدیریت',            sub: 'امکان تغییر کد مدیریت فعلی توسط خود مدیر' },
        { key: 'set_change_vault_pass', label: 'تغییر رمز اختصاصی گاوصندوق',           sub: 'امکان تغییر رمز گاوصندوق از داخل پنل', danger: true },
        { key: 'set_view_audit',        label: 'مشاهده تاریخچه امنیتی (Audit Log)',    sub: 'نمایش جدول کامل تاریخچه ورود، خروج و عملیات سیستم' }
      ]
    },
    {
      id: 'messages', icon: '💬', title: 'پیام‌ها و گزارش‌های کاربران (قابل تنظیم برای هر مدیر)', tabKey: 'tab_messages',
      items: [
        { key: 'msg_reply',  label: 'پاسخ‌دهی به پیام‌ها (متن، صدا، عکس) و بستن گفتگو', sub: 'اگر غیرفعال باشد، این مدیر در صورت دیدن پیام‌ها فقط می‌تواند آن‌ها را بخواند' },
        { key: 'msg_delete', label: 'حذف پیام‌های کاربران',                               sub: 'امکان حذف دائم پیام‌های کاربران از صندوق', danger: true }
      ]
    },
    {
      id: 'intelligence', icon: '🧠', title: 'مرکز هوشمندسازی و ابزارهای هوشمند (اختیاری)', tabKey: 'tab_intelligence',
      items: [
        { key: 'ai_cmd_console',       label: 'دستیار فرمان و پرسش هوشمند فارسی',      sub: 'جستجوی هوشمند فارسی، تحلیل زنده و تولید پیش‌نویس اطلاعیه' },
        { key: 'ai_health_insights',   label: 'شاخص سلامت ۴رکنی و هشدارهای اجرایی',   sub: 'مشاهده نمره سلامت سامانه و توصیه‌های اولویت‌بندی‌شده' },
        { key: 'ai_users_risk_top',    label: 'پایش کاربران نیازمند پیگیری و برتر',    sub: 'شناسایی ریسک ریزش، غایبین و کاربران برتر مدارس مجاز' },
        { key: 'ai_modules_schools',   label: 'تحلیل زیرسامانه‌ها و ماتریس مدارس',     sub: 'نرخ استقبال از هر سامانه و مقایسه عملکرد مدارس و پایه‌ها' },
        { key: 'ai_sec_radar_heatmap', label: 'رادار ناهنجاری امنیتی و نقشه ۲۴ ساعته', sub: 'نمایش تلاش‌های ناموفق، IPهای مشکوک و ساعات اوج فعالیت', danger: true },
        { key: 'ai_admins_report',     label: 'گزارش تحلیلی جامع و چاپ PDF A4',       sub: 'مشاهده، کپی و چاپ گزارش مدیریتی تولیدشده به‌صورت خودکار' },
        { key: 'ai_dossier_analysis',  label: 'تحلیل هوشمند درون خلاصه پرونده کاربر', sub: 'مستقل از تب هوشمندسازی — نمایش کادر تحلیل رفتاری در خلاصه پرونده' },
        { key: 'ai_msg_smart_reply',   label: 'پاسخ‌یار هوشمند در صندوق پیام‌ها',     sub: 'مستقل از تب هوشمندسازی — پیشنهاد ۳ پیش‌نویس پاسخ آماده فارسی' }
      ]
    }
  ];

  var DEFAULT_AI_CONFIG = {
    enabled: true,
    cmd_console: true,
    health_score: true,
    insights: true,
    users_risk_top: true,
    modules_schools: true,
    security_radar: true,
    hourly_heatmap: true,
    admins_report: true,
    dossier_analysis: true,
    msg_smart_reply: true
  };

  var AI_GLOBAL_TOGGLE_DEFS = [
    { key: 'enabled',          icon: '🧠', title: 'فعال‌سازی کلی موتور هوشمندسازی داخلی', sub: 'کلید اصلی سراسری — اگر خاموش شود تمام بخش‌های هوشمند برای همه مدیران مخفی می‌شوند', masterSwitch: true },
    { key: 'cmd_console',      icon: '⚡', title: 'دستیار فرمان و پرسش هوشمند فارسی',    sub: 'جستجوی هوشمند فارسی، تحلیل زنده و تولید پیش‌نویس اطلاعیه' },
    { key: 'health_score',     icon: '🩺', title: 'شاخص سلامت جامع ۴رکنی سامانه',       sub: 'امتیاز کل ۰ تا ۱۰۰ و نمودار ۴ رکن امنیت، مشارکت، پیام‌ها و سامانه‌ها' },
    { key: 'insights',         icon: '💡', title: 'هشدارها و توصیه‌های هوشمند اجرایی',   sub: 'تشخیص خودکار اولویت‌ها، غیبت‌ها و پیام‌های فوری همراه با دکمه اقدام' },
    { key: 'users_risk_top',   icon: '⚠️', title: 'پایش ریسک ریزش و کاربران برتر',       sub: 'فهرست کاربران نیازمند پیگیری (بدون ورود/غایب) و رتبه‌بندی فعال‌ترین‌ها' },
    { key: 'modules_schools',  icon: '🏫', title: 'استقبال زیرسامانه‌ها و ماتریس مدارس',  sub: 'نرخ استفاده از هر سامانه و مقایسه عملکرد مدارس و پایه‌ها' },
    { key: 'security_radar',   icon: '🛡️', title: 'رادار ناهنجاری‌های امنیتی',           sub: 'نمایش تلاش‌های ناموفق ورود، قفل IP و IPهای مشکوک' },
    { key: 'hourly_heatmap',   icon: '⏱️', title: 'نقشه ۲۴ ساعته اوج فعالیت',            sub: 'توزیع ساعتی فعالیت‌ها به وقت ایران' },
    { key: 'admins_report',    icon: '📄', title: 'پایش مدیران و گزارش تحلیلی A4',       sub: 'ارزیابی عملکرد مدیران تعریف‌شده، گزارش متنی خودکار و چاپ PDF' },
    { key: 'dossier_analysis', icon: '📊', title: 'تحلیل هوشمند درون خلاصه پرونده',      sub: 'نمایش کادر تحلیل رفتاری خودکار در پنجره خلاصه پرونده هر کاربر و مدیر' },
    { key: 'msg_smart_reply',  icon: '✨', title: 'پاسخ‌یار هوشمند صندوق پیام‌ها',       sub: 'پیشنهاد ۳ پیش‌نویس پاسخ آماده فارسی هنگام پاسخ به پیام‌های کاربران' }
  ];

  var state = {
    sessionToken: '',
    user: null,

    modFloatCollapsed: false,
    modFloatDragBound: false,
    moduleHistoryPushed: false,
    activeExportTrigger: null,
    activeExportKey: '',
    vaultPassHandler: null,
    confirmModalHandler: null,
    portalConfig: { auto_save_enabled: true },
    autoSaveEnabled: true,
    cloudSpace: null,
    storageBreakdown: null,
    sbdActiveTab: 'modules',
    cleanupCounts: null,
    onlinePresence: null,
    presenceTimer: null,
    lastPresencePingAt: 0,
    lastPresenceSection: '',
    activeDossierTarget: null,
    activeDossierData: null,
    lastLatencyMs: 0,
    hubPatch: {},
    appearance: extendObj(DEFAULT_APPEARANCE, {}),
    apFormPopulated: false,
    apSaving: false,
    draftLogoDataUrl: '',
    draftNewModLogo: '',
    draftNewModFile: null,
    droppedFiles: {},
    pendingPostBootAdminModule: '',
    pendingEscalationBusy: false,
    cacheRefreshBusy: false,
    aiConfig: extendObj({}, DEFAULT_AI_CONFIG),
    editingAiConfig: null,
    aiIntelligenceData: null,
    aiWatchFilter: 'all',
    aiSmartReplyDrafts: [],
    draftEditModLogo: '',
    draftUpModLogo: '',
    draftUpModIcon: '',
    draftUpModColor: '',
    hubApiVersion: '—',
    hubSchemaVersion: '—',
    todayIran: '',
    modules: [],
    theme: 'light',
    activeSection: '',
    currentModule: null,
    currentAsAdmin: false,
    adminStudents: [],
    adminStudentsLoaded: false,
    stuPage: 1,
    stuPageSize: 20,
    jpYear: 1388,
    jpMonth: 1,
    cmsActiveCat: 'all',
    veActive: false,
    veSubMode: 'pick',
    vePreviewScreen: 'admin',
    veHoverEl: null,
    veEditTarget: null,
    veSelectedEl: null,
    veActiveTab: 'text',
    veUndoStack: [],
    veRedoStack: [],
    veCopiedStyle: null,
    veInspectorSide: 'left',
    masterCodeConfigured: false,
    adminPermissions: extendObj(DEFAULT_ADMIN_PERMISSIONS, {}),
    adminAccounts: [],
    allKnownSchools: [],
    selectedPermAdminId: 'primary',
    editingAdminPerms: extendObj(DEFAULT_ADMIN_PERMISSIONS, {}),
    msgConfig: { access_mode: 'all', allowed_user_ids: [], blocked_user_ids: [], enabled: true, pause_new_messages: false, pause_notice: '', allow_voice_record: true, allow_audio_upload: true, allow_voice: true, allow_image: true, allow_student_reply: true, allow_urgent_priority: true, require_subject: false, max_voice_sec: 180, admin_max_voice_sec: 600, voice_quality: 'medium', max_audio_mb: 5, image_quality_preset: 'medium', max_image_kb: 250, max_text_len: 1800, cooldown_minutes: 0, max_total_messages: 0, daily_limit: 0, welcome_note: '' },
    unreadMessagesCount: 0,
    canUseMessages: true,
    draftMsgAllowedIds: [],
    draftMsgBlockedIds: [],
    stuMessages: [],
    admMessages: [],
    admMsgStats: { total: 0, unread: 0, read: 0, urgent: 0, important: 0, open: 0, replied: 0, closed: 0, with_audio: 0, with_image: 0, master_only: 0 },
    activeMsgQuickStat: 'all',
    admMsgStorage: { total_bytes: 0, audio_bytes: 0, image_bytes: 0, text_bytes: 0, audio_count: 0, image_count: 0, total_messages: 0 },
    msgCleanupCalYear: 1405,
    msgCleanupCalMonth: 9,
    lastMsgCleanupPreview: null,
    stuMsgCategory: 'bug',
    draftMsgAudio: { stu: '', rep: '' },
    draftMsgAudioSource: { stu: 'record', rep: 'record' },
    draftMsgImage: { stu: '', rep: '' },
    activeMsgThread: null,
    activeRecScope: '',
    adminStudentPreview: false,
    previewStudentId: 0,
    previewStudentObj: null,
    lastAdminTab: 'dashboard',
    importedCandidates: [],
    adminAuditLogs: [],
    auditShowLimit: 25,
    adminOverviewLoaded: false,
    deferredPrompt: null,
    lastPrintHtml: '',
    lastPrintFilename: 'Report.doc',
    securityPolicy: extendObj(DEFAULT_SECURITY_POLICY, {}),
    pending2faChallenge: '',
    currentBridgeNonce: '',
    moduleLoadSeq: 0,
    moduleLoadTimer: null,
    idleLastActivity: Date.now(),
    idleCheckInterval: null,
    apAutoSaveTimer: null
  };

  function $(id) { return document.getElementById(id); }

  function extendObj(target, src) {
    var out = {};
    var k;
    if (target) {
      for (k in target) if (Object.prototype.hasOwnProperty.call(target, k)) out[k] = target[k];
    }
    if (src) {
      for (k in src) if (Object.prototype.hasOwnProperty.call(src, k) && src[k] !== undefined) out[k] = src[k];
    }
    return out;
  }

  var JALALI_MONTH_NAMES = ['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
  var JALALI_WEEK_SHORT  = ['ش','ی','د','س','چ','پ','ج'];

  function isJalaliLeapYear(jy) {
    var breaks = [-61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097, 2192, 2262, 2324, 2394, 2456, 3178];
    var bl = breaks.length, jp = breaks[0], jump = 0, leapJ = -14;
    for (var i = 1; i < bl; i++) {
      var jm = breaks[i];
      jump = jm - jp;
      if (jy < jm) break;
      leapJ += Math.floor(jump / 33) * 8 + Math.floor((jump % 33) / 4);
      jp = jm;
    }
    var n = jy - jp;
    if (jump - n < 6) n = n - jump + Math.floor((jump + 4) / 33) * 33;
    var leap = (((n + 1) % 33) - 1) % 4;
    if (leap === -1) leap = 4;
    return leap === 0;
  }

  function jalaliMonthLength(jy, jm) {
    if (jm <= 6) return 31;
    if (jm <= 11) return 30;
    return isJalaliLeapYear(jy) ? 30 : 29;
  }

  function jalaliToGregorian(jy, jm, jd) {
    var gy = (jy <= 979) ? 621 : 1600;
    jy -= (jy <= 979) ? 0 : 979;
    var days = (365 * jy) + (Math.floor(jy / 33) * 8) + Math.floor(((jy % 33) + 3) / 4) + 78 + jd + ((jm < 7) ? ((jm - 1) * 31) : (((jm - 7) * 30) + 186));
    gy += 400 * Math.floor(days / 146097);
    days %= 146097;
    if (days > 36524) {
      gy += 100 * Math.floor(--days / 36524);
      days %= 36524;
      if (days >= 365) days++;
    }
    gy += 4 * Math.floor(days / 1461);
    days %= 1461;
    gy += Math.floor((days - 1) / 365);
    if (days > 365) days = (days - 1) % 365;
    var gd = days + 1;
    var salA = [0, 31, ((gy % 4 === 0 && gy % 100 !== 0) || (gy % 400 === 0)) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    var gm = 1;
    for (gm = 1; gm <= 12; gm++) {
      if (gd <= salA[gm]) break;
      gd -= salA[gm];
    }
    return [gy, gm, gd];
  }

  function jalaliFirstWeekday(jy, jm) {
    var g = jalaliToGregorian(jy, jm, 1);
    var dt = new Date(Date.UTC(g[0], g[1] - 1, g[2]));
    // Convert JS Sunday=0..Saturday=6 -> Persian Saturday=0..Friday=6
    return (dt.getUTCDay() + 1) % 7;
  }

  function parseJalaliStr(str) {
    var clean = toEn(String(str || '')).trim();
    var m = clean.match(/^(\d{4})[\/\-\.](\d{1,2})[\/\-\.](\d{1,2})$/);
    if (!m) return null;
    var y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
    if (y < 1300 || y > 1450 || mo < 1 || mo > 12 || d < 1 || d > 31) return null;
    return { y: y, m: mo, d: d };
  }

  function renderJalaliPickerBody() {
    var pop = $('jalaliPickerPop');
    if (!pop) return;
    var y = state.jpYear || 1388;
    var mo = state.jpMonth || 1;
    var sel = parseJalaliStr($('sm_birthDate') ? $('sm_birthDate').value : '');

    var mOpts = '';
    for (var mi = 1; mi <= 12; mi++) {
      mOpts += '<option value="' + mi + '"' + (mi === mo ? ' selected' : '') + '>' + JALALI_MONTH_NAMES[mi - 1] + '</option>';
    }
    var yOpts = '';
    for (var yi = 1405; yi >= 1350; yi--) {
      yOpts += '<option value="' + yi + '"' + (yi === y ? ' selected' : '') + '>' + toFa(yi) + '</option>';
    }

    var wkHtml = '';
    for (var w = 0; w < 7; w++) wkHtml += '<span>' + JALALI_WEEK_SHORT[w] + '</span>';

    var firstW = jalaliFirstWeekday(y, mo);
    var daysCnt = jalaliMonthLength(y, mo);
    var dHtml = '';
    for (var b = 0; b < firstW; b++) dHtml += '<span class="jpicker-day is-empty"></span>';
    for (var d = 1; d <= daysCnt; d++) {
      var isSel = sel && sel.y === y && sel.m === mo && sel.d === d;
      dHtml += '<button type="button" class="jpicker-day' + (isSel ? ' is-sel' : '') + '" onclick="Portal.pickJalaliDate(' + y + ',' + mo + ',' + d + ')">' + toFa(d) + '</button>';
    }

    pop.innerHTML =
      '<div class="jpicker-hdr">' +
        '<button type="button" class="jpicker-nav" onclick="Portal.stepJalaliMonth(-1)" title="ماه قبل">›</button>' +
        '<select class="jpicker-sel" onchange="Portal.setJalaliMonth(this.value)">' + mOpts + '</select>' +
        '<select class="jpicker-sel" onchange="Portal.setJalaliYear(this.value)">' + yOpts + '</select>' +
        '<button type="button" class="jpicker-nav" onclick="Portal.stepJalaliMonth(1)" title="ماه بعد">‹</button>' +
      '</div>' +
      '<div class="jpicker-wk">' + wkHtml + '</div>' +
      '<div class="jpicker-days">' + dHtml + '</div>' +
      '<div class="jpicker-ftr">' +
        '<button type="button" class="btn btn-soft btn-sm" onclick="Portal.clearBirthDate()">پاک کردن</button>' +
        '<button type="button" class="btn btn-primary btn-sm" onclick="Portal.closeJalaliPicker()">بستن</button>' +
      '</div>';
  }

  function gregorianToJalaliJs(gy, gm, gd) {
    var gdm = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
    var gy2 = (gm > 2) ? (gy + 1) : gy;
    var days = 355666 + (365 * gy) + Math.floor((gy2 + 3) / 4) - Math.floor((gy2 + 99) / 100) + Math.floor((gy2 + 399) / 400) + gd + gdm[gm - 1];
    var jy = -1595 + (33 * Math.floor(days / 12053));
    days %= 12053;
    jy += 4 * Math.floor(days / 1461);
    days %= 1461;
    if (days > 365) {
      jy += Math.floor((days - 1) / 365);
      days = (days - 1) % 365;
    }
    var jm, jd;
    if (days < 186) { jm = 1 + Math.floor(days / 31); jd = 1 + (days % 31); }
    else { jm = 7 + Math.floor((days - 186) / 30); jd = 1 + ((days - 186) % 30); }
    return { y: jy, m: jm, d: jd };
  }

  function jalaliDateDaysAgo(daysAgo) {
    var d = new Date(Date.now() - (Math.max(0, Number(daysAgo || 0)) * 86400000));
    var j = gregorianToJalaliJs(d.getFullYear(), d.getMonth() + 1, d.getDate());
    var pad2 = function (n) { return n < 10 ? ('0' + n) : String(n); };
    return toFa(String(j.y) + '/' + pad2(j.m) + '/' + pad2(j.d));
  }

  function renderMsgCleanupCalBody() {
    var pop = $('msgCleanupCalPop');
    if (!pop) return;
    var y = state.msgCleanupCalYear || 1405;
    var mo = state.msgCleanupCalMonth || 9;
    var sel = parseJalaliStr($('msgCleanupDate') ? $('msgCleanupDate').value : '');

    var mOpts = '';
    for (var mi = 1; mi <= 12; mi++) {
      mOpts += '<option value="' + mi + '"' + (mi === mo ? ' selected' : '') + '>' + JALALI_MONTH_NAMES[mi - 1] + '</option>';
    }
    var yOpts = '';
    for (var yi = 1410; yi >= 1400; yi--) {
      yOpts += '<option value="' + yi + '"' + (yi === y ? ' selected' : '') + '>' + toFa(yi) + '</option>';
    }
    var wkHtml = '';
    for (var w = 0; w < 7; w++) wkHtml += '<span>' + JALALI_WEEK_SHORT[w] + '</span>';

    var firstW = jalaliFirstWeekday(y, mo);
    var daysCnt = jalaliMonthLength(y, mo);
    var dHtml = '';
    for (var b = 0; b < firstW; b++) dHtml += '<span class="jpicker-day is-empty"></span>';
    for (var day = 1; day <= daysCnt; day++) {
      var isSel = sel && sel.y === y && sel.m === mo && sel.d === day;
      dHtml += '<button type="button" class="jpicker-day' + (isSel ? ' is-sel' : '') + '" onclick="Portal.pickMsgCleanupDate(' + y + ',' + mo + ',' + day + ')">' + toFa(day) + '</button>';
    }
    pop.innerHTML =
      '<div class="jpicker-hdr">' +
        '<button type="button" class="jpicker-nav" onclick="Portal.stepMsgCleanupCalMonth(-1)" title="ماه قبل">›</button>' +
        '<select class="jpicker-sel" onchange="Portal.setMsgCleanupCalMonth(this.value)">' + mOpts + '</select>' +
        '<select class="jpicker-sel" onchange="Portal.setMsgCleanupCalYear(this.value)">' + yOpts + '</select>' +
        '<button type="button" class="jpicker-nav" onclick="Portal.stepMsgCleanupCalMonth(1)" title="ماه بعد">‹</button>' +
      '</div>' +
      '<div class="jpicker-wk">' + wkHtml + '</div>' +
      '<div class="jpicker-days">' + dHtml + '</div>' +
      '<div class="jpicker-ftr">' +
        '<button type="button" class="btn btn-soft btn-sm" onclick="Portal.setMsgCleanupDaysPreset(0)">امروز</button>' +
        '<button type="button" class="btn btn-primary btn-sm" onclick="Portal.closeMsgCleanupCal()">بستن</button>' +
      '</div>';
  }

  function shortModuleTitle(title, forBottomBar) {
    var t = String(title || '').trim();
    if (!t) return 'سامانه';
    if (t.indexOf('شناختی') !== -1 || t.indexOf('ارزیابی') !== -1) {
      return forBottomBar ? 'ارزیابی' : 'ارزیابی شناختی';
    }
    if (t.indexOf('مطالعه') !== -1 || t.indexOf('برنامه‌ریزی') !== -1) {
      return forBottomBar ? 'مطالعه' : 'برنامه مطالعه';
    }
    var limit = forBottomBar ? 11 : 18;
    if (t.length <= limit) return t;
    var words = t.split(/[\s،,\-–]+/).filter(Boolean);
    if (forBottomBar) {
      return words[0].length <= 12 ? words[0] : (words[0].slice(0, 10) + '…');
    }
    var acc = words[0];
    for (var i = 1; i < words.length; i++) {
      if ((acc + ' ' + words[i]).length <= limit) acc += ' ' + words[i];
      else break;
    }
    return acc.length > limit ? (acc.slice(0, limit - 1) + '…') : acc;
  }

  function getModuleShortTitle(mod, forBottomBar) {
    if (!mod) return 'سامانه';
    var custom = String(mod.short_title || '').trim();
    if (custom) {
      if (forBottomBar && custom.length > 14) return shortModuleTitle(custom, true);
      return custom;
    }
    return shortModuleTitle(mod.title || mod.module_key || '', !!forBottomBar);
  }

  function getEndpointConfig() {
    try { localStorage.removeItem('sm_gh_supa_override_v1'); } catch (e) {}
    var cfg = window.SAMANE_CLOUD_CONFIG || {};
    var url = String(cfg.SUPABASE_URL || '').trim().replace(/\/rest\/v1\/?$/i, '').replace(/\/+$/, '');
    var key = String(cfg.SUPABASE_ANON_KEY || '').trim();
    var fn  = String(cfg.FUNCTION_NAME || 'vault-api').trim();
    var configured = Boolean(url && key && url.indexOf('YOUR-PROJECT-ID') === -1 && key.indexOf('YOUR-SUPABASE') === -1);
    return {
      configured: configured,
      supabaseUrl: url,
      anonKey: key,
      fnUrl: url ? (url + '/functions/v1/' + fn) : ''
    };
  }

  function generateNonce() {
    var chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    var out = '';
    if (window.crypto && typeof window.crypto.getRandomValues === 'function') {
      var buf = new Uint8Array(24);
      window.crypto.getRandomValues(buf);
      for (var i = 0; i < buf.length; i++) out += chars.charAt(buf[i] % chars.length);
      return out;
    }
    for (var j = 0; j < 24; j++) out += chars.charAt(Math.floor(Math.random() * chars.length));
    return out;
  }

  function purgeAllStoredSessionKeys() {
    try {
      sessionStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem(SESSION_ROLE_KEY);
      localStorage.removeItem(SESSION_KEY);
      localStorage.removeItem(SESSION_ROLE_KEY);
    } catch (e) {}
  }

  function loadStoredSession() {
    // Keep active RAM token (e.g., immediately after Admin/Master login or escalation)
    if (state.sessionToken) return;
    try {
      var savedRole = sessionStorage.getItem(SESSION_ROLE_KEY) || localStorage.getItem(SESSION_ROLE_KEY) || '';
      // STRICT SECURITY: NEVER restore an Admin/Master session from storage; purge any legacy admin tokens!
      if (savedRole !== 'student') {
        purgeAllStoredSessionKeys();
        state.sessionToken = '';
        return;
      }
      state.sessionToken = sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY) || '';
      if (state.sessionToken && !sessionStorage.getItem(SESSION_KEY)) {
        try {
          sessionStorage.setItem(SESSION_KEY, state.sessionToken);
          sessionStorage.setItem(SESSION_ROLE_KEY, 'student');
        } catch (e2) {}
      }
    } catch (e) { state.sessionToken = ''; }
  }

  function shouldRememberSession() {
    var mode = (state.securityPolicy && state.securityPolicy.session_storage_mode) || 'remember';
    return mode !== 'session_only';
  }

  function saveStoredSession(tok, roleHint) {
    state.sessionToken = tok || '';
    var effRole = roleHint || (state.user && state.user.role) || '';
    try {
      if (!tok) {
        purgeAllStoredSessionKeys();
        return;
      }
      // STRICT SECURITY: Admin / Master / Sub-Admin tokens live ONLY in RAM (never localStorage/sessionStorage!)
      if (effRole !== 'student') {
        purgeAllStoredSessionKeys();
        return;
      }
      sessionStorage.setItem(SESSION_KEY, tok);
      sessionStorage.setItem(SESSION_ROLE_KEY, 'student');
      if (shouldRememberSession()) {
        localStorage.setItem(SESSION_KEY, tok);
        localStorage.setItem(SESSION_ROLE_KEY, 'student');
      } else {
        localStorage.removeItem(SESSION_KEY);
        localStorage.removeItem(SESSION_ROLE_KEY);
      }
    } catch (e) {}
  }

  function revokeAdminOnPageUnload() {
    if (!state.sessionToken) return;
    if (!state.user || state.user.role !== 'admin') return;
    var tok = state.sessionToken;
    try {
      var ep = getEndpointConfig();
      if (!ep.configured || !ep.fnUrl) return;
      var targetUrl = ep.fnUrl + '?action=logout';
      var payload = JSON.stringify({ action: 'logout', reason: 'page_exit', _session_token: tok });
      if (typeof fetch === 'function') {
        var hdrs = { 'Content-Type': 'application/json', 'X-Session-Token': tok };
        if (ep.anonKey) {
          hdrs['apikey'] = ep.anonKey;
          hdrs['Authorization'] = 'Bearer ' + ep.anonKey;
        }
        fetch(targetUrl, { method: 'POST', headers: hdrs, body: payload, keepalive: true }).catch(function () {});
      }
    } catch (e) {}
  }

  function toFa(s) {
    if (s === null || s === undefined) return '';
    var fa = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'];
    return String(s).replace(/[0-9]/g, function (d) { return fa[Number(d)]; });
  }

  function toEn(s) {
    if (!s) return '';
    var fa = '۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩';
    var en = '01234567890123456789';
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var idx = fa.indexOf(s[i]);
      out += idx >= 0 ? en[idx] : s[i];
    }
    return out;
  }

  function escHtml(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\x22/g, '&quot;');
  }

  function colorBtnClass(theme) {
    var map = { indigo: 'btn-primary', emerald: 'btn-emerald', amber: 'btn-amber', rose: 'btn-rose', sky: 'btn-sky', purple: 'btn-purple' };
    return map[theme] || 'btn-primary';
  }

  var alertTimers = {};
  var inlineTimers = {};

  function clearAlertTimer(elId) {
    if (alertTimers[elId]) {
      clearTimeout(alertTimers[elId]);
      delete alertTimers[elId];
    }
  }

  function clearInlineTimer(elId) {
    if (inlineTimers[elId]) {
      clearTimeout(inlineTimers[elId]);
      delete inlineTimers[elId];
    }
  }

  var lastToastSig = '';
  var lastToastAt = 0;

  function showToast(msg, type, durationMs) {
    var stack = $('smToastStack');
    if (!stack || !msg) return;
    var t = type || 'info';
    var cleanMsg = String(msg).replace(/^[✓✅❌⚠️ℹ️\s]+/, '').trim() || String(msg);
    var sig = t + '|' + cleanMsg;
    var now = Date.now();
    if (sig === lastToastSig && (now - lastToastAt) < 1800) return;
    for (var ti = 0; ti < stack.children.length; ti++) {
      var ex = stack.children[ti];
      if (ex && !ex.classList.contains('is-leaving') && ex.getAttribute('data-toast-sig') === sig) return;
    }
    lastToastSig = sig;
    lastToastAt = now;

    var dur = (typeof durationMs === 'number') ? durationMs : (t === 'ok' ? 3600 : (t === 'info' ? 3000 : 5600));
    var ico = t === 'ok' ? '✅' : (t === 'err' ? '❌' : (t === 'info' ? 'ℹ️' : '⚠️'));
    var node = document.createElement('div');
    node.className = 'toast-item t-' + t;
    node.setAttribute('data-toast-sig', sig);
    node.innerHTML =
      '<span class="alert-body"><span class="sm-st-ico">' + ico + '</span><span>' + escHtml(cleanMsg) + '</span></span>' +
      '<button type="button" class="alert-close" title="بستن">✕</button>' +
      '<div class="toast-bar" style="animation-duration:' + dur + 'ms"></div>';
    var closeBtn = node.querySelector('.alert-close');
    var removed = false;
    function killToast() {
      if (removed) return;
      removed = true;
      node.classList.add('is-leaving');
      setTimeout(function () { if (node.parentNode) node.parentNode.removeChild(node); }, 270);
    }
    if (closeBtn) closeBtn.addEventListener('click', killToast);
    stack.appendChild(node);
    while (stack.children.length > 3) stack.removeChild(stack.firstChild);
    setTimeout(killToast, dur);
  }

  function hideAlert(elId) { showAlert(elId, ''); }

  function showAlert(elId, msg, type, customMs) {
    var el = $(elId);
    if (!el) return;
    clearAlertTimer(elId);
    if (!msg) {
      el.classList.add('hidden');
      el.classList.remove('is-fading');
      el.style.display = 'none';
      el.innerHTML = '';
      return;
    }
    var t = type || 'info';
    msg = String(msg).replace(/^[✓✅❌⚠️\s]+/, '').trim() || String(msg);
    el.style.display = '';
    el.className = 'alert alert-' + t;
    var ico = t === 'info'
      ? '<span class="sm-spin-ico"></span>'
      : (t === 'ok' ? '<span class="sm-st-ico">✅</span>' : (t === 'err' ? '<span class="sm-st-ico">❌</span>' : '<span class="sm-st-ico">⚠️</span>'));
    el.innerHTML =
      '<span class="alert-body">' + ico + '<span>' + escHtml(msg) + '</span></span>' +
      '<button type="button" class="alert-close" onclick="Portal.dismissAlert(\'' + escHtml(elId) + '\')" title="بستن">✕</button>';
    el.classList.remove('hidden', 'is-fading');

    var duration = (typeof customMs === 'number') ? customMs : (t === 'info' ? 0 : (t === 'ok' ? 3600 : 5800));
    if (elId !== 'authAlert' && t !== 'info') showToast(msg, t, duration || 3600);

    if (duration > 0) {
      alertTimers[elId] = setTimeout(function () {
        el.classList.add('is-fading');
        alertTimers[elId] = setTimeout(function () {
          el.classList.add('hidden');
          el.classList.remove('is-fading');
          el.style.display = 'none';
          el.innerHTML = '';
          delete alertTimers[elId];
        }, 280);
      }, duration);
    }
  }

  function setInlineStatus(elId, mode, msg, customMs) {
    var el = $(elId);
    if (!el) return;
    clearInlineTimer(elId);
    if (!mode || !msg) {
      el.className = 'inline-status hidden';
      el.style.display = 'none';
      el.innerHTML = '';
      return;
    }
    msg = String(msg).replace(/^[✓✅❌⚠️\s]+/, '').trim() || String(msg);
    el.style.display = '';
    if (mode === 'loading') {
      el.className = 'inline-status is-loading';
      el.innerHTML = '<span class="sm-spin-ico"></span><span>' + escHtml(msg) + '</span>';
    } else if (mode === 'ok') {
      el.className = 'inline-status is-ok';
      el.innerHTML = '<span class="sm-st-ico">✅</span><span>' + escHtml(msg) + '</span>';
    } else {
      el.className = 'inline-status is-err';
      el.innerHTML = '<span class="sm-st-ico">❌</span><span>' + escHtml(msg) + '</span>';
    }

    var duration = (typeof customMs === 'number') ? customMs : (mode === 'loading' ? 0 : (mode === 'ok' ? 3800 : 6000));
    if (duration > 0) {
      inlineTimers[elId] = setTimeout(function () {
        el.classList.add('is-fading');
        inlineTimers[elId] = setTimeout(function () {
          el.className = 'inline-status hidden';
          el.style.display = 'none';
          el.innerHTML = '';
          delete inlineTimers[elId];
        }, 280);
      }, duration);
    }
  }

  // Browser-side Gzip compression for large single-file HTML uploads (shrinks 2MB+ files to ~450KB!)
  function prepareUploadFilePayload(fileName, textStr) {
    if (typeof CompressionStream === 'function' && typeof TextEncoder === 'function' && textStr.length > 60000) {
      try {
        var bytes = new TextEncoder().encode(textStr);
        var cs = new CompressionStream('gzip');
        var writer = cs.writable.getWriter();
        writer.write(bytes);
        writer.close();
        return new Response(cs.readable).arrayBuffer().then(function (buf) {
          var arr = new Uint8Array(buf);
          var bin = '';
          var chunk = 0x8000;
          for (var i = 0; i < arr.length; i += chunk) {
            bin += String.fromCharCode.apply(null, arr.subarray(i, i + chunk));
          }
          return { file_name: fileName, file_content_gz_b64: btoa(bin) };
        }).catch(function () {
          return { file_name: fileName, file_content: textStr };
        });
      } catch (e) {}
    }
    return Promise.resolve({ file_name: fileName, file_content: textStr });
  }

  function isValidLogoDataUrl(s) {
    return typeof s === 'string' && /^data:image\/(png|jpeg|jpg|webp|gif|svg\+xml|x-icon|vnd\.microsoft\.icon)[;,]/i.test(s) && s.length <= 180000 && !/<script\b|javascript:/i.test(s);
  }

  function isExtractableRawLogoUrl(s) {
    return typeof s === 'string' && /^data:image\/(png|jpeg|jpg|webp|gif|svg\+xml|x-icon|vnd\.microsoft\.icon)[;,]/i.test(s) && s.length <= 2500000 && !/<script\b|javascript:/i.test(s);
  }

  function svgMarkupToDataUrlClient(svgStr) {
    var clean = String(svgStr || '').trim();
    if (!clean || clean.length < 30 || clean.length > 48000) return '';
    if (/<script\b|javascript:|\bon[a-z]+\s*=/i.test(clean)) return '';
    if (!/\bxmlns\s*=/i.test(clean)) {
      clean = clean.replace(/<svg\b/i, '<svg xmlns="http://www.w3.org/2000/svg"');
    }
    try {
      var b64 = btoa(unescape(encodeURIComponent(clean)));
      var url = 'data:image/svg+xml;base64,' + b64;
      return url.length <= 180000 ? url : '';
    } catch (e) {
      return '';
    }
  }

  function renderModuleGraphicHtml(mod) {
    if (mod && isValidLogoDataUrl(mod.logo_data_url)) {
      return '<img src="' + escHtml(mod.logo_data_url) + '" alt="' + escHtml(mod.title || 'لوگو') + '">';
    }
    return escHtml((mod && mod.icon) || '📦');
  }

  function renderModuleMiniHtml(mod) {
    if (mod && isValidLogoDataUrl(mod.logo_data_url)) {
      return '<img src="' + escHtml(mod.logo_data_url) + '" alt="" class="mod-mini-logo">';
    }
    return escHtml((mod && mod.icon) || '📦');
  }

  function compressModuleLogoDataUrl(dataUrl, cb) {
    if (!dataUrl || !/^data:image\//i.test(dataUrl)) { cb(''); return; }
    if (/^data:image\/svg\+xml/i.test(dataUrl)) {
      cb(isValidLogoDataUrl(dataUrl) ? dataUrl : '');
      return;
    }
    try {
      var img = new Image();
      img.onload = function () {
        try {
          var maxDim = 112;
          var ratio = Math.min(maxDim / img.width, maxDim / img.height, 1);
          var w = Math.max(1, Math.round(img.width * ratio));
          var h = Math.max(1, Math.round(img.height * ratio));
          var canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          var c2d = canvas.getContext('2d');
          c2d.clearRect(0, 0, w, h);
          c2d.drawImage(img, 0, 0, w, h);
          var out = canvas.toDataURL('image/png');
          if (out.length > 26000) out = canvas.toDataURL('image/jpeg', 0.86);
          cb(out.length <= 180000 ? out : '');
        } catch (err) {
          cb(isValidLogoDataUrl(dataUrl) ? dataUrl : '');
        }
      };
      img.onerror = function () { cb(isValidLogoDataUrl(dataUrl) ? dataUrl : ''); };
      img.src = dataUrl;
    } catch (e) {
      cb(isValidLogoDataUrl(dataUrl) ? dataUrl : '');
    }
  }

  function extractEmbeddedLogoClient(htmlText) {
    var html = String(htmlText || '');
    if (html.length < 80) return '';
    var imgTags = html.match(/<img\b[^>]*>/gi) || [];
    function getAttr(tag, name) {
      var re = new RegExp('\\b' + name + '\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')', 'i');
      var m = tag.match(re);
      return m ? String(m[1] || m[2] || '').trim() : '';
    }

    // Priority 1: Dedicated system logo / header avatar IDs
    var pIds = ['adminHeaderAvatarImg', 'headerStudentBrandLogoImg', 'studentHeaderLogoImg', 'hdrLogoImg', 'authLogoImg', 'bootLogoImg', 'appLogoImg', 'brandLogoImg', 'creatorPhotoAvatar', 'brandLogoPreviewImg', 'siteLogo', 'logoImg'];
    for (var p = 0; p < pIds.length; p++) {
      var target = pIds[p].toLowerCase();
      for (var i = 0; i < imgTags.length; i++) {
        if (getAttr(imgTags[i], 'id').toLowerCase() === target) {
          var s1 = getAttr(imgTags[i], 'src');
          if (isExtractableRawLogoUrl(s1)) return s1;
        }
      }
    }

    // Priority 2: <link rel="icon" / "apple-touch-icon" href="data:image/..."> (including SVG comma-encoded!)
    var linkTags = html.match(/<link\b[^>]*>/gi) || [];
    for (var l = 0; l < linkTags.length; l++) {
      if (/icon/i.test(getAttr(linkTags[l], 'rel'))) {
        var lh = getAttr(linkTags[l], 'href');
        if (isExtractableRawLogoUrl(lh)) return lh;
      }
    }

    // Priority 3: Any <img> whose id, class, or alt mentions logo / brand / avatar / لوگو
    for (var j = 0; j < imgTags.length; j++) {
      var idAlt = getAttr(imgTags[j], 'id') + ' ' + getAttr(imgTags[j], 'class') + ' ' + getAttr(imgTags[j], 'alt');
      if (/logo|brand|emblem|avatar|لوگو|آرم|نشان/i.test(idAlt)) {
        var s2 = getAttr(imgTags[j], 'src');
        if (isExtractableRawLogoUrl(s2)) return s2;
      }
    }

    // Priority 4: Inline <svg> inside a logo/brand container or header!
    var svgWrapRe = /<(?:div|span|a|header|figure)[^>]+(?:id|class)\s*=\s*["'][^"']*(?:logo|brand|app-icon|hdr-icon|site-icon|emblem|avatar)[^"']*["'][^>]*>[\s\S]{0,600}?(<svg\b[\s\S]*?<\/svg>)/gi;
    var wm = svgWrapRe.exec(html);
    if (wm && wm[1]) {
      var svgUrl1 = svgMarkupToDataUrlClient(wm[1]);
      if (svgUrl1) return svgUrl1;
    }
    var svgDirectRe = /<svg\b[^>]*(?:id|class)\s*=\s*["'][^"']*(?:logo|brand|emblem|app-icon)[^"']*["'][^>]*>[\s\S]*?<\/svg>/i;
    var dm = html.match(svgDirectRe);
    if (dm && dm[0]) {
      var svgUrl2 = svgMarkupToDataUrlClient(dm[0]);
      if (svgUrl2) return svgUrl2;
    }
    var hdrMatch = html.match(/<header\b[^>]*>([\s\S]{0,6000}?)<\/header>/i);
    if (hdrMatch && hdrMatch[1]) {
      var hdrSvgs = hdrMatch[1].match(/<svg\b[\s\S]*?<\/svg>/gi) || [];
      for (var hs = 0; hs < hdrSvgs.length; hs++) {
        var sv = hdrSvgs[hs];
        var wAttr = getAttr(sv, 'width');
        if (wAttr && /^\d+$/.test(wAttr) && Number(wAttr) < 18) continue;
        var svgUrl3 = svgMarkupToDataUrlClient(sv);
        if (svgUrl3) return svgUrl3;
      }
    }

    // Priority 5: Embedded JS logo constant (e.g. DEFAULT_LOGO = 'data:image/...')
    var jsLogoRe = /(?:logo|brandLogo|appLogo|iconDataUrl|logoDataUrl|DEFAULT_LOGO|favicon)\s*[:=]\s*["'](data:image\/[^"']{40,})["']/i;
    var jm = html.match(jsLogoRe);
    if (jm && jm[1] && isExtractableRawLogoUrl(jm[1])) return jm[1];

    // Priority 6: First embedded data:image <img>
    for (var k = 0; k < imgTags.length; k++) {
      var s3 = getAttr(imgTags[k], 'src');
      if (isExtractableRawLogoUrl(s3) && s3.length > 180) return s3;
    }

    // Priority 7: CSS background-image url(data:image/...) inside a logo/brand rule
    var cssLogoRe = /(?:logo|brand|avatar)[^{]{0,80}\{[^}]*url\(\s*["']?(data:image\/[^"')]{40,})["']?\s*\)/i;
    var cm = html.match(cssLogoRe);
    if (cm && cm[1] && isExtractableRawLogoUrl(cm[1])) return cm[1];

    return '';
  }

  function extractEmbeddedEmojiIconClient(htmlText) {
    var html = String(htmlText || '');
    var zones = [];
    var m1 = html.match(/<(?:div|span|a)[^>]+(?:id|class)\s*=\s*["'][^"']*(?:logo|brand|app-icon|hdr-icon|avatar)[^"']*["'][^>]*>([\s\S]{0,180}?)<\/(?:div|span|a)>/i);
    if (m1 && m1[1]) zones.push(m1[1].replace(/<[^>]+>/g, ' ').trim());
    var m2 = html.match(/<h1[^>]*>([\s\S]{0,160}?)<\/h1>/i);
    if (m2 && m2[1]) zones.push(m2[1].replace(/<[^>]+>/g, ' ').trim());
    var m3 = html.match(/<title[^>]*>([\s\S]{0,120}?)<\/title>/i);
    if (m3 && m3[1]) zones.push(m3[1].trim());
    var emojiRe = /[\uD83C-\uDBFF][\uDC00-\uDFFF][\uFE0E\uFE0F]?|[\u2600-\u27BF][\uFE0E\uFE0F]?/;
    for (var i = 0; i < zones.length; i++) {
      var em = zones[i].match(emojiRe);
      if (em && em[0]) return em[0];
    }
    return '';
  }

  // Smart HTML Metadata Extractor (auto-fills Persian title, subtitle, English key, version, icon, color & admin hide list)
  function transliterateFaWordToEn(word) {
    var s = String(word || '')
      .replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/ة/g, 'ه')
      .replace(/[\u200c\u064b-\u065f]/g, '').trim();
    var map = {
      'آ': 'a', 'ا': 'a', 'أ': 'a', 'إ': 'e', 'ب': 'b', 'پ': 'p', 'ت': 't', 'ث': 's',
      'ج': 'j', 'چ': 'ch', 'ح': 'h', 'خ': 'kh', 'د': 'd', 'ذ': 'z', 'ر': 'r', 'ز': 'z',
      'ژ': 'zh', 'س': 's', 'ش': 'sh', 'ص': 's', 'ض': 'z', 'ط': 't', 'ظ': 'z', 'ع': 'a',
      'غ': 'gh', 'ف': 'f', 'ق': 'gh', 'ک': 'k', 'گ': 'g', 'ل': 'l', 'م': 'm', 'ن': 'n',
      'و': 'o', 'ه': 'h', 'ی': 'i', 'ئ': 'i', 'ء': ''
    };
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (/[a-zA-Z0-9]/.test(ch)) out += ch.toLowerCase();
      else if (Object.prototype.hasOwnProperty.call(map, ch)) out += map[ch];
    }
    return out.replace(/[^a-z0-9]/g, '').slice(0, 14);
  }

  function extractCleanEnglishSlug(rawStr) {
    var s = toEn(String(rawStr || '')).replace(/\.[^.]+$/, '');
    var rawTokens = s.match(/[a-zA-Z][a-zA-Z0-9]*/g) || [];
    var noise = {
      open: 1, source: 1, opensource: 1, portable: 1, editable: 1, sourceeditable: 1,
      final: 1, fixed: 1, fix: 1, new: 1, backup: 1, copy: 1, html: 1, htm: 1,
      smvault: 1, app: 1, system: 1, sys: 1, web: 1, site: 1, portal: 1, hub: 1,
      panel: 1, version: 1, ver: 1, build: 1, release: 1, stable: 1, full: 1,
      complete: 1, smart: 1, samane: 1, gh: 1, github: 1, supabase: 1, iran: 1,
      php: 1, fa: 1, rtl: 1, ui: 1, ux: 1, mod: 1, module: 1, file: 1, test: 1, demo: 1
    };
    var clean = [];
    for (var i = 0; i < rawTokens.length; i++) {
      var tk = rawTokens[i].toLowerCase();
      if (/^v[0-9]+$/.test(tk) || /^[0-9]+$/.test(tk)) continue;
      tk = tk.replace(/v[0-9]{2,}$/i, '').replace(/[0-9]{3,}$/, '');
      if (tk.length < 3 || noise[tk]) continue;
      if (clean.indexOf(tk) === -1) clean.push(tk);
      if (clean.length >= 2) break;
    }
    return clean.join('_').slice(0, 20).replace(/^_+|_+$/g, '');
  }

  function ensureUniqueModuleKey(baseKey) {
    var clean = String(baseKey || '').toLowerCase().replace(/[^a-z0-9_-]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 24);
    if (clean.length < 2 || !/^[a-z]/.test(clean)) clean = 'mod_' + (clean || String(Date.now()).slice(-4));
    var existing = {};
    for (var i = 0; i < (state.modules || []).length; i++) {
      existing[state.modules[i].module_key] = true;
    }
    var finalKey = clean;
    var suffix = 2;
    while (existing[finalKey]) {
      finalKey = clean.slice(0, 20) + '_' + suffix;
      suffix++;
    }
    return finalKey;
  }

  function suggestSmartModuleIdentity(titleRaw, fileNameRaw) {
    var title = String(titleRaw || '').trim();
    var fn = String(fileNameRaw || '').trim();
    var normFa = title
      .replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/ة/g, 'ه')
      .replace(/[\u200c\-–—_.,،:()\[\]{}«»]+/g, ' ')
      .replace(/\s+/g, ' ').trim();

    var out = { key: '', icon: '', color: '' };

    // 1. Check explicit concise English brand name in title (e.g., "(FitPro)", "ChessMaster")
    var enFromTitle = extractCleanEnglishSlug(title);
    var enFromFile  = extractCleanEnglishSlug(fn);

    // 2. Semantic Persian -> concise English dictionary (phrases first, then core nouns)
    var dict = [
      { re: /فیت\s*پرو/,                     en: 'fitpro',      icon: '🏋️', color: 'emerald' },
      { re: /روانشناسی/,                     en: 'psychology',  icon: '🧭', color: 'purple' },
      { re: /هدایت\s*تحصیلی/,                en: 'guidance',    icon: '🧭', color: 'purple' },
      { re: /ارزیابی\s*شناختی|شناختی|ارزیابی/, en: 'assessment',  icon: '🧠', color: 'indigo' },
      { re: /تربیتی|رفتاری/,                 en: 'tarbiati',    icon: '🌱', color: 'indigo' },
      { re: /مطالعاتی|برنامه\s*مطالعه|مطالعه/, en: 'study_plan',  icon: '📅', color: 'emerald' },
      { re: /آزمون\s*ساز|آزمون|امتحان|کوئیز/, en: 'exam',        icon: '📝', color: 'sky' },
      { re: /جلسه\s*ساز|جلسات|جلسه|نوبت\s*دهی/, en: 'meeting',    icon: '🤝', color: 'amber' },
      { re: /حضور\s*و\s*غیاب|حضور|غیاب/,     en: 'attendance',  icon: '📋', color: 'sky' },
      { re: /شطرنج/,                         en: 'chess',       icon: '♟️', color: 'indigo' },
      { re: /بدنسازی|تناسب\s*اندام|باشگاه|ورزشی|ورزش/, en: 'fitness', icon: '💪', color: 'emerald' },
      { re: /تغذیه|رژیم|کالری/,              en: 'nutrition',   icon: '🥗', color: 'emerald' },
      { re: /فوتبال/,                        en: 'football',    icon: '⚽', color: 'emerald' },
      { re: /مشاوره|مشاور/,                  en: 'counseling',  icon: '💬', color: 'purple' },
      { re: /کارنامه|نمرات|نمره/,            en: 'grades',      icon: '📊', color: 'indigo' },
      { re: /کتابخانه|کتاب|جزوه/,            en: 'library',     icon: '📚', color: 'amber' },
      { re: /تکلیف|تکالیف/,                  en: 'homework',    icon: '✍️', color: 'sky' },
      { re: /حسابداری|مالی|بودجه|فاکتور/,    en: 'finance',     icon: '💰', color: 'emerald' },
      { re: /فروشگاه|فروش|انبار|سفارش/,      en: 'shop',        icon: '🛒', color: 'amber' },
      { re: /عطر|ادکلن|اسانس/,               en: 'perfume',     icon: '🧴', color: 'purple' },
      { re: /کافه|قهوه/,                     en: 'cafe',        icon: '☕', color: 'amber' },
      { re: /تقویم|یادآور|وظایف|کارها/,      en: 'tasks',       icon: '✅', color: 'emerald' },
      { re: /پزشکی|سلامت|درمان|بهداشت/,      en: 'health',      icon: '🩺', color: 'rose' },
      { re: /نظرسنجی|پرسشنامه|فرم\s*ساز/,    en: 'survey',      icon: '📄', color: 'indigo' },
      { re: /قرعه\s*کشی|مسابقه/,             en: 'contest',     icon: '🏆', color: 'amber' },
      { re: /گزارش|آمار|تحلیل|داشبورد/,      en: 'analytics',   icon: '📈', color: 'indigo' },
      { re: /پرونده|بایگانی|اسناد/,           en: 'archive',     icon: '🗂️', color: 'indigo' },
      { re: /پیام|گفتگو|ارتباط/,             en: 'messages',    icon: '💬', color: 'sky' },
      { re: /اخبار|اطلاعیه/,                 en: 'news',        icon: '📰', color: 'sky' },
      { re: /تایمر|پومودورو|کرنومتر/,        en: 'timer',       icon: '⏱️', color: 'amber' },
      { re: /ماشین\s*حساب|محاسبه/,           en: 'calc',        icon: '🧮', color: 'sky' },
      { re: /مترجم|ترجمه|لغت|زبان/,          en: 'translate',   icon: '🌐', color: 'sky' },
      { re: /موسیقی|آهنگ/,                   en: 'music',       icon: '🎵', color: 'purple' },
      { re: /طراحی|گرافیک|پوستر/,            en: 'design',      icon: '🎨', color: 'rose' },
      { re: /ریاضی|حسابان|گسسته/,            en: 'math',        icon: '📐', color: 'indigo' },
      { re: /فیزیک/,                         en: 'physics',     icon: '⚛️', color: 'sky' },
      { re: /شیمی/,                          en: 'chemistry',   icon: '🧪', color: 'emerald' },
      { re: /زیست/,                          en: 'biology',     icon: '🧬', color: 'emerald' },
      { re: /ادبیات|فارسی/,                  en: 'persian',     icon: '📖', color: 'amber' },
      { re: /عربی/,                          en: 'arabic',      icon: '📖', color: 'emerald' },
      { re: /جامعه\s*شناسی|اجتماعی/,         en: 'sociology',   icon: '🌍', color: 'purple' },
      { re: /بازی|سرگرمی/,                   en: 'game',        icon: '🎮', color: 'purple' },
      { re: /کلاس|آموزش/,                    en: 'edu',         icon: '🎓', color: 'indigo' },
      { re: /والدین|اولیا/,                  en: 'parents',     icon: '👪', color: 'emerald' },
      { re: /معلم|دبیر|استاد/,               en: 'teachers',    icon: '🏫', color: 'indigo' }
    ];

    var matchedParts = [];
    for (var d = 0; d < dict.length; d++) {
      if (dict[d].re.test(normFa)) {
        if (!out.icon) { out.icon = dict[d].icon; out.color = dict[d].color; }
        if (matchedParts.indexOf(dict[d].en) === -1) matchedParts.push(dict[d].en);
        if (matchedParts.length >= 2) break;
      }
    }

    // Decide best concise English key:
    // - If title explicitly includes a clean English brand (e.g., FitPro, ExamPro) -> prefer it!
    // - Else if filename has a clean English brand (not just v9653/html) -> prefer it if it matches or is brand-like!
    // - Else use semantic Persian->English translation (1 concise word, or 2 short words <= 18 chars)
    // - Else transliterate the meaningful Persian words (Finglish) cleanly!
    var baseKey = '';
    if (enFromTitle && enFromTitle.length >= 3) {
      baseKey = enFromTitle;
    } else if (enFromFile && enFromFile.length >= 3) {
      baseKey = enFromFile;
    } else if (matchedParts.length > 0) {
      if (matchedParts.length >= 2 && (matchedParts[0].length + matchedParts[1].length + 1) <= 18 && matchedParts[0].indexOf('_') === -1 && matchedParts[1].indexOf('_') === -1) {
        baseKey = matchedParts[0] + '_' + matchedParts[1];
      } else {
        baseKey = matchedParts[0];
      }
    } else if (normFa) {
      var stopFa = {
        'سامانه': 1, 'سیستم': 1, 'برنامه': 1, 'نرم': 1, 'افزار': 1, 'اپلیکیشن': 1,
        'پلتفرم': 1, 'هوشمند': 1, 'جامع': 1, 'پیشرفته': 1, 'تخصصی': 1, 'حرفه': 1,
        'ای': 1, 'کامل': 1, 'آنلاین': 1, 'وب': 1, 'مدیریت': 1, 'مرکز': 1, 'آکادمی': 1,
        'بخش': 1, 'دبیرستان': 1, 'مدرسه': 1, 'پسرانه': 1, 'دخترانه': 1, 'دوره': 1,
        'اول': 1, 'دوم': 1, 'جدید': 1, 'نسخه': 1, 'ویژه': 1, 'و': 1, 'در': 1, 'به': 1, 'از': 1, 'با': 1, 'برای': 1
      };
      var words = normFa.split(' ');
      var trParts = [];
      for (var w = 0; w < words.length; w++) {
        var wd = words[w];
        if (!wd || wd.length < 2 || stopFa[wd] || /^[0-9۰-۹]+$/.test(wd)) continue;
        var lat = transliterateFaWordToEn(wd);
        if (lat && lat.length >= 2) {
          trParts.push(lat);
          if (trParts.length >= 2) break;
        }
      }
      baseKey = trParts.join('_').slice(0, 20);
    }

    if (!baseKey || baseKey.length < 2) {
      baseKey = 'sys_' + String(Date.now()).slice(-4);
    }
    out.key = ensureUniqueModuleKey(baseKey);
    return out;
  }


  function extractModuleMetaFromHtml(fileName, htmlText) {
    var txt = String(htmlText || '');
    var fn = String(fileName || '');
    var isSmVault = /\.smvault$/i.test(fn);

    var res = {
      valid: true,
      error: '',
      title: '',
      subtitle: '',
      module_key: '',
      version: '',
      icon: '📦',
      logo_data_url: '',
      color_theme: 'indigo',
      has_admin_view: true,
      hide_for_student: [],
      checks: { hasStudent: false, hasAdmin: false, hasTheme: false, sizeKb: Math.round(txt.length / 1024) }
    };

    if (isSmVault) {
      try {
        var env = JSON.parse(txt);
        res.module_key = String(env.module_key || 'module_pkg');
        res.version = String(env.version || '');
        res.version_source = 'smvault';
        res.title = String(env.notes || env.module_key || 'بسته سامانه');
        res.subtitle = 'بسته رمزنگاری‌شده آماده نصب در گاوصندوق';
        return res;
      } catch (e) {
        res.valid = false;
        res.error = 'فایل .smvault انتخاب‌شده معتبر نیست.';
        return res;
      }
    }

    if (txt.length < 200 || !/<html|<!doctype/i.test(txt)) {
      res.valid = false;
      res.error = 'فایل انتخاب‌شده یک فایل HTML معتبر نیست.';
      return res;
    }
    if (txt.indexOf('id="APP_CORE_VAULT"') !== -1 && txt.indexOf('id="studentPanelView"') === -1) {
      res.valid = false;
      res.error = 'این فایل نسخه قفل‌شده پرتابل (Portable) است. لطفاً فایل نسخه کدباز (OpenSource / Source_Editable) را انتخاب کنید.';
      return res;
    }

    var stripTags = function (s) {
      return String(s || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
    };
    var cleanTitle = function (s) {
      return stripTags(s)
        .replace(/^سورس\s*باز\s+/i, '')
        .replace(/\s*[—\-–]\s*نسخه.*$/i, '')
        .replace(/\s*\(نسخه[^)]*\)/g, '')
        .replace(/\s+/g, ' ')
        .trim();
    };

    // Strip <script> and <style> before reading HTML headings/titles so JS template literals like ${escHtml(...)} are NEVER mistaken for titles!
    var htmlNoScript = txt
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ');
    var isCleanReadableText = function (raw) {
      var t = cleanTitle(raw);
      return t.length >= 2 && !/\$\{|\{\{|escHtml\s*\(|toFaDigits\s*\(|function\s*\(/i.test(t);
    };

    // 1. Extract Persian Title (prefer dedicated student H1, then clean visible H1, then <title>)
    var titleCandidates = [
      (htmlNoScript.match(/<h1[^>]*id=["'](?:headerStudentTitleText|studentHeaderMainTitle)["'][^>]*>([\s\S]*?)<\/h1>/i) || ['', ''])[1],
      (htmlNoScript.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || ['', ''])[1],
      (htmlNoScript.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || ['', ''])[1]
    ];
    for (var tc = 0; tc < titleCandidates.length; tc++) {
      if (isCleanReadableText(titleCandidates[tc])) {
        res.title = cleanTitle(titleCandidates[tc]).slice(0, 80);
        break;
      }
    }
    if (!res.title) {
      res.title = fn.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').replace(/\bv[0-9]+\b/gi, '').replace(/\s+/g, ' ').trim().slice(0, 60) || 'سامانه جدید';
    }

    // 2. Extract Exact Version (Priority: clean filename v[lines/ver] -> exact HTML line count; NEVER stale <title> or fake v1.0!)
    var actualLines = txt ? txt.replace(/\r\n?/g, '\n').split('\n').length : 0;
    res.actual_lines = actualLines;
    var fnNoExtVer = fn.replace(/\.[^.]+$/, '');
    var vFromFnClean = fnNoExtVer.match(/(?:^|[\s_\-.])v([0-9]+(?:\.[0-9]+)*)(?:$|[\s_\-.])/i);
    if (vFromFnClean && vFromFnClean[1]) {
      res.version = 'v' + vFromFnClean[1];
      res.version_source = 'filename';
    } else if (actualLines > 0) {
      res.version = 'v' + String(actualLines);
      res.version_source = 'lines';
    } else {
      res.version = '';
      res.version_source = 'none';
    }

    // 3. Extract Short Description / Subtitle (also using script-stripped HTML)
    var metaDesc = htmlNoScript.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i);
    var heroP = htmlNoScript.match(/data-cms-key=["']stu_heroDesc["'][^>]*>([\s\S]*?)<\/p>/i) ||
                htmlNoScript.match(/id=["']studentJourneyHeading["'][^>]*>([\s\S]*?)<\/h2>/i) ||
                htmlNoScript.match(/<h2[^>]*>([\s\S]*?)<\/h2>/i);
    if (metaDesc && metaDesc[1] && isCleanReadableText(metaDesc[1])) {
      res.subtitle = stripTags(metaDesc[1]).slice(0, 130);
    } else if (res.title.indexOf('شناختی') !== -1 || res.title.indexOf('ارزیابی') !== -1) {
      res.subtitle = 'تکمیل پرونده کاربری، ارزیابی شناختی–تربیتی و دریافت کارنامه تحلیلی';
    } else if (res.title.indexOf('مطالعه') !== -1 || res.title.indexOf('مطالعاتی') !== -1 || res.title.indexOf('برنامه‌ریزی') !== -1) {
      res.subtitle = 'طراحی هوشمند برنامه مطالعه هفتگی، ثبت گزارش مطالعه و پایش پیشرفت درسی';
    } else if (res.title.indexOf('جلسه') !== -1) {
      res.subtitle = 'طراحی و چاپ حرفه‌ای جدول زمان‌بندی جلسات، نوبت‌دهی و فرم‌های رسمی';
    } else if (res.title.indexOf('روانشناسی') !== -1 || res.title.indexOf('هدایت') !== -1) {
      res.subtitle = 'آزمون‌های روانشناسی، هدایت تحصیلی و تحلیل کارنامه شخصیتی';
    } else if (res.title.indexOf('شطرنج') !== -1) {
      res.subtitle = 'بازی هوشمند شطرنج سه‌بعدی و دو‌بعدی، آموزش و رقابت';
    } else if (/fitpro|فیت/i.test(res.title)) {
      res.subtitle = 'مدیریت برنامه تمرینی، تغذیه و پایش پیشرفت ورزشکاران';
    } else if (heroP && heroP[1] && isCleanReadableText(heroP[1])) {
      var subTxt = stripTags(heroP[1]);
      res.subtitle = subTxt.length > 120 ? (subTxt.slice(0, 117) + '...') : subTxt;
    } else {
      res.subtitle = 'بخش آموزشی متصل به سامانه جامع';
    }

    // 4. Smart Concise Meaningful English Key + Icon + Color Theme
    var sug = suggestSmartModuleIdentity(res.title, fn);
    res.module_key = sug.key;
    if (sug.icon) res.icon = sug.icon;
    if (sug.color) res.color_theme = sug.color;

    // 4b. Auto-extract real embedded logo image from inside the HTML system!
    res.logo_data_url = extractEmbeddedLogoClient(txt);
    if (res.icon === '📦') {
      var detEmoji = extractEmbeddedEmojiIconClient(txt);
      if (detEmoji) res.icon = detEmoji;
    }

    // 5. Auto-detect internal student/admin/theme capabilities & admin elements to hide for students
    res.checks.hasStudent = /id\s*=\s*["'](?:studentPanelView|userView|athletePanelView|appShell)["']/i.test(txt);
    res.checks.hasAdmin = /id\s*=\s*["'](?:adminPanelView|adminView|coachPanelView|adminModal)["']/i.test(txt);
    res.checks.hasTheme = /(?:function\s+(?:setDisplayThemeMode|setMode|setDisplayMode|applyDisplayModePreset)|setJalasehUiTheme)\b/.test(txt);
    res.has_admin_view = true;

    var candidateHideIds = ['btnSwitchAdmin', 'btnPanelModeToggle', 'headerModeSwitcher', 'adminPanelView', 'portableControlBar', 'adminLoginModal', 'adminPasswordModal', 'btnPanelToggle', 'adminView', 'btnRoleToggleSingle', 'headerRoleSwitchWrap', 'coachPanelView', 'btnAdminPanel', 'adminModal'];
    for (var h = 0; h < candidateHideIds.length; h++) {
      if (txt.indexOf('id="' + candidateHideIds[h] + '"') !== -1 || txt.indexOf("id='" + candidateHideIds[h] + "'") !== -1) {
        res.hide_for_student.push(candidateHideIds[h]);
      }
    }

    return res;
  }


  function vaultCall(action, payload, opts) {
    var ep = getEndpointConfig();
    if (!ep.configured) return Promise.reject(new Error('NOT_CONFIGURED'));
    var bodyObj = extendObj({ action: action }, payload || {});
    var targetUrl = ep.fnUrl + '?action=' + encodeURIComponent(action);
    var bodyStr = JSON.stringify(bodyObj);
    var t0 = Date.now();

    if (typeof window.fetch === 'function') {
      var headers = {
        'Content-Type': 'application/json',
        'apikey': ep.anonKey,
        'Authorization': 'Bearer ' + ep.anonKey
      };
      if (state.sessionToken) headers['X-Session-Token'] = state.sessionToken;
      var fetchOpts = { method: 'POST', headers: headers, body: bodyStr };
      if (opts && opts.keepalive) fetchOpts.keepalive = true;
      return fetch(targetUrl, fetchOpts).then(function (r) {
        return r.text().then(function (rawText) {
          var data = null;
          if (rawText) {
            try { data = JSON.parse(rawText); } catch (parseErr) { data = null; }
          }
          if (!data || typeof data !== 'object') {
            return { ok: false, status: r.status, error: 'پاسخ نامعتبر از سرور دریافت شد (کد ' + r.status + '). لطفاً لحظاتی دیگر تلاش کنید.' };
          }
          return data;
        });
      }).then(function (data) {
        state.lastLatencyMs = Math.max(1, Date.now() - t0);
        if (data && data.session_expired && state.user) {
          forceLocalSessionKick(data.error || 'نشست شما به پایان رسید. لطفاً مجدداً وارد شوید.');
        }
        return data;
      });
    }

    return new Promise(function (resolve, reject) {
      var xhr = new XMLHttpRequest();
      xhr.open('POST', targetUrl, true);
      xhr.setRequestHeader('Content-Type', 'application/json');
      xhr.setRequestHeader('apikey', ep.anonKey);
      xhr.setRequestHeader('Authorization', 'Bearer ' + ep.anonKey);
      if (state.sessionToken) xhr.setRequestHeader('X-Session-Token', state.sessionToken);
      xhr.onload = function () {
        state.lastLatencyMs = Math.max(1, Date.now() - t0);
        var data = null;
        if (xhr.responseText) {
          try { data = JSON.parse(xhr.responseText); } catch (err) { data = null; }
        }
        if (!data || typeof data !== 'object') {
          resolve({ ok: false, status: xhr.status, error: 'پاسخ نامعتبر از سرور دریافت شد (کد ' + xhr.status + '). لطفاً لحظاتی دیگر تلاش کنید.' });
          return;
        }
        if (data.session_expired && state.user) {
          forceLocalSessionKick(data.error || 'نشست شما به پایان رسید. لطفاً مجدداً وارد شوید.');
        }
        resolve(data);
      };
      xhr.onerror = function () { reject(new Error('NETWORK_ERROR')); };
      xhr.send(bodyStr);
    });
  }

  // =================================================================
  // AUTO-SAVE UI & CLOUD SPACE SYNC
  // =================================================================

  var PENDING_MOD_SYNC_KEY = 'sm_mod_pending_sync_v1';

  function savePendingModSyncLocal(payload) {
    if (!payload || !payload.module_key || !state.user) return;
    try {
      var raw = localStorage.getItem(PENDING_MOD_SYNC_KEY);
      var map = raw ? JSON.parse(raw) : {};
      if (!map || typeof map !== 'object') map = {};
      var slotKey = String(state.user.id || 0) + ':' + (payload.as_admin ? 'adm' : 'usr') + ':' + String(payload.module_key);
      map[slotKey] = {
        user_id: Number(state.user.id || 0),
        payload: payload,
        queued_at: Date.now()
      };
      var str = JSON.stringify(map);
      if (str.length < 3500000) localStorage.setItem(PENDING_MOD_SYNC_KEY, str);
    } catch (e) {}
  }

  function clearPendingModSyncLocal(moduleKey, asAdmin) {
    if (!moduleKey || !state.user) return;
    try {
      var raw = localStorage.getItem(PENDING_MOD_SYNC_KEY);
      if (!raw) return;
      var map = JSON.parse(raw);
      if (!map || typeof map !== 'object') return;
      var slotKey = String(state.user.id || 0) + ':' + (asAdmin ? 'adm' : 'usr') + ':' + String(moduleKey);
      if (Object.prototype.hasOwnProperty.call(map, slotKey)) {
        delete map[slotKey];
        if (Object.keys(map).length) localStorage.setItem(PENDING_MOD_SYNC_KEY, JSON.stringify(map));
        else localStorage.removeItem(PENDING_MOD_SYNC_KEY);
      }
    } catch (e) {}
  }

  function sendModuleSyncPayload(payload, useKeepalive, attempt) {
    if (!payload || !payload.module_key || !state.user) return;
    if (isSpecificStudentPreview() || payload.read_only) return;
    var tryNo = Number(attempt || 0);
    savePendingModSyncLocal(payload);
    vaultCall('module_sync_save', payload, useKeepalive ? { keepalive: true } : null).then(function (res) {
      if (res && res.ok) {
        clearPendingModSyncLocal(payload.module_key, !!payload.as_admin);
        if (state.manualModuleSyncRequested) {
          state.manualModuleSyncRequested = false;
          showToast('✓ تمام اطلاعات سامانه با موفقیت ذخیره شد.', 'ok', 2200);
        }
      } else {
        if (tryNo < 2 && !useKeepalive) {
          setTimeout(function () { sendModuleSyncPayload(payload, false, tryNo + 1); }, tryNo === 0 ? 1500 : 3500);
        } else if (state.manualModuleSyncRequested) {
          state.manualModuleSyncRequested = false;
          showToast((res && res.error) || 'خطا در ذخیره اطلاعات سامانه', 'err', 3000);
        }
      }
    }).catch(function () {
      if (tryNo < 2 && !useKeepalive) {
        setTimeout(function () { sendModuleSyncPayload(payload, false, tryNo + 1); }, tryNo === 0 ? 1500 : 3500);
      } else if (state.manualModuleSyncRequested) {
        state.manualModuleSyncRequested = false;
        showToast('ارتباط قطع بود؛ اطلاعات موقتاً روی دستگاه ذخیره شد و با وصل اینترنت همگام می‌شود.', 'warn', 3600);
      }
    });
  }

  function replayPendingModSyncs() {
    if (!state.user || !state.sessionToken) return;
    try {
      var raw = localStorage.getItem(PENDING_MOD_SYNC_KEY);
      if (!raw) return;
      var map = JSON.parse(raw);
      if (!map || typeof map !== 'object') return;
      var keys = Object.keys(map);
      for (var i = 0; i < keys.length; i++) {
        var entry = map[keys[i]];
        if (!entry || !entry.payload) continue;
        if (Number(entry.user_id || 0) !== Number(state.user.id || 0)) continue;
        sendModuleSyncPayload(entry.payload, false, 1);
      }
    } catch (e) {}
  }

  function flushOpenModuleSync(forceEvenIfClean, useKeepalive) {
    if (!state.currentModule || !state.user || isSpecificStudentPreview()) return;
    var frame = $('moduleIframe');
    if (!frame || !frame.contentWindow) return;
    try {
      var bridge = frame.contentWindow.SMCloudBridge;
      if (bridge && typeof bridge.getPendingPayload === 'function') {
        var env = bridge.getPendingPayload(!!forceEvenIfClean);
        if (env) {
          sendModuleSyncPayload(env, !!useKeepalive, 0);
          return;
        }
      }
    } catch (e) {}
    if (forceEvenIfClean) {
      try {
        frame.contentWindow.postMessage({ source: 'SM_PORTAL', nonce: state.currentBridgeNonce, type: 'force_sync' }, '*');
      } catch (e2) {}
    }
  }

  function syncAutoSaveUi() {
    var on = state.autoSaveEnabled !== false;
    if ($('chkAutoSaveDash')) $('chkAutoSaveDash').checked = on;
    if ($('chkAutoSaveHub')) $('chkAutoSaveHub').checked = on;

    var badge = $('cloudAutoSaveBadge');
    if (badge) {
      badge.className = on ? 'pill pill-green' : 'pill pill-amber';
      badge.textContent = on ? '✓ ذخیره خودکار فعال' : '✋ ذخیره دستی';
    }
    var hint = $('apAutoSaveHint');
    if (hint) {
      hint.textContent = on
        ? 'ذخیره خودکار فعال است: هر تغییری پس از ۱ ثانیه به‌صورت خودکار در فضای ابری ذخیره می‌شود.'
        : 'حالت ذخیره دستی فعال است: پس از انجام تغییرات روی «💾 ذخیره پوسته» کلیک کنید.';
    }

    // Notify open iframe module immediately
    var frame = $('moduleIframe');
    if (frame && frame.contentWindow) {
      try { frame.contentWindow.postMessage({ source: 'SM_PORTAL', nonce: state.currentBridgeNonce, type: 'set_auto_save', enabled: on }, '*'); } catch (e) {}
    }
  }

  function formatStorageKbFa(kb) {
    var k = Math.max(0, Number(kb || 0));
    if (k === 0) return '۰ KB';
    if (k >= 1024 * 1024) {
      var gb = k / (1024 * 1024);
      var gbStr = (gb >= 100) ? String(Math.round(gb)) : String(Math.round(gb * 100) / 100);
      return toFa(gbStr) + ' GB';
    }
    if (k >= 1024) {
      var mb = k / 1024;
      var mbStr = (mb >= 100) ? String(Math.round(mb)) : String(Math.round(mb * 10) / 10);
      return toFa(mbStr) + ' MB';
    }
    var kbStr = (k >= 100) ? String(Math.round(k)) : String(Math.round(k * 10) / 10);
    return toFa(kbStr) + ' KB';
  }

  function renderCloudSpaceMetrics(cs) {
    if (!cs) return;
    state.cloudSpace = cs;
    var modKb = Number(cs.modules_kb || 0);
    var recKb = Number(cs.records_kb || 0);
    var bakKb = Number(cs.backups_kb || 0);
    var msgKb = Number(cs.messages_kb || 0);
    var othKb = Number(cs.other_kb || 0);
    var othPlusBakKb = Math.round((bakKb + othKb) * 10) / 10;

    var usedKb = (cs.used_kb !== undefined && Number(cs.used_kb) > 0)
      ? Number(cs.used_kb)
      : Math.round((modKb + recKb + bakKb + msgKb + othKb) * 10) / 10;
    var quotaKb = (cs.quota_kb !== undefined && Number(cs.quota_kb) > 0)
      ? Number(cs.quota_kb)
      : (500 * 1024);
    var freeKb = (cs.free_kb !== undefined)
      ? Math.max(0, Number(cs.free_kb))
      : Math.max(0, quotaKb - usedKb);
    var usedPct = (cs.used_pct !== undefined)
      ? Math.min(100, Math.max(0, Number(cs.used_pct)))
      : (quotaKb > 0 ? Math.min(100, Math.round((usedKb / quotaKb) * 1000) / 10) : 0);

    var usedStr = formatStorageKbFa(usedKb);
    var quotaStr = formatStorageKbFa(quotaKb);
    var freeStr = formatStorageKbFa(freeKb);
    var pctStr = toFa(usedPct) + '٪';
    var pctTone = (usedPct >= 88) ? 'pill-rose' : ((usedPct >= 68) ? 'pill-amber' : 'pill-green');
    var pctStatusLbl = (usedPct >= 88) ? 'هشدار تکمیل فضا!' : ((usedPct >= 68) ? 'مصرف متوسط به بالا' : 'وضعیت عالی و آزاد ✓');
    var quotaLbl = String(cs.quota_label || 'فضای سرور');

    // Existing 6 metric boxes + KPI
    if ($('cmModKb')) $('cmModKb').textContent = formatStorageKbFa(modKb);
    if ($('cmRecInfo')) $('cmRecInfo').textContent = toFa(cs.records_count || 0) + ' (' + formatStorageKbFa(recKb) + ')';
    if ($('cmRpCnt')) $('cmRpCnt').textContent = toFa(cs.restore_points_count || 0) + ' نسخه';
    if ($('cmMsgKb')) $('cmMsgKb').textContent = msgKb > 0 ? formatStorageKbFa(msgKb) : '۰ KB';
    if ($('cmPingMs')) $('cmPingMs').textContent = toFa(state.lastLatencyMs || 0) + ' ms';
    if ($('cmLastSync')) $('cmLastSync').textContent = cs.last_sync_at || 'هم‌اکنون';
    if ($('hubCloudTotalKb')) $('hubCloudTotalKb').textContent = usedStr + ' / ' + quotaStr;

    // Stacked bar segment widths (% of total server quota, with tiny visible sliver if > 0)
    var toSegW = function (kVal) {
      if (kVal <= 0 || quotaKb <= 0) return 0;
      var p = (kVal / quotaKb) * 100;
      return Math.max(0.4, Math.min(100, Math.round(p * 100) / 100));
    };
    var wMod = toSegW(modKb);
    var wRec = toSegW(recKb);
    var wMsg = toSegW(msgKb);
    var wOth = toSegW(othPlusBakKb);
    var wSum = wMod + wRec + wMsg + wOth;
    if (wSum > 100) {
      var ratio = 100 / wSum;
      wMod *= ratio; wRec *= ratio; wMsg *= ratio; wOth *= ratio;
    }

    // 1. Dashboard Cloud Quota Box
    if ($('dashQuotaUsedTxt')) $('dashQuotaUsedTxt').textContent = usedStr;
    if ($('dashQuotaTotalTxt')) $('dashQuotaTotalTxt').textContent = quotaStr;
    if ($('dashQuotaSrcPill')) $('dashQuotaSrcPill').textContent = quotaLbl;
    if ($('dashQuotaFreeTxt')) $('dashQuotaFreeTxt').textContent = 'آزاد: ' + freeStr;
    if ($('dashQuotaPctPill')) {
      $('dashQuotaPctPill').textContent = pctStr + ' مصرف‌شده';
      $('dashQuotaPctPill').className = 'pill ' + pctTone;
    }
    if ($('dashQSegMod')) $('dashQSegMod').style.width = wMod + '%';
    if ($('dashQSegRec')) $('dashQSegRec').style.width = wRec + '%';
    if ($('dashQSegMsg')) $('dashQSegMsg').style.width = wMsg + '%';
    if ($('dashQSegOth')) $('dashQSegOth').style.width = wOth + '%';
    if ($('dashQLegMod')) $('dashQLegMod').textContent = formatStorageKbFa(modKb);
    if ($('dashQLegRec')) $('dashQLegRec').textContent = formatStorageKbFa(recKb);
    if ($('dashQLegMsg')) $('dashQLegMsg').textContent = formatStorageKbFa(msgKb);
    if ($('dashQLegOth')) $('dashQLegOth').textContent = formatStorageKbFa(othPlusBakKb);

    // 2. Hub Update Detailed Quota Panel
    if ($('hubQuotaProviderSub')) {
      var pSub = (cs.provider || 'سرور ابری') + ' • ' + quotaLbl;
      if (cs.physical_db_kb && Number(cs.physical_db_kb) > 0) {
        pSub += ' • حجم فایل دیتابیس: ' + formatStorageKbFa(cs.physical_db_kb);
      }
      $('hubQuotaProviderSub').textContent = pSub;
    }
    if ($('hubQuotaPctPill')) {
      $('hubQuotaPctPill').textContent = pctStr + ' مصرف‌شده';
      $('hubQuotaPctPill').className = 'pill ' + pctTone;
    }
    if ($('hubStorUsedVal')) $('hubStorUsedVal').textContent = usedStr;
    if ($('hubStorUsedSub')) $('hubStorUsedSub').textContent = toFa(cs.modules_count || 0) + ' سامانه • ' + toFa(cs.records_count || 0) + ' پرونده';
    if ($('hubStorQuotaVal')) $('hubStorQuotaVal').textContent = quotaStr;
    if ($('hubStorQuotaSub')) $('hubStorQuotaSub').textContent = quotaLbl;
    if ($('hubStorFreeVal')) $('hubStorFreeVal').textContent = freeStr;
    if ($('hubStorFreeSub')) $('hubStorFreeSub').textContent = toFa(Math.max(0, Math.round((100 - usedPct) * 10) / 10)) + '٪ فضای خالی';
    if ($('hubStorPctVal')) $('hubStorPctVal').textContent = pctStr;
    if ($('hubStorPctSub')) $('hubStorPctSub').textContent = pctStatusLbl;

    if ($('hubQSegMod')) $('hubQSegMod').style.width = wMod + '%';
    if ($('hubQSegRec')) $('hubQSegRec').style.width = wRec + '%';
    if ($('hubQSegMsg')) $('hubQSegMsg').style.width = wMsg + '%';
    if ($('hubQSegOth')) $('hubQSegOth').style.width = wOth + '%';
    if ($('hubQLegMod')) $('hubQLegMod').textContent = formatStorageKbFa(modKb);
    if ($('hubQLegRec')) $('hubQLegRec').textContent = formatStorageKbFa(recKb);
    if ($('hubQLegMsg')) $('hubQLegMsg').textContent = formatStorageKbFa(msgKb);
    if ($('hubQLegOth')) $('hubQLegOth').textContent = formatStorageKbFa(othPlusBakKb);

    // Sync custom quota input & active preset pill
    var curCustMb = Number(cs.custom_quota_mb || 0);
    var inpMb = $('hubQuotaInputMb');
    if (inpMb && document.activeElement !== inpMb) {
      inpMb.value = curCustMb > 0 ? String(curCustMb) : '';
    }
    var pBtns = document.querySelectorAll('#hubQuotaPresets .cq-preset-btn');
    for (var i = 0; i < pBtns.length; i++) {
      var bMb = Number(pBtns[i].getAttribute('data-mb') || 0);
      pBtns[i].classList.toggle('active', bMb === curCustMb);
    }
  }

  // =================================================================
  // THEME, FONT, LAYOUT & TEXTS STUDIO ENGINE
  // =================================================================
  function resolveDefaultThemeMode(modePref) {
    if (modePref === 'dark') return 'dark';
    if (modePref === 'eyecare') return 'eyecare';
    if (modePref === 'auto' && window.matchMedia) {
      try { return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; } catch (e) {}
    }
    return 'light';
  }

  function setIconBtnGlyph(btn, glyph) {
    if (!btn) return;
    var sp = btn.querySelector ? btn.querySelector('.hdr-ico-glyph') : null;
    if (sp) {
      sp.textContent = glyph;
    } else {
      btn.innerHTML = '<span class="hdr-ico-glyph">' + escHtml(glyph) + '</span>';
    }
  }

  function applyTheme(mode, skipSave) {
    state.theme = (mode === 'dark' || mode === 'eyecare') ? mode : 'light';
    document.body.classList.remove('mode-light', 'mode-dark', 'mode-eyecare');
    document.body.classList.add('mode-' + state.theme);
    if (!skipSave) {
      try { localStorage.setItem('sm_portal_theme', state.theme); } catch (e) {}
    }
    var themeIcon = (state.theme === 'dark') ? '🌙' : (state.theme === 'eyecare' ? '👓' : '☀️');
    var themeTip  = (state.theme === 'dark')
      ? 'حالت تاریک — کلیک برای حالت روشن'
      : (state.theme === 'eyecare' ? 'حالت راحتی چشم — کلیک برای حالت تاریک' : 'حالت روشن — کلیک برای راحتی چشم');
    var hdrBtn = $('btnThemeToggle');
    if (hdrBtn) {
      setIconBtnGlyph(hdrBtn, themeIcon);
      hdrBtn.classList.toggle('is-eyecare', state.theme === 'eyecare');
      hdrBtn.classList.toggle('is-dark', state.theme === 'dark');
      hdrBtn.setAttribute('title', themeTip);
      hdrBtn.setAttribute('aria-label', themeTip);
    }
    var abtn = $('btnAuthTheme');
    if (abtn) {
      setIconBtnGlyph(abtn, themeIcon);
      abtn.classList.toggle('is-eyecare', state.theme === 'eyecare');
      abtn.classList.toggle('is-dark', state.theme === 'dark');
      abtn.setAttribute('title', themeTip);
      abtn.setAttribute('aria-label', themeTip);
    }

    var frame = $('moduleIframe');
    if (frame && frame.contentWindow) {
      try { frame.contentWindow.postMessage({ source: 'SM_PORTAL', nonce: state.currentBridgeNonce, type: 'set_theme', theme: state.theme }, '*'); } catch (e) {}
    }
  }

  function hexToRgbTuple(hex) {
    var h = String(hex || '').replace('#', '').trim();
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    if (!/^[0-9a-fA-F]{6}$/.test(h)) return [79, 70, 229];
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }

  function computeDarkSafeAccentHex(hex) {
    var rgb = hexToRgbTuple(hex);
    var lum = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
    if (lum >= 0.58) return hex;
    var mix = lum < 0.35 ? 0.58 : 0.42;
    var r = Math.min(255, Math.round(rgb[0] + (255 - rgb[0]) * mix));
    var g = Math.min(255, Math.round(rgb[1] + (255 - rgb[1]) * mix));
    var b = Math.min(255, Math.round(rgb[2] + (255 - rgb[2]) * mix));
    var toH = function (n) { var s = n.toString(16); return s.length < 2 ? ('0' + s) : s; };
    return '#' + toH(r) + toH(g) + toH(b);
  }

  function syncAppViewportHeight() {
    try {
      var vh = (window.visualViewport && window.visualViewport.height) || window.innerHeight || document.documentElement.clientHeight || 0;
      if (vh > 150) {
        var px = Math.round(vh);
        document.documentElement.style.setProperty('--app-vh', px + 'px');
        var sb = $('rightSidebar');
        var nav = $('sidebarNav');
        var isMob = (window.innerWidth || document.documentElement.clientWidth || 1024) <= 900;
        if (sb && nav) {
          if (isMob) {
            sb.style.height = px + 'px';
            sb.style.maxHeight = px + 'px';
            var profH = 0;
            var kids = sb.children;
            for (var i = 0; i < kids.length; i++) {
              if (kids[i] !== nav && kids[i].offsetHeight) profH += kids[i].offsetHeight;
            }
            var navPx = Math.max(180, px - profH - 16);
            nav.style.height = navPx + 'px';
            nav.style.maxHeight = navPx + 'px';
            nav.style.overflowY = 'scroll';
            nav.style.webkitOverflowScrolling = 'touch';
          } else {
            sb.style.height = '';
            sb.style.maxHeight = '';
            nav.style.height = '';
            nav.style.maxHeight = '';
            nav.style.overflowY = '';
          }
        }
        var modHost = $('secModuleHost');
        if (modHost && document.body.classList.contains('module-fullscreen-active')) {
          modHost.style.height = px + 'px';
          modHost.style.maxHeight = px + 'px';
        } else if (modHost) {
          modHost.style.height = '';
          modHost.style.maxHeight = '';
        }
      }
    } catch (e) {}
  }

  function fitMobileDrawerNoScroll() {
    syncAppViewportHeight();
    var sb = $('rightSidebar');
    if (sb) sb.classList.remove('sb-fit-compact', 'sb-fit-2col');
  }

  var LEGACY_APP_NAMES = {
    'پلتفرم جامع هوشمند دبیرستان': 1,
    'پلتفرم جامعه هوشمند دبیرستان': 1,
    'سامانه جامع هوشمند دبیرستان': 1,
    'سامانه جامعه هوشمند دبیرستان': 1,
    'پلتفرم جامع هوشمند': 1,
    'پلتفرم جامعه هوشمند': 1,
    'سامانه جامعه هوشمند': 1,
    'سامانه جامع هوشمند کاربری': 1,
    'سامانه جامع هوشمند': 1,
    'سامانه هوشمند': 1
  };
  function normalizeAppTitle(raw, isCustom) {
    var s = String(raw || '').trim();
    if (!s) return 'سامانه جامع';
    if (!isCustom && LEGACY_APP_NAMES[s]) return 'سامانه جامع';
    return s;
  }

  function replaceStudentTerms(raw) {
    var s = String(raw === undefined || raw === null ? '' : raw);
    if (!s) return s;
    return s
      .replace(/دانش[\s\u200c]*آموزان/g, 'کاربران')
      .replace(/دانش[\s\u200c]*آموز/g, 'کاربر')
      .replace(/رمز\s+حفاظتی\s+مادر/g, 'مدیر ارشد')
      .replace(/رمز\s+مادر/g, 'مدیر ارشد')
      .replace(/رمز\s+مدیر\s+ارشد/g, 'مدیر ارشد')
      .replace(/مدیر\s+مادر/g, 'مدیر ارشد');
  }

  function sanitizeAppearanceTerms(ap) {
    if (!ap || typeof ap !== 'object') return ap;
    var textKeys = [
      'login_subtitle', 'login_hint', 'login_btn_text', 'login_footer_text',
      'student_welcome_title', 'student_welcome_sub',
      'admin_hero_title', 'admin_hero_sub', 'sidebar_modules_label'
    ];
    for (var i = 0; i < textKeys.length; i++) {
      var k = textKeys[i];
      if (typeof ap[k] === 'string' && ap[k]) ap[k] = replaceStudentTerms(ap[k]);
    }
    if (ap.custom_texts && typeof ap.custom_texts === 'object') {
      for (var ck in ap.custom_texts) {
        if (Object.prototype.hasOwnProperty.call(ap.custom_texts, ck) && typeof ap.custom_texts[ck] === 'string') {
          ap.custom_texts[ck] = replaceStudentTerms(ap.custom_texts[ck]);
        }
      }
    }
    if (ap.custom_titles && typeof ap.custom_titles === 'object') {
      for (var tk in ap.custom_titles) {
        if (Object.prototype.hasOwnProperty.call(ap.custom_titles, tk) && typeof ap.custom_titles[tk] === 'string') {
          ap.custom_titles[tk] = replaceStudentTerms(ap.custom_titles[tk]);
        }
      }
    }
    return ap;
  }

  function applyAppearance(rawAp, persistCache) {
    var srcAp = rawAp && typeof rawAp === 'object' ? extendObj({}, rawAp) : {};
    if (!srcAp.standard_mobile_v81) {
      if (srcAp.mobile_scale && Number(srcAp.mobile_scale) < 92) srcAp.mobile_scale = 100;
      if (srcAp.base_font_size && Number(srcAp.base_font_size) < 14) srcAp.base_font_size = 14;
      if (srcAp.mob_nav_height && Number(srcAp.mob_nav_height) < 48) srcAp.mob_nav_height = 52;
      if (srcAp.density === 'compact') srcAp.density = 'normal';
      if (srcAp.field_size === 'compact') srcAp.field_size = 'normal';
    }
    var ap = sanitizeAppearanceTerms(extendObj(DEFAULT_APPEARANCE, srcAp));
    state.appearance = ap;
    state.draftLogoDataUrl = ap.logo_data_url || '';

    if (persistCache) {
      try { localStorage.setItem(APPEARANCE_CACHE_KEY, JSON.stringify(ap)); } catch (e) {}
    }

    var fam = (ap.font_family && Object.prototype.hasOwnProperty.call(FONT_CDN_MAP, ap.font_family)) ? ap.font_family : 'Vazirmatn';
    var fontLink = $('dynamicFontCss');
    var cdnHref = FONT_CDN_MAP[fam] || '';
    if (fontLink) {
      if (cdnHref) {
        if (fontLink.getAttribute('href') !== cdnHref) fontLink.setAttribute('href', cdnHref);
      } else if (fontLink.hasAttribute('href')) {
        fontLink.removeAttribute('href');
      }
    }
    var fontStack = (fam === 'Tahoma')
      ? "Tahoma, 'Segoe UI', sans-serif"
      : (fam === 'Vazirmatn' ? "'Vazirmatn', Tahoma, 'Segoe UI', sans-serif" : ("'" + fam + "', 'Vazirmatn', Tahoma, 'Segoe UI', sans-serif"));

    var rootStyle = document.documentElement.style;
    rootStyle.setProperty('--user-font', fontStack);
    if (document.body) document.body.style.fontFamily = fontStack;
    rootStyle.setProperty('--base-font', String(ap.base_font_size || 14) + 'px');
    rootStyle.setProperty('--mobile-scale', String((Number(ap.mobile_scale || 100)) / 100));
    rootStyle.setProperty('--heading-weight', String(ap.heading_weight || 900));
    var accHex = ap.accent || '#4f46e5';
    var accRgb = hexToRgbTuple(accHex);
    rootStyle.setProperty('--accent', accHex);
    rootStyle.setProperty('--accent-2', ap.accent_2 || '#2563eb');
    rootStyle.setProperty('--accent-rgb', accRgb[0] + ', ' + accRgb[1] + ', ' + accRgb[2]);
    rootStyle.setProperty('--accent-dark-fg', computeDarkSafeAccentHex(accHex));
    rootStyle.setProperty('--header-start', ap.header_start || '#1e1b4b');
    rootStyle.setProperty('--header-end', ap.header_end || '#4338ca');
    rootStyle.setProperty('--hero-start', ap.hero_start || '#1e3a8a');
    rootStyle.setProperty('--hero-end', ap.hero_end || '#0f766e');
    rootStyle.setProperty('--hdr-h', String(ap.header_height || 50) + 'px');
    rootStyle.setProperty('--sb-w', String(ap.sidebar_width || 232) + 'px');
    rootStyle.setProperty('--mob-nav-h', String(ap.mob_nav_height || 52) + 'px');
    rootStyle.setProperty('--logo-size', String(ap.logo_size || 32) + 'px');
    rootStyle.setProperty('--logo-radius', String(ap.logo_radius || 10) + 'px');

    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', ap.header_start || '#1e1b4b');

    var b = document.body;
    b.classList.remove('density-compact', 'density-normal', 'density-spacious');
    b.classList.add('density-' + (ap.density || 'normal'));

    b.classList.remove('fields-compact', 'fields-normal', 'fields-large');
    b.classList.add('fields-' + (ap.field_size || 'normal'));

    b.classList.remove('radius-sharp', 'radius-balanced', 'radius-rounded', 'radius-pill');
    b.classList.add('radius-' + (ap.radius_style || 'rounded'));

    b.classList.remove('shadow-flat', 'shadow-soft', 'shadow-elevated');
    b.classList.add('shadow-' + (ap.shadow_style || 'soft'));

    b.classList.toggle('auto-compact-mobile', ap.auto_compact_mobile !== false);
    b.classList.toggle('hide-mob-hero', !!ap.hide_hero_mobile);
    b.classList.toggle('hide-mob-nav', ap.mob_nav_mode === 'drawer_only');

    var logoSrc = ap.logo_data_url || 'assets/icon.svg';
    var logoImgs = ['bootLogoImg', 'authLogoImg', 'hdrLogoImg', 'apLogoPreview'];
    for (var i = 0; i < logoImgs.length; i++) {
      var imgEl = $(logoImgs[i]);
      if (imgEl) {
        var curSrcAttr = imgEl.getAttribute('data-logo-src') || imgEl.getAttribute('src') || '';
        if (curSrcAttr !== logoSrc) {
          imgEl.setAttribute('data-logo-src', logoSrc);
          imgEl.src = logoSrc;
        }
      }
    }
    var showLogo = ap.show_logo !== false;
    if ($('bootLogoWrap')) $('bootLogoWrap').classList.toggle('hidden', !showLogo);
    if ($('hdrLogoWrap')) $('hdrLogoWrap').classList.toggle('hidden', !showLogo);
    if ($('authLogoWrap')) $('authLogoWrap').classList.toggle('hidden', !showLogo);
    if ($('btnInstallPwa')) $('btnInstallPwa').classList.toggle('hidden', ap.show_install_btn === false);
    if ($('btnThemeToggle')) $('btnThemeToggle').classList.toggle('hidden', ap.show_theme_btn === false);

    var appTitle = normalizeAppTitle(ap.app_name, Boolean(ap.app_name_custom));
    ap.app_name = appTitle;
    document.title = appTitle;
    if ($('bootAppName')) $('bootAppName').textContent = appTitle;
    if ($('authAppName')) $('authAppName').textContent = appTitle;
    if ($('hdrAppTitle')) $('hdrAppTitle').textContent = appTitle;
    if ($('authLoginSub')) $('authLoginSub').textContent = ap.login_subtitle || '';
    if ($('authLoginHint')) $('authLoginHint').textContent = ap.login_hint || '';
    if ($('btnCodeSubmit')) $('btnCodeSubmit').textContent = ap.login_btn_text || 'ورود به سامانه ←';
    if ($('authFooterNote')) {
      var ft = (ap.login_footer_text || '').trim();
      $('authFooterNote').textContent = ft;
      $('authFooterNote').classList.toggle('hidden', !ft);
    }
    if ($('stuHeroSub')) $('stuHeroSub').textContent = ap.student_welcome_sub || '';
    var rawHeroT = String(ap.admin_hero_title || '').trim();
    var heroT = (!rawHeroT || (!ap.app_name_custom && (rawHeroT === 'داشبورد مرکزی سامانه جامع هوشمند' || rawHeroT === 'داشبورد مرکزی سامانه هوشمند' || rawHeroT === 'داشبورد مرکزی سامانه جامع'))) ? 'داشبورد مرکزی' : rawHeroT;
    ap.admin_hero_title = heroT;
    if ($('admHeroTitle')) $('admHeroTitle').textContent = heroT;
    if ($('admHeroSub')) $('admHeroSub').textContent = ap.admin_hero_sub || '';

    if (state.user && state.user.role === 'student' && $('stuHeroWelcome')) {
      var tpl = ap.student_welcome_title || 'سلام {name}، خوش آمدید!';
      $('stuHeroWelcome').textContent = tpl.replace(/\{name\}/g, state.user.display_name || '');
    }
    ap.custom_texts = (ap.custom_texts && typeof ap.custom_texts === 'object') ? extendObj({}, ap.custom_texts) : {};
    ap.custom_titles = (ap.custom_titles && typeof ap.custom_titles === 'object') ? extendObj({}, ap.custom_titles) : {};
    ap.custom_styles = (ap.custom_styles && typeof ap.custom_styles === 'object') ? cloneDeepSafe(ap.custom_styles) : {};
    ap.custom_icons = (ap.custom_icons && typeof ap.custom_icons === 'object') ? cloneDeepSafe(ap.custom_icons) : {};
    state.appearance = ap;
    applyAllCustomTexts();
    applyAllVisualOverrides();
    updateCmsEditedBadge();
  }

  function renderPresetsGrid(activeId) {
    var grid = $('apPresetsGrid');
    if (!grid) return;
    var html = '';
    for (var i = 0; i < THEME_PRESETS.length; i++) {
      var p = THEME_PRESETS[i];
      html += '<button type="button" class="preset-card' + (p.id === activeId ? ' active' : '') + '" onclick="Portal.applyPreset(\'' + p.id + '\')">' +
        '<div class="preset-bar" style="background:linear-gradient(120deg,' + p.header_start + ' 0%,' + p.header_end + ' 55%,' + p.accent + ' 100%)"></div>' +
        '<div class="preset-name">' + escHtml(p.name) + '</div>' +
      '</button>';
    }
    grid.innerHTML = html;
  }

  function populateAppearanceForm() {
    var ap = state.appearance || DEFAULT_APPEARANCE;
    state.apFormPopulated = true;
    renderPresetsGrid(ap.preset_id || 'classic_indigo');

    $('ap_accent').value = ap.accent || '#4f46e5';
    $('ap_accent_2').value = ap.accent_2 || '#2563eb';
    $('ap_header_start').value = ap.header_start || '#1e1b4b';
    $('ap_header_end').value = ap.header_end || '#4338ca';
    $('ap_hero_start').value = ap.hero_start || '#1e3a8a';
    $('ap_hero_end').value = ap.hero_end || '#0f766e';

    $('ap_default_mode').value = ap.default_mode || 'light';
    $('ap_radius_style').value = ap.radius_style || 'rounded';
    $('ap_shadow_style').value = ap.shadow_style || 'soft';
    $('ap_font_family').value = ap.font_family || 'Vazirmatn';
    $('ap_heading_weight').value = String(ap.heading_weight || 900);
    $('ap_density').value = ap.density || 'normal';
    $('ap_field_size').value = ap.field_size || 'normal';

    $('ap_base_font_size').value = String(ap.base_font_size || 14);
    $('ap_mobile_scale').value = String(ap.mobile_scale || 100);
    $('ap_header_height').value = String(ap.header_height || 50);
    $('ap_sidebar_width').value = String(ap.sidebar_width || 232);
    $('ap_mob_nav_height').value = String(ap.mob_nav_height || 52);
    $('ap_mob_nav_mode').value = ap.mob_nav_mode || 'bar_and_drawer';

    $('ap_auto_compact_mobile').checked = ap.auto_compact_mobile !== false;
    $('ap_hide_hero_mobile').checked = !!ap.hide_hero_mobile;
    $('ap_show_logo').checked = ap.show_logo !== false;
    $('ap_show_install_btn').checked = ap.show_install_btn !== false;
    $('ap_show_theme_btn').checked = ap.show_theme_btn !== false;

    $('ap_logo_size').value = String(ap.logo_size || 32);
    $('ap_logo_radius').value = String(ap.logo_radius || 10);
    $('apLogoPreview').src = ap.logo_data_url || 'assets/icon.svg';
    state.draftLogoDataUrl = ap.logo_data_url || '';

    $('ap_app_name').value = ap.app_name || '';
    $('ap_login_subtitle').value = ap.login_subtitle || '';
    $('ap_login_hint').value = ap.login_hint || '';
    $('ap_login_btn_text').value = ap.login_btn_text || '';
    $('ap_login_footer_text').value = ap.login_footer_text || '';
    $('ap_student_welcome_title').value = ap.student_welcome_title || '';
    $('ap_student_welcome_sub').value = ap.student_welcome_sub || '';
    $('ap_admin_hero_title').value = ap.admin_hero_title || '';
    $('ap_admin_hero_sub').value = ap.admin_hero_sub || '';
    $('ap_sidebar_modules_label').value = ap.sidebar_modules_label || '';

    updateRangeReadouts();
    syncAutoSaveUi();
    if ($('ap_visual_edit_toggle')) $('ap_visual_edit_toggle').checked = !!state.veActive;
    renderCmsCategoriesBar();
    Portal.renderCmsTextCatalog();
  }

  function updateRangeReadouts() {
    if ($('ap_base_font_val')) $('ap_base_font_val').textContent = $('ap_base_font_size').value + 'px';
    if ($('ap_mobile_scale_val')) $('ap_mobile_scale_val').textContent = $('ap_mobile_scale').value + '%';
    if ($('ap_hdr_h_val')) $('ap_hdr_h_val').textContent = $('ap_header_height').value + 'px';
    if ($('ap_sb_w_val')) $('ap_sb_w_val').textContent = $('ap_sidebar_width').value + 'px';
    if ($('ap_mob_h_val')) $('ap_mob_h_val').textContent = $('ap_mob_nav_height').value + 'px';
    if ($('ap_logo_sz_val')) $('ap_logo_sz_val').textContent = $('ap_logo_size').value + 'px';
    if ($('ap_logo_rad_val')) $('ap_logo_rad_val').textContent = $('ap_logo_radius').value + 'px';
  }

  function collectAppearanceForm() {
    if (!state.apFormPopulated) {
      var snap = extendObj(DEFAULT_APPEARANCE, state.appearance || {});
      snap.custom_texts  = extendObj({}, (state.appearance && state.appearance.custom_texts) || {});
      snap.custom_titles = extendObj({}, (state.appearance && state.appearance.custom_titles) || {});
      snap.custom_styles = cloneDeepSafe((state.appearance && state.appearance.custom_styles) || {});
      snap.custom_icons  = cloneDeepSafe((state.appearance && state.appearance.custom_icons) || {});
      snap.app_name_custom = true;
      snap.standard_mobile_v81 = true;
      return snap;
    }
    return {
      preset_id: state.appearance.preset_id || 'custom',
      default_mode: $('ap_default_mode').value || 'light',
      accent: $('ap_accent').value || '#4f46e5',
      accent_2: $('ap_accent_2').value || '#2563eb',
      header_start: $('ap_header_start').value || '#1e1b4b',
      header_end: $('ap_header_end').value || '#4338ca',
      hero_start: $('ap_hero_start').value || '#1e3a8a',
      hero_end: $('ap_hero_end').value || '#0f766e',
      font_family: $('ap_font_family').value || 'Vazirmatn',
      base_font_size: Number($('ap_base_font_size').value || 14),
      mobile_scale: Number($('ap_mobile_scale').value || 100),
      heading_weight: Number($('ap_heading_weight').value || 900),
      density: $('ap_density').value || 'normal',
      field_size: $('ap_field_size').value || 'normal',
      radius_style: $('ap_radius_style').value || 'rounded',
      shadow_style: $('ap_shadow_style').value || 'soft',
      header_height: Number($('ap_header_height').value || 50),
      sidebar_width: Number($('ap_sidebar_width').value || 232),
      mob_nav_height: Number($('ap_mob_nav_height').value || 52),
      mob_nav_mode: $('ap_mob_nav_mode').value || 'bar_and_drawer',
      auto_compact_mobile: $('ap_auto_compact_mobile').checked,
      hide_hero_mobile: $('ap_hide_hero_mobile').checked,
      show_logo: $('ap_show_logo').checked,
      show_install_btn: $('ap_show_install_btn').checked,
      show_theme_btn: $('ap_show_theme_btn').checked,
      logo_data_url: state.draftLogoDataUrl || '',
      logo_size: Number($('ap_logo_size').value || 34),
      logo_radius: Number($('ap_logo_radius').value || 11),
      app_name: $('ap_app_name').value.trim() || 'سامانه جامع',
      app_name_custom: true,
      login_subtitle: $('ap_login_subtitle').value.trim(),
      login_hint: $('ap_login_hint').value.trim(),
      login_btn_text: $('ap_login_btn_text').value.trim() || 'ورود به سامانه ←',
      login_footer_text: $('ap_login_footer_text').value.trim(),
      student_welcome_title: $('ap_student_welcome_title').value.trim(),
      student_welcome_sub: $('ap_student_welcome_sub').value.trim(),
      admin_hero_title: $('ap_admin_hero_title').value.trim(),
      admin_hero_sub: $('ap_admin_hero_sub').value.trim(),
      sidebar_modules_label: $('ap_sidebar_modules_label').value.trim() || 'سامانه‌ها',
      custom_texts: extendObj({}, (state.appearance && state.appearance.custom_texts) || {}),
      custom_titles: extendObj({}, (state.appearance && state.appearance.custom_titles) || {}),
      custom_styles: cloneDeepSafe((state.appearance && state.appearance.custom_styles) || {}),
      custom_icons: cloneDeepSafe((state.appearance && state.appearance.custom_icons) || {}),
      standard_mobile_v81: true
    };
  }

  function sanitizeCssClient(raw) {
    return String(raw || '')
      .replace(/<\/?style[^>]*>/gi, '')
      .replace(/<\/?script[^>]*>/gi, '')
      .replace(/@import\b[^;]*;?/gi, '')
      .replace(/javascript\s*:/gi, 'blocked:')
      .replace(/expression\s*\(/gi, 'blocked(');
  }

  function applyClientSecurityShield() {
    if (!window.SMShield) return;
    if (state.user && state.user.role === 'student') {
      window.SMShield.activate(state.securityPolicy || DEFAULT_SECURITY_POLICY, function (evtType) {
        vaultCall('report_security_event', { event_type: evtType, module_key: state.currentModule || 'portal' }).catch(function () {});
      });
    } else {
      window.SMShield.deactivate();
    }
  }

  var SECTION_FA_LABELS = {
    stu_home: '🏠 پیشخوان کاربر',
    stu_messages: '💬 ارتباط با مدیر',
    adm_dashboard: '📊 داشبورد مرکزی',
    adm_students: '🎓 مدیریت کاربران',
    adm_modules: '🧩 مدیریت سامانه‌ها',
    adm_permissions: '👥 مدیران و دسترسی‌ها',
    adm_intelligence: '🧠 مرکز هوشمندسازی',
    adm_messages: '💬 صندوق پیام‌ها',
    adm_appearance: '🎨 پوسته و ظاهر',
    adm_security: '🛡️ سپر امنیتی',
    adm_hubupdate: '☁️ فضای ابری و بکاپ',
    adm_settings: '⚙️ تنظیمات و لاگ‌ها'
  };

  function resolveCurrentSectionMeta() {
    var sec = String(state.activeSection || '').trim();
    if (state.currentModule && (sec.indexOf('mod_') === 0 || sec.indexOf('adm_mod_') === 0)) {
      var mObj = findModule(state.currentModule);
      var mLbl = ((mObj && mObj.icon) ? mObj.icon : '🧩') + ' ' + ((mObj && mObj.title) ? mObj.title : state.currentModule) + (state.currentAsAdmin ? ' (مدیریت)' : '');
      return { section: 'module:' + state.currentModule, label: mLbl };
    }
    if (SECTION_FA_LABELS[sec]) {
      return { section: sec, label: SECTION_FA_LABELS[sec] };
    }
    return {
      section: sec || ((state.user && state.user.role === 'admin') ? 'adm_dashboard' : 'stu_home'),
      label: (state.user && state.user.role === 'admin') ? '📊 داشبورد مرکزی' : '🏠 پیشخوان کاربر'
    };
  }

  function sendPresencePing(isNav) {
    if (!state.user || !state.sessionToken) return;
    if (document.visibilityState === 'hidden' && !isNav) return;
    var meta = resolveCurrentSectionMeta();
    var now = Date.now();
    if (!isNav && (now - (state.lastPresencePingAt || 0)) < 25000) return;
    if (isNav && meta.section === state.lastPresenceSection && (now - (state.lastPresencePingAt || 0)) < 6000) return;

    state.lastPresencePingAt = now;
    state.lastPresenceSection = meta.section;
    var wantOnline = Boolean(state.user.role === 'admin' && !state.adminStudentPreview && state.activeSection === 'adm_dashboard');

    vaultCall('presence_ping', {
      section: meta.section,
      section_label: meta.label,
      is_nav: !!isNav,
      include_online: wantOnline
    }).then(function (res) {
      if (res && res.ok && res.online_presence && wantOnline) {
        Portal.renderDashboardOnlineCard(res.online_presence);
      }
    }).catch(function () {});
  }

  function stopPresenceHeartbeat() {
    if (state.presenceTimer) {
      clearInterval(state.presenceTimer);
      state.presenceTimer = null;
    }
  }

  function startPresenceHeartbeat() {
    stopPresenceHeartbeat();
    if (!state.user || !state.sessionToken) return;
    setTimeout(function () { sendPresencePing(true); }, 300);
    state.presenceTimer = setInterval(function () {
      if (!state.user || !state.sessionToken) { stopPresenceHeartbeat(); return; }
      sendPresencePing(false);
    }, 40000);
  }

  function stopIdleMonitor() {
    if (state.idleCheckInterval) { clearInterval(state.idleCheckInterval); state.idleCheckInterval = null; }
    if ($('idleWarnBar')) $('idleWarnBar').classList.add('hidden');
  }

  var idleListenersBound = false;
  function markUserActivity() {
    state.idleLastActivity = Date.now();
    if ($('idleWarnBar')) $('idleWarnBar').classList.add('hidden');
  }

  function startIdleMonitor() {
    stopIdleMonitor();
    if (!state.user) return;
    var mins = Number((state.securityPolicy && state.securityPolicy.idle_timeout_min) || 0);
    if (state.user.role === 'admin') {
      if (!mins || mins <= 0 || mins > 30) mins = 20;
    } else if (!mins || mins <= 0) {
      return;
    }

    state.idleLastActivity = Date.now();
    if (!idleListenersBound) {
      idleListenersBound = true;
      ['mousemove', 'keydown', 'click', 'touchstart', 'scroll'].forEach(function (evName) {
        document.addEventListener(evName, markUserActivity, { passive: true, capture: true });
      });
    }

    var totalMs = mins * 60 * 1000;
    state.idleCheckInterval = setInterval(function () {
      if (!state.user) { stopIdleMonitor(); return; }
      var elapsed = Date.now() - state.idleLastActivity;
      var remainSec = Math.ceil((totalMs - elapsed) / 1000);
      if (remainSec <= 0) {
        stopIdleMonitor();
        Portal.logout('idle', 'به دلیل عدم فعالیت بیش از ' + toFa(mins) + ' دقیقه، جهت حفظ امنیت از سامانه خارج شدید.');
      } else if (remainSec <= 60) {
        if ($('idleWarnText')) $('idleWarnText').textContent = '⏳ عدم فعالیت: خروج خودکار تا ' + toFa(remainSec) + ' ثانیه دیگر...';
        if ($('idleWarnBar')) $('idleWarnBar').classList.remove('hidden');
      } else {
        if ($('idleWarnBar')) $('idleWarnBar').classList.add('hidden');
      }
    }, 1000);
  }

  function resetAdminRbacUiState() {
    state.adminPermissions = extendObj(DEFAULT_ADMIN_PERMISSIONS, {});
    state.adminAccounts = [];
    state.allKnownSchools = [];
    state.selectedPermAdminId = 'primary';
    state.editingAdminPerms = extendObj(DEFAULT_ADMIN_PERMISSIONS, {});
    state.admMessages = [];
    state.stuMessages = [];
    state.unreadMessagesCount = 0;
    state.adminStudentPreview = false;
    state.previewStudentId = 0;
    state.previewStudentObj = null;
    state.lastAdminTab = 'dashboard';
    if ($('btnHeaderMessages')) $('btnHeaderMessages').classList.add('hidden');
    if ($('btnRoleViewSwitch')) $('btnRoleViewSwitch').classList.add('hidden');
    if ($('stuPreviewModeBar')) $('stuPreviewModeBar').classList.add('hidden');
    if (window.SMMsgMedia && window.SMMsgMedia.isRecording()) window.SMMsgMedia.cancelRecording();
    var ph = document.querySelectorAll('.perm-hidden');
    for (var i = 0; i < ph.length; i++) ph[i].classList.remove('perm-hidden');
  }

  function forceLocalSessionKick(reasonMsg) {
    stopIdleMonitor();
    if (window.SMShield) window.SMShield.deactivate();
    saveStoredSession('');
    state.user = null;
    document.body.classList.remove('module-fullscreen-active');
    if (typeof Portal !== 'undefined' && Portal.hideModuleLoader) Portal.hideModuleLoader(true);
    state.adminStudents = [];
    state.adminStudentsLoaded = false;
    state.adminOverviewLoaded = false;
    resetAdminRbacUiState();
    if ($('moduleIframe')) { $('moduleIframe').removeAttribute('srcdoc'); $('moduleIframe').src = 'about:blank'; }
    if ($('viewShell')) $('viewShell').classList.add('hidden');
    if ($('viewAuth')) $('viewAuth').classList.remove('hidden');
    if ($('formAdmin2fa')) $('formAdmin2fa').classList.add('hidden');
    if ($('formCodeLogin')) $('formCodeLogin').classList.remove('hidden');
    if (reasonMsg) showAlert('authAlert', reasonMsg, 'warn');
  }


  // =================================================================
  // V9.7 PRO CROSS-PAGE LIVE VISUAL STUDIO ENGINE (ALL PAGES, MODALS & ELEMENTS)
  // =================================================================
  function cloneDeepSafe(obj) {
    try { return JSON.parse(JSON.stringify(obj || {})); } catch (e) { return {}; }
  }

  var loadedExtraFonts = {};
  function ensureExtraFontLoaded(fontName) {
    if (!fontName || fontName === 'Vazirmatn' || fontName === 'Tahoma' || loadedExtraFonts[fontName]) return;
    var href = FONT_CDN_MAP[fontName];
    if (!href) return;
    loadedExtraFonts[fontName] = true;
    var lnk = document.createElement('link');
    lnk.rel = 'stylesheet';
    lnk.href = href;
    document.head.appendChild(lnk);
  }

  var CMS_CATEGORIES = [
    { id: 'all',         label: 'همه بخش‌ها' },
    { id: 'edited',      label: '⭐ ویرایش‌شده‌ها' },
    { id: 'auth',        label: 'صفحه ورود' },
    { id: 'shell',       label: 'هدر و منو' },
    { id: 'student',     label: 'پیشخوان کاربر' },
    { id: 'dashboard',   label: 'داشبورد مدیریت' },
    { id: 'students',    label: 'کاربران' },
    { id: 'modules',     label: 'مدیریت سامانه‌ها' },
    { id: 'appearance',  label: 'پوسته و ظاهر' },
    { id: 'cloud',       label: 'فضای ابری و بکاپ' },
    { id: 'security',    label: 'سپر امنیتی' },
    { id: 'settings',    label: 'کد ورود و لاگ' },
    { id: 'messages',    label: 'پیام‌های کاربران' },
    { id: 'permissions', label: 'مدیران و دسترسی‌ها' },
    { id: 'modals',      label: 'پنجره‌ها (مودال)' }
  ];

  var CMS_CAT_LABEL_MAP = {};
  (function () {
    for (var i = 0; i < CMS_CATEGORIES.length; i++) {
      CMS_CAT_LABEL_MAP[CMS_CATEGORIES[i].id] = CMS_CATEGORIES[i].label;
    }
  })();

  var CORE_ID_TO_AP_KEY = {
    hdrAppTitle:    { apKey: 'app_name',              inpId: 'ap_app_name' },
    authAppName:    { apKey: 'app_name',              inpId: 'ap_app_name' },
    authLoginSub:   { apKey: 'login_subtitle',        inpId: 'ap_login_subtitle' },
    authLoginHint:  { apKey: 'login_hint',            inpId: 'ap_login_hint' },
    btnCodeSubmit:  { apKey: 'login_btn_text',        inpId: 'ap_login_btn_text' },
    authFooterNote: { apKey: 'login_footer_text',     inpId: 'ap_login_footer_text' },
    stuHeroWelcome: { apKey: 'student_welcome_title', inpId: 'ap_student_welcome_title' },
    stuHeroSub:     { apKey: 'student_welcome_sub',   inpId: 'ap_student_welcome_sub' },
    admHeroTitle:   { apKey: 'admin_hero_title',      inpId: 'ap_admin_hero_title' },
    admHeroSub:     { apKey: 'admin_hero_sub',        inpId: 'ap_admin_hero_sub' }
  };

  // ONLY skip Visual Studio's own UI, iframes, toast stack & boot splash — NEVER block platform cards/grids!
  var VE_INTERNAL_SKIP_IDS = {
    smToastStack: 1, moduleIframe: 1, printPreviewFrame: 1, jalaliPickerPop: 1,
    cmsFieldsList: 1, cmsCatBar: 1, apPresetsGrid: 1,
    veVisualDock: 1, veInspectorDrawer: 1, veFloatPill: 1, veEditedModal: 1, msgImgLightbox: 1, viewBoot: 1, bootCore: 1, bootLogoWrap: 1, bootSpinner: 1
  };

  // Dynamic live-data nodes: their STYLE/FONT/COLOR/PADDING is 100% editable, while their live text stays protected!
  var DYNAMIC_VALUE_IDS = {
    kpiStuTotal: 1, kpiStuActive: 1, kpiModTotal: 1, kpiIoTotal: 1,
    cmModKb: 1, cmRecInfo: 1, cmRpCnt: 1, cmPingMs: 1, cmLastSync: 1,
    hubVerFront: 1, hubVerApi: 1, hubCloudTotalKb: 1, hubVerPatch: 1,
    stuHeroDate: 1, admHeroDate: 1, stuModCountPill: 1, sbUserName: 1, sbUserMeta: 1,
    admStuCountInfo: 1, secScoreBadge: 1, permCountBadge: 1, adminsTotalBadge: 1,
    iframeTitle: 1, cloudAutoSaveBadge: 1,
    ap_base_font_val: 1, ap_mobile_scale_val: 1, ap_hdr_h_val: 1,
    ap_sb_w_val: 1, ap_mob_h_val: 1, ap_logo_sz_val: 1, ap_logo_rad_val: 1,
    cmsEditedCountPill: 1, cmsStatsBadge: 1, newModAutoInspectBox: 1,
    newModInlineStatus: 1, upModInlineStatus: 1, hpInlineStatus: 1, bakInlineStatus: 1,
    passInlineStatus: 1, emInlineStatus: 1, permInlineStatus: 1, aaInlineStatus: 1,
    impInlineStatus: 1, idleWarnText: 1,
    btnRoleViewSwitch: 1, btnHeaderMessages: 1, hdrMsgUnreadBadge: 1,
    permActiveAdminTitle: 1, admMsgUnreadPill: 1, admMsgCountInfo: 1,
    msgStorTotalPill: 1, msgCfgSummaryBadge: 1, stuMsgSubjectLbl: 1, stuMsgCharCount: 1,
    msgCfgVoiceSecVal: 1, msgCfgAdmVoiceSecVal: 1, msgCfgAudioMbVal: 1, msgCfgTextLenVal: 1,
    stuRecStateLbl: 1, repRecStateLbl: 1, stuVoiceTimer: 1, stuVoiceRem: 1,
    repVoiceTimer: 1, repVoiceRem: 1, btnStuRecVoice: 1, btnRepRecVoice: 1,
    msStatTotal: 1, msStatUnread: 1, msStatRead: 1, msStatUrgent: 1, msStatOpen: 1,
    msStatReplied: 1, msStatClosed: 1, msStatMedia: 1,
    dmStatTotal: 1, dmStatUnread: 1, dmStatRead: 1, dmStatUrgent: 1, dmStatOpen: 1, dmStatReplied: 1,
    msStorTotal: 1, msStorAudio: 1, msStorImage: 1, msStorText: 1, cmMsgKb: 1,
    dashMsgStorageBadge: 1, dashMsgUnreadBadge: 1, stuPreviewBarText: 1,
    iframeTitle: 1,
    newModShortTitleHint: 1, emShortTitleHint: 1, upModShortTitleHint: 1,
    modLoadIcon: 1, modLoadModePill: 1, modLoadTitle: 1, modLoadStatus: 1,
    iframeRoleBadge: 1, smExportMenuPop: 1,
    vpModalIcon: 1, vpModalTitle: 1, vpModalDesc: 1, btnVpModalConfirm: 1,
    cmModalIcon: 1, cmModalTitle: 1, cmModalDesc: 1, cmConfirmCheckText: 1, btnCmModalConfirm: 1,
    kpiStuOnlineSub: 1, onlLiveWindowBadge: 1, onlStudentsCountPill: 1, onlSubAdminsCountPill: 1, adModalAvatar: 1, adModalTitle: 1, adModalSub: 1, adOnlinePill: 1, adStatLoginOut: 1, adStatVisits: 1, adStatUniqueSec: 1, adStatActiveDays: 1, adSecCountPill: 1, adTimelineCountPill: 1,
    aiHealthGeneratedAt: 1, aiHealthGradePill: 1, aiHealthScoreVal: 1, aiHealthSummaryTxt: 1, aiPilSecVal: 1, aiPilSecSub: 1, aiPilEngVal: 1, aiPilEngSub: 1, aiPilMsgVal: 1, aiPilMsgSub: 1, aiPilSysVal: 1, aiPilSysSub: 1, aiInsightsCountPill: 1, aiAtRiskCountPill: 1, aiTopUsersCountPill: 1, aiSecStatusPill: 1, aiPeakHourSub: 1, aiGlobalCfgBadge: 1, aiHeroEyebrow: 1,
    dashQuotaUsedTxt: 1, dashQuotaTotalTxt: 1, dashQuotaSrcPill: 1, dashQuotaFreeTxt: 1, dashQuotaPctPill: 1, dashQLegMod: 1, dashQLegRec: 1, dashQLegMsg: 1, dashQLegOth: 1,
    hubQuotaProviderSub: 1, hubQuotaPctPill: 1, hubStorUsedVal: 1, hubStorUsedSub: 1, hubStorQuotaVal: 1, hubStorQuotaSub: 1, hubStorFreeVal: 1, hubStorFreeSub: 1, hubStorPctVal: 1, hubStorPctSub: 1, hubQLegMod: 1, hubQLegRec: 1, hubQLegMsg: 1, hubQLegOth: 1,
    sbdUpdatedSub: 1, sbdMacCoreVal: 1, sbdMacCoreSub: 1, sbdMacDataVal: 1, sbdMacDataSub: 1, sbdMacMsgVal: 1, sbdMacMsgSub: 1, sbdMacBakVal: 1, sbdMacBakSub: 1, sbdMacSysVal: 1, sbdMacSysSub: 1, upModVerHint: 1, newModVerHint: 1, emVerHint: 1, ccStatFilesVal: 1, ccStatFilesSub: 1, ccStatSwVal: 1, ccStatSwSub: 1, ccStatLsVal: 1, ccStatLsSub: 1, ccStatVerVal: 1, ccStatVerSub: 1, ccRoleNotice: 1, ccProgressStepTxt: 1,
    newModDropIcon: 1, newModDropTitle: 1, newModDropSub: 1, newModDropBadge: 1, newModKeyHint: 1,
    upModDropIcon: 1, upModDropTitle: 1, upModDropSub: 1, upModDropBadge: 1,
    emFileDropIcon: 1, emFileDropTitle: 1, emFileDropSub: 1, emFileDropBadge: 1,
    bakDropIcon: 1, bakDropTitle: 1, bakDropSub: 1, bakDropBadge: 1,
    impStuDropIcon: 1, impStuDropTitle: 1, impStuDropSub: 1, impStuDropBadge: 1
  };

  function hashTextKey(str) {
    var h = 5381;
    var s = String(str || '');
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
    return h.toString(36);
  }

  function isIgnoredForCms(el) {
    if (!el || el.nodeType !== 1) return true;
    var cur = el;
    while (cur && cur.nodeType === 1) {
      if (cur.getAttribute && cur.getAttribute('data-ve-ignore') === '1') return true;
      if (cur.id && VE_INTERNAL_SKIP_IDS[cur.id]) return true;
      if (cur.classList && (cur.classList.contains('alert') || cur.classList.contains('inline-status') || cur.classList.contains('toast-item') || cur.classList.contains('pw-eye') || cur.classList.contains('code-eye-btn') || cur.classList.contains('date-cal-btn'))) {
        return true;
      }
      cur = cur.parentElement;
    }
    return false;
  }

  function isInsideNavigationChrome(el) {
    var cur = el;
    while (cur && cur.nodeType === 1) {
      if (cur.id === 'sidebarNav' || cur.id === 'mobileNav' || cur.id === 'btnMobileDrawer') return true;
      if (cur.classList && cur.classList.contains('sb-profile-close')) return true;
      cur = cur.parentElement;
    }
    return false;
  }

  function isStyleOnlyDynamicEl(el) {
    if (!el) return false;
    if (el.id && DYNAMIC_VALUE_IDS[el.id]) return true;
    var cur = el;
    while (cur && cur.nodeType === 1) {
      if (cur.id === 'admStudentsTbody' || cur.id === 'admStudentsMobCards' || cur.id === 'admAuditTbody' || cur.id === 'admAuditMobCards' || cur.id === 'secAlertsList' || cur.id === 'vaultRestorePointsList' || cur.id === 'admSchoolDist' || cur.id === 'admGradeDist' || cur.id === 'admMajorDist' || cur.id === 'admSecuritySummary' || cur.id === 'adminsListGrid' || cur.id === 'permGroupsGrid' || cur.id === 'admModulesLaunchGrid' || cur.id === 'admModulesManagerList' || cur.id === 'stuDynamicModulesGrid' || cur.id === 'impPreviewList') {
        return true;
      }
      cur = cur.parentElement;
    }
    return false;
  }

  function detectCategoryForEl(el) {
    var cur = el;
    while (cur && cur.nodeType === 1) {
      var id = cur.id || '';
      if (id === 'viewAuth') return 'auth';
      if (id === 'secStuHome') return 'student';
      if (id === 'secAdmDashboard') return 'dashboard';
      if (id === 'secAdmStudents') return 'students';
      if (id === 'secAdmModules') return 'modules';
      if (id === 'secAdmAppearance') return 'appearance';
      if (id === 'secAdmHubUpdate') return 'cloud';
      if (id === 'secAdmSecurity') return 'security';
      if (id === 'secAdmSettings') return 'settings';
      if (id === 'secAdmMessages' || id === 'secStuMessages') return 'messages';
      if (id === 'secAdmPermissions' || id === 'secAdmNoPerm') return 'permissions';
      if (id === 'studentModal' || id === 'adminAccountModal' || id === 'importStudentsModal' || id === 'moduleEditModal' || id === 'printPreviewModal' || id === 'pwaModal' || id === 'msgThreadModal') return 'modals';
      if (id === 'rightSidebar' || id === 'mobileNav' || id === 'mainTopHeader' || id === 'mainViewport' || cur.tagName === 'HEADER') return 'shell';
      cur = cur.parentElement;
    }
    return 'shell';
  }

  function isIconOrLogoElement(el) {
    if (!el || el.nodeType !== 1) return false;
    var id = el.id || '';
    if (id === 'hdrLogoWrap' || id === 'authLogoWrap' || id === 'sbAvatar') return true;
    if (el.classList && (el.classList.contains('nav-ico') || el.classList.contains('mob-ico') || el.classList.contains('kpi-icon') || el.classList.contains('mod-icon-box') || el.classList.contains('admin-acc-ava'))) return true;
    return false;
  }

  function isZoneOrBoxElement(el) {
    if (!el || el.nodeType !== 1) return false;
    var id = el.id || '';
    if (id === 'mainTopHeader' || id === 'rightSidebar' || id === 'mobileNav' || id === 'mainViewport') return true;
    if (el.classList && (
      el.classList.contains('card') || el.classList.contains('hero-banner') || el.classList.contains('kpi') ||
      el.classList.contains('cloud-card') || el.classList.contains('cloud-metric-box') ||
      el.classList.contains('sec-score-banner') || el.classList.contains('perm-banner') ||
      el.classList.contains('perm-card') || el.classList.contains('perm-row') || el.classList.contains('perm-presets-bar') ||
      el.classList.contains('perm-target-strip') || el.classList.contains('school-scope-box') ||
      el.classList.contains('admin-acc-card') || el.classList.contains('mod-card') ||
      el.classList.contains('sb-profile') || el.classList.contains('auth-card') || el.classList.contains('auth-hdr') ||
      el.classList.contains('field') || el.classList.contains('toggle-chip') || el.classList.contains('switch-pill') ||
      el.classList.contains('students-toolbar') || el.classList.contains('bulk-mod-bar') ||
      el.classList.contains('modal-box') || el.classList.contains('modal-hdr') || el.classList.contains('iframe-toolbar') ||
      el.classList.contains('desktop-table-wrap') || el.classList.contains('stu-mob-card') || el.classList.contains('smart-file-box')
    )) {
      return true;
    }
    return false;
  }

  function describeElementFa(el) {
    if (!el) return 'عنصر';
    var id = el.id || '';
    if (id === 'mainTopHeader') return 'هدر بالا';
    if (id === 'rightSidebar') return 'منوی سمت راست';
    if (id === 'mobileNav') return 'نوار پایین گوشی';
    if (id === 'mainViewport') return 'پس‌زمینه کل صفحه';
    if (id === 'hdrLogoWrap' || id === 'authLogoWrap') return 'لوگوی اصلی';
    if (id === 'sbAvatar') return 'آواتار پروفایل';
    if (el.classList) {
      if (el.classList.contains('sb-profile')) return 'کادر پروفایل منو';
      if (el.classList.contains('hero-banner')) return 'بنر اصلی';
      if (el.classList.contains('kpi')) return 'کارت آماری';
      if (el.classList.contains('kpi-icon')) return 'آیکون کارت آماری';
      if (el.classList.contains('cloud-card')) return 'کارت فضای ابری';
      if (el.classList.contains('cloud-metric-box')) return 'کادر متریک ابری';
      if (el.classList.contains('sec-score-banner')) return 'بنر امتیاز امنیتی';
      if (el.classList.contains('perm-banner')) return 'بنر مدیریت مدیران';
      if (el.classList.contains('perm-card')) return 'کارت مجوز دسترسی';
      if (el.classList.contains('perm-row')) return 'ردیف کلید دسترسی';
      if (el.classList.contains('admin-acc-card')) return 'کارت مدیر';
      if (el.classList.contains('mod-card')) return 'کارت سامانه';
      if (el.classList.contains('modal-box')) return 'پنجره بازشو (مودال)';
      if (el.classList.contains('modal-hdr')) return 'هدر پنجره بازشو';
      if (el.classList.contains('iframe-toolbar')) return 'نوار بالای سامانه';
      if (el.classList.contains('card')) return 'کارت / بخش';
      if (el.classList.contains('field')) return 'کادر فیلد';
      if (el.classList.contains('nav-ico') || el.classList.contains('mob-ico')) return 'آیکون منو';
      if (el.classList.contains('nav-item') || el.classList.contains('mob-btn')) return 'دکمه منو';
      if (el.classList.contains('auth-card')) return 'کارت صفحه ورود';
      if (el.classList.contains('auth-hdr')) return 'هدر صفحه ورود';
      if (el.classList.contains('desktop-table-wrap')) return 'کادر جدول';
      if (el.classList.contains('stu-mob-card')) return 'کارت کاربر';
    }
    var tag = (el.tagName || '').toUpperCase();
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return 'فیلد ورودی';
    if (tag === 'BUTTON') return 'دکمه';
    if (tag === 'H1' || tag === 'H2' || tag === 'H3') return 'تیتر';
    if (tag === 'LABEL') return 'برچسب فیلد';
    if (tag === 'TH') return 'سرستون جدول';
    return 'نوشته';
  }

  function getDirectVisibleText(el) {
    if (!el) return '';
    var tag = (el.tagName || '').toUpperCase();
    if (tag === 'INPUT' || tag === 'TEXTAREA') return String(el.getAttribute('placeholder') || '').trim();
    if (el.children && el.children.length > 0) {
      var parts = [];
      for (var i = 0; i < el.childNodes.length; i++) {
        if (el.childNodes[i].nodeType === 3) {
          var t = el.childNodes[i].nodeValue.replace(/\s+/g, ' ').trim();
          if (t) parts.push(t);
        }
      }
      return parts.join(' ').trim();
    }
    return String(el.textContent || '').replace(/\s+/g, ' ').trim();
  }

  function setDirectVisibleText(el, newVal) {
    if (!el) return;
    var tag = (el.tagName || '').toUpperCase();
    if (tag === 'INPUT' || tag === 'TEXTAREA') { el.setAttribute('placeholder', newVal); return; }
    if (el.children && el.children.length > 0) {
      for (var i = 0; i < el.childNodes.length; i++) {
        if (el.childNodes[i].nodeType === 3 && el.childNodes[i].nodeValue.trim() !== '') {
          el.childNodes[i].nodeValue = newVal + ' ';
          return;
        }
      }
      el.insertBefore(document.createTextNode(newVal + ' '), el.firstChild);
      return;
    }
    el.textContent = newVal;
  }

  function ensureElementCmsKey(el) {
    if (!el || el.nodeType !== 1) return '';
    if (el.dataset && el.dataset.htKey) return el.dataset.htKey;

    var tag = (el.tagName || '').toUpperCase();
    var isPh = (tag === 'INPUT' || tag === 'TEXTAREA');
    var isIcon = isIconOrLogoElement(el);
    var isBox = isZoneOrBoxElement(el);
    var orig = isIcon ? String(el.textContent || '').trim() : getDirectVisibleText(el);
    var cat = detectCategoryForEl(el);
    var key = '';

    if (el.id) {
      key = (isPh ? 'ph:' : (isIcon ? 'ico:' : 'id:')) + el.id;
    } else if (el.getAttribute && el.getAttribute('data-nav-key')) {
      key = 'navbox:' + el.getAttribute('data-nav-key');
    } else if (el.parentElement && el.parentElement.getAttribute && el.parentElement.getAttribute('data-nav-key')) {
      key = (isIcon ? 'navico:' : 'nav:') + el.parentElement.getAttribute('data-nav-key');
    } else {
      var parentEl = el.parentElement;
      var sibIdx = 0;
      if (parentEl) {
        for (var i = 0; i < parentEl.children.length; i++) {
          if (parentEl.children[i] === el) { sibIdx = i; break; }
        }
      }
      var cleanCls = function (c) {
        return String(c || '').replace(/\b(?:ve-hover-target|ve-selected-target|ve-user-hidden|ve-user-hide-mobile|ve-user-hide-desktop|active|hidden|open|drawer-open|perm-hidden|has-unread|is-unread|is-paused|is-specific-student)\b/g, '').replace(/\s+/g, ' ').trim();
      };
      var sig = orig || (cleanCls(el.className) + '_' + sibIdx + '_' + (parentEl ? (parentEl.id || cleanCls(parentEl.className)) : ''));
      var prefix = isPh ? 'ph:' : (isIcon ? 'ico:' : (isBox ? 'box:' : 'tx:'));
      key = prefix + cat + ':' + tag.toLowerCase() + ':' + hashTextKey(sig);
    }

    el.dataset.htKey = key;
    if (el.dataset.htOrig === undefined) el.dataset.htOrig = orig;
    if (el.dataset.htOrigTitle === undefined) el.dataset.htOrigTitle = String(el.getAttribute('title') || '');
    if (isIcon && el.dataset.htOrigHtml === undefined) el.dataset.htOrigHtml = el.innerHTML;
    el.dataset.htKind = isPh ? 'placeholder' : (isIcon ? 'icon' : (isBox ? 'box' : 'text'));
    el.dataset.htCat = cat;
    return key;
  }

  function resolveEditableTarget(rawEl, allowBoxes) {
    if (!rawEl || rawEl.nodeType !== 1) return null;
    if (isIgnoredForCms(rawEl)) return null;

    var cur = rawEl;
    if (cur.tagName === 'IMG' && cur.parentElement && isIconOrLogoElement(cur.parentElement)) {
      return cur.parentElement;
    }
    if (isIconOrLogoElement(cur)) return cur;

    var rawTag = (cur.tagName || '').toUpperCase();
    if (rawTag === 'SELECT') return allowBoxes ? cur : null;
    if ((rawTag === 'INPUT' && cur.type !== 'checkbox' && cur.type !== 'radio' && cur.type !== 'file' && cur.type !== 'color' && cur.type !== 'range' && cur.type !== 'hidden') || rawTag === 'TEXTAREA') {
      if (cur.id && cur.id.indexOf('ap_') === 0) return null;
      if (cur.id === 'cmsSearchInput') return null;
      return cur;
    }

    var steps = 0;
    while (cur && cur.nodeType === 1 && steps < 5) {
      if (isIgnoredForCms(cur)) return null;
      if (isIconOrLogoElement(cur)) return cur;
      var t = (cur.tagName || '').toUpperCase();
      if (t === 'IFRAME' || t === 'SVG') return null;

      if (cur.classList && (cur.classList.contains('nav-item') || cur.classList.contains('mob-btn'))) {
        if (allowBoxes && rawEl === cur) return cur;
        var innerTxt = cur.querySelector('.nav-txt, .mob-lbl');
        if (innerTxt) return innerTxt;
      }
      if (cur.classList && cur.classList.contains('hdr-btn')) {
        if (allowBoxes) return cur;
        var lblSp = cur.querySelector('.btn-lbl-hide-xs');
        if (lblSp) return lblSp;
      }
      if (t === 'LABEL' && cur.querySelector('input[type="checkbox"]')) {
        if (allowBoxes && cur.classList && (cur.classList.contains('perm-row') || cur.classList.contains('switch-pill') || cur.classList.contains('toggle-chip'))) {
          return cur;
        }
        var spans = cur.querySelectorAll('span');
        for (var si = spans.length - 1; si >= 0; si--) {
          if (!spans[si].classList.contains('switch-track') && !spans[si].classList.contains('perm-switch') && !spans[si].classList.contains('req') && spans[si].textContent.trim()) {
            return spans[si];
          }
        }
        return allowBoxes ? cur : null;
      }
      if (t === 'H1' || t === 'H2' || t === 'H3' || t === 'H4' || t === 'P' || t === 'LABEL' || t === 'BUTTON' || t === 'TH' || t === 'SUMMARY' || t === 'STRONG') {
        if (getDirectVisibleText(cur).length > 0) return cur;
      }
      if ((t === 'SPAN' || t === 'DIV') && cur.children.length === 0) {
        var txt = (cur.textContent || '').trim();
        if (txt.length >= 1 && (allowBoxes || !/^[۰-۹0-9%+\-\s.:/—]+$/.test(txt))) return cur;
      }
      if (allowBoxes && isZoneOrBoxElement(cur)) return cur;
      cur = cur.parentElement;
      steps++;
    }
    return null;
  }

  function collectBreadcrumbChain(el) {
    var chain = [];
    if (!el) return chain;
    ensureElementCmsKey(el);
    chain.push(el);
    var cur = el.parentElement;
    while (cur && cur.nodeType === 1 && chain.length < 5) {
      if (isIgnoredForCms(cur)) break;
      if (isZoneOrBoxElement(cur) || (cur.classList && (cur.classList.contains('nav-item') || cur.classList.contains('mob-btn') || cur.classList.contains('hdr-btn')))) {
        ensureElementCmsKey(cur);
        chain.push(cur);
      }
      if (cur.id === 'mainTopHeader' || cur.id === 'rightSidebar' || cur.id === 'mobileNav' || cur.id === 'mainViewport' || cur.id === 'viewAuth') break;
      cur = cur.parentElement;
    }
    return chain;
  }

  function collectAllEditableDomElements() {
    var selector = [
      'h1', 'h2', 'h3', 'h4', 'p', 'label', 'button', 'th', 'summary',
      '.hdr-title', '.sb-section-lbl', '.nav-txt', '.mob-lbl', '.kpi-lbl',
      '.cloud-metric-lbl', '.hero-eyebrow', '.auth-hint', '.color-field span',
      '.range-top span:first-child', '.toggle-chip span', '.switch-pill span:last-child',
      'input[placeholder]', 'textarea[placeholder]'
    ].join(',');

    var rawList = document.querySelectorAll(selector);
    var out = [];
    var seenEls = [];

    for (var i = 0; i < rawList.length; i++) {
      var cand = resolveEditableTarget(rawList[i], false);
      if (!cand || seenEls.indexOf(cand) !== -1) continue;
      if (isStyleOnlyDynamicEl(cand)) continue;
      if (cand.id === 'btnThemeToggle' || cand.id === 'btnAuthTheme' || cand.id === 'btnForceCacheRefresh' || cand.id === 'btnAuthCacheRefresh') continue;
      if (isIconOrLogoElement(cand)) continue;
      var key = ensureElementCmsKey(cand);
      if (!key) continue;
      var orig = cand.dataset.htOrig || '';
      if (cand.dataset.htKind === 'text' && orig.length < 2) continue;
      seenEls.push(cand);
      out.push(cand);
    }
    return out;
  }

  function ensureAllLandmarksKeyed() {
    var q = '#mainTopHeader, #rightSidebar, #mobileNav, #mainViewport, #hdrLogoWrap, #authLogoWrap, #sbAvatar, .sb-profile, .hero-banner, .card, .kpi, .kpi-icon, .cloud-card, .cloud-metric-box, .sec-score-banner, .perm-banner, .perm-card, .perm-row, .perm-presets-bar, .perm-target-strip, .school-scope-box, .admin-acc-card, .admin-acc-ava, .mod-card, .mod-icon-box, .field, .nav-item, .nav-ico, .mob-btn, .mob-ico, .hdr-btn, .auth-card, .auth-hdr, .students-toolbar, .bulk-mod-bar, .toggle-chip, .switch-pill, .modal-box, .modal-hdr, .iframe-toolbar, .desktop-table-wrap, .stu-mob-card, .smart-file-box';
    var list = document.querySelectorAll(q);
    for (var i = 0; i < list.length; i++) {
      if (!isIgnoredForCms(list[i])) ensureElementCmsKey(list[i]);
    }
  }

  function applyAllCustomTexts() {
    var ct = (state.appearance && state.appearance.custom_texts) ? state.appearance.custom_texts : {};
    var ctit = (state.appearance && state.appearance.custom_titles) ? state.appearance.custom_titles : {};
    var els = collectAllEditableDomElements();
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var key = el.dataset.htKey;
      if (!key) continue;
      if (!(el.id && CORE_ID_TO_AP_KEY[el.id])) {
        if (Object.prototype.hasOwnProperty.call(ct, key) && ct[key] !== undefined && ct[key] !== '') {
          setDirectVisibleText(el, ct[key]);
          el.dataset.htCustomTextApplied = '1';
        } else if (el.dataset.htCustomTextApplied === '1' && el.dataset.htOrig !== undefined) {
          setDirectVisibleText(el, el.dataset.htOrig);
          el.dataset.htCustomTextApplied = '';
        }
      }
    }
    // Apply custom hover tooltips
    var allKeyed = document.querySelectorAll('[data-ht-key]');
    for (var j = 0; j < allKeyed.length; j++) {
      var kel = allKeyed[j];
      var kk = kel.dataset.htKey;
      if (kk && Object.prototype.hasOwnProperty.call(ctit, kk) && ctit[kk]) {
        kel.setAttribute('title', ctit[kk]);
      } else if (kel.dataset.htOrigTitle !== undefined && kel.getAttribute('title') !== kel.dataset.htOrigTitle) {
        if (kel.dataset.htOrigTitle) kel.setAttribute('title', kel.dataset.htOrigTitle);
        else kel.removeAttribute('title');
      }
    }
  }

  function applyAllVisualOverrides() {
    ensureAllLandmarksKeyed();
    var stylesMap = (state.appearance && state.appearance.custom_styles) ? state.appearance.custom_styles : {};
    var iconsMap  = (state.appearance && state.appearance.custom_icons)  ? state.appearance.custom_icons  : {};

    var cssLines = [];
    var allKeyed = document.querySelectorAll('[data-ht-key]');
    for (var k = 0; k < allKeyed.length; k++) {
      allKeyed[k].classList.remove('ve-user-hidden', 've-user-hide-mobile', 've-user-hide-desktop');
    }

    for (var sk in stylesMap) {
      if (!Object.prototype.hasOwnProperty.call(stylesMap, sk)) continue;
      var st = stylesMap[sk];
      if (!st || typeof st !== 'object') continue;
      var sel = '[data-ht-key="' + sk.replace(/"/g, '') + '"]';
      var props = [];

      // Background: Image > Gradient > Solid > Transparent
      var ang = (st.bgAngle !== undefined && st.bgAngle !== '') ? Number(st.bgAngle) : 125;
      if (st.bgImage && isValidLogoDataUrl(st.bgImage)) {
        var szMode = st.bgSize === 'contain' ? 'contain' : 'cover';
        props.push('background-image: url("' + st.bgImage.replace(/"/g, '') + '") !important');
        props.push('background-size: ' + szMode + ' !important');
        props.push('background-position: center !important');
        props.push('background-repeat: no-repeat !important');
        if (st.bg && st.bg !== 'transparent') props.push('background-color: ' + st.bg + ' !important');
      } else if (st.bg && st.bg2) {
        props.push('background: linear-gradient(' + ang + 'deg, ' + st.bg + ', ' + st.bg2 + ') !important');
      } else if (st.bg === 'transparent') {
        props.push('background: transparent !important');
      } else if (st.bg) {
        props.push('background: ' + st.bg + ' !important');
      }

      if (st.backdropBlur !== undefined && st.backdropBlur !== '' && Number(st.backdropBlur) > 0) {
        props.push('-webkit-backdrop-filter: blur(' + st.backdropBlur + 'px) !important');
        props.push('backdrop-filter: blur(' + st.backdropBlur + 'px) !important');
      }

      if (st.color) props.push('color: ' + st.color + ' !important');
      if (st.borderColor) props.push('border-color: ' + st.borderColor + ' !important');
      if (st.borderWidth !== undefined && st.borderWidth !== '') {
        props.push('border-width: ' + st.borderWidth + 'px !important');
        if (Number(st.borderWidth) > 0 && !st.borderStyle) props.push('border-style: solid !important');
      }
      if (st.borderStyle) props.push('border-style: ' + st.borderStyle + ' !important');
      if (st.radius !== undefined && st.radius !== '') props.push('border-radius: ' + st.radius + 'px !important');

      if (st.padY !== undefined && st.padY !== '') {
        props.push('padding-top: ' + st.padY + 'px !important');
        props.push('padding-bottom: ' + st.padY + 'px !important');
      }
      if (st.padX !== undefined && st.padX !== '') {
        props.push('padding-right: ' + st.padX + 'px !important');
        props.push('padding-left: ' + st.padX + 'px !important');
      }
      if (st.marginTop !== undefined && st.marginTop !== '') props.push('margin-top: ' + st.marginTop + 'px !important');
      if (st.marginBottom !== undefined && st.marginBottom !== '') props.push('margin-bottom: ' + st.marginBottom + 'px !important');

      if (st.fontFamily) {
        ensureExtraFontLoaded(st.fontFamily);
        var fStack = st.fontFamily === 'Tahoma' ? "Tahoma, sans-serif" : ("'" + st.fontFamily + "', 'Vazirmatn', Tahoma, sans-serif");
        props.push('font-family: ' + fStack + ' !important');
      }
      if (st.fontSize !== undefined && st.fontSize !== '') props.push('font-size: ' + st.fontSize + 'px !important');
      if (st.fontWeight) props.push('font-weight: ' + st.fontWeight + ' !important');
      if (st.lineHeight !== undefined && st.lineHeight !== '') props.push('line-height: ' + st.lineHeight + ' !important');
      if (st.letterSpacing !== undefined && st.letterSpacing !== '') props.push('letter-spacing: ' + st.letterSpacing + 'px !important');
      if (st.fontStyle) props.push('font-style: ' + st.fontStyle + ' !important');
      if (st.textDecoration) props.push('text-decoration: ' + st.textDecoration + ' !important');
      if (st.textAlign) props.push('text-align: ' + st.textAlign + ' !important');

      if (st.minHeight !== undefined && st.minHeight !== '') props.push('min-height: ' + st.minHeight + 'px !important');
      if (st.fullWidth === true) {
        props.push('width: 100% !important');
      } else if (st.width !== undefined && st.width !== '') {
        props.push('width: ' + st.width + 'px !important');
        props.push('max-width: 100% !important');
        if (sk === 'id:rightSidebar') props.push('flex-basis: ' + st.width + 'px !important');
      }
      if (st.maxWidth !== undefined && st.maxWidth !== '') props.push('max-width: ' + st.maxWidth + 'px !important');
      if (st.flexOrder !== undefined && st.flexOrder !== '') props.push('order: ' + st.flexOrder + ' !important');
      if (st.scale !== undefined && st.scale !== '' && Number(st.scale) !== 100) {
        props.push('transform: scale(' + (Number(st.scale) / 100) + ') !important');
      }
      if (st.opacity !== undefined && st.opacity !== '') props.push('opacity: ' + (Number(st.opacity) / 100) + ' !important');

      if (st.shadow === 'none') props.push('box-shadow: none !important');
      else if (st.shadow === 'soft') props.push('box-shadow: 0 6px 18px -6px rgba(15,23,42,0.16) !important');
      else if (st.shadow === 'medium') props.push('box-shadow: 0 12px 28px -8px rgba(15,23,42,0.26) !important');
      else if (st.shadow === 'elevated') props.push('box-shadow: 0 20px 44px -10px rgba(15,23,42,0.38) !important');
      else if (st.shadow === 'glow') props.push('box-shadow: 0 0 24px rgba(var(--accent-rgb), 0.48) !important');

      if (props.length) cssLines.push(sel + ' { ' + props.join('; ') + '; }');

      // Hover rules!
      var hProps = [];
      if (st.hoverBg) hProps.push('background: ' + st.hoverBg + ' !important');
      if (st.hoverColor) hProps.push('color: ' + st.hoverColor + ' !important');
      if (hProps.length) cssLines.push(sel + ':hover { ' + hProps.join('; ') + '; }');

      // Visibility flags
      if (st.hidden === true || st.hideMobile === true || st.hideDesktop === true) {
        var hEls = document.querySelectorAll(sel);
        for (var hi = 0; hi < hEls.length; hi++) {
          if (st.hidden === true) hEls[hi].classList.add('ve-user-hidden');
          if (st.hideMobile === true) hEls[hi].classList.add('ve-user-hide-mobile');
          if (st.hideDesktop === true) hEls[hi].classList.add('ve-user-hide-desktop');
        }
      }
    }

    // Apply custom_icons & logo sizing
    var iconEls = document.querySelectorAll('[data-ht-kind="icon"]');
    for (var ii = 0; ii < iconEls.length; ii++) {
      var ie = iconEls[ii];
      var ik = ie.dataset.htKey;
      var cfg = ik ? iconsMap[ik] : null;
      if (cfg && typeof cfg === 'object') {
        if (cfg.imgDataUrl && isValidLogoDataUrl(cfg.imgDataUrl)) {
          ie.classList.add('has-logo');
          ie.innerHTML = '<img src="' + escHtml(cfg.imgDataUrl) + '" alt="" class="ve-icon-img">';
        } else if (cfg.emoji) {
          ie.classList.remove('has-logo');
          ie.textContent = cfg.emoji;
        }
        var iprops = [];
        if (cfg.size) {
          iprops.push('width: ' + cfg.size + 'px !important');
          iprops.push('height: ' + cfg.size + 'px !important');
          iprops.push('font-size: ' + Math.round(cfg.size * 0.52) + 'px !important');
        }
        if (cfg.radius !== undefined && cfg.radius !== '') {
          iprops.push('border-radius: ' + cfg.radius + '% !important');
        }
        if (iprops.length) cssLines.push('[data-ht-key="' + ik.replace(/"/g, '') + '"] { ' + iprops.join('; ') + '; }');
      } else if (ie.dataset.htOrigHtml !== undefined && ie.dataset.htCustomApplied === '1') {
        ie.classList.remove('has-logo');
        ie.innerHTML = ie.dataset.htOrigHtml;
        ie.dataset.htCustomApplied = '';
      }
      if (cfg && (cfg.imgDataUrl || cfg.emoji)) ie.dataset.htCustomApplied = '1';
    }

    var tag = $('hubVisualStylesTag');
    if (tag) tag.textContent = cssLines.join('\n');
  }

  function updateCmsEditedBadge() {
    var ct = (state.appearance && state.appearance.custom_texts)  ? Object.keys(state.appearance.custom_texts).length  : 0;
    var cti = (state.appearance && state.appearance.custom_titles) ? Object.keys(state.appearance.custom_titles).length : 0;
    var cs = (state.appearance && state.appearance.custom_styles) ? Object.keys(state.appearance.custom_styles).length : 0;
    var ci = (state.appearance && state.appearance.custom_icons)  ? Object.keys(state.appearance.custom_icons).length  : 0;
    var total = ct + cti + cs + ci;
    var pill = $('cmsEditedCountPill');
    if (pill) {
      pill.textContent = toFa(total) + ' تغییر سفارشی (' + toFa(ct + cti) + ' متن • ' + toFa(cs + ci) + ' استایل/لوگو)';
      pill.className = total > 0 ? 'pill pill-green' : 'pill pill-indigo';
    }
    var btnLst = $('veBtnEditedList');
    if (btnLst) btnLst.textContent = '🗂️ تغییرات (' + toFa(total) + ')';
    if ($('veBtnUndo')) $('veBtnUndo').disabled = !state.veUndoStack || state.veUndoStack.length === 0;
    if ($('veBtnRedo')) $('veBtnRedo').disabled = !state.veRedoStack || state.veRedoStack.length === 0;
  }

  function renderCmsCategoriesBar() {
    var bar = $('cmsCatBar');
    if (!bar) return;
    var html = '';
    for (var i = 0; i < CMS_CATEGORIES.length; i++) {
      var c = CMS_CATEGORIES[i];
      html += '<button type="button" class="cms-cat-btn' + (state.cmsActiveCat === c.id ? ' active' : '') + '" onclick="Portal.setCmsCategory(\'' + c.id + '\')">' + escHtml(c.label) + '</button>';
    }
    bar.innerHTML = html;
  }

  function captureVeSnapshot() {
    return {
      custom_texts: cloneDeepSafe(state.appearance.custom_texts || {}),
      custom_titles: cloneDeepSafe(state.appearance.custom_titles || {}),
      custom_styles: cloneDeepSafe(state.appearance.custom_styles || {}),
      custom_icons: cloneDeepSafe(state.appearance.custom_icons || {})
    };
  }

  function pushVeUndoSnapshot() {
    state.veUndoStack.push(captureVeSnapshot());
    if (state.veUndoStack.length > 30) state.veUndoStack.shift();
    state.veRedoStack = [];
    updateCmsEditedBadge();
  }

  function triggerCmsAutoSave() {
    try { localStorage.setItem(APPEARANCE_CACHE_KEY, JSON.stringify(state.appearance)); } catch (e) {}
    updateCmsEditedBadge();
    if (state.autoSaveEnabled) {
      if (state.apAutoSaveTimer) clearTimeout(state.apAutoSaveTimer);
      state.apAutoSaveTimer = setTimeout(function () {
        Portal.saveAppearance(true, true);
      }, 1100);
    }
  }

  function syncVeJumpDropdown(val) {
    var sel = $('veJumpSelect');
    if (!sel) return;
    if (val) {
      sel.value = val;
      if (sel.selectedIndex === -1) sel.selectedIndex = 0;
    } else {
      sel.selectedIndex = 0;
    }
  }

  function clearVeHover() {
    if (state.veHoverEl) {
      state.veHoverEl.classList.remove('ve-hover-target');
      state.veHoverEl = null;
    }
    var pill = $('veFloatPill');
    if (pill) pill.classList.add('hidden');
  }

  function clearVeSelected() {
    if (state.veSelectedEl) {
      state.veSelectedEl.classList.remove('ve-selected-target');
      state.veSelectedEl = null;
    }
  }

  function positionVePill(el) {
    var pill = $('veFloatPill');
    if (!pill || !el) return;
    var rect = el.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) { pill.classList.add('hidden'); return; }
    var top = Math.max(26, rect.top - 4);
    var left = Math.min(window.innerWidth - 150, Math.max(8, rect.left + (rect.width / 2) - 68));
    pill.style.top = top + 'px';
    pill.style.left = left + 'px';
    pill.textContent = '🎨 ویرایش ' + describeElementFa(el);
    pill.classList.remove('hidden');
  }

  function onVeMouseOver(ev) {
    if (!state.veActive || state.veSubMode === 'nav') return;
    if (state.veSubMode === 'pick' && isInsideNavigationChrome(ev.target)) {
      clearVeHover();
      return;
    }
    var target = resolveEditableTarget(ev.target, true);
    if (!target) { clearVeHover(); return; }
    ensureElementCmsKey(target);
    if (state.veHoverEl !== target) {
      clearVeHover();
      state.veHoverEl = target;
      target.classList.add('ve-hover-target');
    }
    positionVePill(target);
  }

  function onVeClickCapture(ev) {
    if (!state.veActive || state.veSubMode === 'nav') return;
    // Holding Alt lets any button/link perform its normal action even in edit mode!
    if (ev.altKey) return;
    if (isIgnoredForCms(ev.target)) return;
    // In 'pick' mode (DEFAULT), sidebar & mobile navigation ALWAYS work freely so user can roam across ALL pages!
    if (state.veSubMode === 'pick' && isInsideNavigationChrome(ev.target)) return;

    var target = resolveEditableTarget(ev.target, true);
    if (!target) return;
    ensureElementCmsKey(target);
    ev.preventDefault();
    ev.stopPropagation();
    if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
    clearVeHover();
    Portal.openVisualInspector(target);
  }

  var veEventsBound = false;
  var veDragBound = false;
  function bindVeListenersOnce() {
    if (!veEventsBound) {
      veEventsBound = true;
      document.addEventListener('mouseover', onVeMouseOver, true);
      document.addEventListener('click', onVeClickCapture, true);
    }
    if (!veDragBound) {
      veDragBound = true;
      var hdr = $('veInspHeader');
      var box = $('veInspectorDrawer');
      if (hdr && box) {
        var dragging = false, startX = 0, startY = 0, origLeft = 0, origTop = 0;
        hdr.addEventListener('mousedown', function (e) {
          if (window.innerWidth <= 768) return;
          if (e.target && e.target.closest && e.target.closest('button')) return;
          dragging = true;
          var r = box.getBoundingClientRect();
          startX = e.clientX; startY = e.clientY;
          origLeft = r.left; origTop = r.top;
          box.classList.remove('is-right');
          box.style.right = 'auto';
          box.style.left = origLeft + 'px';
          box.style.top = origTop + 'px';
          e.preventDefault();
        });
        document.addEventListener('mousemove', function (e) {
          if (!dragging) return;
          var nl = Math.min(window.innerWidth - 120, Math.max(6, origLeft + (e.clientX - startX)));
          var nt = Math.min(window.innerHeight - 80, Math.max(6, origTop + (e.clientY - startY)));
          box.style.left = nl + 'px';
          box.style.top = nt + 'px';
        });
        document.addEventListener('mouseup', function () { dragging = false; });
      }
    }
  }

  function applyHubRuntimePatch() {
    var hp = state.hubPatch || {};
    var styleEl = $('hubRuntimeCustomCss');
    if (styleEl) styleEl.textContent = sanitizeCssClient(hp.custom_css || '');

    var bar = $('hubAnnouncementBar');
    if (bar) {
      if (hp.announcement_text) {
        var tMap = { ok: 'alert-ok', warn: 'alert-warn', err: 'alert-err', info: 'alert-info' };
        bar.className = 'hub-announce ' + (tMap[hp.announcement_type] || 'alert-info');
        bar.textContent = '📢 ' + hp.announcement_text;
        bar.classList.remove('hidden');
      } else {
        bar.classList.add('hidden');
      }
    }

    var maint = $('authMaintNotice');
    if (maint) maint.classList.toggle('hidden', !hp.maintenance_mode);
  }


  var COLLAPSED_PANELS_KEY = 'sm_collapsed_panels_v1';
  var CHEVRON_SVG_HTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>';

  function loadCollapsedPanelsMap() {
    try {
      var raw = localStorage.getItem(COLLAPSED_PANELS_KEY);
      var obj = raw ? JSON.parse(raw) : {};
      return (obj && typeof obj === 'object') ? obj : {};
    } catch (e) { return {}; }
  }

  function saveCollapsedPanelsMap(map) {
    try { localStorage.setItem(COLLAPSED_PANELS_KEY, JSON.stringify(map || {})); } catch (e) {}
  }

  function getDirectCollapsibleHeader(panel) {
    if (!panel || !panel.children) return null;
    for (var i = 0; i < panel.children.length; i++) {
      var ch = panel.children[i];
      if (ch && ch.classList && ch.classList.contains('cp-hdr')) return ch;
    }
    return null;
  }

  function setPanelCollapsedState(panel, collapsed, skipSave) {
    if (!panel) return;
    var isCol = !!collapsed;
    panel.classList.toggle('is-collapsed', isCol);
    var hdr = getDirectCollapsibleHeader(panel);
    var btn = null;
    if (hdr && hdr.children) {
      for (var i = 0; i < hdr.children.length; i++) {
        if (hdr.children[i].classList && hdr.children[i].classList.contains('cp-toggle-btn')) {
          btn = hdr.children[i];
          break;
        }
      }
    }
    if (btn) {
      btn.setAttribute('aria-expanded', isCol ? 'false' : 'true');
      btn.setAttribute('title', isCol ? 'باز کردن این بخش' : 'جمع کردن این بخش');
    }
    if (!skipSave && panel.dataset.cpKey) {
      var map = loadCollapsedPanelsMap();
      if (isCol) map[panel.dataset.cpKey] = 1;
      else delete map[panel.dataset.cpKey];
      saveCollapsedPanelsMap(map);
    }
  }

  function findSectionIdForEl(el) {
    var cur = el;
    while (cur && cur !== document.body) {
      if (cur.tagName && cur.tagName.toUpperCase() === 'SECTION' && cur.id) return cur.id;
      cur = cur.parentElement;
    }
    return 'root';
  }

  function initCollapsiblePanels(rootEl) {
    var scope = rootEl || $('mainViewport');
    if (!scope) return;
    var savedMap = loadCollapsedPanelsMap();
    var candidates = scope.querySelectorAll('.card, .cloud-card, .msg-storage-card, .cms-all-box, .school-scope-box, .perm-card, [data-collapsible="1"]');
    var idxPerSec = {};

    for (var i = 0; i < candidates.length; i++) {
      var panel = candidates[i];
      if (!panel || panel.dataset.cpInit === '1') continue;
      if (panel.getAttribute('data-no-collapse') === '1') continue;
      if (panel.closest && panel.closest('.modal-backdrop')) continue;

      var firstChild = null;
      for (var c = 0; c < panel.children.length; c++) {
        var ch = panel.children[c];
        if (ch && ch.nodeType === 1) { firstChild = ch; break; }
      }
      if (!firstChild || panel.children.length < 2) continue;

      var hdrEl = null;
      var fCls = ' ' + String(firstChild.className || '') + ' ';
      var fTag = (firstChild.tagName || '').toUpperCase();
      if (
        fCls.indexOf(' card-header-row ') !== -1 ||
        fCls.indexOf(' cloud-top-row ') !== -1 ||
        fCls.indexOf(' perm-card-hdr ') !== -1
      ) {
        hdrEl = firstChild;
      } else if (
        fTag === 'H2' || fTag === 'H3' || fTag === 'H4' ||
        fCls.indexOf(' card-title ') !== -1 ||
        fCls.indexOf(' sec-group-title ') !== -1 ||
        fCls.indexOf(' cp-sub-title ') !== -1
      ) {
        hdrEl = document.createElement('div');
        hdrEl.className = 'cp-hdr-auto';
        panel.insertBefore(hdrEl, firstChild);
        hdrEl.appendChild(firstChild);
      } else {
        continue;
      }

      var secId = findSectionIdForEl(panel);
      idxPerSec[secId] = (idxPerSec[secId] || 0) + 1;
      var cpKey = secId + ':' + (panel.id || ('p' + idxPerSec[secId]));
      panel.dataset.cpInit = '1';
      panel.dataset.cpKey = cpKey;
      panel.classList.add('cp-panel');
      hdrEl.classList.add('cp-hdr');

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cp-toggle-btn';
      btn.setAttribute('data-ve-ignore', '1');
      btn.setAttribute('aria-expanded', 'true');
      btn.setAttribute('title', 'جمع کردن این بخش');
      btn.innerHTML = CHEVRON_SVG_HTML;
      hdrEl.appendChild(btn);

      (function (targetPanel, toggleBtn, headerNode) {
        toggleBtn.addEventListener('click', function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          setPanelCollapsedState(targetPanel, !targetPanel.classList.contains('is-collapsed'), false);
        });
        headerNode.addEventListener('click', function (ev) {
          if (state.veActive) return;
          var t = ev.target;
          if (t && t.closest && t.closest('button, a, input, select, textarea, label, [role="button"]')) return;
          setPanelCollapsedState(targetPanel, !targetPanel.classList.contains('is-collapsed'), false);
        });
      })(panel, btn, hdrEl);

      if (savedMap[cpKey]) {
        setPanelCollapsedState(panel, true, true);
      }
    }
  }

  function expandPanelContaining(el) {
    if (!el) return;
    var cur = el;
    while (cur && cur !== document.body) {
      if (cur.classList && cur.classList.contains('cp-panel') && cur.classList.contains('is-collapsed')) {
        setPanelCollapsedState(cur, false, false);
      }
      cur = cur.parentElement;
    }
  }

  function hideAllSections() {
    var ids = ['secStuHome', 'secStuMessages', 'secModuleHost', 'secAdmDashboard', 'secAdmStudents', 'secAdmAppearance', 'secAdmModules', 'secAdmHubUpdate', 'secAdmSecurity', 'secAdmSettings', 'secAdmMessages', 'secAdmPermissions', 'secAdmIntelligence', 'secAdmNoPerm'];
    for (var i = 0; i < ids.length; i++) {
      var el = $(ids[i]);
      if (el) el.classList.add('hidden');
    }
    var vp = $('mainViewport');
    if (vp) { vp.classList.remove('iframe-mode'); vp.scrollTop = 0; }
    document.body.classList.remove('module-fullscreen-active');
    if ($('modFloatMenu')) $('modFloatMenu').classList.add('hidden');
    if (typeof Portal !== 'undefined' && Portal.closeExportMenu) Portal.closeExportMenu();
    if (document.fullscreenElement && document.exitFullscreen) {
      try { document.exitFullscreen(); } catch (e) {}
    }
  }

  function findModule(moduleKey) {
    for (var i = 0; i < state.modules.length; i++) {
      if (state.modules[i].module_key === moduleKey) return state.modules[i];
    }
    return null;
  }


  function isMasterUser() {
    return Boolean(state.user && state.user.role === 'admin' && state.user.is_master === true);
  }

  function isEffectiveStudentView() {
    return Boolean(state.user && (state.user.role === 'student' || (state.user.role === 'admin' && state.adminStudentPreview === true)));
  }


  function syncHeaderMessagesBadge() {
    var btn = $('btnHeaderMessages');
    var bdg = $('hdrMsgUnreadBadge');
    if (!btn) return;
    var showBtn = Boolean(state.user && state.user.role === 'admin' && !state.adminStudentPreview && hasAdmPerm('tab_messages'));
    btn.classList.toggle('hidden', !showBtn);
    var cnt = Number(state.unreadMessagesCount || 0);
    btn.classList.toggle('has-unread', showBtn && cnt > 0);
    if (bdg) {
      if (cnt > 0) {
        bdg.textContent = toFa(cnt > 99 ? '99+' : cnt);
        bdg.classList.remove('hidden');
      } else {
        bdg.classList.add('hidden');
      }
    }
  }


  function isUserMessagingAllowedClient(cfg, userId) {
    var c = cfg || {};
    var mode = c.access_mode || 'all';
    var uid = Number(userId || 0);
    if (mode === 'none') return false;
    if (mode === 'selective') {
      var al = Array.isArray(c.allowed_user_ids) ? c.allowed_user_ids : [];
      for (var i = 0; i < al.length; i++) { if (Number(al[i]) === uid) return true; }
      return false;
    }
    var bl = Array.isArray(c.blocked_user_ids) ? c.blocked_user_ids : [];
    for (var j = 0; j < bl.length; j++) { if (Number(bl[j]) === uid) return false; }
    return true;
  }

  function canCurrentUserUseMessages() {
    if (!state.user) return false;
    if (state.user.role === 'student') {
      if (state.canUseMessages === false) return false;
      return isUserMessagingAllowedClient(state.msgConfig, state.user.id);
    }
    if (state.user.role === 'admin' && state.adminStudentPreview) {
      if (state.previewStudentId > 0) return isUserMessagingAllowedClient(state.msgConfig, state.previewStudentId);
      return !(state.msgConfig && state.msgConfig.access_mode === 'none');
    }
    return true;
  }

  function isSpecificStudentPreview() {
    return Boolean(state.user && state.user.role === 'admin' && state.adminStudentPreview === true && Number(state.previewStudentId || 0) > 0 && state.previewStudentObj);
  }

  function getEffectiveStudentModules() {
    var activeMods = (state.modules || []).filter(function (m) { return m.enabled; });
    if (isSpecificStudentPreview()) {
      var allowedMap = state.previewStudentObj.allowed_modules;
      if (allowedMap && typeof allowedMap === 'object') {
        activeMods = activeMods.filter(function (m) {
          return allowedMap[m.module_key] !== false;
        });
      }
    }
    return activeMods;
  }

  function populatePreviewStudentDropdown() {
    var sel = $('stuPreviewStudentSelect');
    if (!sel) return;
    var list = state.adminStudents || [];
    var html = '<option value="0">🧪 حالت آزمایشی عمومی (سندباکس)</option>';
    for (var i = 0; i < list.length; i++) {
      var s = list[i];
      var nm = ((s.firstName || '') + ' ' + (s.lastName || '')).trim() || s.nationalId;
      var meta = [toFa(s.nationalId || ''), s.schoolName || '', s.grade || ''].filter(Boolean).join(' • ');
      html += '<option value="' + escHtml(String(s.id)) + '">👁️ ' + escHtml(nm) + (meta ? (' (' + escHtml(meta) + ')') : '') + '</option>';
    }
    sel.innerHTML = html;
    sel.value = String(state.previewStudentId || 0);
    if (sel.selectedIndex === -1) sel.selectedIndex = 0;
  }

  function hasAdmPerm(permKey) {
    if (!state.user || state.user.role !== 'admin') return false;
    if (isMasterUser()) return true;
    var p = state.adminPermissions || DEFAULT_ADMIN_PERMISSIONS;
    if (p[permKey] === false) return false;
    if (permKey === 'dash_student_preview') return p.dash_student_preview !== false;
    if (permKey === 'dash_autosave_toggle') return p.tab_dashboard !== false || p.tab_hubupdate !== false;
    if (permKey.indexOf('dash_') === 0 && p.tab_dashboard === false) return false;
    if (permKey.indexOf('stu_') === 0 && p.tab_students === false) return false;
    if (permKey.indexOf('mod_') === 0 && permKey !== 'mod_open_admin' && p.tab_modules === false) return false;
    if (permKey.indexOf('ap_') === 0 && p.tab_appearance === false) return false;
    if (permKey.indexOf('hub_') === 0 && p.tab_hubupdate === false) return false;
    if (permKey.indexOf('sec_') === 0 && p.tab_security === false) return false;
    if (permKey.indexOf('set_') === 0 && p.tab_settings === false) return false;
    if (permKey.indexOf('msg_') === 0 && p.tab_messages === false) return false;
    if (permKey === 'ai_dossier_analysis') return p.ai_dossier_analysis === true;
    if (permKey === 'ai_msg_smart_reply') return p.ai_msg_smart_reply === true;
    if (permKey.indexOf('ai_') === 0 && p.tab_intelligence !== true) return false;
    return true;
  }

  function isAiFeatureActive(cfgKey, permKey) {
    if (!state.user || state.user.role !== 'admin') return false;
    var cfg = extendObj(DEFAULT_AI_CONFIG, state.aiConfig || {});
    if (!cfg.enabled) return false;
    if (cfgKey && cfg[cfgKey] === false) return false;
    if (isMasterUser()) return true;
    if (permKey) return hasAdmPerm(permKey);
    return hasAdmPerm('tab_intelligence');
  }

  function isAdminModuleAllowed(moduleKey) {
    if (!state.user || state.user.role !== 'admin') return false;
    if (isMasterUser()) return true;
    var p = state.adminPermissions || DEFAULT_ADMIN_PERMISSIONS;
    if (p.mod_open_admin === false) return false;
    var map = p.allowed_admin_modules;
    if (map && typeof map === 'object' && Object.prototype.hasOwnProperty.call(map, moduleKey)) {
      return Boolean(map[moduleKey]);
    }
    return true;
  }

  function getFirstAllowedAdminTab() {
    if (isMasterUser()) return 'dashboard';
    var order = [
      ['dashboard',  'tab_dashboard'],
      ['students',   'tab_students'],
      ['modules',    'tab_modules'],
      ['appearance', 'tab_appearance'],
      ['hubupdate',  'tab_hubupdate'],
      ['security',   'tab_security'],
      ['messages',   'tab_messages'],
      ['settings',   'tab_settings']
    ];
    for (var i = 0; i < order.length; i++) {
      if (hasAdmPerm(order[i][1])) return order[i][0];
    }
    return '__none__';
  }

  function applyAdminPermissionsToUi() {
    if (!state.user || state.user.role !== 'admin') return;
    var isM = isMasterUser();

    // 1. Toggle every [data-adm-perm] element in DOM (complete hiding when denied!)
    var nodes = document.querySelectorAll('[data-adm-perm]');
    for (var i = 0; i < nodes.length; i++) {
      var reqPerm = nodes[i].getAttribute('data-adm-perm');
      var ok = isM ? true : hasAdmPerm(reqPerm);
      nodes[i].classList.toggle('perm-hidden', !ok);
    }

    // 2. Smart composite containers so no empty card shells remain!
    // A. Backup box in HubUpdate: hide whole box if BOTH export & restore are denied
    var bakBox = $('hubBackupBox');
    if (bakBox) {
      bakBox.classList.toggle('perm-hidden', !isM && !hasAdmPerm('hub_backup_export') && !hasAdmPerm('hub_backup_restore'));
    }

    var stuExpBtn = $('btnStuExportMenu');
    if (stuExpBtn) {
      var canAnyStuExp = isM || hasAdmPerm('stu_export_excel') || hasAdmPerm('stu_export_word') || hasAdmPerm('stu_export_pdf');
      stuExpBtn.classList.toggle('perm-hidden', !canAnyStuExp);
    }

    var dashCombo = $('dashUserActionCombo');
    if (dashCombo) {
      var canAnyDashUser = isM || hasAdmPerm('dash_student_preview') || hasAdmPerm('stu_create') || hasAdmPerm('stu_demo_seed');
      dashCombo.classList.toggle('perm-hidden', !canAnyDashUser);
    }

    var canAnyClearMenu = isM || hasAdmPerm('stu_delete_all') || hasAdmPerm('dash_student_preview') || hasAdmPerm('msg_delete') || hasAdmPerm('mod_rollback') || hasAdmPerm('mod_update_core') || hasAdmPerm('mod_delete');
    if ($('btnDashClearAllMenu')) $('btnDashClearAllMenu').classList.toggle('perm-hidden', !canAnyClearMenu);
    if ($('btnStuClearAllMenu')) $('btnStuClearAllMenu').classList.toggle('perm-hidden', !canAnyClearMenu);

    // B. Security Policy server card: if !sec_edit_policy && !sec_revoke_all hide card; if !sec_edit_policy hide switches inside it
    var secSrvCard = $('secServerCard');
    if (secSrvCard) {
      var canEditSec = isM || hasAdmPerm('sec_edit_policy');
      var canRevAll = isM || hasAdmPerm('sec_revoke_all');
      secSrvCard.classList.toggle('perm-hidden', !canEditSec && !canRevAll);
      var secInputs = secSrvCard.querySelectorAll('input, select');
      for (var si = 0; si < secInputs.length; si++) secInputs[si].disabled = !canEditSec;
    }

    // C. Appearance Save buttons: hide if admin has NO edit sub-perms in appearance
    var canAnyApEdit = isM || hasAdmPerm('ap_colors_theme') || hasAdmPerm('ap_fonts_layout') || hasAdmPerm('ap_logo_texts') || hasAdmPerm('ap_visual_studio');
    var apSaveBtns = document.querySelectorAll('#secAdmAppearance button[onclick^="Portal.saveAppearance"]');
    for (var ab = 0; ab < apSaveBtns.length; ab++) apSaveBtns[ab].classList.toggle('perm-hidden', !canAnyApEdit);
    if (!isM && !hasAdmPerm('ap_visual_studio') && state.veActive) {
      Portal.toggleVisualEditMode(false);
    }

    // D. Settings Password Card & Select Options (Rebuilt dynamically so Safari/iOS/Android 6 NEVER leak restricted options!)
    var passCard = $('settingsPassCard');
    var chgSel = $('chgPassType');
    if (chgSel) {
      var prevVal = chgSel.value;
      var allPassOpts = [
        { val: 'admin_code',        lbl: '🔑 کد ورود اصلی مدیریت',                 allow: hasAdmPerm('set_change_admin_code') },
        { val: 'vault',             lbl: '🛡️ رمز اختصاصی گاوصندوق (آپدیت/بکاپ)',   allow: hasAdmPerm('set_change_vault_pass') },
        { val: 'master_protective', lbl: '👑 مدیر ارشد (سطح بالا / اضطراری)', allow: isM }
      ];
      var optHtml = '';
      var firstVisVal = '';
      var prevStillAllowed = false;
      for (var oi = 0; oi < allPassOpts.length; oi++) {
        if (!allPassOpts[oi].allow) continue;
        if (!firstVisVal) firstVisVal = allPassOpts[oi].val;
        if (allPassOpts[oi].val === prevVal) prevStillAllowed = true;
        optHtml += '<option value="' + allPassOpts[oi].val + '">' + allPassOpts[oi].lbl + '</option>';
      }
      chgSel.innerHTML = optHtml;
      if (passCard) passCard.classList.toggle('perm-hidden', !firstVisVal);
      if (firstVisVal) chgSel.value = prevStillAllowed ? prevVal : firstVisVal;
      Portal.updatePassFormHints();
    }

    // E. Students Export Bar wrapper: hide if all 3 exports denied
    var expGrp = document.querySelector('#secAdmStudents .export-btn-group');
    if (expGrp) {
      expGrp.classList.toggle('perm-hidden', !isM && !hasAdmPerm('stu_export_excel') && !hasAdmPerm('stu_export_word') && !hasAdmPerm('stu_export_pdf'));
    }

    syncHeaderMessagesBadge();
    // E2. Header Student-Preview Switcher button
    if ($('btnRoleViewSwitch')) {
      $('btnRoleViewSwitch').classList.toggle('hidden', !isM && !hasAdmPerm('dash_student_preview'));
    }

    // F. Dashboard hero-actions bar: hide if all child buttons hidden
    var heroAct = document.querySelector('#secAdmDashboard .hero-actions');
    if (heroAct) {
      var anyHeroBtn = heroAct.querySelector('button:not(.perm-hidden)');
      heroAct.classList.toggle('perm-hidden', !anyHeroBtn);
    }
  }

  function findStudent(uid) {
    for (var i = 0; i < state.adminStudents.length; i++) {
      if (Number(state.adminStudents[i].id) === Number(uid)) return state.adminStudents[i];
    }
    return null;
  }

  // Dynamic sync of both the Module Filter dropdown AND Bulk Module Access dropdown!
  function syncDynamicModuleSelectors() {
    var mods = state.modules || [];

    var filterSel = $('admFilterModule');
    if (filterSel) {
      var prevF = filterSel.value;
      var fHtml = '<option value="">همه سامانه‌ها</option>';
      for (var i = 0; i < mods.length; i++) {
        var m = mods[i];
        var st = getModuleShortTitle(m, false);
        fHtml += '<option value="has:' + escHtml(m.module_key) + '">✓ دارای ' + escHtml(st) + '</option>';
        fHtml += '<option value="no:' + escHtml(m.module_key) + '">✕ فاقد ' + escHtml(st) + '</option>';
      }
      filterSel.innerHTML = fHtml;
      filterSel.value = prevF;
      if (filterSel.selectedIndex === -1) filterSel.selectedIndex = 0;
    }

    var bulkSel = $('admBulkModSelect');
    if (bulkSel) {
      var prevB = bulkSel.value;
      var bHtml = '';
      for (var j = 0; j < mods.length; j++) {
        var mb = mods[j];
        bHtml += '<option value="' + escHtml(mb.module_key) + '">' + escHtml((mb.icon || '📦') + ' ' + mb.title) + '</option>';
      }
      bulkSel.innerHTML = bHtml || '<option value="">سامانه‌ای ثبت نشده</option>';
      if (prevB) bulkSel.value = prevB;
      if (bulkSel.selectedIndex === -1 && bulkSel.options.length > 0) bulkSel.selectedIndex = 0;
    }
  }

  function syncDynamicSchoolOptions() {
    var schoolsMap = {};
    var schools = [];
    for (var i = 0; i < state.adminStudents.length; i++) {
      var sc = String(state.adminStudents[i].schoolName || '').trim();
      if (sc && !schoolsMap[sc]) {
        schoolsMap[sc] = true;
        schools.push(sc);
      }
    }
    schools.sort();

    var fSel = $('admFilterSchool');
    if (fSel) {
      var prev = fSel.value;
      var html = '<option value="">همه مدارس</option>';
      for (var j = 0; j < schools.length; j++) {
        html += '<option value="' + escHtml(schools[j]) + '">🏫 ' + escHtml(schools[j]) + '</option>';
      }
      html += '<option value="__empty__">بدون نام مدرسه</option>';
      fSel.innerHTML = html;
      fSel.value = prev;
      if (fSel.selectedIndex === -1) fSel.selectedIndex = 0;
    }

    var dl = $('sm_schoolsList');
    if (dl) {
      var dHtml = '';
      for (var k = 0; k < schools.length; k++) {
        dHtml += '<option value="' + escHtml(schools[k]) + '">';
      }
      dl.innerHTML = dHtml;
    }
  }


  // =================================================================
  // NAVIGATION (RIGHT SIDEBAR + EQUAL-GRID BOTTOM BAR)
  // =================================================================
  function renderNav() {
    var sb = $('sidebarNav');
    var mob = $('mobileNav');
    if (!sb || !mob || !state.user) return;

    var sbHtml = '';
    var mobItems = [];
    var modsLbl = (state.appearance && state.appearance.sidebar_modules_label) || 'سامانه‌ها';

    function pushSb(id, icon, label, fullTitle, fn, logoUrl, badgeNum) {
      var isAct = (state.activeSection === id);
      var hasLg = isValidLogoDataUrl(logoUrl);
      var icoHtml = hasLg
        ? '<span class="nav-ico has-logo"><img src="' + escHtml(logoUrl) + '" alt=""></span>'
        : '<span class="nav-ico">' + escHtml(icon) + '</span>';
      var bNum = Number(badgeNum || 0);
      var badgeHtml = bNum > 0 ? ('<span class="nav-unread-badge">' + toFa(bNum > 99 ? '99+' : bNum) + '</span>') : '';
      sbHtml += '<button type="button" data-nav-key="sb_' + escHtml(id) + '" class="nav-item' + (isAct ? ' active' : '') + '" onclick="Portal.closeMobileDrawer();' + fn + '" title="' + escHtml(fullTitle || label) + '">' +
        icoHtml + '<span class="nav-txt">' + escHtml(label) + '</span>' + badgeHtml + '</button>';
    }

    if (state.user.role === 'admin' && !state.adminStudentPreview) {
      var coreTabDefs = [
        { id: 'adm_dashboard',  perm: 'tab_dashboard',  icon: '📊', label: 'داشبورد',          mobLbl: 'داشبورد',    full: 'داشبورد مرکزی',           fn: "Portal.showAdminTab('dashboard')" },
        { id: 'adm_students',   perm: 'tab_students',   icon: '🎓', label: 'کاربران',       mobLbl: 'کاربران', full: 'کاربران و کدها',      fn: "Portal.showAdminTab('students')" },
        { id: 'adm_messages',   perm: 'tab_messages',   icon: '💬', label: 'پیام‌های کاربران',  mobLbl: 'پیام‌ها',     full: 'صندوق پیام‌ها و گزارش‌های کاربران', fn: "Portal.showAdminTab('messages')", badge: true },
        { id: 'adm_modules',    perm: 'tab_modules',    icon: '🧩', label: 'مدیریت سامانه‌ها',  mobLbl: shortModuleTitle(modsLbl, true), full: 'مدیریت و آپدیت سامانه‌ها', fn: "Portal.showAdminTab('modules')" },
        { id: 'adm_appearance', perm: 'tab_appearance', icon: '🎨', label: 'پوسته و ظاهر',      mobLbl: 'پوسته',      full: 'استودیوی پوسته و ظاهر',   fn: "Portal.showAdminTab('appearance')" },
        { id: 'adm_hubupdate',  perm: 'tab_hubupdate',  icon: '☁️', label: 'فضای ابری و بکاپ',  mobLbl: 'ابری',       full: 'فضای ابری، آپدیت و بکاپ', fn: "Portal.showAdminTab('hubupdate')" },
        { id: 'adm_security',   perm: 'tab_security',   icon: '🛡️', label: 'سپر امنیتی',        mobLbl: 'امنیت',      full: 'مرکز کنترل سپر امنیتی',   fn: "Portal.showAdminTab('security')" },
        { id: 'adm_settings',   perm: 'tab_settings',   icon: '⚙️', label: 'کد ورود و لاگ',     mobLbl: 'کد و لاگ',   full: 'تغییر کد و تاریخچه',      fn: "Portal.showAdminTab('settings')" }
      ];

      var allowedTabs = [];
      for (var ct = 0; ct < coreTabDefs.length; ct++) {
        if (hasAdmPerm(coreTabDefs[ct].perm)) allowedTabs.push(coreTabDefs[ct]);
      }

      if (allowedTabs.length || isMasterUser()) {
        sbHtml += '<div class="sb-section-lbl">مدیریت مرکزی</div>';
        for (var at = 0; at < allowedTabs.length; at++) {
          var td = allowedTabs[at];
          pushSb(td.id, td.icon, td.label, td.full, td.fn, '', td.badge ? state.unreadMessagesCount : 0);
        }
        if (isMasterUser()) {
          pushSb('adm_permissions', '👑', 'مدیران و دسترسی‌ها', 'تعریف چند مدیر مجزا و کنترل دسترسی‌ها (ویژه مدیر ارشد)', "Portal.showAdminTab('permissions')");
        }
        if (isAiFeatureActive(null, 'tab_intelligence')) {
          pushSb('adm_intelligence', '🧠', 'مرکز هوشمندسازی', 'تحلیل پیشرفته، ریسک کاربران و دستیار فرمان فارسی', "Portal.showAdminTab('intelligence')");
        }
      }

      var adminMods = (state.modules || []).filter(function (m) {
        return isAdminModuleAllowed(m.module_key);
      });
      if (adminMods.length) {
        sbHtml += '<div class="sb-section-lbl">' + escHtml(modsLbl) + '</div>';
        for (var a = 0; a < adminMods.length; a++) {
          var am = adminMods[a];
          pushSb('adm_mod_' + am.module_key, am.icon || '📦', getModuleShortTitle(am, false), am.title, "Portal.openModule('" + escHtml(am.module_key) + "', true)", am.logo_data_url);
        }
      }

      // Dynamic Mobile Bottom Nav (only shows permitted tabs!)
      for (var mb = 0; mb < Math.min(4, allowedTabs.length); mb++) {
        mobItems.push({ id: allowedTabs[mb].id, icon: allowedTabs[mb].icon, label: allowedTabs[mb].mobLbl, fn: allowedTabs[mb].fn });
      }
      if (isMasterUser() && mobItems.length < 4) {
        mobItems.push({ id: 'adm_permissions', icon: '👑', label: 'دسترسی‌ها', fn: "Portal.showAdminTab('permissions')" });
      }
      mobItems.push({ id: '__drawer__', icon: '☰', label: 'منو', fn: "Portal.toggleMobileDrawer()" });
    } else {
      if (state.user.role === 'admin' && state.adminStudentPreview) {
        sbHtml += '<button type="button" class="nav-item nav-return-admin" onclick="Portal.closeMobileDrawer();Portal.exitStudentPreviewMode()" title="بازگشت به پنل مدیریت"><span class="nav-ico">🛡️</span><span class="nav-txt">بازگشت به مدیریت</span></button>';
      }
      pushSb('stu_home', '🏠', 'پیشخوان', 'پیشخوان اصلی', "Portal.showStudentHome()");
      var allowStuMsgNav = canCurrentUserUseMessages();
      if (allowStuMsgNav) pushSb('stu_messages', '💬', 'ارتباط با مدیر', 'ارسال پیام متنی، صوتی یا تصویری به مدیر', "Portal.showStudentMessages()", '', state.unreadMessagesCount);
      if ($('btnStuHeroMsg')) $('btnStuHeroMsg').classList.toggle('hidden', !allowStuMsgNav);
      mobItems.push({ id: 'stu_home', icon: '🏠', label: 'پیشخوان', fn: "Portal.showStudentHome()" });

      var stuBadge = $('stuHeroMsgBadge');
      if (stuBadge) {
        if (state.unreadMessagesCount > 0) {
          stuBadge.textContent = toFa(state.unreadMessagesCount > 99 ? '99+' : state.unreadMessagesCount);
          stuBadge.classList.remove('hidden');
        } else {
          stuBadge.classList.add('hidden');
        }
      }

      var activeMods = getEffectiveStudentModules();
      sbHtml += '<div class="sb-section-lbl">' + escHtml(modsLbl) + '</div>';
      for (var m = 0; m < activeMods.length; m++) {
        var mod = activeMods[m];
        pushSb('mod_' + mod.module_key, mod.icon || '📦', getModuleShortTitle(mod, false), mod.title, "Portal.openModule('" + escHtml(mod.module_key) + "', false)", mod.logo_data_url);
      }

      if (activeMods.length <= 3) {
        for (var k = 0; k < activeMods.length; k++) {
          var sm = activeMods[k];
          mobItems.push({ id: 'mod_' + sm.module_key, icon: sm.icon || '📦', logo: sm.logo_data_url || '', label: getModuleShortTitle(sm, true), fn: "Portal.openModule('" + escHtml(sm.module_key) + "', false)" });
        }
        if (allowStuMsgNav) mobItems.push({ id: 'stu_messages', icon: '💬', label: 'پیام', fn: "Portal.showStudentMessages()" });
      } else if (activeMods.length === 4) {
        for (var k4 = 0; k4 < activeMods.length; k4++) {
          var sm4 = activeMods[k4];
          mobItems.push({ id: 'mod_' + sm4.module_key, icon: sm4.icon || '📦', logo: sm4.logo_data_url || '', label: getModuleShortTitle(sm4, true), fn: "Portal.openModule('" + escHtml(sm4.module_key) + "', false)" });
        }
      } else {
        for (var k2 = 0; k2 < 3; k2++) {
          var sm2 = activeMods[k2];
          mobItems.push({ id: 'mod_' + sm2.module_key, icon: sm2.icon || '📦', logo: sm2.logo_data_url || '', label: getModuleShortTitle(sm2, true), fn: "Portal.openModule('" + escHtml(sm2.module_key) + "', false)" });
        }
        mobItems.push({ id: '__drawer__', icon: '🧩', label: 'همه', fn: "Portal.toggleMobileDrawer()" });
      }
    }

    sb.innerHTML = sbHtml;

    var colCount = Math.max(1, mobItems.length);
    mob.style.gridTemplateColumns = 'repeat(' + colCount + ', minmax(0, 1fr))';
    var mobHtml = '';
    for (var j = 0; j < mobItems.length; j++) {
      var it = mobItems[j];
      var act = (state.activeSection === it.id);
      var clickCode = (it.id === '__drawer__') ? it.fn : ('Portal.closeMobileDrawer();' + it.fn);
      mobHtml += '<button type="button" data-nav-key="mob_' + escHtml(it.id) + '" class="mob-btn' + (act ? ' active' : '') + '" onclick="' + clickCode + '">' +
        (isValidLogoDataUrl(it.logo) ? '<span class="mob-ico has-logo"><img src="' + escHtml(it.logo) + '" alt=""></span>' : '<span class="mob-ico">' + escHtml(it.icon) + '</span>') +
        '<span class="mob-lbl">' + escHtml(it.label) + '</span>' +
      '</button>';
    }
    mob.innerHTML = mobHtml;
    fitMobileDrawerNoScroll();
    applyAllCustomTexts();
    applyAllVisualOverrides();
  }

  function renderStudentModulesGrid() {
    var grid = $('stuDynamicModulesGrid');
    if (!grid) return;
    var activeMods = getEffectiveStudentModules();
    if ($('stuModCountPill')) $('stuModCountPill').textContent = toFa(activeMods.length) + ' سامانه';

    if (!activeMods.length) {
      grid.innerHTML = '<div class="card" style="color:var(--muted);text-align:center;padding:22px">در حال حاضر هیچ سامانه‌ای برای کد ورود شما فعال نشده است.</div>';
      return;
    }
    var html = '';
    for (var i = 0; i < activeMods.length; i++) {
      var m = activeMods[i];
      var th = escHtml(m.color_theme || 'indigo');
      html += '<div class="mod-card mod-strip-' + th + '">' +
        '<div class="mod-card-top">' +
          '<div class="mod-icon-box' + (isValidLogoDataUrl(m.logo_data_url) ? ' has-logo' : '') + ' theme-' + th + '">' + renderModuleGraphicHtml(m) + '</div>' +
          '<div style="min-width:0;flex:1">' +
            '<div class="mod-title">' + escHtml(m.title) + '</div>' +
            '<div class="mod-desc">' + escHtml(m.subtitle || 'برای ورود به این سامانه کلیک کنید.') + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="mod-footer">' +
          '<span class="pill pill-indigo">نسخه ' + escHtml(m.version || '1.0') + '</span>' +
          '<button type="button" class="btn ' + colorBtnClass(m.color_theme) + ' btn-sm" onclick="Portal.openModule(\'' + escHtml(m.module_key) + '\', false)">ورود ←</button>' +
        '</div>' +
      '</div>';
    }
    grid.innerHTML = html;
  }

  // Single-line clean profile box for Admin (duplicate line completely removed!)
  function updateHeaderAndSidebar() {
    if (!state.user) return;
    var isRealAdmin = (state.user.role === 'admin');
    var inStuPreview = isRealAdmin && state.adminStudentPreview === true;
    var showAsAdmin = isRealAdmin && !inStuPreview;

    document.body.classList.toggle('role-admin', showAsAdmin);
    document.body.classList.toggle('role-student', !showAsAdmin);

    syncHeaderMessagesBadge();
    // Header 1-Click Switcher Button (visible for Master & permitted Admins!)
    var swBtn = $('btnRoleViewSwitch');
    if (swBtn) {
      var canPreview = isRealAdmin && hasAdmPerm('dash_student_preview');
      swBtn.classList.toggle('hidden', !canPreview);
      swBtn.classList.toggle('is-student-preview', inStuPreview);
      if (inStuPreview) {
        setIconBtnGlyph(swBtn, '🎓');
        swBtn.setAttribute('title', 'نمای کاربر — کلیک برای بازگشت به مدیریت');
        swBtn.setAttribute('aria-label', 'نمای کاربر — بازگشت به مدیریت');
      } else {
        setIconBtnGlyph(swBtn, isMasterUser() ? '👑' : '🛡️');
        swBtn.setAttribute('title', 'حالت مدیریت — کلیک برای رفتن به نمای کاربر');
        swBtn.setAttribute('aria-label', 'حالت مدیریت — تغییر به نمای کاربر');
      }
    }
    var barEl = $('stuPreviewModeBar');
    var isSpec = isSpecificStudentPreview();
    if (barEl) {
      barEl.classList.toggle('hidden', !inStuPreview);
      barEl.classList.toggle('is-specific-student', isSpec);
      if (inStuPreview) {
        populatePreviewStudentDropdown();
        if (isSpec) {
          var ps = state.previewStudentObj;
          var pName = ((ps.firstName || '') + ' ' + (ps.lastName || '')).trim() || ps.nationalId;
          var pMeta = [toFa(ps.nationalId || ''), ps.schoolName || '', ps.grade || '', ps.major || ''].filter(Boolean).join(' • ');
          if ($('stuPreviewBarIcon')) $('stuPreviewBarIcon').textContent = '👁️';
          if ($('stuPreviewBarText')) $('stuPreviewBarText').textContent = 'حالت فقط خواندنی (پیش‌نمایش دقیق): ' + pName + (pMeta ? (' — ' + pMeta) : '') + ' • هیچ تغییری روی پرونده واقعی ثبت نمی‌شود';
          if ($('stuPreviewLockedBadge')) $('stuPreviewLockedBadge').classList.toggle('hidden', ps.is_active !== false);
          if ($('btnPreviewBarClear')) $('btnPreviewBarClear').classList.add('hidden');
        } else {
          if ($('stuPreviewBarIcon')) $('stuPreviewBarIcon').textContent = '🧪';
          if ($('stuPreviewBarText')) $('stuPreviewBarText').textContent = 'حالت پیش‌نمایش آزمایشی (سندباکس) — کاملاً ایزوله از پرونده کاربران واقعی';
          if ($('stuPreviewLockedBadge')) $('stuPreviewLockedBadge').classList.add('hidden');
          if ($('btnPreviewBarClear')) $('btnPreviewBarClear').classList.remove('hidden');
        }
      }
    }

    var metaEl = $('sbUserMeta');
    if (inStuPreview && isSpec) {
      var ps2 = state.previewStudentObj;
      var pName2 = ((ps2.firstName || '') + ' ' + (ps2.lastName || '')).trim() || ps2.nationalId;
      $('sbUserName').textContent = pName2;
      metaEl.textContent = '👁️ فقط خواندنی • ' + toFa(ps2.nationalId || '') + (ps2.grade ? (' • ' + ps2.grade) : '');
      metaEl.classList.remove('hidden');
      $('sbAvatar').textContent = '🎓';
    } else if (inStuPreview) {
      $('sbUserName').textContent = 'نمای کاربر';
      metaEl.textContent = '🧪 پیش‌نمایش (' + (state.user.is_master ? 'مدیر ارشد' : (state.user.display_name || 'مدیر')) + ')';
      metaEl.classList.remove('hidden');
      $('sbAvatar').textContent = '🎓';
    } else if (isRealAdmin) {
      $('sbUserName').textContent = state.user.display_name || state.user.username;
      if (state.user.is_master) {
        metaEl.textContent = '👑 مدیر ارشد';
        metaEl.classList.remove('hidden');
      } else if (state.user.admin_title) {
        metaEl.textContent = state.user.admin_title;
        metaEl.classList.remove('hidden');
      } else {
        metaEl.textContent = '';
        metaEl.classList.add('hidden');
      }
      $('sbAvatar').textContent = '👑';
    } else {
      $('sbUserName').textContent = state.user.display_name || state.user.username;
      metaEl.textContent = toFa(state.user.nationalId || state.user.username) + (state.user.grade ? (' • ' + state.user.grade) : '');
      metaEl.classList.remove('hidden');
      $('sbAvatar').textContent = '🎓';
    }

    if (state.todayIran) {
      if ($('stuHeroDate')) $('stuHeroDate').textContent = '📅 ' + state.todayIran;
      if ($('admHeroDate')) $('admHeroDate').textContent = '📅 ' + state.todayIran;
    }
    if ($('stuHeroWelcome')) {
      var tpl = (state.appearance && state.appearance.student_welcome_title) || 'سلام {name}، خوش آمدید!';
      var stuLabel = '';
      if (isSpec) {
        var psW = state.previewStudentObj;
        stuLabel = (((psW.firstName || '') + ' ' + (psW.lastName || '')).trim() || psW.nationalId) + ' (مشاهده فقط خواندنی)';
      } else if (inStuPreview) {
        stuLabel = (state.user.display_name || 'مدیر') + ' (نمای آزمایشی کاربر)';
      } else {
        stuLabel = state.user.display_name || '';
      }
      $('stuHeroWelcome').textContent = tpl.replace(/\{name\}/g, stuLabel);
    }
  }

  var bootHideTimer = null;
  function hideBootSplash() {
    var vb = $('viewBoot');
    if (!vb || vb.classList.contains('hidden')) return;
    if (bootHideTimer) { clearTimeout(bootHideTimer); bootHideTimer = null; }
    vb.classList.add('is-fading');
    bootHideTimer = setTimeout(function () {
      bootHideTimer = null;
      if (vb) {
        vb.classList.add('hidden');
        vb.classList.remove('is-fading');
      }
    }, 210);
  }

  function showBootFailure(msg) {
    var vb = $('viewBoot');
    if (vb) {
      if (bootHideTimer) { clearTimeout(bootHideTimer); bootHideTimer = null; }
      vb.classList.remove('hidden', 'is-fading');
    }
    if ($('bootCore')) $('bootCore').classList.add('is-ready');
    if ($('bootSpinner')) $('bootSpinner').classList.add('hidden');
    $('bootSubMsg').textContent = msg || 'ارتباط با سرور برقرار نشد. اتصال اینترنت را بررسی کرده و دوباره تلاش کنید.';
    if ($('bootRetryBox')) $('bootRetryBox').classList.remove('hidden');
  }

  function bootstrap(retryCount) {
    syncAppViewportHeight();
    try {
      if (window.location && window.location.search && window.location.search.indexOf('_cb=') !== -1 && window.history && window.history.replaceState) {
        window.history.replaceState(null, document.title, window.location.pathname + (window.location.hash || ''));
      }
    } catch (e) {}
    var attempt = typeof retryCount === 'number' ? retryCount : 0;
    if ($('bootRetryBox')) $('bootRetryBox').classList.add('hidden');
    if ($('bootSpinner')) $('bootSpinner').classList.remove('hidden');
    $('bootSubMsg').textContent = 'در حال بارگذاری...';

    if (attempt === 0) {
      try {
        var cachedAp = JSON.parse(localStorage.getItem(APPEARANCE_CACHE_KEY) || 'null');
        if (cachedAp && typeof cachedAp === 'object') applyAppearance(cachedAp, false);
        else applyAppearance(DEFAULT_APPEARANCE, false);
      } catch (e) { applyAppearance(DEFAULT_APPEARANCE, false); }

      var savedTheme = '';
      try { savedTheme = localStorage.getItem('sm_portal_theme') || ''; } catch (e) {}
      applyTheme(savedTheme || resolveDefaultThemeMode(state.appearance.default_mode), true);
      try {
        if (localStorage.getItem('sm_desktop_sb_collapsed') === '1') {
          document.body.classList.add('desktop-sb-collapsed');
        }
      } catch (e) {}
      loadStoredSession();
    }

    var ep = getEndpointConfig();
    if (!ep.configured) {
      showBootFailure('تنظیمات اتصال سامانه در فایل config.js تکمیل نشده است.');
      return;
    }

    vaultCall('status', {}).then(function (res) {
      if (!res || !res.ok) {
        if (attempt < 1) { setTimeout(function () { bootstrap(attempt + 1); }, 1000); return; }
        showBootFailure((res && res.error) || 'پاسخ مناسبی از سرور دریافت نشد.');
        return;
      }
      state.portalConfig = res.portal_config || {};
      state.autoSaveEnabled = state.portalConfig.auto_save_enabled !== false;
      state.hubPatch = res.hub_patch || {};
      state.securityPolicy = extendObj(DEFAULT_SECURITY_POLICY, res.hub_security || {});
      state.adminPermissions = extendObj(DEFAULT_ADMIN_PERMISSIONS, res.admin_permissions || {});
      if (res.ai_config && typeof res.ai_config === 'object') { state.aiConfig = extendObj(DEFAULT_AI_CONFIG, res.ai_config); state.editingAiConfig = extendObj(DEFAULT_AI_CONFIG, state.aiConfig); }
      if (res.msg_config && typeof res.msg_config === 'object') state.msgConfig = extendObj(state.msgConfig, res.msg_config);
      state.unreadMessagesCount = Number(res.unread_messages_count || 0);
      state.canUseMessages = (res.can_use_messages !== false);
      state.hubApiVersion = res.hub_api_version || '—';
      try {
        var fNum = parseInt(String(HUB_FRONTEND_VERSION).replace(/[^0-9]/g, ''), 10) || 0;
        var aNum = parseInt(String(state.hubApiVersion).replace(/[^0-9]/g, ''), 10) || 0;
        var cBtn = $('btnForceCacheRefresh');
        if (cBtn) {
          var hasNewer = (aNum > fNum && fNum > 0);
          cBtn.classList.toggle('has-update-dot', hasNewer);
          cBtn.setAttribute('title', hasNewer ? ('پاک‌سازی پیشرفته کش سامانه (نسخه جدیدتر v' + aNum + ' آماده است)') : 'پاک‌سازی پیشرفته کش سامانه');
        }
      } catch (e) {}
      state.hubSchemaVersion = res.hub_schema_version || '—';
      state.todayIran = res.today_iran || '';
      state.modules = Array.isArray(res.modules) ? res.modules : [];
      state.user = res.authenticated ? res.user : null;
      if (!res.authenticated && state.sessionToken) saveStoredSession('');
      else if (res.authenticated && state.sessionToken) saveStoredSession(state.sessionToken, state.user ? state.user.role : '');
      if (res.kicked_reason) showAlert('authAlert', res.kicked_reason, 'warn');

      var serverAp = (res.hub_appearance && typeof res.hub_appearance === 'object') ? extendObj({}, res.hub_appearance) : {};
      var isCustName = Boolean(serverAp.app_name_custom);
      if (serverAp.app_name) serverAp.app_name = normalizeAppTitle(serverAp.app_name, isCustName);
      if (state.portalConfig.app_name) state.portalConfig.app_name = normalizeAppTitle(state.portalConfig.app_name, isCustName);
      if (!serverAp.app_name && state.portalConfig.app_name) serverAp.app_name = state.portalConfig.app_name;
      applyAppearance(serverAp, true);
      if (state.user && state.user.role === 'admin') populateAppearanceForm();
      syncAutoSaveUi();
      syncDynamicModuleSelectors();

      var userThemeChoice = '';
      try { userThemeChoice = localStorage.getItem('sm_portal_theme') || ''; } catch (e) {}
      if (!userThemeChoice) applyTheme(resolveDefaultThemeMode(state.appearance.default_mode), true);

      if (state.hubPatch.maintenance_mode && state.user && state.user.role !== 'admin') {
        saveStoredSession('');
        state.user = null;
      }

      applyHubRuntimePatch();
      updateHeaderAndSidebar();
      initCollapsiblePanels();

      applyClientSecurityShield();
      if (!state.user) {
        stopIdleMonitor();
        stopPresenceHeartbeat();
        $('viewShell').classList.add('hidden');
        $('viewAuth').classList.remove('hidden');
        if ($('formAdmin2fa')) $('formAdmin2fa').classList.add('hidden');
        if ($('formCodeLogin')) $('formCodeLogin').classList.remove('hidden');
        hideBootSplash();
        var inp = $('accessCodeInput');
        if (inp) { inp.value = ''; setTimeout(function () { inp.focus(); }, 220); }
      } else {
        $('viewAuth').classList.add('hidden');
        $('viewShell').classList.remove('hidden');
        startIdleMonitor();
        startPresenceHeartbeat();
        replayPendingModSyncs();
        if (state.user.role === 'admin' && !state.adminStudentPreview) {
          applyAdminPermissionsToUi();
          var firstTab = getFirstAllowedAdminTab();
          Portal.showAdminTab(firstTab);
          if (hasAdmPerm('tab_students')) Portal.loadAdminStudents(true);
          if (state.pendingPostBootAdminModule) {
            var targetModKey = state.pendingPostBootAdminModule;
            state.pendingPostBootAdminModule = '';
            if (findModule(targetModKey) && (isMasterUser() || isAdminModuleAllowed(targetModKey))) {
              Portal.openModule(targetModKey, true);
            } else {
              showToast('🛡️ وارد پنل مدیریت شدید (دسترسی مدیریت این زیرسامانه برای حساب شما فعال نیست).', 'warn', 3600);
            }
          }
        } else {
          Portal.showStudentHome();
        }
        hideBootSplash();
      }
    }).catch(function () {
      if (attempt < 1) { setTimeout(function () { bootstrap(attempt + 1); }, 1200); return; }
      showBootFailure('ارتباط با سرور برقرار نشد. اتصال اینترنت را بررسی کرده و دوباره تلاش کنید.');
    });
  }

  window.addEventListener('message', function (ev) {
    var frame = $('moduleIframe');
    if (!frame || ev.source !== frame.contentWindow) return;
    var msg = ev.data || {};
    if (msg.source !== 'SM_CLOUD_BRIDGE') return;
    if (state.currentBridgeNonce && msg.nonce !== state.currentBridgeNonce) return;

    if (msg.type === 'user_activity') { markUserActivity(); return; }
    if (msg.type === 'request_exit_module') { Portal.goHome(); return; }
    if (msg.type === 'security_event' && msg.payload && msg.payload.event_type) {
      vaultCall('report_security_event', {
        event_type: msg.payload.event_type,
        module_key: msg.payload.module_key || state.currentModule || 'module'
      }).catch(function () {});
      return;
    }

    if (msg.type === 'try_admin_escalate' && msg.payload && msg.payload.code) {
      if (state.pendingEscalationBusy) return;
      var escCode = toEn(String(msg.payload.code || '')).trim();
      if (!escCode || escCode.length < 3) return;
      var escModKey = String(msg.payload.module_key || state.currentModule || '').trim();
      state.pendingEscalationBusy = true;
      vaultCall('login_code', { code: escCode, escalate_admin_only: true }).then(function (res) {
        state.pendingEscalationBusy = false;
        if (!res || !res.ok) { if (res && !res.not_admin && res.error) showToast(res.error, 'warn', 3400); return; }
        if (res.requires_2fa && res.challenge_token) {
          flushOpenModuleSync(false, true);
          state.pending2faChallenge = res.challenge_token;
          state.pendingPostBootAdminModule = escModKey;
          state.adminStudentPreview = false;
          state.previewStudentId = 0;
          state.previewStudentObj = null;
          document.body.classList.remove('module-fullscreen-active');
          if ($('moduleIframe')) {
            $('moduleIframe').onload = null;
            $('moduleIframe').removeAttribute('srcdoc');
            $('moduleIframe').removeAttribute('src');
          }
          if ($('viewShell')) $('viewShell').classList.add('hidden');
          if ($('viewAuth')) $('viewAuth').classList.remove('hidden');
          if ($('formCodeLogin')) $('formCodeLogin').classList.add('hidden');
          if ($('formAdmin2fa')) $('formAdmin2fa').classList.remove('hidden');
          if ($('admin2faInput')) { $('admin2faInput').value = ''; setTimeout(function () { $('admin2faInput').focus(); }, 60); }
          showToast('🛡️ کد مدیریت تأیید شد؛ لطفاً رمز دوم امنیتی را وارد کنید.', 'info', 3400);
          return;
        }
        if (res.role === 'admin' && res.session_token) {
          flushOpenModuleSync(false, true);
          saveStoredSession(res.session_token, 'admin');
          state.adminStudentPreview = false;
          state.previewStudentId = 0;
          state.previewStudentObj = null;
          state.adminStudents = [];
          state.adminStudentsLoaded = false;
          state.adminOverviewLoaded = false;
      state.aiIntelligenceData = null;
      state.storageBreakdown = null;
          state.pendingPostBootAdminModule = escModKey;
          if ($('moduleIframe')) {
            $('moduleIframe').onload = null;
            $('moduleIframe').removeAttribute('srcdoc');
            $('moduleIframe').removeAttribute('src');
          }
          document.body.classList.remove('module-fullscreen-active');
          if (res.is_master) {
            showToast('👑 کل سامانه جامع و تمام زیرمجموعه‌ها به حالت «مدیر ارشد» تغییر یافت!', 'ok', 3600);
          } else {
            showToast('🛡️ کل سامانه جامع به پنل مدیریت (' + (res.admin_name || 'مدیر') + ') تغییر یافت!', 'ok', 3600);
          }
          bootstrap(0);
        }
      }).catch(function () {
        state.pendingEscalationBusy = false;
      });
      return;
    }

    if (msg.type === 'master_admin_entered') {
      var rBdg = $('iframeRoleBadge');
      if (rBdg) {
        if (isMasterUser()) {
          rBdg.className = 'mod-float-role-badge is-master';
          rBdg.textContent = '👑';
          rBdg.setAttribute('title', 'مدیر ارشد');
          rBdg.setAttribute('aria-label', 'مدیر ارشد');
        } else {
          rBdg.className = 'mod-float-role-badge is-admin';
          rBdg.textContent = '🛡️';
          rBdg.setAttribute('title', 'پنل مدیریت');
          rBdg.setAttribute('aria-label', 'پنل مدیریت');
        }
      }
      return;
    }
    if (msg.type === 'cdn_warning' && msg.payload && Array.isArray(msg.payload.items) && msg.payload.items.length) {
      showToast('⚠️ اختلال در بارگذاری منابع خارجی (' + msg.payload.items.join('، ') + ') — اتصال اینترنت یا فیلترشکن را بررسی کنید.', 'warn', 6500);
      return;
    }
    if (msg.type === 'module_ready') {
      Portal.hideModuleLoader(false);
      return;
    }
    if (msg.type === 'sync_status') {
      return;
    }
    if (msg.type === 'save_kv') {
      if (isSpecificStudentPreview()) return;
      sendModuleSyncPayload(msg.payload, false, 0);
    }
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    state.deferredPrompt = e;
  });
  var resizeRafTimer = null;
  var TABLE_CARD_BP = 1080;
  var lastIsMobileView = window.innerWidth <= TABLE_CARD_BP;
  window.addEventListener('resize', function () {
    if (resizeRafTimer) clearTimeout(resizeRafTimer);
    resizeRafTimer = setTimeout(function () {
      fitMobileDrawerNoScroll();
      var nowMob = window.innerWidth <= TABLE_CARD_BP;
      if (nowMob !== lastIsMobileView) {
        lastIsMobileView = nowMob;
        if (state.activeSection === 'adm_students' && state.adminStudentsLoaded) {
          Portal.renderAdminStudents();
        } else if (state.activeSection === 'adm_settings' && state.adminAuditLogs.length) {
          Portal.renderAdminAudit();
        }
      }
    }, 120);
  });

  document.addEventListener('keydown', function (ev) {
    if (state.veActive && (ev.ctrlKey || ev.metaKey)) {
      var aeTag = document.activeElement ? (document.activeElement.tagName || '').toUpperCase() : '';
      if (aeTag !== 'INPUT' && aeTag !== 'TEXTAREA') {
        var k = String(ev.key || '').toLowerCase();
        if (k === 'z' && !ev.shiftKey) { ev.preventDefault(); Portal.undoVisualEdit(); return; }
        if (k === 'y' || (k === 'z' && ev.shiftKey)) { ev.preventDefault(); Portal.redoVisualEdit(); return; }
      }
    }
    if (ev.altKey && (ev.key === 'Backspace' || ev.key === 'Home' || ev.keyCode === 8 || ev.keyCode === 36)) {
      if (document.body.classList.contains('module-fullscreen-active')) {
        ev.preventDefault();
        Portal.goHome();
        return;
      }
    }
    if (ev.key === 'Escape' || ev.keyCode === 27) {
      if ($('msgImgLightbox') && !$('msgImgLightbox').classList.contains('hidden')) { Portal.closeMsgLightbox(); return; }
      if ($('msgThreadModal') && !$('msgThreadModal').classList.contains('hidden')) { Portal.closeMsgThreadModal(); return; }
      if ($('veEditedModal') && !$('veEditedModal').classList.contains('hidden')) { Portal.closeVisualEditedList(); return; }
      if ($('veInspectorDrawer') && !$('veInspectorDrawer').classList.contains('hidden')) { Portal.closeVisualInspector(); return; }
      if ($('printPreviewModal') && !$('printPreviewModal').classList.contains('hidden')) { Portal.closePrintModal(); return; }
      if ($('moduleEditModal') && !$('moduleEditModal').classList.contains('hidden')) { Portal.closeModuleEditModal(); return; }
      if ($('adminAccountModal') && !$('adminAccountModal').classList.contains('hidden')) { Portal.closeAdminAccountModal(); return; }
      if ($('importStudentsModal') && !$('importStudentsModal').classList.contains('hidden')) { Portal.closeImportStudentsModal(); return; }
      if ($('studentModal') && !$('studentModal').classList.contains('hidden')) { Portal.closeStudentModal(); return; }
      if ($('smConfirmModal') && !$('smConfirmModal').classList.contains('hidden')) { Portal.closeConfirmModal(); return; }
      if ($('activityDossierModal') && !$('activityDossierModal').classList.contains('hidden')) { Portal.closeActivityDossier(); return; }
      if ($('vaultPassModal') && !$('vaultPassModal').classList.contains('hidden')) { Portal.closeVaultPassModal(); return; }
      if ($('smExportMenuPop') && !$('smExportMenuPop').classList.contains('hidden')) { Portal.closeExportMenu(); return; }
      if ($('msgCleanupCalPop') && !$('msgCleanupCalPop').classList.contains('hidden')) { Portal.closeMsgCleanupCal(); return; }
      if ($('jalaliPickerPop') && !$('jalaliPickerPop').classList.contains('hidden')) { Portal.closeJalaliPicker(); return; }
      if ($('pwaModal') && !$('pwaModal').classList.contains('hidden')) { Portal.closePwaModal(); return; }
      Portal.closeMobileDrawer();
    }
  });

  // =================================================================
  // FILTERED STUDENTS + WORD / PDF / PRINT / EXCEL EXPORTS (WITH LOGIN/LOGOUT STATS)
  // =================================================================
  function getFilteredStudents() {
    var q = ($('admSearchStu') ? $('admSearchStu').value : '').trim().toLowerCase();
    var qEn = toEn(q);
    var scF = $('admFilterSchool') ? $('admFilterSchool').value : '';
    var g = $('admFilterGrade') ? $('admFilterGrade').value : '';
    var maj = $('admFilterMajor') ? $('admFilterMajor').value : '';
    var st = $('admFilterStatus') ? $('admFilterStatus').value : '';
    var mf = $('admFilterModule') ? $('admFilterModule').value : '';

    return state.adminStudents.filter(function (s) {
      if (scF === '__empty__' && (s.schoolName || '').trim() !== '') return false;
      if (scF && scF !== '__empty__' && (s.schoolName || '') !== scF) return false;
      if (g && s.grade !== g) return false;
      if (maj && s.major !== maj) return false;
      if (st === 'active' && !s.is_active) return false;
      if (st === 'locked' && s.is_active) return false;
      if (mf) {
        var allowed = s.allowed_modules || {};
        if (mf.indexOf('has:') === 0) {
          var mk1 = mf.slice(4);
          if (allowed[mk1] === false) return false;
        } else if (mf.indexOf('no:') === 0) {
          var mk2 = mf.slice(3);
          if (allowed[mk2] !== false) return false;
        }
      }
      if (q) {
        var hay = (
          (s.firstName || '') + ' ' + (s.lastName || '') + ' ' + (s.fatherName || '') + ' ' +
          (s.nationalId || '') + ' ' + (s.studentMobile || '') + ' ' + (s.parentMobile || '') + ' ' +
          (s.address || '') + ' ' + (s.schoolName || '') + ' ' + (s.notes || '')
        ).toLowerCase();
        if (hay.indexOf(q) === -1 && hay.indexOf(qEn) === -1) return false;
      }
      return true;
    });
  }

  function formatAllowedModulesText(s) {
    var allowed = s.allowed_modules || {};
    var names = [];
    for (var i = 0; i < state.modules.length; i++) {
      var m = state.modules[i];
      if (allowed[m.module_key] !== false) names.push(getModuleShortTitle(m, false));
    }
    return names.length ? names.join('، ') : 'غیرفعال';
  }

  function buildExcelExportHtml(rows, titleText) {
    var appName = (state.appearance && state.appearance.app_name) || 'سامانه جامع';
    var trs = '';
    for (var i = 0; i < rows.length; i++) {
      var s = rows[i];
      var rowBg = (i % 2 === 1) ? '#f4f7fb' : '#ffffff';
      var nidBg = (i % 2 === 1) ? '#e8edff' : '#f3f5ff';
      var statusBg = s.is_active ? '#dcfce7' : '#ffe4e6';
      var statusFg = s.is_active ? '#166534' : '#9f1239';
      var ioInBg = (i % 2 === 1) ? '#ecfdf5' : '#f0fdf4';
      var ioOutBg = (i % 2 === 1) ? '#fffbeb' : '#fefce8';

      trs += '<tr style="height:28pt;background:' + rowBg + '">' +
        '<td style="text-align:center;font-weight:bold;color:#334155;background:' + ((i % 2 === 1) ? '#e2e8f0' : '#f1f5f9') + '">' + toFa(i + 1) + '</td>' +
        '<td style="text-align:center;font-weight:bold;color:#1e1b4b;background:' + nidBg + ';mso-number-format:\'\\@\'">' + escHtml(toFa(s.nationalId || '—')) + '</td>' +
        '<td style="font-weight:bold;color:#0f172a">' + escHtml(s.firstName || '—') + '</td>' +
        '<td style="font-weight:bold;color:#0f172a">' + escHtml(s.lastName || '—') + '</td>' +
        '<td>' + escHtml(s.fatherName || '—') + '</td>' +
        '<td style="text-align:center;mso-number-format:\'\\@\'">' + escHtml(toFa(s.birthDate || '—')) + '</td>' +
        '<td style="font-weight:bold;color:#065f46">' + escHtml(s.schoolName || '—') + '</td>' +
        '<td style="text-align:center">' + escHtml(s.grade || '—') + '</td>' +
        '<td style="text-align:center">' + escHtml(s.major || '—') + '</td>' +
        '<td style="text-align:center;font-weight:bold;mso-number-format:\'\\@\'">' + escHtml(toFa(s.gpa || '—')) + '</td>' +
        '<td style="text-align:center;mso-number-format:\'\\@\'">' + escHtml(toFa(s.studentMobile || '—')) + '</td>' +
        '<td style="text-align:center;mso-number-format:\'\\@\'">' + escHtml(toFa(s.parentMobile || '—')) + '</td>' +
        '<td>' + escHtml(s.address || '—') + '</td>' +
        '<td style="color:#4c1d95;font-weight:bold">' + escHtml(formatAllowedModulesText(s)) + '</td>' +
        '<td style="text-align:center;font-weight:bold;background:' + statusBg + ';color:' + statusFg + '">' + (s.is_active ? 'فعال' : 'مسدود') + '</td>' +
        '<td style="text-align:center;font-size:10.5pt;background:' + ioInBg + ';color:#065f46;mso-number-format:\'\\@\'">' + escHtml(s.first_login_at || '—') + '</td>' +
        '<td style="text-align:center;font-size:10.5pt;background:' + ioInBg + ';color:#0f172a;mso-number-format:\'\\@\'">' + escHtml(s.last_login_at || '—') + '</td>' +
        '<td style="text-align:center;font-size:10.5pt;background:' + ioOutBg + ';color:#92400e;mso-number-format:\'\\@\'">' + escHtml(s.last_logout_at || '—') + '</td>' +
        '<td style="text-align:center;font-weight:bold;color:#047857;background:' + ioInBg + '">' + toFa(s.login_count || 0) + '</td>' +
        '<td style="text-align:center;font-weight:bold;color:#b45309;background:' + ioOutBg + '">' + toFa(s.logout_count || 0) + '</td>' +
        '<td>' + escHtml(s.notes || '—') + '</td>' +
      '</tr>';
    }

    return '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" lang="fa" dir="rtl"><head><meta charset="UTF-8">' +
      '<!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>گزارش کاربران</x:Name><x:WorksheetOptions><x:DisplayRightToLeft/><x:FreezePanes/><x:FrozenNoSplit/><x:SplitHorizontal>4</x:SplitHorizontal><x:TopRowBottomPane>4</x:TopRowBottomPane></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]-->' +
      '<title>' + escHtml(titleText) + '</title>' +
      '<style>' +
        'html,body{color-scheme:light;background:#ffffff;color:#0f172a;direction:rtl;font-family:"B Nazanin","Vazirmatn","IRANSans","Segoe UI",Tahoma,sans-serif;mso-font-charset:178}' +
        'table{border-collapse:collapse;width:100%}' +
        'th,td{font-family:"B Nazanin","Vazirmatn","IRANSans","Segoe UI",Tahoma,sans-serif;mso-font-charset:178;border:1pt solid #94a3b8;padding:6px 8px;text-align:right;vertical-align:middle;font-size:12pt;color:#0f172a;white-space:normal}' +
        '.title-cell{background:#1e1b4b;color:#ffffff;font-size:16pt;font-weight:bold;text-align:center;border:1.5pt solid #1e1b4b}' +
        '.meta-cell{background:#eef2ff;color:#312e81;font-size:11.5pt;font-weight:bold;text-align:center;border:1pt solid #c7d2fe}' +
        '.grp-id{background:#312e81;color:#ffffff;font-size:12.5pt;font-weight:bold;text-align:center;border:1pt solid #1e1b4b}' +
        '.grp-edu{background:#065f46;color:#ffffff;font-size:12.5pt;font-weight:bold;text-align:center;border:1pt solid #064e3b}' +
        '.grp-cnt{background:#0369a1;color:#ffffff;font-size:12.5pt;font-weight:bold;text-align:center;border:1pt solid #0c4a6e}' +
        '.grp-acc{background:#6d28d9;color:#ffffff;font-size:12.5pt;font-weight:bold;text-align:center;border:1pt solid #4c1d95}' +
        '.grp-io{background:#92400e;color:#ffffff;font-size:12.5pt;font-weight:bold;text-align:center;border:1pt solid #78350f}' +
        '.sub-id{background:#e0e7ff;color:#1e1b4b;font-weight:bold;text-align:center;font-size:11.5pt;border-bottom:2pt solid #312e81}' +
        '.sub-edu{background:#d1fae5;color:#064e3b;font-weight:bold;text-align:center;font-size:11.5pt;border-bottom:2pt solid #065f46}' +
        '.sub-cnt{background:#e0f2fe;color:#0c4a6e;font-weight:bold;text-align:center;font-size:11.5pt;border-bottom:2pt solid #0369a1}' +
        '.sub-acc{background:#ede9fe;color:#4c1d95;font-weight:bold;text-align:center;font-size:11.5pt;border-bottom:2pt solid #6d28d9}' +
        '.sub-io{background:#fef3c7;color:#78350f;font-weight:bold;text-align:center;font-size:11.5pt;border-bottom:2pt solid #92400e}' +
      '</style></head><body>' +
      '<table>' +
        '<colgroup>' +
          '<col style="width:48px"><col style="width:115px"><col style="width:105px"><col style="width:135px"><col style="width:95px"><col style="width:105px">' +
          '<col style="width:165px"><col style="width:95px"><col style="width:115px"><col style="width:72px">' +
          '<col style="width:118px"><col style="width:118px"><col style="width:190px">' +
          '<col style="width:165px"><col style="width:78px">' +
          '<col style="width:148px"><col style="width:148px"><col style="width:148px"><col style="width:72px"><col style="width:72px"><col style="width:185px">' +
        '</colgroup>' +
        '<thead>' +
          '<tr style="height:36pt"><th colspan="21" class="title-cell">' + escHtml(titleText) + ' — ' + escHtml(appName) + '</th></tr>' +
          '<tr style="height:24pt"><th colspan="21" class="meta-cell">تعداد کل پرونده‌ها: ' + toFa(rows.length) + ' نفر  |  تاریخ تهیه گزارش: ' + escHtml(state.todayIran || '') + '</th></tr>' +
          '<tr style="height:28pt">' +
            '<th colspan="6" class="grp-id">مشخصات هویتی و کد ورود</th>' +
            '<th colspan="4" class="grp-edu">اطلاعات مدرسه و تحصیلی</th>' +
            '<th colspan="3" class="grp-cnt">اطلاعات تماس و نشانی</th>' +
            '<th colspan="2" class="grp-acc">دسترسی و وضعیت</th>' +
            '<th colspan="6" class="grp-io">آمار ورود و خروج و یادداشت</th>' +
          '</tr>' +
          '<tr style="height:28pt">' +
            '<th class="sub-id">ردیف</th><th class="sub-id">کد ملی (ورود)</th><th class="sub-id">نام</th><th class="sub-id">نام خانوادگی</th><th class="sub-id">نام پدر</th><th class="sub-id">تاریخ تولد</th>' +
            '<th class="sub-edu">نام مدرسه</th><th class="sub-edu">پایه</th><th class="sub-edu">رشته</th><th class="sub-edu">معدل</th>' +
            '<th class="sub-cnt">تماس کاربر</th><th class="sub-cnt">تماس ولی</th><th class="sub-cnt">محل سکونت</th>' +
            '<th class="sub-acc">سامانه‌های مجاز</th><th class="sub-acc">وضعیت</th>' +
            '<th class="sub-io">اولین ورود</th><th class="sub-io">آخرین ورود</th><th class="sub-io">آخرین خروج</th><th class="sub-io">تعداد ورود</th><th class="sub-io">تعداد خروج</th><th class="sub-io">یادداشت</th>' +
          '</tr>' +
        '</thead>' +
        '<tbody>' + trs + '</tbody>' +
      '</table></body></html>';
  }

  function buildPrintAndWordListHtml(rows, titleText) {
    var appName = (state.appearance && state.appearance.app_name) || 'سامانه جامع';
    var trs = '';
    for (var i = 0; i < rows.length; i++) {
      var s = rows[i];
      var fullName = ((s.firstName || '') + ' ' + (s.lastName || '')).trim() || '—';
      var father = s.fatherName ? ('فرزند ' + s.fatherName) : '';
      var birthGpa = [];
      if (s.birthDate) birthGpa.push('تولد: ' + toFa(s.birthDate));
      if (s.gpa) birthGpa.push('معدل: ' + toFa(s.gpa));

      var eduLines = [];
      if (s.schoolName) eduLines.push('🏫 ' + s.schoolName);
      var gm = [];
      if (s.grade) gm.push(s.grade);
      if (s.major) gm.push(s.major);
      if (gm.length) eduLines.push(gm.join(' / '));

      var phones = [];
      if (s.studentMobile) phones.push('خودش: ' + toFa(s.studentMobile));
      if (s.parentMobile) phones.push('ولی: ' + toFa(s.parentMobile));

      var locNotes = [];
      if (s.address) locNotes.push(s.address);
      if (s.notes) locNotes.push('یادداشت: ' + s.notes);

      var ioLine =
        'اولین ورود: ' + escHtml(s.first_login_at || '—') +
        '<br>آخرین ورود (' + toFa(s.login_count || 0) + '): ' + escHtml(s.last_login_at || '—') +
        '<br>آخرین خروج (' + toFa(s.logout_count || 0) + '): ' + escHtml(s.last_logout_at || '—');

      var bg = (i % 2 === 1) ? '#f8fafc' : '#ffffff';
      trs += '<tr style="background:' + bg + '">' +
        '<td style="text-align:center;font-weight:bold">' + toFa(i + 1) + '</td>' +
        '<td><div style="font-weight:bold;color:#0f172a">' + escHtml(fullName) + '</div>' + (father ? ('<div style="font-size:10px;color:#475569">' + escHtml(father) + '</div>') : '') + '</td>' +
        '<td style="text-align:center;direction:ltr;font-weight:bold;color:#1e1b4b;mso-number-format:\'\\@\'">' + escHtml(toFa(s.nationalId || '—')) + '<div style="direction:rtl;font-size:9.5px;color:' + (s.is_active ? '#059669' : '#be123c') + ';margin-top:2px">' + (s.is_active ? 'فعال' : 'مسدود') + '</div></td>' +
        '<td>' + (eduLines.length ? eduLines.map(escHtml).join('<br>') : '—') + (birthGpa.length ? ('<div style="font-size:10px;color:#475569;margin-top:2px">' + escHtml(birthGpa.join(' • ')) + '</div>') : '') + '</td>' +
        '<td style="font-size:10px;line-height:1.55">' + (phones.length ? phones.map(escHtml).join('<br>') : '—') + (locNotes.length ? ('<div style="color:#475569;margin-top:2px">' + locNotes.map(escHtml).join(' | ') + '</div>') : '') + '</td>' +
        '<td style="font-size:10px;line-height:1.55">' + escHtml(formatAllowedModulesText(s)) + '</td>' +
        '<td style="font-size:9.3px;line-height:1.55;color:#334155">' + ioLine + '</td>' +
      '</tr>';
    }

    return '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" lang="fa" dir="rtl"><head><meta charset="UTF-8"><title>' + escHtml(titleText) + '</title>' +
      '<link href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css" rel="stylesheet"/>' +
      '<style>' +
        '@page Section1 { size: 29.7cm 21.0cm; mso-page-orientation: landscape; margin: 1.0cm; }' +
        'div.Section1 { page: Section1; }' +
        '@page { size: A4 landscape; margin: 10mm; }' +
        'html, body { color-scheme: light !important; background: #ffffff !important; color: #0f172a !important; }' +
        '* { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }' +
        'body { font-family: "Vazirmatn", "B Nazanin", Tahoma, Arial, sans-serif; direction: rtl; margin: 0; padding: 12px; font-size: 11px; }' +
        '@media screen and (max-width: 640px) { body { padding: 8px; font-size: 10px; } .Section1 { overflow-x: auto; } table { min-width: 720px; } }' +
        '.doc-hdr { border-bottom: 2px solid #1e1b4b; padding-bottom: 7px; margin-bottom: 10px; text-align: center; }' +
        '.doc-hdr h1 { margin: 0 0 3px; font-size: 14.5px; color: #1e1b4b; }' +
        '.doc-meta { font-size: 10px; color: #475569; }' +
        'table { width: 100%; border-collapse: collapse; table-layout: fixed; }' +
        'thead { display: table-header-group; }' +
        'tr { page-break-inside: avoid; break-inside: avoid; }' +
        'th, td { border: 1px solid #cbd5e1; padding: 5px 6px; text-align: right; vertical-align: top; word-wrap: break-word; overflow-wrap: break-word; line-height: 1.5; }' +
        'th { background: #1e1b4b; color: #ffffff; font-weight: bold; font-size: 10px; text-align: center; }' +
      '</style></head><body><div class="Section1">' +
      '<div class="doc-hdr"><h1>' + escHtml(titleText) + ' — ' + escHtml(appName) + '</h1>' +
      '<div class="doc-meta">تعداد کل: ' + toFa(rows.length) + ' نفر • تاریخ تهیه گزارش: ' + escHtml(state.todayIran || '') + '</div></div>' +
      '<table>' +
        '<colgroup><col style="width:4%"><col style="width:13%"><col style="width:11%"><col style="width:16%"><col style="width:20%"><col style="width:14%"><col style="width:22%"></colgroup>' +
        '<thead><tr><th>ردیف</th><th>نام و نام خانوادگی</th><th>کد ملی و وضعیت</th><th>مدرسه / پایه / رشته</th><th>تماس، سکونت و یادداشت</th><th>سامانه‌های مجاز</th><th>اولین و آخرین ورود / خروج</th></tr></thead>' +
        '<tbody>' + trs + '</tbody>' +
      '</table></div></body></html>';
  }

  function buildSingleStudentCardHtml(s) {
    var appName = (state.appearance && state.appearance.app_name) || 'سامانه جامع';
    var fullName = ((s.firstName || '') + ' ' + (s.lastName || '')).trim() || s.nationalId;
    var rows = [
      ['کد ملی (کد ورود)', toFa(s.nationalId || '—'), 'وضعیت کد ورود', s.is_active ? 'فعال' : 'مسدود'],
      ['نام و نام خانوادگی', fullName, 'نام پدر', s.fatherName || '—'],
      ['تاریخ تولد (شمسی)', toFa(s.birthDate || '—'), 'نام مدرسه', s.schoolName || '—'],
      ['پایه / رشته', ((s.grade || '—') + (s.major ? (' • ' + s.major) : '')), 'معدل / وضعیت', toFa(s.gpa || '—')],
      ['تماس کاربر', toFa(s.studentMobile || '—'), 'تماس ولی', toFa(s.parentMobile || '—')],
      ['اولین ورود', s.first_login_at || 'هنوز وارد نشده', 'آخرین ورود', s.last_login_at || 'هنوز وارد نشده'],
      ['تعداد ورود / خروج', toFa(s.login_count || 0) + ' ورود / ' + toFa(s.logout_count || 0) + ' خروج', 'آخرین خروج', s.last_logout_at || 'ثبت نشده']
    ];
    var trs = '';
    for (var i = 0; i < rows.length; i++) {
      trs += '<tr><th style="width:20%">' + escHtml(rows[i][0]) + '</th><td style="width:30%">' + escHtml(rows[i][1]) + '</td><th style="width:20%">' + escHtml(rows[i][2]) + '</th><td style="width:30%">' + escHtml(rows[i][3]) + '</td></tr>';
    }
    trs += '<tr><th>محل سکونت / آدرس</th><td colspan="3">' + escHtml(s.address || '—') + '</td></tr>';
    trs += '<tr><th>سامانه‌های مجاز</th><td colspan="3">' + escHtml(formatAllowedModulesText(s)) + '</td></tr>';
    trs += '<tr><th>یادداشت مدیریتی</th><td colspan="3">' + escHtml(s.notes || '—') + '</td></tr>';

    return '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" lang="fa" dir="rtl"><head><meta charset="UTF-8"><title>پرونده ' + escHtml(fullName) + '</title>' +
      '<link href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css" rel="stylesheet"/>' +
      '<style>@page Section1{size:21.0cm 29.7cm;margin:1.5cm}div.Section1{page:Section1}@page{size:A4 portrait;margin:14mm}html,body{color-scheme:light!important;background:#ffffff!important;color:#0f172a!important}*{box-sizing:border-box;-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}body{font-family:"Vazirmatn","B Nazanin",Tahoma,Arial,sans-serif;direction:rtl;margin:0;padding:14px;font-size:12.5px}.card-frame{max-width:720px;margin:0 auto;border:2px solid #1e1b4b;border-radius:12px;padding:18px;background:#ffffff}.hdr{background:#1e1b4b;color:#ffffff;padding:12px 16px;border-radius:8px;text-align:center;margin-bottom:14px}.hdr h1{margin:0 0 3px;font-size:16px;color:#ffffff}.hdr div{font-size:11.5px;opacity:.92;color:#e2e8f0}table{width:100%;border-collapse:collapse;table-layout:fixed}th,td{border:1px solid #cbd5e1;padding:8px 9px;text-align:right;vertical-align:middle;word-wrap:break-word;line-height:1.7;color:#0f172a}th{background:#f1f5f9;color:#1e293b;font-weight:bold;font-size:11.5px}@media screen and (max-width:560px){body{padding:8px;font-size:11.5px}.card-frame{padding:10px}th,td{padding:6px 5px;font-size:11px}}</style></head><body><div class="Section1"><div class="card-frame">' +
      '<div class="hdr"><h1>پرونده مشخصات کاربر</h1><div>' + escHtml(appName) + ' • ' + escHtml(state.todayIran || '') + '</div></div>' +
      '<table><tbody>' + trs + '</tbody></table></div></div></body></html>';
  }

  function downloadFile(filename, content, mimeType) {
    var blob = new Blob(['\uFEFF' + content], { type: mimeType });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      try { if (a.parentNode) a.parentNode.removeChild(a); } catch (e) {}
      try { URL.revokeObjectURL(url); } catch (e) {}
    }, 15000);
  }

  function openInAppPrintPreview(htmlContent, titleText, wordFilename) {
    state.lastPrintHtml = htmlContent;
    state.lastPrintFilename = wordFilename || 'Students_Report.doc';
    $('printModalTitle').textContent = titleText || 'Print / PDF Preview';
    $('printPreviewFrame').srcdoc = htmlContent;
    $('printPreviewModal').classList.remove('hidden');
  }

  // =================================================================
  // PUBLIC PORTAL CONTROLLER
  // =================================================================
  window.Portal = {
    retryBoot: function () { bootstrap(0); },
    dismissAlert: function (elId) { showAlert(elId, ''); },
    toggleTheme: function () { var next = (state.theme === 'light') ? 'eyecare' : (state.theme === 'eyecare' ? 'dark' : 'light'); applyTheme(next, false); },

    toggleMobileDrawer: function () {
      var sb = $('rightSidebar');
      var bd = $('mobileDrawerBackdrop');
      if (!sb) return;
      if (window.innerWidth > 900) {
        var collapsed = !document.body.classList.contains('desktop-sb-collapsed');
        document.body.classList.toggle('desktop-sb-collapsed', collapsed);
        try { localStorage.setItem('sm_desktop_sb_collapsed', collapsed ? '1' : '0'); } catch (e) {}
        return;
      }
      if (!bd) return;
      var open = !sb.classList.contains('drawer-open');
      sb.classList.toggle('drawer-open', open);
      bd.classList.toggle('open', open);
      document.body.classList.toggle('mob-drawer-is-open', open);
      if (open) {
        fitMobileDrawerNoScroll();
        setTimeout(fitMobileDrawerNoScroll, 60);
      }
    },

    closeMobileDrawer: function () {
      if ($('rightSidebar')) $('rightSidebar').classList.remove('drawer-open');
      if ($('mobileDrawerBackdrop')) $('mobileDrawerBackdrop').classList.remove('open');
      document.body.classList.remove('mob-drawer-is-open');
    },

    toggleCodeVisibility: function () {
      var inp = $('accessCodeInput');
      var btn = $('btnCodeEye');
      if (!inp) return;
      if (inp.type === 'password') { inp.type = 'text'; if (btn) btn.textContent = '🙈'; }
      else { inp.type = 'password'; if (btn) btn.textContent = '👁️'; }
    },

    toggleFieldEye: function (inputId, btnEl) {
      var inp = $(inputId);
      if (!inp) return;
      if (inp.type === 'password') { inp.type = 'text'; if (btnEl) btnEl.textContent = '🙈'; }
      else { inp.type = 'password'; if (btnEl) btnEl.textContent = '👁️'; }
    },

    openCacheCleanModal: function () {
      var modal = $('cacheCleanModal');
      if (!modal) {
        Portal.executeForceCacheRefresh();
        return;
      }
      hideAlert('ccModalAlert');
      if ($('ccProgressBox')) $('ccProgressBox').classList.add('hidden');
      if ($('ccProgressFill')) $('ccProgressFill').style.width = '10%';
      if ($('ccModalIconRing')) $('ccModalIconRing').classList.remove('is-sweeping');
      if ($('ccExecBtn')) $('ccExecBtn').disabled = false;
      if ($('ccCancelBtn')) $('ccCancelBtn').disabled = false;

      if ($('ccOptCacheStorage')) $('ccOptCacheStorage').checked = true;
      if ($('ccOptServiceWorker')) $('ccOptServiceWorker').checked = true;
      if ($('ccOptUiTemp')) $('ccOptUiTemp').checked = true;
      if ($('ccOptResetLocalPrefs')) $('ccOptResetLocalPrefs').checked = false;

      var roleNoteEl = $('ccRoleNotice');
      if (roleNoteEl) {
        if (state.user && state.user.role === 'admin') {
          roleNoteEl.textContent = '🔐 نکته نشست مدیریت: به دلیل امنیت نشست مدیریت (عدم ذخیره توکن در حافظه دستگاه)، پس از پاک‌سازی کش و بارگذاری مجدد باید دوباره کد مدیریت را وارد کنید.';
        } else if (state.user) {
          roleNoteEl.textContent = '✓ نشست ورود شما حفظ می‌شود و بدون خروج از حساب، سامانه با فایل‌های تازه بارگذاری می‌گردد.';
        } else {
          roleNoteEl.textContent = '✓ پس از پاک‌سازی کش، صفحه ورود بلافاصله با فایل‌های تازه و بدون کش قدیمی بارگذاری می‌شود.';
        }
      }

      modal.classList.remove('hidden');
      Portal.inspectBrowserCacheStats(false);
    },

    closeCacheCleanModal: function () {
      if (state.cacheRefreshBusy) return;
      if ($('cacheCleanModal')) $('cacheCleanModal').classList.add('hidden');
    },

    inspectBrowserCacheStats: function (showDoneToast) {
      var filesVal = $('ccStatFilesVal');
      var filesSub = $('ccStatFilesSub');
      var swVal = $('ccStatSwVal');
      var swSub = $('ccStatSwSub');
      var lsVal = $('ccStatLsVal');
      var lsSub = $('ccStatLsSub');
      var verVal = $('ccStatVerVal');
      var verSub = $('ccStatVerSub');

      if (filesVal) filesVal.textContent = 'در حال بررسی...';

      // 1. Inspect Local UI/Temp Storage keys
      try {
        var totalLs = 0;
        var smKeys = 0;
        var lsBytes = 0;
        for (var li = 0; li < localStorage.length; li++) {
          var lk = localStorage.key(li) || '';
          var lv = localStorage.getItem(lk) || '';
          totalLs++;
          if (lk.indexOf('sm_') === 0 || lk.indexOf('samane') !== -1) {
            smKeys++;
            lsBytes += (lk.length + lv.length) * 2;
          }
        }
        var lsKb = Math.round((lsBytes / 1024) * 10) / 10;
        if (lsVal) lsVal.textContent = toFa(smKeys) + ' کلید (' + formatStorageKbFa(lsKb) + ')';
        if (lsSub) lsSub.textContent = 'کل حافظه محلی مرورگر: ' + toFa(totalLs) + ' مورد';
      } catch (eLs) {
        if (lsVal) lsVal.textContent = 'غیرفعال';
        if (lsSub) lsSub.textContent = 'محدودیت مرورگر';
      }

      // 2. Compare Cached Frontend Version vs Server Version
      var fNum = parseInt(String(HUB_FRONTEND_VERSION).replace(/[^0-9]/g, ''), 10) || 0;
      var aNum = parseInt(String(state.hubApiVersion || '').replace(/[^0-9]/g, ''), 10) || 0;
      if (verVal) verVal.textContent = 'v' + toFa(HUB_FRONTEND_VERSION);
      if (verSub) {
        if (aNum > fNum && fNum > 0) {
          verSub.textContent = 'نسخه جدیدتر سرور: v' + toFa(aNum);
        } else if (aNum > 0) {
          verSub.textContent = 'هماهنگ با سرور (v' + toFa(aNum) + ') ✓';
        } else {
          verSub.textContent = 'نسخه فعال مرورگر';
        }
      }

      // 3. Inspect CacheStorage buckets & cached entries
      var pCaches = null;
      try {
        if (window.caches && typeof window.caches.keys === 'function') {
          pCaches = window.caches.keys().then(function (keys) {
            var bucketNames = keys || [];
            if (!bucketNames.length) {
              if (filesVal) filesVal.textContent = '۰ فایل (خالی)';
              if (filesSub) filesSub.textContent = 'کش فایل‌ها پاک است ✓';
              return;
            }
            return Promise.all(bucketNames.map(function (k) {
              return window.caches.open(k).then(function (c) { return c.keys(); }).then(function (reqs) {
                return (reqs || []).length;
              }).catch(function () { return 0; });
            })).then(function (counts) {
              var sum = 0;
              for (var ci = 0; ci < counts.length; ci++) sum += Number(counts[ci] || 0);
              if (filesVal) filesVal.textContent = toFa(sum) + ' فایل در ' + toFa(bucketNames.length) + ' بسته';
              if (filesSub) filesSub.textContent = bucketNames[0];
            });
          }).catch(function () {
            if (filesVal) filesVal.textContent = 'نامشخص';
            if (filesSub) filesSub.textContent = 'خطا در خواندن CacheStorage';
          });
        } else {
          if (filesVal) filesVal.textContent = 'پشتیبانی نمی‌شود';
          if (filesSub) filesSub.textContent = 'مرورگر قدیمی';
        }
      } catch (eC) {
        if (filesVal) filesVal.textContent = '—';
      }

      // 4. Inspect Service Worker Registrations
      var pSw = null;
      try {
        if (navigator.serviceWorker && typeof navigator.serviceWorker.getRegistrations === 'function') {
          pSw = navigator.serviceWorker.getRegistrations().then(function (regs) {
            var cnt = (regs || []).length;
            if (swVal) swVal.textContent = cnt > 0 ? ('فعال (' + toFa(cnt) + ' مورد)') : 'غیرفعال / پاک';
            if (swSub) swSub.textContent = cnt > 0 ? 'آماده بازسازی با پاک‌سازی' : 'هیچ سرویس‌ورکری ثبت نیست';
          }).catch(function () {
            if (swVal) swVal.textContent = 'نامشخص';
          });
        } else {
          if (swVal) swVal.textContent = 'ثبت‌نشده';
          if (swSub) swSub.textContent = 'بدون سرویس‌ورکر';
        }
      } catch (eSw) {
        if (swVal) swVal.textContent = '—';
      }

      if (showDoneToast) {
        var waiters = [];
        if (pCaches) waiters.push(pCaches);
        if (pSw) waiters.push(pSw);
        if (waiters.length && typeof Promise !== 'undefined' && Promise.all) {
          Promise.all(waiters).then(function () { showToast('وضعیت فعلی حافظه کش مرورگر بررسی شد.', 'ok', 2000); });
        } else {
          showToast('وضعیت فعلی حافظه کش مرورگر بررسی شد.', 'ok', 2000);
        }
      }
    },

    executeAdvancedCacheClean: function () {
      var opts = {
        clearCacheStorage: $('ccOptCacheStorage') ? $('ccOptCacheStorage').checked : true,
        clearServiceWorker: $('ccOptServiceWorker') ? $('ccOptServiceWorker').checked : true,
        clearUiTemp: $('ccOptUiTemp') ? $('ccOptUiTemp').checked : true,
        resetLocalPrefs: $('ccOptResetLocalPrefs') ? $('ccOptResetLocalPrefs').checked : false
      };
      if (!opts.clearCacheStorage && !opts.clearServiceWorker && !opts.clearUiTemp && !opts.resetLocalPrefs) {
        showAlert('ccModalAlert', 'لطفاً حداقل یکی از گزینه‌های پاک‌سازی کش را انتخاب کنید.', 'warn');
        return;
      }
      hideAlert('ccModalAlert');
      if ($('ccExecBtn')) $('ccExecBtn').disabled = true;
      if ($('ccCancelBtn')) $('ccCancelBtn').disabled = true;
      if ($('ccModalIconRing')) $('ccModalIconRing').classList.add('is-sweeping');
      if ($('ccProgressBox')) $('ccProgressBox').classList.remove('hidden');
      if ($('ccProgressStepTxt')) $('ccProgressStepTxt').textContent = '۱/۳ — در حال پاک‌سازی حافظه کش فایل‌ها...';
      if ($('ccProgressFill')) $('ccProgressFill').style.width = '38%';
      Portal.executeForceCacheRefresh(opts);
    },

    forceRefreshAppCache: function (skipConfirm) {
      if (state.cacheRefreshBusy) return;
      if (skipConfirm) {
        Portal.executeForceCacheRefresh();
        return;
      }
      Portal.openCacheCleanModal();
    },

    executeForceCacheRefresh: function (opts) {
      if (state.cacheRefreshBusy) return;
      state.cacheRefreshBusy = true;

      var cfg = extendObj({
        clearCacheStorage: true,
        clearServiceWorker: true,
        clearUiTemp: true,
        resetLocalPrefs: false
      }, opts || {});

      flushOpenModuleSync(false, true);
      var hdrBtn = $('btnForceCacheRefresh');
      if (hdrBtn) hdrBtn.classList.add('is-spinning');
      var authBtn = $('btnAuthCacheRefresh');
      if (authBtn) authBtn.classList.add('is-spinning');
      showToast('در حال پاک‌سازی حافظه کش سامانه...', 'info', 4000);

      // Clear UI temp cache while preserving verified brand title, logo & font so reload NEVER flashes defaults!
      if (cfg.clearUiTemp) {
        try {
          var curAp = (state.appearance && typeof state.appearance === 'object') ? state.appearance : null;
          if (!curAp) {
            try { curAp = JSON.parse(localStorage.getItem(APPEARANCE_CACHE_KEY) || 'null'); } catch (e0) {}
          }
          var curName = (curAp && typeof curAp.app_name === 'string') ? curAp.app_name.trim() : '';
          if (!curName && $('hdrAppTitle') && $('hdrAppTitle').textContent) curName = $('hdrAppTitle').textContent.trim();
          if (!curName && $('authAppName') && $('authAppName').textContent) curName = $('authAppName').textContent.trim();
          if (curName) {
            var brandSnap = {
              app_name: curName,
              app_name_custom: true,
              font_family: (curAp && curAp.font_family) ? curAp.font_family : 'Vazirmatn',
              base_font_size: (curAp && curAp.base_font_size) ? curAp.base_font_size : 14,
              heading_weight: (curAp && curAp.heading_weight) ? curAp.heading_weight : 900,
              show_logo: curAp ? (curAp.show_logo !== false) : true,
              logo_data_url: (curAp && typeof curAp.logo_data_url === 'string' && /^data:image\//i.test(curAp.logo_data_url)) ? curAp.logo_data_url : '',
              default_mode: (curAp && curAp.default_mode) ? curAp.default_mode : 'light',
              header_start: (curAp && curAp.header_start) ? curAp.header_start : '#1e1b4b',
              header_end: (curAp && curAp.header_end) ? curAp.header_end : '#4338ca',
              accent: (curAp && curAp.accent) ? curAp.accent : '#4f46e5',
              accent_2: (curAp && curAp.accent_2) ? curAp.accent_2 : '#2563eb'
            };
            localStorage.setItem(APPEARANCE_CACHE_KEY, JSON.stringify(brandSnap));
          } else {
            localStorage.removeItem(APPEARANCE_CACHE_KEY);
          }
        } catch (e) {}
      }

      if (cfg.resetLocalPrefs) {
        try {
          localStorage.removeItem('sm_portal_theme');
          localStorage.removeItem('sm_desktop_sb_collapsed');
        } catch (eP) {}
      }

      var reloaded = false;
      function doHardReload() {
        if (reloaded) return;
        reloaded = true;
        if ($('ccProgressStepTxt')) $('ccProgressStepTxt').textContent = '۳/۳ — کش پاک شد ✓ در حال بارگذاری تازه سامانه...';
        if ($('ccProgressFill')) $('ccProgressFill').style.width = '100%';
        try {
          var baseUrl = window.location.href.split('#')[0].split('?')[0];
          window.location.replace(baseUrl + '?_cb=' + String(Date.now()));
        } catch (e) {
          try { window.location.reload(true); } catch (e2) { window.location.reload(); }
        }
      }

      // Failsafe timer for slow or older Android 6 browsers so reload NEVER stalls
      setTimeout(doHardReload, 1650);

      var tasks = [];
      if (cfg.clearCacheStorage) {
        try {
          if (window.caches && typeof window.caches.keys === 'function') {
            tasks.push(
              window.caches.keys().then(function (keys) {
                return Promise.all((keys || []).map(function (k) {
                  return window.caches.delete(k).catch(function () {});
                }));
              }).catch(function () {})
            );
          }
        } catch (e) {}
      }

      if (cfg.clearServiceWorker) {
        try {
          if (navigator.serviceWorker && typeof navigator.serviceWorker.getRegistrations === 'function') {
            tasks.push(
              navigator.serviceWorker.getRegistrations().then(function (regs) {
                if ($('ccProgressStepTxt')) $('ccProgressStepTxt').textContent = '۲/۳ — در حال لغو ثبت و بازسازی سرویس‌ورکر...';
                if ($('ccProgressFill')) $('ccProgressFill').style.width = '74%';
                return Promise.all((regs || []).map(function (reg) {
                  try {
                    if (reg.active && reg.active.postMessage) reg.active.postMessage({ type: 'SM_FORCE_PURGE_CACHE' });
                    if (reg.waiting && reg.waiting.postMessage) reg.waiting.postMessage({ type: 'SM_FORCE_PURGE_CACHE' });
                  } catch (e1) {}
                  return reg.unregister().catch(function () {});
                }));
              }).catch(function () {})
            );
          }
        } catch (e) {}
      }

      if (tasks.length && typeof Promise !== 'undefined' && Promise.all) {
        Promise.all(tasks).then(function () {
          setTimeout(doHardReload, 220);
        }).catch(function () {
          setTimeout(doHardReload, 220);
        });
      } else {
        setTimeout(doHardReload, 220);
      }
    },

    installPwa: function () {
      if (state.deferredPrompt) {
        state.deferredPrompt.prompt();
        state.deferredPrompt.userChoice.then(function () { state.deferredPrompt = null; });
      } else {
        $('pwaModal').classList.remove('hidden');
      }
    },

    closePwaModal: function () { $('pwaModal').classList.add('hidden'); },

    closePrintModal: function () {
      Portal.closeExportMenu();
      $('printPreviewModal').classList.add('hidden');
      $('printPreviewFrame').srcdoc = '';
    },

    triggerIframePrint: function () {
      var frame = $('printPreviewFrame');
      if (frame && frame.contentWindow) {
        try {
          frame.contentWindow.focus();
          frame.contentWindow.print();
          return;
        } catch (e) {}
      }
      Portal.openPrintInNewTab();
    },

    openPrintInNewTab: function () {
      if (!state.lastPrintHtml) return;
      var autoBar = '<div class="no-print" style="position:sticky;top:0;z-index:50;background:#1e1b4b;color:#fff;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;font-family:Vazirmatn,Tahoma,sans-serif;direction:rtl;margin-bottom:10px;border-radius:10px">' +
        '<span style="font-size:12.5px;font-weight:800">صفحه آماده چاپ و ذخیره PDF</span>' +
        '<button onclick="window.print()" style="border:none;border-radius:8px;padding:7px 14px;background:#10b981;color:#fff;font-family:inherit;font-weight:800;font-size:12.5px;cursor:pointer">🖨️ چاپ / ذخیره PDF</button>' +
      '</div><style>@media print{.no-print{display:none!important}}</style>';
      var printable = state.lastPrintHtml.replace('<body>', '<body>' + autoBar);
      try {
        var blob = new Blob([printable], { type: 'text/html;charset=utf-8' });
        var url = URL.createObjectURL(blob);
        var w = window.open(url, '_blank');
        if (w) {
          setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} }, 60000);
          return;
        }
      } catch (e) {}
      var win = window.open('', '_blank');
      if (win) {
        win.document.open(); win.document.write(printable); win.document.close();
        win.focus();
      } else {
        alert('لطفاً اجازه باز شدن پنجره جدید (Pop-up) را بدهید یا از دکمه «📘 Word» استفاده کنید.');
      }
    },

    closeExportMenu: function () {
      var pop = $('smExportMenuPop');
      if (pop) {
        pop.classList.add('hidden');
        pop.classList.remove('is-cleanup-pop');
        pop.innerHTML = '';
      }
      if (state.activeExportTrigger) {
        state.activeExportTrigger.classList.remove('is-open');
        state.activeExportTrigger.setAttribute('aria-expanded', 'false');
        state.activeExportTrigger = null;
      }
      state.activeExportKey = '';
    },

    openExportMenu: function (ev, menuKey, arg) {
      if (ev && ev.stopPropagation) ev.stopPropagation();
      if (ev && ev.preventDefault) ev.preventDefault();
      var trigger = (ev && ev.currentTarget) ? ev.currentTarget : null;
      var pop = $('smExportMenuPop');
      if (!pop || !trigger) return;

      var sig = String(menuKey || '') + ':' + String(arg !== undefined ? arg : '');
      if (!pop.classList.contains('hidden') && state.activeExportTrigger === trigger && state.activeExportKey === sig) {
        Portal.closeExportMenu();
        return;
      }
      Portal.closeExportMenu();

      var items = [];
      var hdrText = 'انتخاب نوع خروجی / چاپ';

      if (menuKey === 'students') {
        hdrText = 'خروجی و چاپ فهرست کاربران';
        if (hasAdmPerm('stu_export_excel')) items.push({ ico: '📗', lbl: 'خروجی اکسل (Excel)', cls: 'is-excel', fn: function () { Portal.exportStudents('excel'); } });
        if (hasAdmPerm('stu_export_word'))  items.push({ ico: '📘', lbl: 'خروجی ورد (Word)',   cls: 'is-word',  fn: function () { Portal.exportStudents('word'); } });
        if (hasAdmPerm('stu_export_pdf'))   items.push({ ico: '🖨️', lbl: 'چاپ / خروجی PDF',    cls: 'is-pdf',   fn: function () { Portal.exportStudents('pdf'); } });
      } else if (menuKey === 'student_one') {
        var uid = Number(arg || 0);
        hdrText = 'خروجی و چاپ پرونده کاربر';
        if (hasAdmPerm('stu_export_word')) items.push({ ico: '📘', lbl: 'پرونده ورد (Word)',  cls: 'is-word', fn: function () { Portal.exportSingleStudent(uid, 'word'); } });
        if (hasAdmPerm('stu_export_pdf'))  items.push({ ico: '🖨️', lbl: 'چاپ / PDF پرونده',   cls: 'is-pdf',  fn: function () { Portal.exportSingleStudent(uid, 'pdf'); } });
      } else if (menuKey === 'messages') {
        hdrText = 'خروجی و چاپ پیام‌ها';
        items.push({ ico: '📗', lbl: 'خروجی اکسل (Excel)', cls: 'is-excel', fn: function () { Portal.exportMessages('excel'); } });
        items.push({ ico: '📘', lbl: 'خروجی ورد (Word)',   cls: 'is-word',  fn: function () { Portal.exportMessages('word'); } });
        items.push({ ico: '🖨️', lbl: 'چاپ / خروجی PDF',    cls: 'is-pdf',   fn: function () { Portal.exportMessages('pdf'); } });
      } else if (menuKey === 'print_modal') {
        hdrText = 'گزینه‌های چاپ و خروجی';
        var fromMsgs = String(state.lastPrintFilename || '').indexOf('Messages_') === 0;
        var canPdf = fromMsgs || hasAdmPerm('stu_export_pdf');
        var canWrd = fromMsgs || hasAdmPerm('stu_export_word');
        if (canPdf) {
          items.push({ ico: '🖨️', lbl: 'چاپ مستقیم / ذخیره PDF',   cls: 'is-pdf',     fn: function () { Portal.triggerIframePrint(); } });
          items.push({ ico: '↗️', lbl: 'باز کردن در تب چاپ (موبایل)', cls: 'is-primary', fn: function () { Portal.openPrintInNewTab(); } });
        }
        if (canWrd) {
          items.push({ ico: '📘', lbl: 'دانلود نسخه Word', cls: 'is-word', fn: function () { Portal.downloadCurrentPrintAsWord(); } });
        }
      } else if (menuKey === 'appearance') {
        hdrText = 'فایل تنظیمات پوسته (JSON)';
        if (hasAdmPerm('ap_export_import')) {
          items.push({ ico: '📤', lbl: 'دانلود خروجی پوسته (JSON)', cls: 'is-primary', fn: function () { Portal.exportAppearanceJson(); } });
          items.push({ ico: '📥', lbl: 'درون‌ریزی فایل پوسته',      cls: 'is-excel',   fn: function () { var inp = $('apImportJsonInput'); if (inp) inp.click(); } });
        }
      }

      if (!items.length) {
        showToast('دسترسی به خروجی این بخش برای حساب شما فعال نیست.', 'warn', 2600);
        return;
      }

      pop.innerHTML = '';
      var hdr = document.createElement('div');
      hdr.className = 'sm-export-pop-hdr';
      hdr.textContent = hdrText;
      pop.appendChild(hdr);

      for (var i = 0; i < items.length; i++) {
        (function (it) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'sm-export-item ' + (it.cls || '');
          b.setAttribute('role', 'menuitem');
          b.innerHTML = '<span class="sm-export-ico">' + it.ico + '</span><span class="sm-export-txt">' + escHtml(it.lbl) + '</span>';
          b.addEventListener('click', function (ce) {
            ce.stopPropagation();
            Portal.closeExportMenu();
            it.fn();
          });
          pop.appendChild(b);
        })(items[i]);
      }

      pop.classList.remove('hidden');
      state.activeExportTrigger = trigger;
      state.activeExportKey = sig;
      trigger.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');

      // Smart viewport-clamped positioning (never clipped by cards/tables/modals!)
      var tr = trigger.getBoundingClientRect();
      var pw = pop.offsetWidth || 210;
      var ph = pop.offsetHeight || 150;
      var leftPos = tr.left;
      if (leftPos + pw > window.innerWidth - 8) leftPos = tr.right - pw;
      leftPos = Math.max(8, Math.min(window.innerWidth - pw - 8, leftPos));

      var topPos = tr.bottom + 6;
      if (topPos + ph > window.innerHeight - 8 && tr.top - ph - 6 >= 8) {
        topPos = tr.top - ph - 6;
      } else {
        topPos = Math.max(8, Math.min(window.innerHeight - ph - 8, topPos));
      }
      pop.style.left = leftPos + 'px';
      pop.style.top = topPos + 'px';
    },

    downloadCurrentPrintAsWord: function () {
      var fromMsgs = String(state.lastPrintFilename || '').indexOf('Messages_') === 0;
      if ((!fromMsgs && !hasAdmPerm('stu_export_word')) || !state.lastPrintHtml) return;
      downloadFile(state.lastPrintFilename || 'Report.doc', state.lastPrintHtml, 'application/msword;charset=utf-8');
    },

    handleCodeLogin: function (ev) {
      ev.preventDefault();
      var codeVal = toEn(($('accessCodeInput').value || '').trim());
      if (!codeVal) { showAlert('authAlert', 'لطفاً کد ورود خود را وارد کنید.', 'warn'); return; }
      var btn = $('btnCodeSubmit');
      if (btn) btn.disabled = true;
      showAlert('authAlert', 'در حال بررسی کد ورود...', 'info');

      vaultCall('login_code', { code: codeVal }).then(function (res) {
        if (btn) btn.disabled = false;
        if (!res || !res.ok) { showAlert('authAlert', (res && res.error) || 'کد ورود نامعتبر است.', 'err'); return; }
        if (res.requires_2fa && res.challenge_token) {
          state.pending2faChallenge = res.challenge_token;
          showAlert('authAlert', '');
          if ($('accessCodeInput')) $('accessCodeInput').value = '';
          $('formCodeLogin').classList.add('hidden');
          $('formAdmin2fa').classList.remove('hidden');
          $('admin2faInput').value = '';
          setTimeout(function () { $('admin2faInput').focus(); }, 60);
          return;
        }
        if ($('accessCodeInput')) $('accessCodeInput').value = '';
        saveStoredSession(res.session_token || '', res.role || '');
        showAlert('authAlert', '');
        bootstrap(0);
      }).catch(function () {
        if (btn) btn.disabled = false;
        showAlert('authAlert', 'خطا در برقراری ارتباط با سرور.', 'err');
      });
    },

    handleAdmin2fa: function (ev) {
      ev.preventDefault();
      var secCode = ($('admin2faInput').value || '').trim();
      if (!secCode || !state.pending2faChallenge) return;
      var btn = $('btn2faSubmit');
      if (btn) btn.disabled = true;
      showAlert('authAlert', 'در حال تأیید مرحله دوم...', 'info');
      vaultCall('login_admin_2fa', { challenge_token: state.pending2faChallenge, second_code: secCode }).then(function (res) {
        if (btn) btn.disabled = false;
        if (!res || !res.ok) { showAlert('authAlert', (res && res.error) || 'رمز دوم نادرست است.', 'err'); return; }
        state.pending2faChallenge = '';
        if ($('admin2faInput')) $('admin2faInput').value = '';
        saveStoredSession(res.session_token || '', 'admin');
        showAlert('authAlert', '');
        bootstrap(0);
      }).catch(function () {
        if (btn) btn.disabled = false;
        showAlert('authAlert', 'خطا در ارتباط با سرور.', 'err');
      });
    },

    cancelAdmin2fa: function () {
      state.pending2faChallenge = '';
      $('formAdmin2fa').classList.add('hidden');
      $('formCodeLogin').classList.remove('hidden');
      showAlert('authAlert', '');
      $('accessCodeInput').value = '';
      $('accessCodeInput').focus();
    },

    resetIdleTimer: function () {
      markUserActivity();
    },

    logout: function (reason, noticeMsg) {
      flushOpenModuleSync(false, true);
      if (state.veActive) Portal.toggleVisualEditMode(false);
      Portal.closeMobileDrawer();
      stopIdleMonitor();
      stopPresenceHeartbeat();
      if (window.SMShield) window.SMShield.deactivate();
      var tok = state.sessionToken;
      if (tok) {
        vaultCall('logout', { reason: reason || 'manual' }, { keepalive: true }).catch(function () {});
      }
      saveStoredSession('');
      state.user = null;
      state.pending2faChallenge = '';
      state.adminStudents = [];
      state.adminStudentsLoaded = false;
      state.adminOverviewLoaded = false;
      resetAdminRbacUiState();
      $('moduleIframe').removeAttribute('srcdoc');
      $('moduleIframe').src = 'about:blank';
      $('viewShell').classList.add('hidden');
      $('viewAuth').classList.remove('hidden');
      if ($('formAdmin2fa')) $('formAdmin2fa').classList.add('hidden');
      if ($('formCodeLogin')) $('formCodeLogin').classList.remove('hidden');
      if (noticeMsg) showAlert('authAlert', noticeMsg, 'warn');
      else showAlert('authAlert', '');
      var inp = $('accessCodeInput');
      if (inp) { inp.value = ''; setTimeout(function () { inp.focus(); }, 60); }
    },

    showStudentHome: function () {
      hideAllSections();
      state.activeSection = 'stu_home';
      $('secStuHome').classList.remove('hidden');
      renderStudentModulesGrid();
      renderNav();
      sendPresencePing(true);
    },

    goHome: function (fromPopstate) {
      flushOpenModuleSync(false, true);
      state.moduleLoadSeq = (state.moduleLoadSeq || 0) + 1;
      Portal.hideModuleLoader(true);
      var fEl = $('moduleIframe');
      if (fEl) {
        fEl.onload = null;
        fEl.removeAttribute('srcdoc');
        fEl.removeAttribute('src');
      }
      state.currentModule = '';
      if (!fromPopstate && state.moduleHistoryPushed) {
        state.moduleHistoryPushed = false;
        try {
          if (window.history && window.history.state && window.history.state.smModule) {
            window.history.replaceState(null, '', window.location.href.split('#')[0]);
          }
        } catch (e) {}
      } else {
        state.moduleHistoryPushed = false;
      }
      if (isEffectiveStudentView()) Portal.showStudentHome();
      else if (state.user && state.user.role === 'admin') Portal.showAdminTab(state.lastAdminTab || getFirstAllowedAdminTab());
      else Portal.showStudentHome();
    },

    enterStudentPreviewMode: function (targetStudentObj) {
      if (!state.user || state.user.role !== 'admin') return;
      if (!hasAdmPerm('dash_student_preview')) {
        showToast('دسترسی تغییر حالت به نمای کاربر برای شما غیرفعال است.', 'err', 3000);
        return;
      }
      if (state.activeSection && state.activeSection.indexOf('adm_') === 0 && state.activeSection.indexOf('adm_mod_') !== 0) {
        state.lastAdminTab = state.activeSection.slice(4) || 'dashboard';
      }
      state.adminStudentPreview = true;
      if (targetStudentObj && targetStudentObj.id) {
        state.previewStudentId = Number(targetStudentObj.id);
        state.previewStudentObj = targetStudentObj;
      } else {
        state.previewStudentId = 0;
        state.previewStudentObj = null;
      }
      if (!state.adminStudentsLoaded && hasAdmPerm('tab_students')) {
        Portal.loadAdminStudents(true);
      }
      updateHeaderAndSidebar();
      Portal.showStudentHome();
      if (isSpecificStudentPreview()) {
        var nm = ((state.previewStudentObj.firstName || '') + ' ' + (state.previewStudentObj.lastName || '')).trim() || state.previewStudentObj.nationalId;
        showToast('مشاهده فقط خواندنی پنل «' + nm + '» فعال شد — هیچ تغییری روی پرونده واقعی ذخیره نمی‌شود.', 'ok', 4200);
      } else {
        showToast('وارد نمای آزمایشی کاربر شدید — از لیست بالا می‌توانید هر کاربر خاصی را نیز انتخاب کنید.', 'ok', 3800);
      }
    },

    previewSpecificStudent: function (uid) {
      if (!state.user || state.user.role !== 'admin') return;
      if (!hasAdmPerm('dash_student_preview')) {
        showToast('دسترسی مشاهده نمای کاربر برای شما غیرفعال است.', 'err', 3000);
        return;
      }
      var stu = findStudent(uid);
      if (!stu) {
        showToast('پرونده کاربر مورد نظر یافت نشد.', 'err', 2600);
        return;
      }
      Portal.enterStudentPreviewMode(stu);
    },

    switchPreviewStudent: function (rawId) {
      if (!state.user || state.user.role !== 'admin' || !state.adminStudentPreview) return;
      var uid = Number(rawId || 0);
      if (uid > 0) {
        var stu = findStudent(uid);
        if (!stu) return;
        state.previewStudentId = stu.id;
        state.previewStudentObj = stu;
        var nm = ((stu.firstName || '') + ' ' + (stu.lastName || '')).trim() || stu.nationalId;
        showToast('نمایش فقط خواندنی پنل «' + nm + '» فعال شد.', 'ok', 3000);
      } else {
        state.previewStudentId = 0;
        state.previewStudentObj = null;
        showToast('به حالت آزمایشی عمومی (سندباکس) جابه‌جا شدید.', 'ok', 2600);
      }
      updateHeaderAndSidebar();
      if (state.activeSection === 'stu_messages') {
        Portal.showStudentMessages();
      } else {
        Portal.showStudentHome();
      }
    },

    exitStudentPreviewMode: function () {
      if (!state.user || state.user.role !== 'admin') return;
      state.adminStudentPreview = false;
      state.previewStudentId = 0;
      state.previewStudentObj = null;
      updateHeaderAndSidebar();
      var backTab = state.lastAdminTab || getFirstAllowedAdminTab();
      Portal.showAdminTab(backTab);
      showToast('به پنل مدیریت بازگشتید.', 'ok', 2200);
    },

    toggleAdminStudentView: function () {
      if (!state.user || state.user.role !== 'admin') return;
      if (state.adminStudentPreview) Portal.exitStudentPreviewMode();
      else Portal.enterStudentPreviewMode();
    },

    clearStudentPreviewData: function (clearAllAdmins) {
      if (!state.user || state.user.role !== 'admin') return;
      if (!hasAdmPerm('dash_student_preview')) {
        showToast('شما مجوز دسترسی به حالت پیش‌نمایش کاربر را ندارید.', 'err', 3000);
        return;
      }
      var isAll = Boolean(clearAllAdmins && isMasterUser());
      var descHtml = isAll
        ? 'تمام داده‌های آزمایشی و پیام‌های تستی ثبت‌شده در حالت <b>«نمای کاربر»</b> برای <b>همه مدیران</b> پاک می‌شود.<br><span style="font-size:0.9em;opacity:0.86">اطلاعات و پرونده کاربران واقعی به‌هیچ‌وجه تغییر نمی‌کند.</span>'
        : 'داده‌های آزمایشی سامانه‌ها و پیام‌های تستی ثبت‌شده شما در حالت <b>«نمای کاربر»</b> پاک می‌شود.<br><span style="font-size:0.9em;opacity:0.86">اطلاعات و پرونده کاربران واقعی کاملاً دست‌نخورده باقی می‌مانند.</span>';
      Portal.openConfirmModal({
        tone: 'warn',
        icon: '🧹',
        title: isAll ? 'پاک‌سازی تست پیش‌نمایش همه مدیران' : 'پاک‌سازی تست پیش‌نمایش',
        descHtml: descHtml,
        confirmText: '🧹 تأیید و پاک‌سازی',
        btnClass: 'btn-amber',
        onConfirm: function (done) {
          vaultCall('admin_preview_clear', { scope: isAll ? 'all' : 'self' }).then(function (res) {
            if (!res || !res.ok) {
              done(false, (res && res.error) || 'خطا در پاک‌سازی داده‌های پیش‌نمایش.');
              return;
            }
            done(true);
            hideAlert('admDashAlert');
            hideAlert('permAlert');
            showToast(res.message || 'داده‌های آزمایشی پیش‌نمایش پاک شدند.', 'ok', 3800);
            if (state.activeSection === 'adm_dashboard') {
              Portal.loadAdminOverview();
            } else if (state.activeSection === 'adm_messages') {
              Portal.loadAdminMessages();
            } else if (state.activeSection === 'stu_messages') {
              Portal.loadStudentMessages();
            } else if (state.adminStudentPreview && state.currentModule && !$('secModuleHost').classList.contains('hidden')) {
              Portal.openModule(state.currentModule, false);
            }
          }).catch(function () {
            done(false, 'خطا در ارتباط با سرور.');
          });
        }
      });
    },

    showModuleLoader: function (mod, asAdmin) {
      if (state.moduleLoadTimer) { clearTimeout(state.moduleLoadTimer); state.moduleLoadTimer = null; }
      var ov = $('moduleLoadingOverlay');
      if (!ov) return;
      ov.classList.remove('hidden', 'is-fading');
      var mFullTitle = (mod && mod.title) ? mod.title : (state.currentModule || 'سامانه');
      var icoBox = $('modLoadIcon');
      if (icoBox) {
        if (mod && isValidLogoDataUrl(mod.logo_data_url)) {
          icoBox.innerHTML = '<img src="' + escHtml(mod.logo_data_url) + '" alt="">';
        } else {
          icoBox.textContent = (mod && mod.icon) ? mod.icon : '🧩';
        }
      }
      if ($('modLoadTitle')) $('modLoadTitle').textContent = mFullTitle;
      var mp = $('modLoadModePill');
      if (mp) {
        if (asAdmin && isMasterUser()) {
          mp.className = 'pill pill-green';
          mp.textContent = '👑 ورود مستقیم به پنل مدیریت (مدیر ارشد)';
        } else if (asAdmin) {
          mp.className = 'pill pill-indigo';
          mp.textContent = '🛡️ در حال ورود به پنل مدیریت سامانه';
        } else if (isSpecificStudentPreview()) {
          mp.className = 'pill pill-amber';
          mp.textContent = '👁️ در حال باز کردن پیش‌نمایش پرونده کاربر';
        } else {
          mp.className = 'pill pill-indigo';
          mp.textContent = '🧩 در حال ورود به سامانه انتخاب‌شده';
        }
      }
      if ($('modLoadStatus')) {
        $('modLoadStatus').textContent = 'در حال دریافت و رمزگشایی فایل سامانه از سرور...';
      }
    },

    updateModuleLoaderStatus: function (statusTxt) {
      if ($('modLoadStatus')) $('modLoadStatus').textContent = statusTxt || 'در حال آماده‌سازی محیط سامانه...';
    },

    hideModuleLoader: function (immediate) {
      if (state.moduleLoadTimer) { clearTimeout(state.moduleLoadTimer); state.moduleLoadTimer = null; }
      var ov = $('moduleLoadingOverlay');
      if (!ov || ov.classList.contains('hidden')) return;
      if (immediate) {
        ov.classList.remove('is-fading');
        ov.classList.add('hidden');
        return;
      }
      ov.classList.add('is-fading');
      setTimeout(function () {
        if (ov && ov.classList.contains('is-fading')) {
          ov.classList.add('hidden');
          ov.classList.remove('is-fading');
        }
      }, 240);
    },

    openModule: function (moduleKey, asAdmin) {
      flushOpenModuleSync(false, true);
      Portal.closeMobileDrawer();
      var mod = findModule(moduleKey);
      hideAllSections();
      state.activeSection = asAdmin ? ('adm_mod_' + moduleKey) : ('mod_' + moduleKey);
      state.currentModule = moduleKey;
      state.currentAsAdmin = !!asAdmin;
      state.moduleLoadSeq = (state.moduleLoadSeq || 0) + 1;
      var myLoadSeq = state.moduleLoadSeq;

      $('mainViewport').classList.add('iframe-mode');
      $('secModuleHost').classList.remove('hidden');
      document.body.classList.add('module-fullscreen-active');
      syncAppViewportHeight();
      if ($('modFloatMenu')) $('modFloatMenu').classList.add('hidden');
      Portal.bindModuleFloatDragOnce();
      Portal.showModuleLoader(mod, !!asAdmin);

      var isSpecRO = !asAdmin && isSpecificStudentPreview();
      var isRealStu = Boolean(state.user && state.user.role === 'student' && !asAdmin);
      if ($('btnIframeReportMsg')) $('btnIframeReportMsg').classList.toggle('hidden', !!asAdmin || isSpecRO || !canCurrentUserUseMessages());
      if ($('btnIframeClearPreview')) $('btnIframeClearPreview').classList.toggle('hidden', !(state.user && state.user.role === 'admin' && !asAdmin && !isSpecRO));
      if ($('btnIframeForceSave')) $('btnIframeForceSave').classList.toggle('hidden', isSpecRO);

      var mName = mod ? getModuleShortTitle(mod, false) : moduleKey;
      var mGfx = mod ? renderModuleMiniHtml(mod) : '📦';
      var roleBdg = $('iframeRoleBadge');
      if (roleBdg) {
        if (asAdmin && isMasterUser()) {
          roleBdg.className = 'mod-float-role-badge is-master';
          roleBdg.textContent = '👑';
          roleBdg.setAttribute('title', 'مدیر ارشد');
          roleBdg.setAttribute('aria-label', 'مدیر ارشد');
        } else if (asAdmin) {
          roleBdg.className = 'mod-float-role-badge is-admin';
          roleBdg.textContent = '🛡️';
          roleBdg.setAttribute('title', 'پنل مدیریت');
          roleBdg.setAttribute('aria-label', 'پنل مدیریت');
        } else {
          roleBdg.className = 'mod-float-role-badge is-student';
          roleBdg.textContent = '🎓';
          roleBdg.setAttribute('title', isSpecRO ? 'پیش‌نمایش کاربر (فقط خواندنی)' : 'پنل کاربر');
          roleBdg.setAttribute('aria-label', 'پنل کاربر');
        }
      }
      $('iframeTitle').innerHTML = '<span style="display:inline-flex;align-items:center;gap:6px">' + mGfx + '<span>' + escHtml(asAdmin ? ('مدیریت: ' + mName) : mName) + '</span></span>';
      renderNav();

      try {
        if (!state.moduleHistoryPushed && window.history && typeof window.history.pushState === 'function') {
          window.history.pushState({ smModule: moduleKey }, '');
          state.moduleHistoryPushed = true;
        }
      } catch (e) {}

      var frameEl = $('moduleIframe');
      if (frameEl) {
        frameEl.onload = null;
        frameEl.removeAttribute('src');
        frameEl.removeAttribute('srcdoc');
        if (!asAdmin && state.securityPolicy && state.securityPolicy.iframe_sandbox_strict) {
          frameEl.setAttribute('sandbox', 'allow-scripts allow-forms allow-same-origin allow-downloads allow-modals allow-popups');
        } else {
          frameEl.removeAttribute('sandbox');
        }
      }
      state.currentBridgeNonce = generateNonce();
      var baseHref = (window.location && window.location.origin && window.location.pathname) ? (window.location.origin + window.location.pathname.replace(/[^\/]*$/, '')) : window.location.href.replace(/[^\/]*(\?.*)?$/, '');
      var openPayload = {
        module_key: moduleKey,
        as_admin: !!asAdmin,
        theme: state.theme,
        bridge_nonce: state.currentBridgeNonce,
        portal_base_url: baseHref
      };
      if (isSpecRO) openPayload.preview_student_id = state.previewStudentId;
      vaultCall('module_open', openPayload).then(function (res) {
        if (myLoadSeq !== state.moduleLoadSeq) return;
        if (!res || !res.ok) {
          Portal.hideModuleLoader(true);
          var isDk = (state.theme === 'dark');
          $('moduleIframe').srcdoc = '<!DOCTYPE html><html lang="fa" dir="rtl"><body style="margin:0;padding:28px;font-family:Vazirmatn,Tahoma,sans-serif;text-align:center;background:' + (isDk ? '#070c1b' : '#f8fafc') + ';color:' + (isDk ? '#fda4af' : '#991b1b') + '"><div style="max-width:420px;margin:20px auto;padding:18px;border-radius:14px;border:1px solid ' + (isDk ? 'rgba(251,113,133,0.4)' : '#fecdd3') + ';background:' + (isDk ? '#0f172a' : '#fff1f2') + '">' + escHtml((res && res.error) || 'خطای دسترسی') + '</div></body></html>';
          return;
        }
        Portal.updateModuleLoaderStatus(asAdmin ? 'در حال ورود مستقیم به پنل مدیریت سامانه...' : 'در حال آماده‌سازی محیط و بارگذاری سامانه...');
        if (frameEl) {
          frameEl.onload = function () {
            if (myLoadSeq !== state.moduleLoadSeq) return;
            setTimeout(function () {
              if (myLoadSeq === state.moduleLoadSeq) Portal.hideModuleLoader(false);
            }, 180);
          };
          frameEl.removeAttribute('src');
          frameEl.srcdoc = res.html;
        }
        state.moduleLoadTimer = setTimeout(function () {
          if (myLoadSeq === state.moduleLoadSeq) Portal.hideModuleLoader(false);
        }, 8500);
      }).catch(function () {
        if (myLoadSeq !== state.moduleLoadSeq) return;
        Portal.hideModuleLoader(true);
        var isDk2 = (state.theme === 'dark');
        if (frameEl) {
          frameEl.srcdoc = '<!DOCTYPE html><html lang="fa" dir="rtl"><body style="margin:0;padding:28px;font-family:Vazirmatn,Tahoma,sans-serif;text-align:center;background:' + (isDk2 ? '#070c1b' : '#f8fafc') + ';color:' + (isDk2 ? '#fda4af' : '#991b1b') + '"><div style="max-width:420px;margin:20px auto;padding:18px;border-radius:14px;border:1px solid ' + (isDk2 ? 'rgba(251,113,133,0.4)' : '#fecdd3') + ';background:' + (isDk2 ? '#0f172a' : '#fff1f2') + '">خطا در ارتباط با سرور هنگام بارگذاری سامانه. لطفاً اتصال اینترنت را بررسی کرده و دوباره تلاش کنید.</div></body></html>';
        }
      });
    },

    reloadCurrentModule: function () {
      flushOpenModuleSync(false, true);
      if (state.currentModule) Portal.openModule(state.currentModule, state.currentAsAdmin);
    },

    forceModuleSync: function () {
      if (isSpecificStudentPreview()) { showToast('در حالت پیش‌نمایش فقط خواندنی، ذخیره غیرفعال است.', 'warn', 2400); return; }
      var frame = $('moduleIframe');
      if (frame && frame.contentWindow) {
        state.manualModuleSyncRequested = true;
        frame.contentWindow.postMessage({ source: 'SM_PORTAL', nonce: state.currentBridgeNonce, type: 'force_sync' }, '*');
      }
    },

    toggleModuleFloatMenu: function (forceState) {
      var m = $('modFloatMenu');
      if (!m) return;
      var willOpen = (forceState === true) ? true : (forceState === false ? false : m.classList.contains('hidden'));
      m.classList.toggle('hidden', !willOpen);
      if (willOpen) {
        var nav = $('moduleFloatNav');
        if (nav) {
          var nr = nav.getBoundingClientRect();
          var mw = m.offsetWidth || 216;
          var mh = m.offsetHeight || 190;
          var leftPos = (nr.left + nr.width + 8 + mw <= window.innerWidth - 8)
            ? (nr.left + nr.width + 8)
            : Math.max(8, nr.left - mw - 8);
          var topPos = Math.max(8, Math.min(window.innerHeight - mh - 8, nr.bottom - mh));
          m.style.right = 'auto';
          m.style.bottom = 'auto';
          m.style.left = leftPos + 'px';
          m.style.top = topPos + 'px';
        }
      }
    },

    toggleModuleFloatCollapse: function (collapsed) {
      state.modFloatCollapsed = !!collapsed;
      var nav = $('moduleFloatNav');
      if (nav) nav.classList.toggle('is-collapsed', state.modFloatCollapsed);
      if (state.modFloatCollapsed && $('modFloatMenu')) $('modFloatMenu').classList.add('hidden');
    },

    toggleNativeFullscreen: function () {
      try {
        if (!document.fullscreenElement) {
          var el = document.documentElement;
          if (el.requestFullscreen) el.requestFullscreen();
          else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
        } else {
          if (document.exitFullscreen) document.exitFullscreen();
          else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
        }
      } catch (e) {}
    },

    bindModuleFloatDragOnce: function () {
      if (state.modFloatDragBound) return;
      var nav = $('moduleFloatNav');
      var handle = $('modFloatDragHandle');
      var fab = $('modFloatFab');
      if (!nav || !handle) return;
      state.modFloatDragBound = true;

      var dragging = false;
      var startX = 0, startY = 0, origLeft = 14, origTop = 0, moved = false;

      function startDrag(clientX, clientY) {
        var rect = nav.getBoundingClientRect();
        dragging = true;
        moved = false;
        startX = clientX;
        startY = clientY;
        origLeft = rect.left;
        origTop = rect.top;
        nav.style.right = 'auto';
        nav.style.bottom = 'auto';
        nav.style.left = origLeft + 'px';
        nav.style.top = origTop + 'px';
      }

      function moveDrag(clientX, clientY) {
        if (!dragging) return;
        var dx = clientX - startX;
        var dy = clientY - startY;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
        var w = nav.offsetWidth || 60;
        var h = nav.offsetHeight || 42;
        var nx = Math.max(6, Math.min(window.innerWidth - w - 6, origLeft + dx));
        var ny = Math.max(6, Math.min(window.innerHeight - h - 6, origTop + dy));
        nav.style.left = nx + 'px';
        nav.style.top = ny + 'px';
      }

      function endDrag() {
        dragging = false;
      }

      handle.addEventListener('mousedown', function (e) { e.preventDefault(); startDrag(e.clientX, e.clientY); });
      handle.addEventListener('touchstart', function (e) {
        if (e.touches && e.touches[0]) startDrag(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      if (fab) {
        fab.addEventListener('touchstart', function (e) {
          if (e.touches && e.touches[0]) startDrag(e.touches[0].clientX, e.touches[0].clientY);
        }, { passive: true });
        fab.addEventListener('click', function (e) {
          if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
        }, true);
      }

      document.addEventListener('mousemove', function (e) { if (dragging) moveDrag(e.clientX, e.clientY); });
      document.addEventListener('mouseup', endDrag);
      document.addEventListener('touchmove', function (e) {
        if (dragging && e.touches && e.touches[0]) moveDrag(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      document.addEventListener('touchend', endDrag);
      window.addEventListener('resize', function () {
        if (nav.style.left && nav.style.top) {
          var w = nav.offsetWidth || 60;
          var h = nav.offsetHeight || 42;
          var curL = parseFloat(nav.style.left) || 14;
          var curT = parseFloat(nav.style.top) || 14;
          nav.style.left = Math.max(6, Math.min(window.innerWidth - w - 6, curL)) + 'px';
          nav.style.top = Math.max(6, Math.min(window.innerHeight - h - 6, curT)) + 'px';
        }
      });
    },

    // =================================================================
    // UNIFIED USER PROFILE COMPLETION & CROSS-SYSTEM AUTO-SYNC
    // =================================================================
    // =================================================================
    // ADMIN TABS (INSTANT SWITCHING WITH BACKGROUND REFRESH!)
    // =================================================================
    showAdminTab: function (tab) {
      Portal.closeMobileDrawer();
      var permMap = {
        dashboard: 'tab_dashboard',
        students: 'tab_students',
        modules: 'tab_modules',
        appearance: 'tab_appearance',
        hubupdate: 'tab_hubupdate',
        security: 'tab_security',
        messages: 'tab_messages',
        settings: 'tab_settings'
      };

      if (tab === 'permissions' && !isMasterUser()) {
        tab = getFirstAllowedAdminTab();
      } else if (tab === 'intelligence' && !isAiFeatureActive(null, 'tab_intelligence')) {
        tab = getFirstAllowedAdminTab();
      } else if (permMap[tab] && !hasAdmPerm(permMap[tab])) {
        tab = getFirstAllowedAdminTab();
      }

      if (state.adminStudentPreview) {
        state.adminStudentPreview = false;
        state.previewStudentId = 0;
        state.previewStudentObj = null;
        updateHeaderAndSidebar();
      }
      if (tab && tab !== '__none__') state.lastAdminTab = tab;
      hideAllSections();
      state.activeSection = (tab === '__none__') ? '' : ('adm_' + tab);
      renderNav();
      if (tab && tab !== '__none__') sendPresencePing(true);
      applyAdminPermissionsToUi();

      if (state.veActive) {
        Portal.closeVisualInspector();
        state.vePreviewScreen = 'admin';
        syncVeJumpDropdown('page:' + tab);
      }
      if (tab === '__none__') {
        if ($('secAdmNoPerm')) $('secAdmNoPerm').classList.remove('hidden');
      } else if (tab === 'permissions') {
        if ($('secAdmPermissions')) $('secAdmPermissions').classList.remove('hidden');
        Portal.loadAdminPermissions();
      } else if (tab === 'intelligence') {
        if ($('secAdmIntelligence')) $('secAdmIntelligence').classList.remove('hidden');
        Portal.loadAdminIntelligence(false);
      } else if (tab === 'dashboard') {
        $('secAdmDashboard').classList.remove('hidden');
        Portal.loadAdminOverview();
      } else if (tab === 'students') {
        $('secAdmStudents').classList.remove('hidden');
        syncDynamicModuleSelectors();
        if (state.adminStudentsLoaded) Portal.renderAdminStudents();
        Portal.loadAdminStudents(false);
      } else if (tab === 'appearance') {
        $('secAdmAppearance').classList.remove('hidden');
        populateAppearanceForm();
        applyAdminPermissionsToUi();
      } else if (tab === 'modules') {
        $('secAdmModules').classList.remove('hidden');
        Portal.loadAdminModules();
      } else if (tab === 'hubupdate') {
        $('secAdmHubUpdate').classList.remove('hidden');
        syncAutoSaveUi();
        if (!state.adminOverviewLoaded) Portal.loadAdminOverview();
        Portal.loadStorageBreakdown(false);
      } else if (tab === 'security') {
        $('secAdmSecurity').classList.remove('hidden');
        Portal.populateSecurityForm();
        if (hasAdmPerm('sec_view_alerts')) Portal.loadSecurityAlerts();
      } else if (tab === 'messages') {
        if ($('secAdmMessages')) $('secAdmMessages').classList.remove('hidden');
        Portal.loadAdminMessages();
      } else if (tab === 'settings') {
        $('secAdmSettings').classList.remove('hidden');
        Portal.updatePassFormHints();
        if (hasAdmPerm('set_view_audit')) Portal.loadAdminAudit();
      }
    },

    // =================================================================
    // CLOUD SPACE & AUTO-SAVE CONTROLS
    // =================================================================
    toggleAutoSave: function (nextEnabled) {
      var prev = state.autoSaveEnabled;
      // Optimistic UI update (0ms lag!)
      state.autoSaveEnabled = !!nextEnabled;
      syncAutoSaveUi();

      vaultCall('admin_toggle_autosave', { auto_save_enabled: state.autoSaveEnabled }).then(function (res) {
        if (!res || !res.ok) {
          state.autoSaveEnabled = prev;
          syncAutoSaveUi();
          showAlert('admDashAlert', (res && res.error) || 'خطا در تغییر حالت ذخیره', 'err');
          return;
        }
        showAlert('admDashAlert', res.message, 'ok');
        showAlert('hubUpdAlert', res.message, 'ok');
      }).catch(function () {
        state.autoSaveEnabled = prev;
        syncAutoSaveUi();
      });
    },

    openStorageBreakdownView: function () {
      Portal.showAdminTab('hubupdate');
      setTimeout(function () {
        var el = $('hubStorageBreakdownCard');
        if (el && el.scrollIntoView) {
          try { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {}
        }
      }, 120);
    },

    setStorageBreakdownTab: function (tabKey) {
      state.sbdActiveTab = tabKey || 'modules';
      var btns = document.querySelectorAll('#sbdTabsRow .sbd-tab-btn');
      for (var i = 0; i < btns.length; i++) {
        btns[i].classList.toggle('active', btns[i].getAttribute('data-sbdt') === state.sbdActiveTab);
      }
      var panes = ['modules', 'sections', 'users', 'backups'];
      for (var p = 0; p < panes.length; p++) {
        var el = $('sbdPane_' + panes[p]);
        if (el) el.classList.toggle('hidden', panes[p] !== state.sbdActiveTab);
      }
    },

    loadStorageBreakdown: function (showDoneToast) {
      if (!hasAdmPerm('tab_hubupdate') && !hasAdmPerm('dash_cloud_card')) return;
      hideAlert('sbdAlert');
      if ($('sbdLoadingBox') && !state.storageBreakdown) $('sbdLoadingBox').classList.remove('hidden');
      if ($('sbdBody') && !state.storageBreakdown) $('sbdBody').classList.add('hidden');
      vaultCall('admin_storage_breakdown', {}).then(function (res) {
        if ($('sbdLoadingBox')) $('sbdLoadingBox').classList.add('hidden');
        if (!res || !res.ok || !res.breakdown) {
          showAlert('sbdAlert', (res && res.error) || 'خطا در محاسبه تفکیک فضای سرور.', 'err');
          return;
        }
        state.storageBreakdown = res.breakdown;
        if ($('sbdBody')) $('sbdBody').classList.remove('hidden');
        Portal.renderStorageBreakdown(res.breakdown);
        if (showDoneToast) showToast('تفکیک دقیق فضای سرور بروزرسانی شد.', 'ok', 2200);
      }).catch(function () {
        if ($('sbdLoadingBox')) $('sbdLoadingBox').classList.add('hidden');
        showAlert('sbdAlert', 'خطا در ارتباط با سرور.', 'err');
      });
    },

    renderStorageBreakdown: function (bd) {
      if (!bd) return;
      var t = bd.totals || {};
      var fmtB = function (b) {
        var n = Math.max(0, Number(b || 0));
        if (n === 0) return '۰ B';
        if (n < 1024) return toFa(Math.round(n)) + ' B';
        return formatStorageKbFa(n / 1024);
      };
      var totAll = Math.max(1, Number(t.total_stored_bytes || 0));
      var pctS = function (b) { return toFa(Math.round((Number(b || 0) / totAll) * 1000) / 10) + '٪'; };

      if ($('sbdUpdatedSub')) {
        $('sbdUpdatedSub').textContent =
          'جمع دقیق فضای ذخیره‌شده در سرور: ' + fmtB(t.total_stored_bytes || 0) +
          ' از ' + fmtB(t.quota_bytes || 0) +
          ' (' + toFa(t.used_pct || 0) + '٪) • بروزرسانی: ' + (bd.generated_at || '—');
      }

      // 5 Macro Cards
      if ($('sbdMacCoreVal')) $('sbdMacCoreVal').textContent = fmtB(t.core_stored_bytes || 0);
      if ($('sbdMacCoreSub')) $('sbdMacCoreSub').textContent = pctS(t.core_stored_bytes) + ' • خام HTML: ' + fmtB(t.core_orig_bytes || 0);
      if ($('sbdMacDataVal')) $('sbdMacDataVal').textContent = fmtB(t.uploaded_data_bytes || 0);
      if ($('sbdMacDataSub')) $('sbdMacDataSub').textContent = pctS(t.uploaded_data_bytes) + ' • کاربر: ' + fmtB(t.user_records_bytes || 0) + ' | مدیر: ' + fmtB(t.admin_data_bytes || 0);
      if ($('sbdMacMsgVal'))  $('sbdMacMsgVal').textContent  = fmtB(t.messages_bytes || 0);
      var md = bd.messages_detail || {};
      if ($('sbdMacMsgSub'))  $('sbdMacMsgSub').textContent  = pctS(t.messages_bytes) + ' • ' + toFa(md.total_messages || 0) + ' پیام';
      if ($('sbdMacBakVal'))  $('sbdMacBakVal').textContent  = fmtB(t.backups_bytes || 0);
      if ($('sbdMacBakSub'))  $('sbdMacBakSub').textContent  = pctS(t.backups_bytes) + ' • ' + toFa((bd.restore_points || []).length) + ' نسخه';
      if ($('sbdMacSysVal'))  $('sbdMacSysVal').textContent  = fmtB(t.system_bytes || 0);
      if ($('sbdMacSysSub'))  $('sbdMacSysSub').textContent  = pctS(t.system_bytes) + (Number(t.db_overhead_bytes || 0) > 0 ? (' (شامل سربار DB)') : '');

      // Pane 1: Per-Sub-Module Breakdown
      var mods = Array.isArray(bd.by_module) ? bd.by_module : [];
      var mBox = $('sbdModulesList');
      if (mBox) {
        if (!mods.length) {
          mBox.innerHTML = '<div class="onl-empty-txt" style="padding:14px;text-align:center">هنوز زیرسامانه‌ای متصل نشده است.</div>';
        } else {
          var mHtml = '';
          for (var i = 0; i < mods.length; i++) {
            var m = mods[i];
            var mtot = Math.max(1, Number(m.total_stored_bytes || 0));
            var wCore = Math.round((Number(m.core_stored_bytes || 0) / mtot) * 1000) / 10;
            var wUp   = Math.round((Number(m.uploaded_data_bytes || 0) / mtot) * 1000) / 10;
            var wBak  = Math.max(0, Math.round((100 - wCore - wUp) * 10) / 10);
            mHtml +=
              '<div class="sbd-mod-item">' +
                '<div class="sbd-mod-hdr">' +
                  '<div class="sbd-mod-title">' +
                    '<span>' + escHtml((m.icon || '🧩') + ' ' + (m.title || m.module_key)) + '</span>' +
                    '<span class="pill" style="font-size:0.74em;background:var(--surface-2)">' + escHtml(m.version || '—') + '</span>' +
                    (m.enabled ? '<span class="pill pill-green" style="font-size:0.72em">فعال</span>' : '<span class="pill pill-rose" style="font-size:0.72em">مخفی</span>') +
                  '</div>' +
                  '<div class="sbd-mod-total">' +
                    '<span dir="ltr">' + escHtml(fmtB(m.total_stored_bytes)) + '</span>' +
                    '<span class="pill pill-indigo" style="font-size:0.76em">' + toFa(m.share_pct || 0) + '٪ کل فضا</span>' +
                  '</div>' +
                '</div>' +
                '<div class="cloud-quota-track" style="height:8px;margin-bottom:2px">' +
                  '<div class="cq-seg is-mod" style="width:' + wCore + '%" title="خود سامانه: ' + escHtml(fmtB(m.core_stored_bytes)) + '"></div>' +
                  '<div class="cq-seg is-rec" style="width:' + wUp + '%" title="اطلاعات بارگذاری‌شده: ' + escHtml(fmtB(m.uploaded_data_bytes)) + '"></div>' +
                  '<div class="cq-seg is-oth" style="width:' + wBak + '%" title="بکاپ قبلی: ' + escHtml(fmtB(m.backup_bytes)) + '"></div>' +
                '</div>' +
                '<div class="sbd-chips-row">' +
                  '<span class="sbd-chip is-core">🧩 خود سامانه: <b dir="ltr">' + escHtml(fmtB(m.core_stored_bytes)) + '</b> <span style="opacity:0.75">(خام: ' + escHtml(fmtB(m.core_orig_bytes)) + ')</span></span>' +
                  '<span class="sbd-chip is-data">👤 داده کاربران: <b dir="ltr">' + escHtml(fmtB(m.user_data_bytes)) + '</b> (' + toFa(m.user_records_count || 0) + ' پرونده)</span>' +
                  '<span class="sbd-chip is-data">🛡️ اطلاعات مدیریت: <b dir="ltr">' + escHtml(fmtB(m.admin_data_bytes)) + '</b></span>' +
                  (Number(m.preview_bytes || 0) > 0 ? ('<span class="sbd-chip is-data">🧪 تست پیش‌نمایش: <b dir="ltr">' + escHtml(fmtB(m.preview_bytes)) + '</b></span>') : '') +
                  (Number(m.backup_bytes || 0) > 0 ? ('<span class="sbd-chip is-bak">⏪ بکاپ قبلی: <b dir="ltr">' + escHtml(fmtB(m.backup_bytes)) + '</b> (' + toFa(m.restore_points_count || 0) + ' نسخه)</span>') : '') +
                '</div>' +
              '</div>';
          }
          mBox.innerHTML = mHtml;
        }
      }

      // Pane 2: Messages Detail + Other Server Sections
      var msgBox = $('sbdMessagesDetailBox');
      if (msgBox) {
        var mTot = Math.max(1, Number(md.total_stored_bytes || 0));
        var mAudW = Math.round((Number(md.audio_bytes || 0) / mTot) * 1000) / 10;
        var mImgW = Math.round((Number(md.image_bytes || 0) / mTot) * 1000) / 10;
        var mTxtW = Math.max(0, Math.round((100 - mAudW - mImgW) * 10) / 10);
        msgBox.innerHTML =
          '<div class="sbd-sec-top" style="margin-bottom:6px">' +
            '<div><span class="sbd-sec-name">💬 صندوق پیام‌های کاربران (تفکیک کامل)</span><div class="sbd-sec-sub">' + toFa(md.total_messages || 0) + ' پیام ثبت‌شده در سرور • سهم از کل فضای سرور: <b>' + toFa(md.share_pct || 0) + '٪</b></div></div>' +
            '<div style="display:flex;align-items:center;gap:6px"><b dir="ltr">' + escHtml(fmtB(md.total_stored_bytes || 0)) + '</b>' +
              (hasAdmPerm('tab_messages') ? '<button type="button" class="btn btn-soft btn-sm" style="padding:3px 8px;min-height:0;font-size:0.76em" onclick="Portal.showAdminTab(\'messages\')">مدیریت پیام‌ها ←</button>' : '') +
            '</div>' +
          '</div>' +
          '<div class="cloud-quota-track" style="height:8px;margin-bottom:7px">' +
            '<div class="cq-seg is-msg" style="width:' + mAudW + '%"></div>' +
            '<div class="cq-seg is-rec" style="width:' + mImgW + '%"></div>' +
            '<div class="cq-seg is-mod" style="width:' + mTxtW + '%"></div>' +
          '</div>' +
          '<div class="sbd-chips-row">' +
            '<span class="sbd-chip">🎙️ ویس و صوت: <b dir="ltr">' + escHtml(fmtB(md.audio_bytes || 0)) + '</b> (' + toFa(md.audio_count || 0) + ' پیام)</span>' +
            '<span class="sbd-chip">🖼️ تصاویر پیوست: <b dir="ltr">' + escHtml(fmtB(md.image_bytes || 0)) + '</b> (' + toFa(md.image_count || 0) + ' پیام)</span>' +
            '<span class="sbd-chip">📝 متن گفتگوها و فهرست: <b dir="ltr">' + escHtml(fmtB(md.text_bytes || 0)) + '</b></span>' +
          '</div>';
      }

      var oList = Array.isArray(bd.other_sections) ? bd.other_sections : [];
      var oBox = $('sbdOtherSectionsList');
      if (oBox) {
        var oHtml = '';
        for (var oi = 0; oi < oList.length; oi++) {
          var os = oList[oi];
          oHtml +=
            '<div class="sbd-sec-row">' +
              '<div class="sbd-sec-top">' +
                '<div><div class="sbd-sec-name">' + escHtml((os.icon || '📦') + ' ' + (os.title || '')) + '</div><div class="sbd-sec-sub">' + escHtml(os.sub || '') + '</div></div>' +
                '<div style="display:flex;align-items:center;gap:6px"><b dir="ltr">' + escHtml(fmtB(os.bytes || 0)) + '</b><span class="pill pill-indigo" style="font-size:0.74em">' + toFa(os.share_pct || 0) + '٪</span></div>' +
              '</div>' +
              '<div class="ai-bar-track"><div class="ai-bar-fill is-indigo" style="width:' + Math.min(100, Number(os.share_pct || 0)) + '%"></div></div>' +
            '</div>';
        }
        oBox.innerHTML = oHtml;
      }

      // Pane 3: Top Heavy Users
      var uList = Array.isArray(bd.top_users) ? bd.top_users : [];
      var uBox = $('sbdTopUsersList');
      if (uBox) {
        if (!uList.length) {
          uBox.innerHTML = '<div class="onl-empty-txt" style="padding:14px;text-align:center">هنوز داده‌ای توسط کاربران ذخیره نشده است.</div>';
        } else {
          var uHtml = '';
          for (var ui = 0; ui < uList.length; ui++) {
            var u = uList[ui];
            uHtml +=
              '<div class="ai-row-card" style="background:var(--surface)">' +
                '<div class="ai-row-main">' +
                  '<div class="ai-row-title">' +
                    '<span>' + toFa(ui + 1) + '. ' + escHtml(u.name) + '</span>' +
                    '<span class="pill pill-indigo" style="font-size:0.76em" dir="ltr">' + escHtml(fmtB(u.total_bytes)) + '</span>' +
                    '<span class="pill" style="font-size:0.72em;background:var(--surface-2)">' + toFa(u.share_pct || 0) + '٪</span>' +
                  '</div>' +
                  '<div class="ai-row-sub">بیشترین مصرف: <b>' + escHtml(u.top_module_label || '—') + '</b> (' + escHtml(fmtB(u.top_module_bytes || 0)) + ') • ' + toFa(u.records_count || 0) + ' پرونده سامانه • پروفایل: ' + escHtml(fmtB(u.profile_bytes || 0)) + (u.school ? (' • 🏫 ' + escHtml(u.school)) : '') + '</div>' +
                '</div>' +
                '<div class="ai-row-actions">' +
                  '<button type="button" class="btn btn-emerald btn-sm" onclick="Portal.openActivityDossier(\'student\', ' + Number(u.id) + ')">📊 پرونده</button>' +
                '</div>' +
              '</div>';
          }
          uBox.innerHTML = uHtml;
        }
      }

      // Pane 4: Stored Restore Points
      var bList = Array.isArray(bd.restore_points) ? bd.restore_points : [];
      var bBox = $('sbdBackupsList');
      if (bBox) {
        if (!bList.length) {
          bBox.innerHTML = '<div class="onl-empty-txt" style="padding:14px;text-align:center">هیچ نقطه بازیابی قدیمی در سرور اشغال فضا نکرده است ✓</div>';
        } else {
          var bHtml = '';
          if (isMasterUser() || hasAdmPerm('mod_rollback') || hasAdmPerm('mod_update_core')) {
            bHtml += '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">' +
              '<span style="font-size:0.78em;color:var(--muted)">با حذف نقاط بازیابی قدیمی می‌توانید بدون آسیب به سامانه‌های فعلی، فضا آزاد کنید.</span>' +
              '<button type="button" class="btn btn-amber btn-sm" onclick="Portal.runTargetedCleanup(\'restore_points\')">🧹 پاکسازی همه نقاط بازیابی</button>' +
            '</div>';
          }
          for (var bi = 0; bi < bList.length; bi++) {
            var rp = bList[bi];
            bHtml +=
              '<div class="ai-row-card" style="background:var(--surface)">' +
                '<div class="ai-row-main">' +
                  '<div class="ai-row-title"><span>' + escHtml((rp.module_icon || '⏪') + ' ' + (rp.module_title || rp.module_key)) + '</span><span class="pill pill-amber" style="font-size:0.74em">' + escHtml(rp.version || '') + '</span></div>' +
                  '<div class="ai-row-sub">تاریخ: ' + escHtml(rp.created_at || '—') + ' • فایل خام: ' + escHtml(fmtB(rp.orig_bytes || 0)) + '</div>' +
                '</div>' +
                '<div class="ai-row-actions"><b dir="ltr" style="font-size:0.86em">' + escHtml(fmtB(rp.stored_bytes || 0)) + '</b></div>' +
              '</div>';
          }
          bBox.innerHTML = bHtml;
        }
      }

      Portal.setStorageBreakdownTab(state.sbdActiveTab || 'modules');
    },

    printStorageBreakdownReport: function () {
      var bd = state.storageBreakdown;
      if (!bd) { showToast('ابتدا تفکیک فضا را بارگذاری کنید.', 'warn', 2400); return; }
      var t = bd.totals || {};
      var fmtB = function (b) {
        var n = Math.max(0, Number(b || 0));
        if (n === 0) return '۰ B';
        if (n < 1024) return toFa(Math.round(n)) + ' B';
        return formatStorageKbFa(n / 1024);
      };
      var appName = (state.appearance && state.appearance.app_name) || 'سامانه جامع';
      var modRows = (bd.by_module || []).map(function (m, idx) {
        return '<tr><td>' + toFa(idx + 1) + '</td><td><b>' + escHtml(m.title) + '</b> (' + escHtml(m.version) + ')</td><td dir="ltr">' + escHtml(fmtB(m.core_stored_bytes)) + '</td><td dir="ltr">' + escHtml(fmtB(m.user_data_bytes)) + ' (' + toFa(m.user_records_count) + ')</td><td dir="ltr">' + escHtml(fmtB(m.admin_data_bytes)) + '</td><td dir="ltr">' + escHtml(fmtB(m.backup_bytes)) + '</td><td dir="ltr"><b>' + escHtml(fmtB(m.total_stored_bytes)) + '</b> (' + toFa(m.share_pct) + '٪)</td></tr>';
      }).join('') || '<tr><td colspan="7" style="text-align:center">—</td></tr>';
      var secRows = (bd.other_sections || []).map(function (s, idx) {
        return '<tr><td>' + toFa(idx + 1) + '</td><td><b>' + escHtml(s.title) + '</b></td><td>' + escHtml(s.sub) + '</td><td dir="ltr"><b>' + escHtml(fmtB(s.bytes)) + '</b> (' + toFa(s.share_pct) + '٪)</td></tr>';
      }).join('');
      var md = bd.messages_detail || {};
      var docHtml = '<!DOCTYPE html><html lang="fa" dir="rtl"><head><meta charset="UTF-8"><title>گزارش تفکیک فضای سرور — ' + escHtml(appName) + '</title>' +
        '<style>@page{size:A4;margin:12mm}body{font-family:Vazirmatn,Tahoma,sans-serif;font-size:12px;color:#0f172a;background:#fff;margin:0;padding:12px;direction:rtl}h2{margin:0 0 6px;color:#1e1b4b}h3{margin:14px 0 6px;font-size:13px;color:#312e81;border-bottom:1px solid #cbd5e1;padding-bottom:4px}.sum{display:flex;flex-wrap:wrap;gap:12px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;padding:10px;margin-bottom:10px;font-size:11.5px}table{width:100%;border-collapse:collapse;margin-bottom:10px}th,td{border:1px solid #cbd5e1;padding:6px 8px;text-align:right;font-size:11px}th{background:#eef2ff;color:#1e1b4b}</style></head><body>' +
        '<h2>📊 گزارش تفکیک دقیق فضای اشغال‌شده سرور — ' + escHtml(appName) + '</h2>' +
        '<div class="sum">' +
          '<div>تاریخ: <b>' + escHtml(bd.generated_at || '') + '</b></div>' +
          '<div>اشغال‌شده: <b dir="ltr">' + escHtml(fmtB(t.total_stored_bytes || 0)) + '</b></div>' +
          '<div>کل ظرفیت: <b dir="ltr">' + escHtml(fmtB(t.quota_bytes || 0)) + '</b> (' + toFa(t.used_pct || 0) + '٪)</div>' +
          '<div>کد خود سامانه‌ها: <b dir="ltr">' + escHtml(fmtB(t.core_stored_bytes || 0)) + '</b></div>' +
          '<div>اطلاعات بارگذاری‌شده: <b dir="ltr">' + escHtml(fmtB(t.uploaded_data_bytes || 0)) + '</b></div>' +
          '<div>پیام‌ها: <b dir="ltr">' + escHtml(fmtB(t.messages_bytes || 0)) + '</b></div>' +
        '</div>' +
        '<h3>تفکیک به ازای هر زیرسامانه</h3>' +
        '<table><thead><tr><th>ردیف</th><th>نام سامانه</th><th>خود سامانه (کد)</th><th>داده کاربران</th><th>اطلاعات مدیریت</th><th>بکاپ قبلی</th><th>جمع کل و سهم</th></tr></thead><tbody>' + modRows + '</tbody></table>' +
        '<h3>صندوق پیام‌ها و سایر بخش‌های سرور</h3>' +
        '<p style="font-size:11.5px;margin:4px 0 8px">💬 پیام‌ها (' + toFa(md.total_messages || 0) + ' پیام — جمع: <b dir="ltr">' + escHtml(fmtB(md.total_stored_bytes || 0)) + '</b>): 🎙️ ویس <b dir="ltr">' + escHtml(fmtB(md.audio_bytes || 0)) + '</b> | 🖼️ تصویر <b dir="ltr">' + escHtml(fmtB(md.image_bytes || 0)) + '</b> | 📝 متن <b dir="ltr">' + escHtml(fmtB(md.text_bytes || 0)) + '</b></p>' +
        '<table><thead><tr><th>ردیف</th><th>بخش سرور</th><th>توضیحات</th><th>حجم و سهم</th></tr></thead><tbody>' + secRows + '</tbody></table>' +
        '</body></html>';
      openInAppPrintPreview(docHtml, 'گزارش تفکیک فضای سرور — ' + appName, 'Server_Storage_Breakdown.doc');
    },

    pickStorageQuotaPreset: function (mb) {
      var n = Math.max(0, Number(mb || 0));
      if ($('hubQuotaInputMb')) $('hubQuotaInputMb').value = n > 0 ? String(n) : '';
      var pBtns = document.querySelectorAll('#hubQuotaPresets .cq-preset-btn');
      for (var i = 0; i < pBtns.length; i++) {
        pBtns[i].classList.toggle('active', Number(pBtns[i].getAttribute('data-mb') || 0) === n);
      }
      Portal.saveStorageQuota(n);
    },

    saveStorageQuota: function (forcedMb) {
      if (!hasAdmPerm('tab_hubupdate')) return;
      var valMb = (forcedMb !== undefined)
        ? Number(forcedMb)
        : Number(toEn(($('hubQuotaInputMb') ? $('hubQuotaInputMb').value : '').trim()) || 0);
      if (isNaN(valMb) || valMb < 0) valMb = 0;
      if (valMb > 0 && valMb < 50) {
        setInlineStatus('hubQuotaInlineStatus', 'err', 'حداقل سقف فضای مجاز ۵۰ مگابایت است (یا ۰ برای حالت خودکار).');
        return;
      }
      var btn = $('btnSaveStorageQuota');
      if (btn) btn.disabled = true;
      setInlineStatus('hubQuotaInlineStatus', 'loading', 'در حال ذخیره سقف فضا...');
      vaultCall('admin_storage_quota_save', { storage_quota_mb: Math.round(valMb) }).then(function (res) {
        if (btn) btn.disabled = false;
        if (!res || !res.ok) {
          setInlineStatus('hubQuotaInlineStatus', 'err', (res && res.error) || 'خطا در ذخیره سقف فضا');
          return;
        }
        setInlineStatus('hubQuotaInlineStatus', 'ok', res.message || 'ذخیره شد.');
        showToast(res.message || 'سقف فضای سرور بروزرسانی شد.', 'ok', 2800);
        Portal.loadAdminOverview();
        Portal.loadStorageBreakdown(false);
      }).catch(function () {
        if (btn) btn.disabled = false;
        setInlineStatus('hubQuotaInlineStatus', 'err', 'خطا در ارتباط با سرور.');
      });
    },

    refreshCloudStatus: function () {
      showAlert('admDashAlert', 'در حال همگام‌سازی با فضای ابری...', 'info');
      Portal.loadAdminOverview(function () {
        showAlert('admDashAlert', '✓ همگام‌سازی فضای ابری انجام شد (پینگ: ' + toFa(state.lastLatencyMs) + ' میلی‌ثانیه).', 'ok');
      });
    },

    // =================================================================
    // APPEARANCE STUDIO (SUPPORTS AUTO-SAVE WHEN ENABLED!)
    // =================================================================
    applyPreset: function (presetId) {
      for (var i = 0; i < THEME_PRESETS.length; i++) {
        var p = THEME_PRESETS[i];
        if (p.id === presetId) {
          state.appearance.preset_id = p.id;
          $('ap_accent').value = p.accent;
          $('ap_accent_2').value = p.accent_2;
          $('ap_header_start').value = p.header_start;
          $('ap_header_end').value = p.header_end;
          $('ap_hero_start').value = p.hero_start;
          $('ap_hero_end').value = p.hero_end;
          renderPresetsGrid(p.id);
          Portal.previewAppearance();
          break;
        }
      }
    },

    handleLogoUpload: function (ev) {
      var file = ev.target.files && ev.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function (e) {
        var img = new Image();
        img.onload = function () {
          var maxDim = 180;
          var ratio = Math.min(maxDim / img.width, maxDim / img.height, 1);
          var w = Math.round(img.width * ratio), h = Math.round(img.height * ratio);
          var canvas = document.createElement('canvas');
          canvas.width = w; canvas.height = h;
          var c2d = canvas.getContext('2d');
          c2d.clearRect(0, 0, w, h);
          c2d.drawImage(img, 0, 0, w, h);
          var dataUrl = canvas.toDataURL('image/png');
          if (dataUrl.length > 150000) dataUrl = canvas.toDataURL('image/jpeg', 0.82);
          state.draftLogoDataUrl = dataUrl;
          $('apLogoPreview').src = dataUrl;
          Portal.previewAppearance();
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    },

    clearCustomLogo: function () {
      state.draftLogoDataUrl = '';
      $('apLogoPreview').src = 'assets/icon.svg';
      if ($('apLogoInput')) $('apLogoInput').value = '';
      Portal.previewAppearance();
    },

    previewAppearance: function (applyDefaultModeNow) {
      updateRangeReadouts();
      var draft = collectAppearanceForm();
      applyAppearance(draft, true);
      renderNav();
      if (applyDefaultModeNow) applyTheme(resolveDefaultThemeMode(draft.default_mode), true);

      // If Auto-Save is ON, debounce-save automatically to cloud after 1.1s!
      if (state.autoSaveEnabled) {
        if (state.apAutoSaveTimer) clearTimeout(state.apAutoSaveTimer);
        state.apAutoSaveTimer = setTimeout(function () {
          Portal.saveAppearance(true);
        }, 1100);
      }
    },

    saveAppearance: function (isAuto, fromVisualStudio) {
      if (state.apAutoSaveTimer) { clearTimeout(state.apAutoSaveTimer); state.apAutoSaveTimer = null; }
      var useStateDirect = Boolean(fromVisualStudio) || !state.apFormPopulated || (state.activeSection !== 'adm_appearance');
      var payload;
      if (useStateDirect) {
        payload = extendObj(DEFAULT_APPEARANCE, state.appearance || {});
        payload.logo_data_url = state.draftLogoDataUrl !== undefined ? state.draftLogoDataUrl : (payload.logo_data_url || '');
        payload.custom_texts  = extendObj({}, (state.appearance && state.appearance.custom_texts) || {});
        payload.custom_titles = extendObj({}, (state.appearance && state.appearance.custom_titles) || {});
        payload.custom_styles = cloneDeepSafe((state.appearance && state.appearance.custom_styles) || {});
        payload.custom_icons  = cloneDeepSafe((state.appearance && state.appearance.custom_icons) || {});
        payload.app_name_custom = true;
        payload.standard_mobile_v81 = true;
      } else {
        payload = collectAppearanceForm();
      }
      state.apSaving = true;
      if (!isAuto) {
        showAlert('apAlert', 'در حال ذخیره پوسته در سرور...', 'info');
        showToast('در حال ذخیره تغییرات ظاهر...', 'ok', 1800);
      }
      vaultCall('admin_appearance_save', { appearance: payload }).then(function (res) {
        state.apSaving = false;
        if (!res || !res.ok) {
          var errMsg = (res && res.error) || 'خطا در ذخیره پوسته';
          showAlert('apAlert', errMsg, 'err');
          return;
        }
        var savedAp = extendObj(payload, res.hub_appearance || {});
        savedAp.app_name_custom = true;
        savedAp.standard_mobile_v81 = true;
        applyAppearance(savedAp, true);
        var ae = document.activeElement;
        var typingInApForm = Boolean(ae && ae.id && ae.id.indexOf('ap_') === 0);
        if (!typingInApForm) populateAppearanceForm();
        renderNav();
        var okMsg = isAuto ? '✓ تغییرات ظاهر به‌صورت خودکار ذخیره شد.' : ('✓ ' + (res.message || 'تنظیمات پوسته با موفقیت ذخیره شد.'));
        showAlert('apAlert', okMsg, 'ok');
      }).catch(function () {
        state.apSaving = false;
        if (!isAuto) {
          showAlert('apAlert', 'خطا در ذخیره ظاهر — اتصال اینترنت را بررسی کنید.', 'err');
        }
      });
    },

    resetAppearance: function () {
      Portal.openConfirmModal({
        tone: 'warn',
        icon: '↩️',
        title: 'بازگردانی پوسته به پیش‌فرض',
        descHtml: 'تنظیمات پوسته، فونت، رنگ‌ها و نوشته‌ها به حالت پیش‌فرض سامانه بازمی‌گردد.',
        confirmText: '↩️ بازگردانی پیش‌فرض',
        btnClass: 'btn-amber',
        onConfirm: function (done) {
          vaultCall('admin_appearance_reset', {}).then(function (res) {
            if (!res || !res.ok) { done(false, (res && res.error) || 'خطا در بازگردانی'); return; }
            done(true);
            applyAppearance(DEFAULT_APPEARANCE, true);
            populateAppearanceForm();
            applyTheme('light', false);
            renderNav();
            showAlert('apAlert', res.message, 'ok');
          }).catch(function () { done(false, 'خطا در ارتباط با سرور.'); });
        }
      });
    },

    // =================================================================
    // V9.7 PRO CROSS-PAGE VISUAL STUDIO PUBLIC CONTROLLERS
    // =================================================================
    setCmsCategory: function (catId) {
      state.cmsActiveCat = catId || 'all';
      renderCmsCategoriesBar();
      Portal.renderCmsTextCatalog();
    },

    renderCmsTextCatalog: function () {
      var listBox = $('cmsFieldsList');
      if (!listBox) return;

      var ct = (state.appearance && state.appearance.custom_texts) ? state.appearance.custom_texts : {};
      var allEls = collectAllEditableDomElements();
      var q = ($('cmsSearchInput') ? $('cmsSearchInput').value : '').trim().toLowerCase();
      var cat = state.cmsActiveCat || 'all';

      var seen = {};
      var items = [];
      for (var i = 0; i < allEls.length; i++) {
        var el = allEls[i];
        var key = el.dataset.htKey;
        if (!key || seen[key]) continue;
        if (el.id && CORE_ID_TO_AP_KEY[el.id]) continue;
        seen[key] = true;

        var orig = el.dataset.htOrig || '';
        var curVal = Object.prototype.hasOwnProperty.call(ct, key) ? ct[key] : orig;
        var isEdited = Object.prototype.hasOwnProperty.call(ct, key) && ct[key] !== orig;
        var elCat = el.dataset.htCat || 'shell';
        var isPh = el.dataset.htKind === 'placeholder';

        if (cat === 'edited' && !isEdited) continue;
        if (cat !== 'all' && cat !== 'edited' && elCat !== cat) continue;
        if (q) {
          var hay = (orig + ' ' + curVal + ' ' + (CMS_CAT_LABEL_MAP[elCat] || '')).toLowerCase();
          if (hay.indexOf(q) === -1) continue;
        }
        items.push({ key: key, orig: orig, cur: curVal, edited: isEdited, cat: elCat, isPh: isPh });
      }

      if ($('cmsStatsBadge')) {
        $('cmsStatsBadge').textContent = 'نمایش ' + toFa(items.length) + ' مورد (' + toFa(Object.keys(ct).length) + ' متن سفارشی)';
      }

      if (!items.length) {
        listBox.innerHTML = '<div style="grid-column:1/-1;text-align:center;color:var(--muted);padding:18px;font-size:0.88em">موردی با این فیلتر یافت نشد.</div>';
        return;
      }

      var html = '';
      for (var j = 0; j < items.length; j++) {
        var it = items[j];
        var kindTag = it.isPh ? 'متن داخل فیلد' : 'نوشته / دکمه';
        html += '<div class="cms-item-card' + (it.edited ? ' is-edited' : '') + '">' +
          '<div class="cms-item-top">' +
            '<span>' + escHtml(CMS_CAT_LABEL_MAP[it.cat] || it.cat) + ' • ' + kindTag + '</span>' +
            (it.edited ? '<span class="pill pill-green" style="font-size:0.88em">ویرایش‌شده</span>' : '') +
          '</div>' +
          '<div class="cms-item-orig" title="' + escHtml(it.orig) + '">اصلی: ' + escHtml(it.orig) + '</div>' +
          '<div class="cms-item-input-row">' +
            '<input type="text" value="' + escHtml(it.cur) + '" data-cms-key="' + escHtml(it.key) + '" oninput="Portal.updateCmsTextItem(this.getAttribute(\'data-cms-key\'), this.value, this)">' +
            '<button type="button" class="btn btn-soft btn-sm" onclick="Portal.resetCmsTextItem(\'' + escHtml(it.key) + '\')" title="بازگردانی">↩️</button>' +
          '</div>' +
        '</div>';
      }
      listBox.innerHTML = html;
    },

    updateCmsTextItem: function (key, newVal, inputEl) {
      if (!key) return;
      if (!state.appearance.custom_texts) state.appearance.custom_texts = {};
      var val = String(newVal || '').trim();
      var targets = document.querySelectorAll('[data-ht-key="' + key.replace(/"/g, '\\"') + '"]');
      var orig = targets.length ? (targets[0].dataset.htOrig || '') : '';
      if (!val || val === orig) delete state.appearance.custom_texts[key];
      else state.appearance.custom_texts[key] = val;

      for (var i = 0; i < targets.length; i++) setDirectVisibleText(targets[i], val || targets[i].dataset.htOrig || '');
      if (inputEl && inputEl.closest) {
        var card = inputEl.closest('.cms-item-card');
        if (card) card.classList.toggle('is-edited', Boolean(val && val !== orig));
      }
      triggerCmsAutoSave();
    },

    resetCmsTextItem: function (key) {
      if (!key || !state.appearance.custom_texts) return;
      delete state.appearance.custom_texts[key];
      applyAllCustomTexts();
      Portal.renderCmsTextCatalog();
      triggerCmsAutoSave();
    },

    resetAllCustomTexts: function () {
      var ct = (state.appearance && state.appearance.custom_texts) ? state.appearance.custom_texts : {};
      var cti = (state.appearance && state.appearance.custom_titles) ? state.appearance.custom_titles : {};
      if (!Object.keys(ct).length && !Object.keys(cti).length) { showAlert('apAlert', 'هیچ نوشته سفارشی ثبت نشده است.', 'warn'); return; }
      Portal.openConfirmModal({
        tone: 'warn',
        icon: '📝',
        title: 'بازگردانی نوشته‌های سفارشی',
        descHtml: 'تمام نوشته‌ها و راهنماهای سفارشی‌شده به متن اصلی پیش‌فرض بازگردانی می‌شوند.',
        confirmText: '↩️ بازگردانی نوشته‌ها',
        btnClass: 'btn-amber',
        onConfirm: function (done) {
          pushVeUndoSnapshot();
          state.appearance.custom_texts = {};
          state.appearance.custom_titles = {};
          applyAllCustomTexts();
          Portal.renderCmsTextCatalog();
          triggerCmsAutoSave();
          done(true);
          showAlert('apAlert', 'تمام نوشته‌های سامانه به حالت پیش‌فرض بازگشتند.', 'ok');
        }
      });
    },

    resetAllVisualStyles: function () {
      var cs = (state.appearance && state.appearance.custom_styles) ? Object.keys(state.appearance.custom_styles).length : 0;
      var ci = (state.appearance && state.appearance.custom_icons)  ? Object.keys(state.appearance.custom_icons).length  : 0;
      if (!cs && !ci) { showAlert('apAlert', 'هیچ استایل یا لوگوی سفارشی بصری ثبت نشده است.', 'warn'); return; }
      Portal.openConfirmModal({
        tone: 'warn',
        icon: '🎨',
        title: 'پاک کردن همه استایل‌های بصری',
        descHtml: 'تمام استایل‌ها، رنگ‌ها، ابعاد، تصاویر و لوگوهای سفارشی به حالت پیش‌فرض بازمی‌گردند.',
        confirmText: '🗑️ پاک کردن استایل‌ها',
        btnClass: 'btn-rose',
        onConfirm: function (done) {
          pushVeUndoSnapshot();
          state.appearance.custom_styles = {};
          state.appearance.custom_icons = {};
          applyAllVisualOverrides();
          if ($('veEditedModal') && !$('veEditedModal').classList.contains('hidden')) Portal.renderVisualEditedList();
          triggerCmsAutoSave();
          done(true);
          showAlert('apAlert', 'تمام استایل‌ها و لوگوهای بصری به حالت پیش‌فرض بازگشتند.', 'ok');
        }
      });
    },

    exportAppearanceJson: function () {
      var data = collectAppearanceForm();
      downloadFile('Samane_Theme_Config.json', JSON.stringify(data, null, 2), 'application/json;charset=utf-8');
      showToast('فایل تنظیمات کامل پوسته دانلود شد.', 'ok', 3000);
    },

    importAppearanceJson: function (ev) {
      var file = ev.target && ev.target.files && ev.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function (e) {
        try {
          var parsed = JSON.parse(String(e.target.result || ''));
          if (!parsed || typeof parsed !== 'object') throw new Error('bad');
          pushVeUndoSnapshot();
          applyAppearance(parsed, true);
          populateAppearanceForm();
          renderNav();
          Portal.saveAppearance(false);
          showToast('فایل پوسته با موفقیت درون‌ریزی و اعمال شد.', 'ok', 3500);
        } catch (err) {
          showAlert('apAlert', 'فایل پوسته انتخاب‌شده معتبر نیست.', 'err');
        }
        if ($('apImportJsonInput')) $('apImportJsonInput').value = '';
      };
      reader.readAsText(file, 'UTF-8');
    },

    toggleVisualEditMode: function (enabled) {
      state.veActive = !!enabled;
      if ($('ap_visual_edit_toggle')) $('ap_visual_edit_toggle').checked = state.veActive;
      document.body.classList.toggle('ve-mode-on', state.veActive);
      var dock = $('veVisualDock');

      if (state.veActive) {
        if (!state.apFormPopulated) populateAppearanceForm();
        bindVeListenersOnce();
        ensureAllLandmarksKeyed();
        collectAllEditableDomElements();
        state.vePreviewScreen = 'admin';
        if (dock) dock.classList.remove('hidden');
        // Default to 'pick' mode where Sidebar & Bottom Nav stay FREE to jump to ANY page!
        Portal.setVisualEditSubMode('pick');
        updateCmsEditedBadge();
        showToast('ویرایش زنده فعال شد: از منوی راست یا لیست پرش به هر صفحه‌ای بروید و روی هر عنصر کلیک کنید.', 'ok', 4800);
      } else {
        clearVeHover();
        Portal.closeVisualInspector();
        Portal.closeVisualEditedList();
        document.body.classList.remove('ve-pick-active', 've-nav-free');
        if (dock) dock.classList.add('hidden');
        if (state.vePreviewScreen !== 'admin') Portal.visualEditPreviewScreen('admin');
      }
    },

    setVisualEditSubMode: function (mode) {
      state.veSubMode = (mode === 'all' || mode === 'nav') ? mode : 'pick';
      document.body.classList.toggle('ve-pick-active', state.veActive && state.veSubMode !== 'nav');
      document.body.classList.toggle('ve-nav-free', state.veActive && state.veSubMode === 'pick');
      if (state.veSubMode === 'nav') clearVeHover();
      if ($('veBtnModePick')) $('veBtnModePick').classList.toggle('active', state.veSubMode === 'pick');
      if ($('veBtnModeAll'))  $('veBtnModeAll').classList.toggle('active', state.veSubMode === 'all');
      if ($('veBtnModeNav'))  $('veBtnModeNav').classList.toggle('active', state.veSubMode === 'nav');
    },

    // Direct 1-click jump to ANY page, modal, or landmark zone while keeping Live Visual Edit active!
    visualEditJumpTo: function (val) {
      if (!val) return;
      clearVeHover();
      Portal.closeVisualInspector();

      // Close any open modal before jumping
      ['studentModal', 'importStudentsModal', 'adminAccountModal', 'moduleEditModal', 'printPreviewModal', 'pwaModal'].forEach(function (mid) {
        if ($(mid)) $(mid).classList.add('hidden');
      });

      if (val.indexOf('page:') === 0) {
        var tab = val.slice(5);
        if (tab === 'permissions' && !isMasterUser()) {
          showToast('صفحه «مدیران و دسترسی‌ها» مخصوص ورود مدیر ارشد است.', 'warn', 3200);
          return;
        }
        $('viewAuth').classList.add('hidden');
        $('viewShell').classList.remove('hidden');
        state.vePreviewScreen = 'admin';
        Portal.showAdminTab(tab);
        applyAllCustomTexts();
        applyAllVisualOverrides();
      } else if (val === 'screen:auth') {
        Portal.visualEditPreviewScreen('auth');
      } else if (val === 'screen:student') {
        Portal.visualEditPreviewScreen('student');
      } else if (val === 'screen:stu_messages') {
        $('viewAuth').classList.add('hidden');
        $('viewShell').classList.remove('hidden');
        hideAllSections();
        $('secStuMessages').classList.remove('hidden');
        Portal.populateStuMsgSections();
        applyAllCustomTexts(); applyAllVisualOverrides();
      } else if (val.indexOf('modal:') === 0) {
        var mKey = val.slice(6);
        $('viewAuth').classList.add('hidden');
        $('viewShell').classList.remove('hidden');
        state.vePreviewScreen = 'admin';
        if (mKey === 'student') Portal.openStudentModal(null);
        else if (mKey === 'import') Portal.openImportStudentsModal();
        else if (mKey === 'admin_acc') {
          if (isMasterUser()) Portal.openAdminAccountModal(null);
          else showToast('فرم افزودن مدیر مخصوص ورود مدیر ارشد است.', 'warn', 3000);
        } else if (mKey === 'pwa') {
          if ($('pwaModal')) $('pwaModal').classList.remove('hidden');
        }
        setTimeout(function () {
          ensureAllLandmarksKeyed();
          applyAllCustomTexts();
          applyAllVisualOverrides();
        }, 60);
      } else if (val.indexOf('zone:') === 0) {
        Portal.visualEditQuickZone(val.slice(5));
        syncVeJumpDropdown('');
      }
    },

    visualEditPreviewScreen: function (scr) {
      state.vePreviewScreen = scr || 'admin';
      clearVeHover();
      Portal.closeVisualInspector();
      if (scr === 'auth') {
        $('viewShell').classList.add('hidden');
        $('viewAuth').classList.remove('hidden');
        syncVeJumpDropdown('screen:auth');
      } else if (scr === 'student') {
        $('viewAuth').classList.add('hidden');
        $('viewShell').classList.remove('hidden');
        hideAllSections();
        $('secStuHome').classList.remove('hidden');
        renderStudentModulesGrid();
        syncVeJumpDropdown('screen:student');
      } else {
        $('viewAuth').classList.add('hidden');
        $('viewShell').classList.remove('hidden');
        Portal.showAdminTab('appearance');
      }
      applyAllCustomTexts();
      applyAllVisualOverrides();
    },

    visualEditQuickZone: function (zone) {
      if (state.vePreviewScreen === 'auth') Portal.visualEditPreviewScreen('admin');
      var el = null;
      if (zone === 'header') el = $('mainTopHeader');
      else if (zone === 'viewport') el = $('mainViewport');
      else if (zone === 'sidebar') {
        el = $('rightSidebar');
        if (window.innerWidth <= 900 && el) {
          el.classList.add('drawer-open');
          if ($('mobileDrawerBackdrop')) $('mobileDrawerBackdrop').classList.add('open');
        }
      } else if (zone === 'bottomnav') {
        el = $('mobileNav');
        if (window.innerWidth > 900) {
          showToast('نوار پایین مخصوص موبایل است؛ استایل انتخابی ذخیره شده و روی گوشی نمایش داده می‌شود.', 'ok', 3600);
        }
      }
      if (el) {
        ensureElementCmsKey(el);
        Portal.openVisualInspector(el, 'style');
      }
    },

    flipVisualInspectorSide: function () {
      var box = $('veInspectorDrawer');
      if (!box) return;
      state.veInspectorSide = (state.veInspectorSide === 'left') ? 'right' : 'left';
      box.style.left = '';
      box.style.right = '';
      box.style.top = '';
      box.classList.toggle('is-right', state.veInspectorSide === 'right');
    },

    switchVisualInspectorTab: function (tab) {
      state.veActiveTab = tab || 'text';
      var tabs = ['text', 'style', 'layout', 'logo'];
      for (var i = 0; i < tabs.length; i++) {
        var t = tabs[i];
        if ($('veTabBtn_' + t)) $('veTabBtn_' + t).classList.toggle('active', t === state.veActiveTab);
        if ($('vePane_' + t)) $('vePane_' + t).classList.toggle('hidden', t !== state.veActiveTab);
      }
    },

    openVisualInspector: function (el, forcedTab) {
      if (!el) return;
      ensureElementCmsKey(el);
      clearVeSelected();
      state.veSelectedEl = el;
      state.veEditTarget = el;
      el.classList.add('ve-selected-target');

      var key = el.dataset.htKey;
      var kind = el.dataset.htKind || 'text';
      var catName = CMS_CAT_LABEL_MAP[el.dataset.htCat] || 'سامانه';
      var desc = describeElementFa(el);
      var styleOnly = isStyleOnlyDynamicEl(el);

      $('veInspTitle').textContent = '🎨 ' + desc;

      // Breadcrumb Chain (up to 5 parent containers!)
      var chain = collectBreadcrumbChain(el);
      var bHtml = '';
      for (var c = 0; c < chain.length; c++) {
        var ce = chain[c];
        var ck = ce.dataset.htKey || '';
        bHtml += '<button type="button" class="ve-crumb-btn' + (ce === el ? ' active' : '') + '" onclick="Portal.selectVisualByKey(\'' + escHtml(ck) + '\')">' + escHtml(describeElementFa(ce)) + '</button>';
        if (c < chain.length - 1) bHtml += '<span style="opacity:0.5;font-size:0.75em">‹</span>';
      }
      $('veBreadcrumbBar').innerHTML = bHtml;

      // --- Populate TAB 1: Text & Typography ---
      var orig = el.dataset.htOrig || '';
      var curText = getDirectVisibleText(el);
      var coreMap = (el.id && CORE_ID_TO_AP_KEY[el.id]) ? CORE_ID_TO_AP_KEY[el.id] : null;
      if (coreMap) {
        curText = state.appearance[coreMap.apKey] || curText;
        orig = DEFAULT_APPEARANCE[coreMap.apKey] || orig;
      }

      var hasEditableText = !styleOnly && (kind === 'text' || kind === 'placeholder') && !isIconOrLogoElement(el);
      $('veOrigPreview').innerHTML = '<b>بخش:</b> ' + escHtml(catName) + ' • <b>عنصر:</b> ' + escHtml(desc) + (hasEditableText && orig ? ('<br><b>متن اصلی:</b> ' + escHtml(orig)) : '');
      if ($('veStyleOnlyNotice')) $('veStyleOnlyNotice').classList.toggle('hidden', !styleOnly);
      $('veTextRow').classList.toggle('hidden', !hasEditableText);
      if (hasEditableText) {
        $('veInputLabel').textContent = kind === 'placeholder' ? 'متن راهنمای داخل فیلد (Placeholder)' : 'متن زنده';
        $('veTextInput').value = curText;
      }

      var ctit = (state.appearance && state.appearance.custom_titles) ? state.appearance.custom_titles : {};
      if ($('veTitleAttrInput')) {
        $('veTitleAttrInput').value = ctit[key] !== undefined ? ctit[key] : (el.getAttribute('title') || '');
      }

      var phRow = $('vePhRow');
      var siblingInput = null;
      if (hasEditableText && kind === 'text' && el.tagName === 'LABEL' && el.parentElement) {
        siblingInput = el.parentElement.querySelector('input[placeholder], textarea[placeholder]');
        if (siblingInput && isIgnoredForCms(siblingInput)) siblingInput = null;
      }
      if (siblingInput && phRow) {
        ensureElementCmsKey(siblingInput);
        $('vePhInput').value = siblingInput.getAttribute('placeholder') || '';
        phRow.dataset.sibKey = siblingInput.dataset.htKey || '';
        phRow.classList.remove('hidden');
      } else if (phRow) {
        phRow.dataset.sibKey = '';
        phRow.classList.add('hidden');
      }

      // --- Populate TAB 2 & TAB 3: Colors, Borders, Hover, Spacing & Layout ---
      var st = (state.appearance.custom_styles && state.appearance.custom_styles[key]) ? state.appearance.custom_styles[key] : {};

      $('ve_fontFamily').value = st.fontFamily || '';
      $('ve_fontWeight').value = st.fontWeight || '';
      $('ve_fontSize').value = st.fontSize || 14;
      $('ve_fs_val').textContent = st.fontSize ? (st.fontSize + 'px') : 'خودکار';
      $('ve_lineHeight').value = st.lineHeight || 1.65;
      $('ve_lh_val').textContent = st.lineHeight ? String(st.lineHeight) : 'خودکار';
      $('ve_letterSpacing').value = (st.letterSpacing !== undefined && st.letterSpacing !== '') ? st.letterSpacing : 0;
      $('ve_ls_val').textContent = (st.letterSpacing !== undefined && st.letterSpacing !== '') ? (st.letterSpacing + 'px') : 'خودکار';
      $('ve_textDecoration').value = st.textDecoration || '';
      $('ve_italic').checked = (st.fontStyle === 'italic');
      $('ve_textColor').value = (st.color && /^#/.test(st.color)) ? st.color : '#0f172a';
      ['right', 'center', 'left'].forEach(function (al) {
        if ($('veAl_' + al)) $('veAl_' + al).classList.toggle('active', st.textAlign === al);
      });

      $('ve_bg').value = (st.bg && /^#/.test(st.bg)) ? st.bg : '#ffffff';
      $('ve_bg2').value = (st.bg2 && /^#/.test(st.bg2)) ? st.bg2 : '#4f46e5';
      $('ve_bgAngle').value = (st.bgAngle !== undefined && st.bgAngle !== '') ? st.bgAngle : 125;
      $('ve_bga_val').textContent = ((st.bgAngle !== undefined && st.bgAngle !== '') ? st.bgAngle : 125) + '°';
      $('ve_backdropBlur').value = (st.backdropBlur !== undefined && st.backdropBlur !== '') ? st.backdropBlur : 0;
      $('ve_blur_val').textContent = (st.backdropBlur !== undefined && st.backdropBlur !== '') ? (st.backdropBlur + 'px') : 'خودکار';
      $('ve_borderColor').value = (st.borderColor && /^#/.test(st.borderColor)) ? st.borderColor : '#cbd5e1';
      $('ve_borderStyle').value = st.borderStyle || '';
      $('ve_borderWidth').value = (st.borderWidth !== undefined && st.borderWidth !== '') ? st.borderWidth : 1;
      $('ve_bw_val').textContent = (st.borderWidth !== undefined && st.borderWidth !== '') ? (st.borderWidth + 'px') : 'خودکار';
      $('ve_radius').value = (st.radius !== undefined && st.radius !== '') ? st.radius : 12;
      $('ve_rad_val').textContent = (st.radius !== undefined && st.radius !== '') ? (st.radius + 'px') : 'خودکار';
      $('ve_shadow').value = st.shadow || '';
      $('ve_opacity').value = (st.opacity !== undefined && st.opacity !== '') ? st.opacity : 100;
      $('ve_op_val').textContent = ((st.opacity !== undefined && st.opacity !== '') ? st.opacity : 100) + '%';
      $('ve_hoverBg').value = (st.hoverBg && /^#/.test(st.hoverBg)) ? st.hoverBg : '#4f46e5';
      $('ve_hoverColor').value = (st.hoverColor && /^#/.test(st.hoverColor)) ? st.hoverColor : '#ffffff';

      $('ve_padY').value = (st.padY !== undefined && st.padY !== '') ? st.padY : 10;
      $('ve_py_val').textContent = (st.padY !== undefined && st.padY !== '') ? (st.padY + 'px') : 'خودکار';
      $('ve_padX').value = (st.padX !== undefined && st.padX !== '') ? st.padX : 12;
      $('ve_px_val').textContent = (st.padX !== undefined && st.padX !== '') ? (st.padX + 'px') : 'خودکار';
      $('ve_marginTop').value = (st.marginTop !== undefined && st.marginTop !== '') ? st.marginTop : 0;
      $('ve_mt_val').textContent = (st.marginTop !== undefined && st.marginTop !== '') ? (st.marginTop + 'px') : 'خودکار';
      $('ve_marginBottom').value = (st.marginBottom !== undefined && st.marginBottom !== '') ? st.marginBottom : 0;
      $('ve_mb_val').textContent = (st.marginBottom !== undefined && st.marginBottom !== '') ? (st.marginBottom + 'px') : 'خودکار';
      $('ve_minHeight').value = (st.minHeight !== undefined && st.minHeight !== '') ? st.minHeight : 44;
      $('ve_mh_val').textContent = (st.minHeight !== undefined && st.minHeight !== '') ? (st.minHeight + 'px') : 'خودکار';
      $('ve_width').value = (st.width !== undefined && st.width !== '') ? st.width : 220;
      $('ve_wd_val').textContent = (st.width !== undefined && st.width !== '') ? (st.width + 'px') : 'خودکار';
      $('ve_flexOrder').value = (st.flexOrder !== undefined && st.flexOrder !== '') ? st.flexOrder : 0;
      $('ve_ord_val').textContent = (st.flexOrder !== undefined && st.flexOrder !== '') ? String(st.flexOrder) : 'خودکار';
      $('ve_scale').value = (st.scale !== undefined && st.scale !== '') ? st.scale : 100;
      $('ve_sc_val').textContent = ((st.scale !== undefined && st.scale !== '') ? st.scale : 100) + '%';
      $('ve_fullWidth').checked = !!st.fullWidth;
      $('ve_hidden').checked = !!st.hidden;
      $('ve_hideMobile').checked = !!st.hideMobile;
      $('ve_hideDesktop').checked = !!st.hideDesktop;

      var allRanges = ['ve_fontSize', 've_lineHeight', 've_letterSpacing', 've_bgAngle', 've_backdropBlur', 've_borderWidth', 've_radius', 've_opacity', 've_padY', 've_padX', 've_marginTop', 've_marginBottom', 've_minHeight', 've_width', 've_flexOrder', 've_scale'];
      for (var ri = 0; ri < allRanges.length; ri++) {
        var rEl = $(allRanges[ri]);
        if (!rEl) continue;
        var propName = allRanges[ri].replace('ve_', '');
        rEl.dataset.touched = (st[propName] !== undefined && st[propName] !== '') ? '1' : '';
      }

      // --- Populate TAB 4: Logo, Icon & Background Image ---
      var isLogoTarget = isIconOrLogoElement(el);
      var icCfg = (state.appearance.custom_icons && state.appearance.custom_icons[key]) ? state.appearance.custom_icons[key] : {};
      var prevBox = $('veLogoPreviewBox');
      if ($('veIconEditorSubBox')) $('veIconEditorSubBox').classList.toggle('hidden', !isLogoTarget);
      if (isLogoTarget) {
        $('veLogoNotice').textContent = 'در حال ویرایش لوگو / آیکون «' + desc + '». می‌توانید تصویر جدید آپلود یا سایز و گردی آن را تنظیم کنید.';
        if (el.id === 'hdrLogoWrap' || el.id === 'authLogoWrap') {
          prevBox.innerHTML = '<img src="' + escHtml(state.appearance.logo_data_url || 'assets/icon.svg') + '" alt="">';
          $('veIconEmojiInput').value = '';
          $('ve_logoSize').value = state.appearance.logo_size || 34;
          $('ve_lsz_val').textContent = (state.appearance.logo_size || 34) + 'px';
          $('ve_logoRadius').value = state.appearance.logo_radius || 11;
          $('ve_lrd_val').textContent = (state.appearance.logo_radius || 11) + 'px';
        } else {
          if (icCfg.imgDataUrl && isValidLogoDataUrl(icCfg.imgDataUrl)) {
            prevBox.innerHTML = '<img src="' + escHtml(icCfg.imgDataUrl) + '" alt="">';
          } else {
            prevBox.textContent = icCfg.emoji || el.textContent.trim() || '📦';
          }
          $('veIconEmojiInput').value = icCfg.emoji || '';
          $('ve_logoSize').value = icCfg.size || 32;
          $('ve_lsz_val').textContent = icCfg.size ? (icCfg.size + 'px') : 'خودکار';
          $('ve_logoRadius').value = (icCfg.radius !== undefined && icCfg.radius !== '') ? icCfg.radius : 25;
          $('ve_lrd_val').textContent = (icCfg.radius !== undefined && icCfg.radius !== '') ? (icCfg.radius + '%') : 'خودکار';
        }
      } else {
        $('veLogoNotice').textContent = 'می‌توانید برای این بخش («' + desc + '») تصویر پس‌زمینه اختصاصی آپلود کنید. (برای تغییر لوگوها کافی است مستقیم روی خود لوگو یا آیکون کلیک کنید.)';
      }

      var bgPrev = $('veBgImgPreviewBox');
      if (bgPrev) {
        if (st.bgImage && isValidLogoDataUrl(st.bgImage)) {
          bgPrev.innerHTML = '<img src="' + escHtml(st.bgImage) + '" alt="">';
        } else {
          bgPrev.textContent = '🌄';
        }
      }
      if ($('ve_bgSize')) $('ve_bgSize').value = st.bgSize || 'cover';

      var targetTab = forcedTab || (isLogoTarget ? 'logo' : (hasEditableText ? 'text' : 'style'));
      Portal.switchVisualInspectorTab(targetTab);
      $('veInspectorDrawer').classList.remove('hidden');
    },

    selectVisualByKey: function (key) {
      if (!key) return;
      var el = document.querySelector('[data-ht-key="' + key.replace(/"/g, '\\"') + '"]');
      if (el) Portal.openVisualInspector(el);
    },

    closeVisualInspector: function () {
      clearVeSelected();
      state.veEditTarget = null;
      if ($('veInspectorDrawer')) $('veInspectorDrawer').classList.add('hidden');
    },

    copyVisualStyle: function () {
      var el = state.veEditTarget;
      if (!el || !el.dataset.htKey) return;
      var key = el.dataset.htKey;
      var st = (state.appearance.custom_styles && state.appearance.custom_styles[key]) ? cloneDeepSafe(state.appearance.custom_styles[key]) : null;
      if (!st || !Object.keys(st).length) {
        showToast('این عنصر هنوز استایل سفارشی ندارد که کپی شود.', 'warn', 2600);
        return;
      }
      delete st.hidden;
      state.veCopiedStyle = st;
      if ($('veBtnCopyStyle')) {
        $('veBtnCopyStyle').classList.add('is-copied');
        setTimeout(function () { if ($('veBtnCopyStyle')) $('veBtnCopyStyle').classList.remove('is-copied'); }, 1200);
      }
      showToast('استایل کپی شد — روی هر عنصر دیگر کلیک کرده و «📌 پیست» را بزنید.', 'ok', 2800);
    },

    pasteVisualStyle: function () {
      var el = state.veEditTarget;
      if (!el || !el.dataset.htKey) return;
      if (!state.veCopiedStyle) {
        showToast('ابتدا استایل یک عنصر را با دکمه «📋 کپی» کپی کنید.', 'warn', 2600);
        return;
      }
      pushVeUndoSnapshot();
      var key = el.dataset.htKey;
      if (!state.appearance.custom_styles) state.appearance.custom_styles = {};
      state.appearance.custom_styles[key] = cloneDeepSafe(state.veCopiedStyle);
      applyAllVisualOverrides();
      Portal.openVisualInspector(el, state.veActiveTab);
      triggerCmsAutoSave();
      showToast('استایل کپی‌شده روی این بخش اعمال شد.', 'ok', 2400);
    },

    applyLiveInspectorText: function () {
      var el = state.veEditTarget;
      if (!el || isStyleOnlyDynamicEl(el)) return;
      var newVal = ($('veTextInput').value || '').trim();
      var coreMap = (el.id && CORE_ID_TO_AP_KEY[el.id]) ? CORE_ID_TO_AP_KEY[el.id] : null;
      if (coreMap) {
        state.appearance[coreMap.apKey] = newVal || DEFAULT_APPEARANCE[coreMap.apKey] || '';
        if (coreMap.apKey === 'app_name') state.appearance.app_name_custom = true;
        state.appearance.standard_mobile_v81 = true;
        if ($(coreMap.inpId)) $(coreMap.inpId).value = state.appearance[coreMap.apKey];
        applyAppearance(state.appearance, true);
      } else {
        var key = el.dataset.htKey;
        var orig = el.dataset.htOrig || '';
        if (!state.appearance.custom_texts) state.appearance.custom_texts = {};
        if (!newVal || newVal === orig) {
          delete state.appearance.custom_texts[key];
          setDirectVisibleText(el, orig);
        } else {
          state.appearance.custom_texts[key] = newVal;
          setDirectVisibleText(el, newVal);
        }
      }
      triggerCmsAutoSave();
    },

    applyLiveInspectorPlaceholder: function () {
      var phRow = $('vePhRow');
      if (!phRow || !phRow.dataset.sibKey) return;
      var sibKey = phRow.dataset.sibKey;
      var newPh = ($('vePhInput').value || '').trim();
      var sibEl = document.querySelector('[data-ht-key="' + sibKey.replace(/"/g, '\\"') + '"]');
      if (!sibEl) return;
      var sibOrig = sibEl.dataset.htOrig || '';
      if (!state.appearance.custom_texts) state.appearance.custom_texts = {};
      if (!newPh || newPh === sibOrig) {
        delete state.appearance.custom_texts[sibKey];
        setDirectVisibleText(sibEl, sibOrig);
      } else {
        state.appearance.custom_texts[sibKey] = newPh;
        setDirectVisibleText(sibEl, newPh);
      }
      triggerCmsAutoSave();
    },

    applyLiveInspectorTooltip: function () {
      var el = state.veEditTarget;
      if (!el || !el.dataset.htKey) return;
      var key = el.dataset.htKey;
      var val = ($('veTitleAttrInput').value || '').trim();
      if (!state.appearance.custom_titles) state.appearance.custom_titles = {};
      if (!val || val === (el.dataset.htOrigTitle || '')) {
        delete state.appearance.custom_titles[key];
        if (el.dataset.htOrigTitle) el.setAttribute('title', el.dataset.htOrigTitle);
        else el.removeAttribute('title');
      } else {
        state.appearance.custom_titles[key] = val;
        el.setAttribute('title', val);
      }
      triggerCmsAutoSave();
    },

    markStyleColor: function (prop, val) {
      var el = state.veEditTarget;
      if (!el) return;
      var key = el.dataset.htKey;
      if (!key) return;
      pushVeUndoSnapshot();
      if (!state.appearance.custom_styles) state.appearance.custom_styles = {};
      var cur = extendObj({}, state.appearance.custom_styles[key] || {});
      cur[prop] = val;
      if (prop === 'bg' && val === 'transparent') delete cur.bg2;
      if (prop === 'bg2' && (!cur.bg || cur.bg === 'transparent')) {
        cur.bg = ($('ve_bg') && /^#[0-9a-fA-F]{3,8}$/.test($('ve_bg').value)) ? $('ve_bg').value : '#4f46e5';
      }
      state.appearance.custom_styles[key] = cur;
      applyAllVisualOverrides();
      triggerCmsAutoSave();
    },

    clearStyleProp: function (prop) {
      var el = state.veEditTarget;
      if (!el) return;
      var key = el.dataset.htKey;
      if (!key || !state.appearance.custom_styles || !state.appearance.custom_styles[key]) return;
      pushVeUndoSnapshot();
      delete state.appearance.custom_styles[key][prop];
      if (prop === 'bg') { delete state.appearance.custom_styles[key].bg2; delete state.appearance.custom_styles[key].bgAngle; }
      if (Object.keys(state.appearance.custom_styles[key]).length === 0) delete state.appearance.custom_styles[key];
      applyAllVisualOverrides();
      triggerCmsAutoSave();
    },

    setStyleAlign: function (alignVal) {
      var el = state.veEditTarget;
      if (!el) return;
      var key = el.dataset.htKey;
      if (!key) return;
      pushVeUndoSnapshot();
      if (!state.appearance.custom_styles) state.appearance.custom_styles = {};
      var cur = extendObj({}, state.appearance.custom_styles[key] || {});
      cur.textAlign = (cur.textAlign === alignVal) ? '' : alignVal;
      if (!cur.textAlign) delete cur.textAlign;
      if (Object.keys(cur).length) state.appearance.custom_styles[key] = cur;
      else delete state.appearance.custom_styles[key];
      ['right', 'center', 'left'].forEach(function (al) {
        if ($('veAl_' + al)) $('veAl_' + al).classList.toggle('active', cur.textAlign === al);
      });
      applyAllVisualOverrides();
      triggerCmsAutoSave();
    },

    applyLiveInspectorStyle: function (srcEl) {
      var el = state.veEditTarget;
      if (!el) return;
      var key = el.dataset.htKey;
      if (!key) return;

      if (srcEl && srcEl.id && srcEl.id.indexOf('ve_') === 0) srcEl.dataset.touched = '1';
      var ae = document.activeElement;
      if (ae && ae.id && ae.id.indexOf('ve_') === 0) ae.dataset.touched = '1';

      if (!state.appearance.custom_styles) state.appearance.custom_styles = {};
      var cur = extendObj({}, state.appearance.custom_styles[key] || {});

      var rangeSpecs = [
        ['ve_fontSize',      'fontSize',      've_fs_val',   'px'],
        ['ve_lineHeight',    'lineHeight',    've_lh_val',   ''],
        ['ve_letterSpacing', 'letterSpacing', 've_ls_val',   'px'],
        ['ve_bgAngle',       'bgAngle',       've_bga_val',  '°'],
        ['ve_backdropBlur',  'backdropBlur',  've_blur_val', 'px'],
        ['ve_borderWidth',   'borderWidth',   've_bw_val',   'px'],
        ['ve_radius',        'radius',        've_rad_val',  'px'],
        ['ve_opacity',       'opacity',       've_op_val',   '%'],
        ['ve_padY',          'padY',          've_py_val',   'px'],
        ['ve_padX',          'padX',          've_px_val',   'px'],
        ['ve_marginTop',     'marginTop',     've_mt_val',   'px'],
        ['ve_marginBottom',  'marginBottom',  've_mb_val',   'px'],
        ['ve_minHeight',     'minHeight',     've_mh_val',   'px'],
        ['ve_width',         'width',         've_wd_val',   'px'],
        ['ve_flexOrder',     'flexOrder',     've_ord_val',  ''],
        ['ve_scale',         'scale',         've_sc_val',   '%']
      ];
      for (var i = 0; i < rangeSpecs.length; i++) {
        var rEl = $(rangeSpecs[i][0]);
        if (rEl && rEl.dataset.touched === '1') {
          cur[rangeSpecs[i][1]] = Number(rEl.value);
          if ($(rangeSpecs[i][2])) $(rangeSpecs[i][2]).textContent = rEl.value + rangeSpecs[i][3];
        }
      }

      var ff = $('ve_fontFamily') ? $('ve_fontFamily').value : '';
      if (ff) cur.fontFamily = ff; else delete cur.fontFamily;
      var fw = $('ve_fontWeight') ? $('ve_fontWeight').value : '';
      if (fw) cur.fontWeight = fw; else delete cur.fontWeight;
      var td = $('ve_textDecoration') ? $('ve_textDecoration').value : '';
      if (td) cur.textDecoration = td; else delete cur.textDecoration;
      if ($('ve_italic') && $('ve_italic').checked) cur.fontStyle = 'italic'; else delete cur.fontStyle;
      var bs = $('ve_borderStyle') ? $('ve_borderStyle').value : '';
      if (bs) cur.borderStyle = bs; else delete cur.borderStyle;
      var sh = $('ve_shadow') ? $('ve_shadow').value : '';
      if (sh) cur.shadow = sh; else delete cur.shadow;
      if (cur.bgImage && $('ve_bgSize')) cur.bgSize = $('ve_bgSize').value;
      if ($('ve_fullWidth') && $('ve_fullWidth').checked) cur.fullWidth = true; else delete cur.fullWidth;
      if ($('ve_hidden') && $('ve_hidden').checked) cur.hidden = true; else delete cur.hidden;
      if ($('ve_hideMobile') && $('ve_hideMobile').checked) cur.hideMobile = true; else delete cur.hideMobile;
      if ($('ve_hideDesktop') && $('ve_hideDesktop').checked) cur.hideDesktop = true; else delete cur.hideDesktop;

      if (Object.keys(cur).length) state.appearance.custom_styles[key] = cur;
      else delete state.appearance.custom_styles[key];

      applyAllVisualOverrides();
      triggerCmsAutoSave();
    },

    handleVisualLogoUpload: function (ev) {
      var el = state.veEditTarget;
      var file = ev.target && ev.target.files && ev.target.files[0];
      if (!el || !file) return;
      var reader = new FileReader();
      reader.onload = function (e) {
        compressModuleLogoDataUrl(String(e.target.result || ''), function (outUrl) {
          if (!outUrl) return;
          pushVeUndoSnapshot();
          if (el.id === 'hdrLogoWrap' || el.id === 'authLogoWrap') {
            state.draftLogoDataUrl = outUrl;
            state.appearance.logo_data_url = outUrl;
            applyAppearance(state.appearance, true);
          } else {
            var key = ensureElementCmsKey(el);
            if (!state.appearance.custom_icons) state.appearance.custom_icons = {};
            var cur = extendObj({}, state.appearance.custom_icons[key] || {});
            cur.imgDataUrl = outUrl;
            delete cur.emoji;
            state.appearance.custom_icons[key] = cur;
            applyAllVisualOverrides();
          }
          if ($('veLogoPreviewBox')) $('veLogoPreviewBox').innerHTML = '<img src="' + escHtml(outUrl) + '" alt="">';
          if ($('veLogoFileInput')) $('veLogoFileInput').value = '';
          triggerCmsAutoSave();
          showToast('لوگوی جدید اعمال شد.', 'ok', 2600);
        });
      };
      reader.readAsDataURL(file);
    },

    handleVisualBgImageUpload: function (ev) {
      var el = state.veEditTarget;
      var file = ev.target && ev.target.files && ev.target.files[0];
      if (!el || !file) return;
      var reader = new FileReader();
      reader.onload = function (e) {
        var img = new Image();
        img.onload = function () {
          var maxW = 640;
          var ratio = Math.min(maxW / img.width, 1);
          var w = Math.max(1, Math.round(img.width * ratio));
          var h = Math.max(1, Math.round(img.height * ratio));
          var canvas = document.createElement('canvas');
          canvas.width = w; canvas.height = h;
          canvas.getContext('2d').drawImage(img, 0, 0, w, h);
          var outUrl = canvas.toDataURL('image/jpeg', 0.72);
          if (outUrl.length > 118000) outUrl = canvas.toDataURL('image/jpeg', 0.50);
          pushVeUndoSnapshot();
          var key = ensureElementCmsKey(el);
          if (!state.appearance.custom_styles) state.appearance.custom_styles = {};
          var cur = extendObj({}, state.appearance.custom_styles[key] || {});
          cur.bgImage = outUrl;
          cur.bgSize = $('ve_bgSize') ? $('ve_bgSize').value : 'cover';
          state.appearance.custom_styles[key] = cur;
          applyAllVisualOverrides();
          if ($('veBgImgPreviewBox')) $('veBgImgPreviewBox').innerHTML = '<img src="' + escHtml(outUrl) + '" alt="">';
          if ($('veBgImgFileInput')) $('veBgImgFileInput').value = '';
          triggerCmsAutoSave();
          showToast('تصویر پس‌زمینه اعمال شد.', 'ok', 2600);
        };
        img.src = String(e.target.result || '');
      };
      reader.readAsDataURL(file);
    },

    clearVisualBgImage: function () {
      var el = state.veEditTarget;
      if (!el || !el.dataset.htKey) return;
      var key = el.dataset.htKey;
      if (state.appearance.custom_styles && state.appearance.custom_styles[key]) {
        pushVeUndoSnapshot();
        delete state.appearance.custom_styles[key].bgImage;
        delete state.appearance.custom_styles[key].bgSize;
        if (Object.keys(state.appearance.custom_styles[key]).length === 0) delete state.appearance.custom_styles[key];
        applyAllVisualOverrides();
        if ($('veBgImgPreviewBox')) $('veBgImgPreviewBox').textContent = '🌄';
        triggerCmsAutoSave();
        showToast('تصویر پس‌زمینه حذف شد.', 'ok', 2200);
      }
    },

    applyVisualIconEmoji: function (val) {
      var el = state.veEditTarget;
      if (!el || !isIconOrLogoElement(el) || el.id === 'hdrLogoWrap' || el.id === 'authLogoWrap') return;
      var key = ensureElementCmsKey(el);
      var clean = String(val || '').trim().slice(0, 8);
      if (!state.appearance.custom_icons) state.appearance.custom_icons = {};
      var cur = extendObj({}, state.appearance.custom_icons[key] || {});
      if (clean) {
        cur.emoji = clean;
        delete cur.imgDataUrl;
        state.appearance.custom_icons[key] = cur;
        if ($('veLogoPreviewBox')) $('veLogoPreviewBox').textContent = clean;
      } else {
        delete cur.emoji;
        if (Object.keys(cur).length) state.appearance.custom_icons[key] = cur;
        else delete state.appearance.custom_icons[key];
      }
      applyAllVisualOverrides();
      triggerCmsAutoSave();
    },

    applyVisualIconSizing: function () {
      var el = state.veEditTarget;
      if (!el || !isIconOrLogoElement(el)) return;
      var sz = Number($('ve_logoSize').value || 32);
      var rd = Number($('ve_logoRadius').value || 10);
      if (el.id === 'hdrLogoWrap' || el.id === 'authLogoWrap') {
        state.appearance.logo_size = sz;
        state.appearance.logo_radius = rd;
        if ($('ap_logo_size')) $('ap_logo_size').value = String(sz);
        if ($('ap_logo_radius')) $('ap_logo_radius').value = String(rd);
        $('ve_lsz_val').textContent = sz + 'px';
        $('ve_lrd_val').textContent = rd + 'px';
        applyAppearance(state.appearance, true);
      } else {
        var key = ensureElementCmsKey(el);
        if (!state.appearance.custom_icons) state.appearance.custom_icons = {};
        var cur = extendObj({}, state.appearance.custom_icons[key] || {});
        cur.size = sz;
        cur.radius = rd;
        state.appearance.custom_icons[key] = cur;
        $('ve_lsz_val').textContent = sz + 'px';
        $('ve_lrd_val').textContent = rd + '%';
        applyAllVisualOverrides();
      }
      triggerCmsAutoSave();
    },

    clearVisualElementLogo: function () {
      var el = state.veEditTarget;
      if (!el) return;
      pushVeUndoSnapshot();
      if (el.id === 'hdrLogoWrap' || el.id === 'authLogoWrap') {
        state.draftLogoDataUrl = '';
        state.appearance.logo_data_url = '';
        applyAppearance(state.appearance, true);
        if ($('veLogoPreviewBox')) $('veLogoPreviewBox').innerHTML = '<img src="assets/icon.svg" alt="">';
      } else {
        var key = el.dataset.htKey;
        if (key && state.appearance.custom_icons) delete state.appearance.custom_icons[key];
        applyAllVisualOverrides();
        if ($('veLogoPreviewBox')) $('veLogoPreviewBox').textContent = el.textContent.trim() || '📦';
        if ($('veIconEmojiInput')) $('veIconEmojiInput').value = '';
      }
      triggerCmsAutoSave();
      showToast('لوگو به حالت پیش‌فرض بازگشت.', 'ok', 2400);
    },

    resetVisualEditTarget: function () {
      var el = state.veEditTarget;
      if (!el) return;
      pushVeUndoSnapshot();
      var key = el.dataset.htKey;
      var coreMap = (el.id && CORE_ID_TO_AP_KEY[el.id]) ? CORE_ID_TO_AP_KEY[el.id] : null;
      if (coreMap) {
        state.appearance[coreMap.apKey] = DEFAULT_APPEARANCE[coreMap.apKey] || '';
        if ($(coreMap.inpId)) $(coreMap.inpId).value = state.appearance[coreMap.apKey];
      }
      if (key) {
        if (state.appearance.custom_texts) delete state.appearance.custom_texts[key];
        if (state.appearance.custom_titles) delete state.appearance.custom_titles[key];
        if (state.appearance.custom_styles) delete state.appearance.custom_styles[key];
        if (state.appearance.custom_icons) delete state.appearance.custom_icons[key];
      }
      applyAppearance(state.appearance, true);
      Portal.openVisualInspector(el, state.veActiveTab);
      Portal.renderCmsTextCatalog();
      triggerCmsAutoSave();
      showToast('این بخش به حالت پیش‌فرض بازگشت.', 'ok', 2400);
    },

    undoVisualEdit: function () {
      if (!state.veUndoStack || !state.veUndoStack.length) {
        showToast('تغییری برای واگرد وجود ندارد.', 'warn', 2200);
        return;
      }
      state.veRedoStack.push(captureVeSnapshot());
      var snap = state.veUndoStack.pop();
      state.appearance.custom_texts = snap.custom_texts || {};
      state.appearance.custom_titles = snap.custom_titles || {};
      state.appearance.custom_styles = snap.custom_styles || {};
      state.appearance.custom_icons = snap.custom_icons || {};
      applyAppearance(state.appearance, true);
      if (state.veEditTarget) Portal.openVisualInspector(state.veEditTarget, state.veActiveTab);
      Portal.renderCmsTextCatalog();
      triggerCmsAutoSave();
      showToast('آخرین تغییر واگرد شد.', 'ok', 2000);
    },

    redoVisualEdit: function () {
      if (!state.veRedoStack || !state.veRedoStack.length) {
        showToast('تغییری برای بازگشت به جلو وجود ندارد.', 'warn', 2200);
        return;
      }
      state.veUndoStack.push(captureVeSnapshot());
      var snap = state.veRedoStack.pop();
      state.appearance.custom_texts = snap.custom_texts || {};
      state.appearance.custom_titles = snap.custom_titles || {};
      state.appearance.custom_styles = snap.custom_styles || {};
      state.appearance.custom_icons = snap.custom_icons || {};
      applyAppearance(state.appearance, true);
      if (state.veEditTarget) Portal.openVisualInspector(state.veEditTarget, state.veActiveTab);
      Portal.renderCmsTextCatalog();
      triggerCmsAutoSave();
      showToast('تغییر بازگردانی شد.', 'ok', 2000);
    },

    openVisualEditedList: function () {
      Portal.renderVisualEditedList();
      if ($('veEditedModal')) $('veEditedModal').classList.remove('hidden');
    },

    closeVisualEditedList: function () {
      if ($('veEditedModal')) $('veEditedModal').classList.add('hidden');
    },

    renderVisualEditedList: function () {
      var box = $('veEditedListBody');
      if (!box) return;
      var ct = (state.appearance && state.appearance.custom_texts) || {};
      var cti = (state.appearance && state.appearance.custom_titles) || {};
      var cs = (state.appearance && state.appearance.custom_styles) || {};
      var ci = (state.appearance && state.appearance.custom_icons) || {};
      var allKeys = {};
      var k;
      for (k in ct) if (Object.prototype.hasOwnProperty.call(ct, k)) allKeys[k] = true;
      for (k in cti) if (Object.prototype.hasOwnProperty.call(cti, k)) allKeys[k] = true;
      for (k in cs) if (Object.prototype.hasOwnProperty.call(cs, k)) allKeys[k] = true;
      for (k in ci) if (Object.prototype.hasOwnProperty.call(ci, k)) allKeys[k] = true;

      var keys = Object.keys(allKeys);
      if (!keys.length) {
        box.innerHTML = '<div style="text-align:center;color:var(--muted);padding:20px">هنوز هیچ تغییری ثبت نشده است. روی هر بخش صفحه کلیک کنید تا ویرایش شود.</div>';
        return;
      }

      var html = '';
      for (var i = 0; i < keys.length; i++) {
        var ek = keys[i];
        var el = document.querySelector('[data-ht-key="' + ek.replace(/"/g, '\\"') + '"]');
        var title = el ? (describeElementFa(el) + ' (' + (CMS_CAT_LABEL_MAP[el.dataset.htCat] || 'صفحه') + ')') : ek;
        var tags = [];
        if (ct[ek]) tags.push('متن: «' + ct[ek].slice(0, 26) + '»');
        if (cti[ek]) tags.push('راهنما');
        if (cs[ek]) tags.push('استایل (' + toFa(Object.keys(cs[ek]).length) + ' مورد)');
        if (ci[ek]) tags.push('لوگو/آیکون');

        html += '<div class="ve-edited-row">' +
          '<div class="ve-edited-info">' +
            '<div class="ve-edited-title">' + escHtml(title) + '</div>' +
            '<div class="ve-edited-sub">' + escHtml(tags.join(' • ')) + '</div>' +
          '</div>' +
          '<div style="display:flex;gap:4px;flex-shrink:0">' +
            (el ? '<button type="button" class="btn btn-primary btn-sm" onclick="Portal.closeVisualEditedList();Portal.selectVisualByKey(\'' + escHtml(ek) + '\')">✏️ ویرایش</button>' : '') +
            '<button type="button" class="btn btn-rose btn-sm" onclick="Portal.removeSingleVisualKey(\'' + escHtml(ek) + '\')" title="حذف تغییر">✕</button>' +
          '</div>' +
        '</div>';
      }
      box.innerHTML = html;
    },

    removeSingleVisualKey: function (key) {
      if (!key) return;
      pushVeUndoSnapshot();
      if (state.appearance.custom_texts) delete state.appearance.custom_texts[key];
      if (state.appearance.custom_titles) delete state.appearance.custom_titles[key];
      if (state.appearance.custom_styles) delete state.appearance.custom_styles[key];
      if (state.appearance.custom_icons) delete state.appearance.custom_icons[key];
      applyAppearance(state.appearance, true);
      Portal.renderVisualEditedList();
      Portal.renderCmsTextCatalog();
      triggerCmsAutoSave();
    },

    // =================================================================
    // ULTRA-SECURITY SHIELD CONTROL CENTER (ADMIN TAB)
    // =================================================================
    populateSecurityForm: function () {
      var sp = extendObj(DEFAULT_SECURITY_POLICY, state.securityPolicy || {});
      $('sec_single_stu').checked = !!sp.single_session_student;
      $('sec_single_adm').checked = !!sp.single_session_admin;
      $('sec_admin_2fa').checked = !!sp.admin_2fa_enabled;
      $('sec_ua_bind').checked = !!sp.ua_binding_enabled;
      $('sec_storage_mode').value = sp.session_storage_mode || 'remember';
      $('sec_idle_min').value = String(sp.idle_timeout_min !== undefined ? sp.idle_timeout_min : 25);
      $('sec_max_attempts').value = String(sp.max_login_attempts || 5);
      $('sec_lock_min').value = String(sp.lockout_minutes || 15);
      $('sec_right_click').checked = !!sp.block_right_click;
      $('sec_shortcuts').checked = !!sp.block_shortcuts;
      $('sec_text_select').checked = !!sp.block_text_select;
      $('sec_devtools').checked = !!sp.devtools_guard;
      $('sec_privacy_blur').checked = !!sp.privacy_blur;
      $('sec_sandbox').checked = !!sp.iframe_sandbox_strict;
      Portal.updateSecurityScorePreview();
    },

    collectSecurityForm: function () {
      return {
        single_session_student: $('sec_single_stu').checked,
        single_session_admin: $('sec_single_adm').checked,
        admin_2fa_enabled: $('sec_admin_2fa').checked,
        ua_binding_enabled: $('sec_ua_bind').checked,
        session_storage_mode: $('sec_storage_mode').value,
        idle_timeout_min: Number($('sec_idle_min').value || 0),
        max_login_attempts: Number($('sec_max_attempts').value || 5),
        lockout_minutes: Number($('sec_lock_min').value || 15),
        block_right_click: $('sec_right_click').checked,
        block_shortcuts: $('sec_shortcuts').checked,
        block_text_select: $('sec_text_select').checked,
        devtools_guard: $('sec_devtools').checked,
        privacy_blur: $('sec_privacy_blur').checked,
        iframe_sandbox_strict: $('sec_sandbox').checked
      };
    },

    updateSecurityScorePreview: function () {
      var s = Portal.collectSecurityForm();
      var score = 35; // Base AES-256-GCM + Zero-Public RLS
      if (s.single_session_student) score += 10;
      if (s.ua_binding_enabled) score += 8;
      if (s.admin_2fa_enabled) score += 10;
      if (s.session_storage_mode === 'session_only') score += 7;
      if (s.idle_timeout_min > 0 && s.idle_timeout_min <= 45) score += 5;
      if (s.max_login_attempts <= 6) score += 5;
      if (s.block_right_click) score += 4;
      if (s.block_shortcuts) score += 4;
      if (s.block_text_select) score += 3;
      if (s.devtools_guard) score += 3;
      if (s.privacy_blur) score += 2;
      if (s.iframe_sandbox_strict) score += 4;
      if (score > 100) score = 100;
      var level = score >= 90 ? 'فوق‌امنیتی' : (score >= 75 ? 'بسیار بالا' : 'متوسط');
      if ($('secScoreBadge')) $('secScoreBadge').textContent = 'امتیاز امنیتی: ' + toFa(score) + '٪ (' + level + ')';
    },

    saveSecurityPolicy: function () {
      var payload = Portal.collectSecurityForm();
      showAlert('secShieldAlert', 'در حال ذخیره و فعال‌سازی سپر امنیتی...', 'info');
      vaultCall('admin_security_save', { security: payload }).then(function (res) {
        if (!res || !res.ok) { showAlert('secShieldAlert', (res && res.error) || 'خطا در ذخیره', 'err'); return; }
        state.securityPolicy = extendObj(DEFAULT_SECURITY_POLICY, res.hub_security || payload);
        if (state.securityPolicy.session_storage_mode === 'session_only') {
          try { localStorage.removeItem(SESSION_KEY); } catch (e) {}
        }
        startIdleMonitor();
        Portal.updateSecurityScorePreview();
        showAlert('secShieldAlert', res.message, 'ok');
      }).catch(function () {
        showAlert('secShieldAlert', 'خطا در ارتباط با سرور.', 'err');
      });
    },

    revokeAllStudentSessions: function () {
      Portal.openConfirmModal({
        tone: 'danger',
        icon: '⚡',
        title: 'قطع فوری نشست همه کاربران',
        descHtml: 'نشست فعال تمام کاربران روی همه گوشی‌ها و کامپیوترها بلافاصله قطع می‌شود و برای ورود مجدد باید دوباره کد ورود بزنند.',
        confirmText: '⚡ قطع نشست همه کاربران',
        btnClass: 'btn-rose',
        onConfirm: function (done) {
          vaultCall('admin_revoke_all_sessions', {}).then(function (res) {
            if (!res || !res.ok) { done(false, (res && res.error) || 'خطا در ابطال نشست‌ها'); return; }
            if (res.hub_security) state.securityPolicy = extendObj(DEFAULT_SECURITY_POLICY, res.hub_security);
            done(true);
            showAlert('secShieldAlert', res.message, 'ok');
          }).catch(function () { done(false, 'خطا در ارتباط با سرور.'); });
        }
      });
    },

    loadSecurityAlerts: function () {
      vaultCall('admin_audit_logs', {}).then(function (res) {
        if (!res || !res.ok) return;
        var all = res.logs || [];
        var alerts = all.filter(function (l) {
          var a = String(l.action || '');
          return a.indexOf('security_') === 0 || a.indexOf('failed') !== -1 || a.indexOf('kicked') !== -1 || a.indexOf('revoked') !== -1;
        });
        var box = $('secAlertsList');
        if (!box) return;
        if (!alerts.length) {
          box.innerHTML = '<div style="color:var(--emerald);font-weight:700;padding:8px 0">✓ هیچ هشدار امنیتی مشکوکی ثبت نشده است.</div>';
          return;
        }
        var labels = {
          security_devtools_detected: '⚠️ باز شدن ابزار توسعه‌دهنده (DevTools)',
          security_printscreen_attempt: '📸 تلاش برای اسکرین‌شات (PrintScreen)',
          security_shortcut_blocked: '⌨️ تلاش برای میانبر غیرمجاز (F12 / View Source)',
          security_right_click_blocked: '🖱️ تلاش برای کلیک راست',
          security_rate_lockout: '🚫 قفل موقت به دلیل تلاش ناموفق مکرر',
          security_ua_mismatch: '🕵️ عدم تطابق مرورگر توکن (نشست رد شد)',
          student_concurrent_login_kicked: '📱 ورود هم‌زمان از دستگاه دوم (نشست قبلی بسته شد)',
          code_login_failed: '❌ کد ورود اشتباه',
          admin_2fa_failed: '❌ رمز دوم نامعتبر مدیریت'
        };
        var html = '';
        var maxShow = Math.min(25, alerts.length);
        for (var i = 0; i < maxShow; i++) {
          var l = alerts[i];
          var lbl = labels[l.action] || l.action;
          html += '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;padding:7px 0;border-bottom:1px solid var(--border)">' +
            '<div><b>' + escHtml(lbl) + '</b> <span style="font-size:0.86em;color:var(--muted)">(' + escHtml(JSON.stringify(l.details || {})) + ')</span></div>' +
            '<div style="font-size:0.84em;color:var(--muted)">' + escHtml(l.created_at) + ' • <code dir="ltr">' + escHtml(l.ip) + '</code></div>' +
          '</div>';
        }
        box.innerHTML = html;
      });
    },

    adminStudentRevokeSession: function (uid) {
      vaultCall('admin_student_action', { sub_action: 'revoke_session', user_id: uid }).then(function (res) {
        showAlert('admStuAlert', res && res.ok ? ('✓ ' + res.message) : ((res && res.error) || 'خطا'), res && res.ok ? 'ok' : 'err');
      });
    },

    // =================================================================
    // V9.8 SMART USER-TO-MASTER MESSAGING CENTER (TEXT / VOICE / IMAGE)
    // =================================================================
    msgCatLabel: function (cat) {
      var map = {
        bug: '🐛 مشکل فنی',
        module: '🧩 مشکل سامانه',
        study: '📚 درسی / مشاوره',
        suggestion: '💡 پیشنهاد / درخواست',
        other: '📝 سایر'
      };
      return map[cat] || '📝 پیام';
    },

    msgPrioPill: function (prio) {
      if (prio === 'urgent') return '<span class="pill pill-rose">🔴 فوری</span>';
      if (prio === 'important') return '<span class="pill pill-amber">🟡 مهم</span>';
      return '<span class="pill pill-green">🟢 عادی</span>';
    },

    msgStatusPill: function (st) {
      if (st === 'closed') return '<span class="pill pill-green">🟢 حل‌شده و بسته</span>';
      if (st === 'replied') return '<span class="pill pill-indigo">🔵 پاسخ داده‌شده</span>';
      return '<span class="pill pill-amber">🟡 در انتظار بررسی</span>';
    },

    showStudentMessages: function (preselectModKey, preselectCat) {
      if (!canCurrentUserUseMessages()) {
        showToast('دسترسی به بخش پیام‌ها برای این حساب غیرفعال است.', 'warn', 3200);
        Portal.showStudentHome();
        return;
      }
      Portal.closeMobileDrawer();
      hideAllSections();
      state.activeSection = 'stu_messages';
      $('secStuMessages').classList.remove('hidden');
      renderNav();
      Portal.populateStuMsgSections(preselectModKey || '');
      if (preselectCat) Portal.selectStuMsgCategory(preselectCat);
      Portal.syncStudentMsgComposerConfig();
      Portal.loadStudentMessages();
      sendPresencePing(true);
    },

    openStudentMessagesForCurrentModule: function () {
      var mk = state.currentModule || '';
      Portal.showStudentMessages(mk ? ('mod:' + mk) : '', mk ? 'module' : 'bug');
    },

    selectStuMsgCategory: function (cat) {
      state.stuMsgCategory = cat || 'bug';
      var chips = document.querySelectorAll('#stuMsgCatGrid .msg-cat-chip');
      for (var i = 0; i < chips.length; i++) {
        chips[i].classList.toggle('active', chips[i].getAttribute('data-cat') === state.stuMsgCategory);
      }
    },

    populateStuMsgSections: function (preselectKey) {
      var sel = $('stuMsgSection');
      if (!sel) return;
      var html = '<option value="general">🌐 کلی / کل سامانه</option>';
      var mods = getEffectiveStudentModules();
      for (var i = 0; i < mods.length; i++) {
        html += '<option value="mod:' + escHtml(mods[i].module_key) + '">🧩 سامانه: ' + escHtml(mods[i].title) + '</option>';
      }
      html +=
        '<option value="login">🔐 صفحه ورود و کد ملی</option>' +
        '<option value="home">🏠 پیشخوان و منوی کاربری</option>' +
        '<option value="mobile">📱 نمایش و کارکرد در گوشی موبایل</option>' +
        '<option value="export">🖨️ چاپ، PDF و خروجی‌ها</option>' +
        '<option value="other">📌 سایر بخش‌ها</option>';
      sel.innerHTML = html;
      if (preselectKey) {
        sel.value = preselectKey;
        if (sel.selectedIndex === -1) sel.selectedIndex = 0;
      }
    },

    formatVoiceDurationFa: function (sec) {
      var s = Math.max(0, Math.round(Number(sec || 0)));
      var m = Math.floor(s / 60);
      var r = s % 60;
      if (m === 0) return toFa(r) + ' ثانیه';
      if (r === 0) return toFa(m) + ' دقیقه';
      return toFa(m) + ' دقیقه و ' + toFa(r) + ' ثانیه';
    },

    formatSizeKbFa: function (kb) {
      var n = Math.max(1, Math.round(Number(kb || 0)));
      if (n >= 1024) return toFa((Math.round((n / 1024) * 10) / 10).toFixed(1)) + ' MB';
      return toFa(n) + ' KB';
    },

    syncStudentMsgComposerConfig: function () {
      var isRO = isSpecificStudentPreview();
      var cfg = state.msgConfig || {};
      var isPausedNew = Boolean(cfg.pause_new_messages) || cfg.enabled === false;
      var allowRec = cfg.allow_voice_record !== undefined ? Boolean(cfg.allow_voice_record) : (cfg.allow_voice !== false);
      var allowUpl = cfg.allow_audio_upload !== undefined ? Boolean(cfg.allow_audio_upload) : (cfg.allow_voice !== false);
      var allowImg = cfg.allow_image !== false;
      var maxVoiceSec = Number(cfg.max_voice_sec || 180);
      var maxAudioMb  = Number(cfg.max_audio_mb || 5);
      var imgPreset   = String(cfg.image_quality_preset || 'medium');
      var maxImgKb    = imgPreset === 'low' ? 150 : (imgPreset === 'high' ? 450 : Number(cfg.max_image_kb || 250));
      var maxTextLen  = Number(cfg.max_text_len || 1800);
      var cdMin       = Number(cfg.cooldown_minutes || 0);
      var maxTot      = Number(cfg.max_total_messages || 0);
      var dailyLim    = Number(cfg.daily_limit || 0);
      var reqSubj     = Boolean(cfg.require_subject);
      var allowUrg    = cfg.allow_urgent_priority !== false;
      var wNote       = replaceStudentTerms(String(cfg.welcome_note || '').trim());
      var pNote       = replaceStudentTerms(String(cfg.pause_notice || '').trim());

      if ($('stuMsgReadOnlyNotice')) $('stuMsgReadOnlyNotice').classList.toggle('hidden', !isRO);
      if ($('stuMsgDisabledNotice')) $('stuMsgDisabledNotice').classList.toggle('hidden', isRO || !isPausedNew);
      if ($('stuMsgPauseBody')) {
        $('stuMsgPauseBody').textContent = pNote || 'مدیریت در حال حاضر ثبت پیام جدید را موقتاً متوقف کرده است، اما همچنان می‌توانید پیام‌های قبلی و پاسخ‌های مدیریت را در پایین مشاهده کنید.';
      }
      if ($('stuMsgComposerCard')) $('stuMsgComposerCard').classList.toggle('hidden', isRO || isPausedNew);
      if ($('btnStuRecVoice'))     $('btnStuRecVoice').classList.toggle('hidden', !allowRec);
      if ($('btnStuPickAudio'))    $('btnStuPickAudio').classList.toggle('hidden', !allowUpl);
      if ($('btnStuPickImg'))      $('btnStuPickImg').classList.toggle('hidden', !allowImg);
      if ($('stuMsgMediaBar'))     $('stuMsgMediaBar').classList.toggle('hidden', !allowRec && !allowUpl && !allowImg);

      var wBox = $('stuMsgWelcomeNoteBox');
      if (wBox) {
        if (wNote) { wBox.textContent = '📢 ' + wNote; wBox.classList.remove('hidden'); }
        else { wBox.classList.add('hidden'); }
      }

      if ($('stuMsgSubject')) $('stuMsgSubject').required = reqSubj;
      if ($('stuMsgSubjectLbl')) {
        $('stuMsgSubjectLbl').innerHTML = reqSubj ? 'عنوان خلاصه <span class="req">*</span>' : 'عنوان خلاصه (اختیاری)';
      }

      var pSel = $('stuMsgPriority');
      if (pSel) {
        var prevP = pSel.value;
        var pHtml = '<option value="normal">🟢 عادی</option><option value="important">🟡 مهم</option>';
        if (allowUrg) pHtml += '<option value="urgent">🔴 فوری</option>';
        pSel.innerHTML = pHtml;
        pSel.value = (prevP === 'urgent' && !allowUrg) ? 'important' : (prevP || 'normal');
      }

      if ($('stuMsgText')) $('stuMsgText').setAttribute('maxlength', String(maxTextLen));
      Portal.updateStuMsgCharCount();

      var limHint = $('stuMsgLimitsHint');
      if (limHint) {
        var hParts = [];
        if (allowRec) hParts.push('<span>🎙️ سقف ضبط صدا: <b>' + escHtml(Portal.formatVoiceDurationFa(maxVoiceSec)) + '</b></span>');
        if (allowRec || allowUpl) hParts.push('<span>💾 سقف حجم صوت: <b>' + toFa(maxAudioMb) + ' MB</b></span>');
        if (allowImg) hParts.push('<span>🖼️ سقف تصویر: <b>' + toFa(maxImgKb) + ' KB</b></span>');
        hParts.push('<span>📝 سقف متن: <b>' + toFa(maxTextLen) + '</b> کاراکتر</span>');
        if (cdMin > 0) hParts.push('<span>⏱️ فاصله ارسال: <b>' + toFa(cdMin) + '</b> دقیقه</span>');
        if (maxTot > 0) hParts.push('<span>📦 سقف کل: <b>' + toFa(maxTot) + '</b> پیام</span>');
        if (dailyLim > 0) hParts.push('<span>🛡️ سهمیه روزانه: <b>' + toFa(dailyLim) + '</b> پیام</span>');
        limHint.innerHTML = hParts.join('');
      }
    },

    updateStuMsgCharCount: function () {
      var ta = $('stuMsgText');
      var cnt = $('stuMsgCharCount');
      var maxLen = (state.msgConfig && state.msgConfig.max_text_len) ? Number(state.msgConfig.max_text_len) : 1800;
      if (ta && cnt) cnt.textContent = toFa(ta.value.length) + ' / ' + toFa(maxLen);
    },

    resetRecHudUi: function (scope) {
      var isRep = scope === 'rep';
      var btn = $(isRep ? 'btnRepRecVoice' : 'btnStuRecVoice');
      var hud = $(isRep ? 'repRecHud' : 'stuRecHud');
      var pBtn = $(isRep ? 'btnRepPauseRec' : 'btnStuPauseRec');
      var fill = $(isRep ? 'repRecProgFill' : 'stuRecProgFill');
      if (btn) {
        btn.classList.remove('btn-rec-active');
        btn.textContent = isRep ? '🎙️ ضبط پاسخ صوتی' : '🎙️ ضبط صدا (ویس)';
      }
      if (hud) { hud.classList.add('hidden'); hud.classList.remove('is-paused'); }
      if (pBtn) pBtn.textContent = '⏸️ مکث';
      if (fill) { fill.style.width = '0%'; fill.className = 'rec-prog-fill'; }
    },

    toggleVoiceRecord: function (scope) {
      if (!window.SMMsgMedia) return;
      if (window.SMMsgMedia.isRecording()) {
        Portal.stopVoiceRecord(scope);
        return;
      }

      var isRep = scope === 'rep';
      var btnId = isRep ? 'btnRepRecVoice' : 'btnStuRecVoice';
      var hudId = isRep ? 'repRecHud' : 'stuRecHud';
      var stLblId = isRep ? 'repRecStateLbl' : 'stuRecStateLbl';
      var timerId = isRep ? 'repVoiceTimer' : 'stuVoiceTimer';
      var remId = isRep ? 'repVoiceRem' : 'stuVoiceRem';
      var fillId = isRep ? 'repRecProgFill' : 'stuRecProgFill';
      var pauseBtnId = isRep ? 'btnRepPauseRec' : 'btnStuPauseRec';
      var statusId = isRep ? 'msgReplyInlineStatus' : 'stuMsgInlineStatus';

      state.activeRecScope = scope;
      var cfg = state.msgConfig || {};
      var isAdmRep = (isRep && state.user && state.user.role === 'admin' && !state.adminStudentPreview);
      var maxS = isAdmRep ? Number(cfg.admin_max_voice_sec || 600) : Number(cfg.max_voice_sec || 180);
      var maxMb = isAdmRep ? Math.max(Number(cfg.max_audio_mb || 5), 10) : Number(cfg.max_audio_mb || 5);
      var qual = String(cfg.voice_quality || 'medium');
      setInlineStatus(statusId, '', '');

      window.SMMsgMedia.startRecording(
        { maxSec: maxS, maxAudioMb: maxMb, quality: qual },
        function (elapsed, lim, rem, pct, paused) {
          if ($(btnId)) {
            $(btnId).classList.add('btn-rec-active');
            $(btnId).textContent = '⏹️ توقف ضبط';
          }
          var hud = $(hudId);
          if (hud) {
            hud.classList.remove('hidden');
            hud.classList.toggle('is-paused', !!paused);
          }
          if ($(stLblId)) $(stLblId).textContent = paused ? 'مکث موقت...' : 'در حال ضبط...';
          if ($(timerId)) $(timerId).textContent = toFa(window.SMMsgMedia.formatSec(elapsed)) + ' / ' + toFa(window.SMMsgMedia.formatSec(lim));
          if ($(remId))   $(remId).textContent = 'باقیمانده: ' + toFa(window.SMMsgMedia.formatSec(rem));
          var fEl = $(fillId);
          if (fEl) {
            fEl.style.width = pct + '%';
            fEl.className = 'rec-prog-fill' + (pct >= 92 ? ' is-crit' : (pct >= 75 ? ' is-warn' : ''));
          }
          if ($(pauseBtnId)) {
            $(pauseBtnId).classList.toggle('hidden', !window.SMMsgMedia.canPause());
            $(pauseBtnId).textContent = paused ? '▶️ ادامه' : '⏸️ مکث';
          }
        },
        function (res) {
          state.activeRecScope = '';
          Portal.resetRecHudUi(scope);
          if ($(btnId)) $(btnId).textContent = isRep ? '🎙️ ضبط مجدد صدا' : '🎙️ ضبط مجدد ویس';
          state.draftMsgAudio[scope] = res.dataUrl;
          state.draftMsgAudioSource[scope] = 'record';
          var pBox = $(isRep ? 'repVoicePreviewBox' : 'stuVoicePreviewBox');
          var player = $(isRep ? 'repVoicePlayer' : 'stuVoicePlayer');
          var meta = $(isRep ? 'repVoiceMeta' : 'stuVoiceMeta');
          if (player) player.src = res.dataUrl;
          if (meta) meta.textContent = '🎙️ ویس (' + Portal.formatVoiceDurationFa(res.durationSec) + ' • ' + Portal.formatSizeKbFa(res.sizeKb) + ')';
          if (pBox) pBox.classList.remove('hidden');
          setInlineStatus(statusId, 'ok', 'صدا ضبط و آماده ارسال شد.');
        },
        function (errMsg) {
          state.activeRecScope = '';
          Portal.resetRecHudUi(scope);
          setInlineStatus(statusId, 'err', errMsg || 'خطا در ضبط صدا.');
        }
      );
    },

    toggleVoicePause: function (scope) {
      if (!window.SMMsgMedia || !window.SMMsgMedia.isRecording()) return;
      window.SMMsgMedia.togglePause();
    },

    stopVoiceRecord: function (scope) {
      if (!window.SMMsgMedia) return;
      window.SMMsgMedia.stopRecording();
      Portal.resetRecHudUi(scope);
      state.activeRecScope = '';
    },

    cancelVoiceRecord: function (scope) {
      if (!window.SMMsgMedia) return;
      window.SMMsgMedia.cancelRecording();
      Portal.resetRecHudUi(scope);
      state.activeRecScope = '';
      var statusId = scope === 'rep' ? 'msgReplyInlineStatus' : 'stuMsgInlineStatus';
      setInlineStatus(statusId, 'ok', 'ضبط صدا لغو شد.');
    },

    handleAudioFilePicked: function (ev, scope) {
      var file = ev.target && ev.target.files && ev.target.files[0];
      if (!file || !window.SMMsgMedia) return;
      var isRep = scope === 'rep';
      var statusId = isRep ? 'msgReplyInlineStatus' : 'stuMsgInlineStatus';
      var isAdmRep = (isRep && state.user && state.user.role === 'admin' && !state.adminStudentPreview);
      var maxMb = isAdmRep ? 30 : ((state.msgConfig && state.msgConfig.max_audio_mb) ? Number(state.msgConfig.max_audio_mb) : 5);
      window.SMMsgMedia.readAudioFile(file, maxMb, function (res) {
        state.draftMsgAudio[scope] = res.dataUrl;
        state.draftMsgAudioSource[scope] = 'upload';
        var pBox = $(isRep ? 'repVoicePreviewBox' : 'stuVoicePreviewBox');
        var player = $(isRep ? 'repVoicePlayer' : 'stuVoicePlayer');
        var meta = $(isRep ? 'repVoiceMeta' : 'stuVoiceMeta');
        if (player) player.src = res.dataUrl;
        if (meta) meta.textContent = '📎 فایل صوتی (' + Portal.formatSizeKbFa(res.sizeKb) + ')';
        if (pBox) pBox.classList.remove('hidden');
        setInlineStatus(statusId, 'ok', 'فایل صوتی پیوست شد.');
        ev.target.value = '';
      }, function (errMsg) {
        setInlineStatus(statusId, 'err', errMsg);
        ev.target.value = '';
      });
    },

    handleImageFilePicked: function (ev, scope) {
      var file = ev.target && ev.target.files && ev.target.files[0];
      if (!file || !window.SMMsgMedia) return;
      var isRep = scope === 'rep';
      var statusId = isRep ? 'msgReplyInlineStatus' : 'stuMsgInlineStatus';
      var isAdmRep = (isRep && state.user && state.user.role === 'admin' && !state.adminStudentPreview);
      var preset = isAdmRep ? 'high' : ((state.msgConfig && state.msgConfig.image_quality_preset) ? String(state.msgConfig.image_quality_preset) : 'medium');
      setInlineStatus(statusId, 'loading', 'در حال فشرده‌سازی هوشمند تصویر...');
      window.SMMsgMedia.compressImageFile(file, preset, function (res) {
        state.draftMsgImage[scope] = res.dataUrl;
        var pBox = $(isRep ? 'repImgPreviewBox' : 'stuImgPreviewBox');
        var img = $(isRep ? 'repImgThumb' : 'stuImgThumb');
        var meta = $(isRep ? 'repImgMeta' : 'stuImgMeta');
        if (img) img.src = res.dataUrl;
        if (meta) meta.textContent = toFa(res.sizeKb) + ' KB (' + toFa(res.width) + '×' + toFa(res.height) + ')';
        if (pBox) pBox.classList.remove('hidden');
        setInlineStatus(statusId, 'ok', 'تصویر با حجم ' + toFa(res.sizeKb) + ' KB آماده ارسال شد.');
        ev.target.value = '';
      }, function (errMsg) {
        setInlineStatus(statusId, 'err', errMsg);
        ev.target.value = '';
      });
    },

    clearMsgAttachment: function (scope, kind) {
      if (kind === 'audio') {
        state.draftMsgAudio[scope] = '';
        var pBox = $(scope === 'rep' ? 'repVoicePreviewBox' : 'stuVoicePreviewBox');
        var pl = $(scope === 'rep' ? 'repVoicePlayer' : 'stuVoicePlayer');
        if (pl) { try { pl.pause(); } catch (e) {} pl.removeAttribute('src'); }
        if (pBox) pBox.classList.add('hidden');
      } else {
        state.draftMsgImage[scope] = '';
        var iBox = $(scope === 'rep' ? 'repImgPreviewBox' : 'stuImgPreviewBox');
        var im = $(scope === 'rep' ? 'repImgThumb' : 'stuImgThumb');
        if (im) im.removeAttribute('src');
        if (iBox) iBox.classList.add('hidden');
      }
    },

    sendStudentMessage: function (ev) {
      ev.preventDefault();
      if (isSpecificStudentPreview()) { setInlineStatus('stuMsgInlineStatus', 'err', 'در حالت مشاهده فقط خواندنی، ارسال پیام غیرفعال است.'); return; }
      if (window.SMMsgMedia && window.SMMsgMedia.isRecording()) {
        setInlineStatus('stuMsgInlineStatus', 'err', 'ابتدا دکمه «توقف ضبط» صدا را بزنید، سپس پیام را ارسال کنید.');
        return;
      }
      var subjVal = ($('stuMsgSubject') ? $('stuMsgSubject').value : '').trim();
      if (state.msgConfig && state.msgConfig.require_subject && subjVal.length < 2) {
        setInlineStatus('stuMsgInlineStatus', 'err', 'وارد کردن عنوان خلاصه پیام الزامی است.');
        if ($('stuMsgSubject')) $('stuMsgSubject').focus();
        return;
      }
      var text = ($('stuMsgText').value || '').trim();
      var audio = state.draftMsgAudio.stu || '';
      var image = state.draftMsgImage.stu || '';
      if (!text && !audio && !image) {
        setInlineStatus('stuMsgInlineStatus', 'err', 'لطفاً متن پیام، صدای ضبط‌شده یا یک عکس وارد کنید.');
        return;
      }

      var secEl = $('stuMsgSection');
      var secKey = secEl ? secEl.value : 'general';
      var secLabel = (secEl && secEl.options && secEl.selectedIndex >= 0) ? secEl.options[secEl.selectedIndex].text : 'کلی';

      var btn = $('btnStuSendMsg');
      if (btn) btn.disabled = true;
      setInlineStatus('stuMsgInlineStatus', 'loading', 'در حال ارسال امن پیام به مدیر...');

      vaultCall('student_msg_send', {
        category: state.stuMsgCategory || 'bug',
        section_key: secKey,
        section_label: secLabel,
        priority: $('stuMsgPriority') ? $('stuMsgPriority').value : 'normal',
        subject: ($('stuMsgSubject') ? $('stuMsgSubject').value : '').trim(),
        text: text,
        audio_data_url: audio,
        audio_source: state.draftMsgAudioSource.stu || 'record',
        image_data_url: image
      }).then(function (res) {
        if (btn) btn.disabled = false;
        if (!res || !res.ok) {
          var em = (res && res.error) || 'خطا در ارسال پیام';
          setInlineStatus('stuMsgInlineStatus', 'err', em);
          showAlert('stuMsgAlert', em, 'err');
          return;
        }
        $('stuMsgSubject').value = '';
        $('stuMsgText').value = '';
        Portal.updateStuMsgCharCount();
        Portal.clearMsgAttachment('stu', 'audio');
        Portal.clearMsgAttachment('stu', 'image');
        setInlineStatus('stuMsgInlineStatus', 'ok', res.message || 'پیام ارسال شد.');
        showAlert('stuMsgAlert', res.message || 'پیام شما برای مدیر ارسال شد.', 'ok');
        Portal.loadStudentMessages();
      }).catch(function () {
        if (btn) btn.disabled = false;
        setInlineStatus('stuMsgInlineStatus', 'err', 'خطا در ارتباط با سرور.');
      });
    },

    loadStudentMessages: function () {
      var box = $('stuMsgListBox');
      if (box && !state.stuMessages.length) box.innerHTML = '<div style="text-align:center;color:var(--muted);padding:16px">در حال بارگذاری پیام‌ها...</div>';
      var lp = isSpecificStudentPreview() ? { preview_student_id: state.previewStudentId } : {};
      vaultCall('student_msg_list', lp).then(function (res) {
        if (!res || !res.ok) return;
        if (res.msg_config) state.msgConfig = extendObj(state.msgConfig, res.msg_config);
        state.stuMessages = Array.isArray(res.messages) ? res.messages : [];
        state.unreadMessagesCount = Number(res.unread_count || 0);
        Portal.syncStudentMsgComposerConfig();
        Portal.renderStudentMessagesList();
        renderNav();
      });
    },

    renderStudentMessagesList: function () {
      var box = $('stuMsgListBox');
      if (!box) return;
      var list = state.stuMessages || [];
      if (!list.length) {
        box.innerHTML = '<div style="text-align:center;color:var(--muted);padding:18px;font-size:0.9em">هنوز پیامی ارسال نکرده‌اید. از فرم بالا می‌توانید پیام متنی، صوتی یا تصویری خود را بفرستید.</div>';
        return;
      }
      var html = '';
      for (var i = 0; i < list.length; i++) {
        var m = list[i];
        html +=
          '<div class="msg-card' + (m.unread_by_student ? ' is-unread' : '') + (m.priority === 'urgent' ? ' is-urgent' : '') + '" onclick="Portal.openMsgThread(\'' + escHtml(m.id) + '\')">' +
            '<div class="msg-card-top">' +
              '<div class="msg-card-title">' +
                '<span>' + escHtml(m.subject || Portal.msgCatLabel(m.category)) + '</span>' +
                (m.unread_by_student ? '<span class="pill pill-rose">🔔 پاسخ جدید</span>' : '') +
              '</div>' +
              Portal.msgStatusPill(m.status) +
            '</div>' +
            '<div class="msg-card-preview">' + escHtml(m.text_preview || '—') + '</div>' +
            '<div class="msg-card-meta">' +
              '<div class="msg-badges-row">' +
                '<span class="pill pill-indigo">' + escHtml(m.section_label || 'کلی') + '</span>' +
                Portal.msgPrioPill(m.priority) +
                (m.has_audio ? '<span class="pill pill-amber">🎙️ صدا</span>' : '') +
                (m.has_image ? '<span class="pill pill-green">🖼️ عکس</span>' : '') +
                (Number(m.total_bytes || 0) >= 1024 ? ('<span class="pill" style="background:var(--surface-2);color:var(--text-2)" dir="ltr">💾 ' + escHtml(Portal.formatSizeKbFa(Math.round(Number(m.total_bytes || 0) / 1024))) + '</span>') : '') +
                (m.reply_count ? ('<span class="pill" style="background:var(--surface-2);color:var(--text-2)">💬 ' + toFa(m.reply_count) + ' پاسخ</span>') : '') +
              '</div>' +
              '<span>' + escHtml(m.updated_at || m.created_at || '') + '</span>' +
            '</div>' +
          '</div>';
      }
      box.innerHTML = html;
    },

    loadAdminMessages: function () {
      var box = $('admMsgListBox');
      if (box && !state.admMessages.length) box.innerHTML = '<div style="text-align:center;color:var(--muted);padding:16px">در حال بارگذاری صندوق پیام‌ها...</div>';
      if ($('admMsgMasterConfigBar')) $('admMsgMasterConfigBar').classList.toggle('hidden', !isMasterUser());
      vaultCall('admin_msg_list', {}).then(function (res) {
        if (!res || !res.ok) {
          if (box) box.innerHTML = '<div style="text-align:center;color:var(--rose);padding:16px">' + escHtml((res && res.error) || 'خطا در بارگذاری پیام‌ها') + '</div>';
          return;
        }
        if (res.msg_config) {
          state.msgConfig = extendObj(state.msgConfig, res.msg_config);
          Portal.populateAdminMsgConfigForm();
        }
        state.admMessages = Array.isArray(res.messages) ? res.messages : [];
        state.unreadMessagesCount = Number(res.unread_count || 0);
        Portal.syncAdminMsgSchoolOptions();
        Portal.updateAdminMsgStatsCards(res.stats || null);
        Portal.renderAdminMsgStorage(res.storage || null);
        if ($('msgCleanupDate') && !$('msgCleanupDate').value.trim()) {
          $('msgCleanupDate').value = jalaliDateDaysAgo(30);
        }
        syncHeaderMessagesBadge();
        Portal.renderAdminMessagesList();
        renderNav();
      });
    },

    syncMsgNumericInput: function (rangeId, numId) {
      if ($(rangeId) && $(numId)) $(numId).value = $(rangeId).value;
      Portal.updateMsgCfgReadouts();
    },

    syncMsgRangeInput: function (numId, rangeId, minVal, maxVal) {
      var nEl = $(numId);
      var rEl = $(rangeId);
      if (!nEl || !rEl) return;
      var v = Number(nEl.value);
      if (isNaN(v)) return;
      if (v >= minVal && v <= maxVal) rEl.value = String(Math.round(v));
      Portal.updateMsgCfgReadouts();
    },

    computeVoiceEstimatedMb: function (sec, quality) {
      var kbps = quality === 'high' ? 32 : (quality === 'low' ? 16 : 24);
      var bytes = (Math.max(15, Number(sec || 60)) * kbps * 1000) / 8;
      // Add ~15% container overhead for WebM/MP4
      return Math.round(((bytes * 1.15) / (1024 * 1024)) * 10) / 10;
    },

    setMsgAccessMode: function (mode) {
      var m = (mode === 'selective' || mode === 'none') ? mode : 'all';
      if ($('msgCfgAccessMode')) $('msgCfgAccessMode').value = m;
      Portal.syncMsgAccessModeUi();
      Portal.updateMsgCfgReadouts();
    },

    syncMsgAccessModeUi: function () {
      var mode = $('msgCfgAccessMode') ? $('msgCfgAccessMode').value : 'all';
      var btns = document.querySelectorAll('#msgAccessModeGrid .msg-access-mode-btn');
      for (var i = 0; i < btns.length; i++) {
        btns[i].classList.toggle('active', btns[i].getAttribute('data-amode') === mode);
      }
      var box = $('msgCfgUserAccessBox');
      if (box) box.classList.toggle('hidden', mode === 'none');
      if (mode === 'none') return;

      if ($('msgUserAccessTitle')) {
        $('msgUserAccessTitle').textContent = (mode === 'selective')
          ? '🎯 انتخاب کاربرانی که به بخش پیام دسترسی دارند (نفری / گزینشی)'
          : '🚫 مسدودسازی نفری (استثنا از دسترسی عمومی)';
      }
      if ($('msgUserAccessSub')) {
        $('msgUserAccessSub').textContent = (mode === 'selective')
          ? 'فقط کاربرانی که تیک آن‌ها را بزنید بخش پیام را می‌بینند و می‌توانند پیام بفرستند.'
          : 'همه کاربران دسترسی دارند؛ تیک زدن هر کاربر در اینجا دسترسی او به بخش پیام را می‌بندد.';
      }

      if (!state.adminStudentsLoaded && hasAdmPerm('tab_students')) {
        vaultCall('admin_students', {}).then(function (res) {
          if (res && res.ok && Array.isArray(res.students)) {
            state.adminStudents = res.students;
            state.adminStudentsLoaded = true;
            Portal.syncMsgAccessSchoolFilter();
            Portal.renderMsgAccessUsersList();
          }
        }).catch(function () {});
      } else {
        Portal.syncMsgAccessSchoolFilter();
        Portal.renderMsgAccessUsersList();
      }
    },

    syncMsgAccessSchoolFilter: function () {
      var sel = $('msgCfgUserSchoolFilter');
      if (!sel) return;
      var prev = sel.value;
      var scMap = {};
      var schools = [];
      var list = state.adminStudents || [];
      for (var i = 0; i < list.length; i++) {
        var sc = String(list[i].schoolName || '').trim();
        if (sc && !scMap[sc]) { scMap[sc] = true; schools.push(sc); }
      }
      schools.sort();
      var html = '<option value="">🏫 همه مدارس</option>';
      for (var j = 0; j < schools.length; j++) {
        html += '<option value="' + escHtml(schools[j]) + '">🏫 ' + escHtml(schools[j]) + '</option>';
      }
      sel.innerHTML = html;
      sel.value = prev;
      if (sel.selectedIndex === -1) sel.selectedIndex = 0;
    },

    getFilteredMsgAccessStudents: function () {
      var q = ($('msgCfgUserSearch') ? $('msgCfgUserSearch').value : '').trim().toLowerCase();
      var scF = $('msgCfgUserSchoolFilter') ? $('msgCfgUserSchoolFilter').value : '';
      return (state.adminStudents || []).filter(function (s) {
        if (scF && String(s.schoolName || '').trim() !== scF) return false;
        if (q) {
          var hay = ((s.firstName || '') + ' ' + (s.lastName || '') + ' ' + (s.nationalId || '') + ' ' + (s.schoolName || '')).toLowerCase();
          if (hay.indexOf(q) === -1 && hay.indexOf(toEn(q)) === -1) return false;
        }
        return true;
      });
    },

    renderMsgAccessUsersList: function () {
      var box = $('msgCfgUsersList');
      if (!box) return;
      var mode = $('msgCfgAccessMode') ? $('msgCfgAccessMode').value : 'all';
      var activeIds = (mode === 'selective') ? (state.draftMsgAllowedIds || []) : (state.draftMsgBlockedIds || []);
      var idMap = {};
      for (var k = 0; k < activeIds.length; k++) idMap[Number(activeIds[k])] = true;

      var pill = $('msgUserAccessCountPill');
      if (pill) {
        pill.textContent = (mode === 'selective')
          ? (toFa(activeIds.length) + ' کاربر مجاز')
          : (toFa(activeIds.length) + ' کاربر مسدودشده');
        pill.className = (mode === 'selective') ? 'pill pill-indigo' : (activeIds.length > 0 ? 'pill pill-rose' : 'pill pill-green');
      }

      var rows = Portal.getFilteredMsgAccessStudents();
      if (!rows.length) {
        box.innerHTML = '<div style="grid-column:1/-1;text-align:center;color:var(--muted);padding:12px;font-size:0.82em">کاربری یافت نشد.</div>';
        return;
      }
      var html = '';
      for (var i = 0; i < rows.length; i++) {
        var s = rows[i];
        var checked = !!idMap[Number(s.id)];
        var fullName = ((s.firstName || '') + ' ' + (s.lastName || '')).trim() || s.nationalId;
        html +=
          '<label class="msg-user-chip' + (mode === 'all' ? ' is-blocked-mode' : '') + (checked ? ' is-checked' : '') + '">' +
            '<input type="checkbox"' + (checked ? ' checked' : '') + ' onchange="Portal.toggleMsgAccessUser(' + Number(s.id) + ', this.checked)">' +
            '<span class="msg-user-chip-info">' +
              '<span class="msg-user-chip-name">' + escHtml(fullName) + '</span>' +
              '<span class="msg-user-chip-meta">' + escHtml(toFa(s.nationalId || '')) + (s.schoolName ? (' • ' + escHtml(s.schoolName)) : '') + '</span>' +
            '</span>' +
          '</label>';
      }
      box.innerHTML = html;
    },

    toggleMsgAccessUser: function (uid, isChecked) {
      var idNum = Number(uid || 0);
      if (!idNum) return;
      var mode = $('msgCfgAccessMode') ? $('msgCfgAccessMode').value : 'all';
      var arr = (mode === 'selective') ? (state.draftMsgAllowedIds || []) : (state.draftMsgBlockedIds || []);
      var next = [];
      for (var i = 0; i < arr.length; i++) {
        if (Number(arr[i]) !== idNum) next.push(Number(arr[i]));
      }
      if (isChecked) next.push(idNum);
      if (mode === 'selective') state.draftMsgAllowedIds = next;
      else state.draftMsgBlockedIds = next;
      Portal.renderMsgAccessUsersList();
      Portal.updateMsgCfgReadouts();
    },

    bulkToggleMsgAccessUsers: function (selectAll) {
      var mode = $('msgCfgAccessMode') ? $('msgCfgAccessMode').value : 'all';
      var rows = Portal.getFilteredMsgAccessStudents();
      var arr = (mode === 'selective') ? (state.draftMsgAllowedIds || []) : (state.draftMsgBlockedIds || []);
      var idMap = {};
      for (var i = 0; i < arr.length; i++) idMap[Number(arr[i])] = true;
      for (var j = 0; j < rows.length; j++) {
        var idNum = Number(rows[j].id);
        if (selectAll) idMap[idNum] = true;
        else delete idMap[idNum];
      }
      var next = [];
      for (var k in idMap) { if (Object.prototype.hasOwnProperty.call(idMap, k)) next.push(Number(k)); }
      if (mode === 'selective') state.draftMsgAllowedIds = next;
      else state.draftMsgBlockedIds = next;
      Portal.renderMsgAccessUsersList();
      Portal.updateMsgCfgReadouts();
    },

    populateAdminMsgConfigForm: function () {
      var c = state.msgConfig || {};
      var isPaused = Boolean(c.pause_new_messages) || c.enabled === false;
      var allowRec = c.allow_voice_record !== undefined ? Boolean(c.allow_voice_record) : (c.allow_voice !== false);
      var allowUpl = c.allow_audio_upload !== undefined ? Boolean(c.allow_audio_upload) : (c.allow_voice !== false);
      var maxAudMb = c.max_audio_mb !== undefined ? Number(c.max_audio_mb) : Math.max(1, Math.min(30, Math.ceil(Number(c.max_audio_kb || 5120) / 1024)));
      var imgPres  = (c.image_quality_preset === 'low' || c.image_quality_preset === 'high') ? c.image_quality_preset : 'medium';

      var accMode = (c.access_mode === 'selective' || c.access_mode === 'none') ? c.access_mode : 'all';
      if ($('msgCfgAccessMode')) $('msgCfgAccessMode').value = accMode;
      state.draftMsgAllowedIds = Array.isArray(c.allowed_user_ids) ? c.allowed_user_ids.map(Number) : [];
      state.draftMsgBlockedIds = Array.isArray(c.blocked_user_ids) ? c.blocked_user_ids.map(Number) : [];
      if ($('msgCfgPauseNew'))           $('msgCfgPauseNew').checked = isPaused;
      if ($('msgCfgPauseNotice'))        $('msgCfgPauseNotice').value = String(c.pause_notice || '');
      if ($('msgCfgVoiceRec'))           $('msgCfgVoiceRec').checked = allowRec;
      if ($('msgCfgAudioUpl'))           $('msgCfgAudioUpl').checked = allowUpl;
      if ($('msgCfgImage'))              $('msgCfgImage').checked   = c.allow_image !== false;
      if ($('msgCfgStuReply'))           $('msgCfgStuReply').checked = c.allow_student_reply !== false;
      if ($('msgCfgUrgent'))             $('msgCfgUrgent').checked   = c.allow_urgent_priority !== false;
      if ($('msgCfgReqSubj'))            $('msgCfgReqSubj').checked  = Boolean(c.require_subject);
      if ($('msgCfgMaxVoiceSec'))        $('msgCfgMaxVoiceSec').value = String(c.max_voice_sec || 180);
      if ($('msgCfgMaxVoiceSecNum'))     $('msgCfgMaxVoiceSecNum').value = String(c.max_voice_sec || 180);
      if ($('msgCfgAdmMaxVoiceSec'))     $('msgCfgAdmMaxVoiceSec').value = String(c.admin_max_voice_sec || 600);
      if ($('msgCfgAdmMaxVoiceSecNum'))  $('msgCfgAdmMaxVoiceSecNum').value = String(c.admin_max_voice_sec || 600);
      if ($('msgCfgVoiceQuality'))       $('msgCfgVoiceQuality').value = String(c.voice_quality || 'medium');
      if ($('msgCfgMaxAudioMb'))         $('msgCfgMaxAudioMb').value  = String(maxAudMb);
      if ($('msgCfgMaxAudioMbNum'))      $('msgCfgMaxAudioMbNum').value = String(maxAudMb);
      if ($('msgCfgImgQuality'))         $('msgCfgImgQuality').value = imgPres;
      if ($('msgCfgMaxTextLen'))         $('msgCfgMaxTextLen').value = String(c.max_text_len || 1800);
      if ($('msgCfgMaxTextLenNum'))      $('msgCfgMaxTextLenNum').value = String(c.max_text_len || 1800);
      if ($('msgCfgCooldownMin'))        $('msgCfgCooldownMin').value = String(c.cooldown_minutes || 0);
      if ($('msgCfgMaxTotalMsgs'))       $('msgCfgMaxTotalMsgs').value = String(c.max_total_messages || 0);
      if ($('msgCfgDailyLimit'))         $('msgCfgDailyLimit').value  = String(c.daily_limit || 0);
      if ($('msgCfgWelcomeNote'))        $('msgCfgWelcomeNote').value = String(c.welcome_note || '');
      Portal.syncMsgAccessModeUi();
      Portal.updateMsgCfgReadouts();
    },

    updateMsgCfgReadouts: function () {
      var vSec   = Math.min(3600, Math.max(15, Number($('msgCfgMaxVoiceSecNum') ? $('msgCfgMaxVoiceSecNum').value : 180) || 180));
      var admSec = Math.min(3600, Math.max(30, Number($('msgCfgAdmMaxVoiceSecNum') ? $('msgCfgAdmMaxVoiceSecNum').value : 600) || 600));
      var aMb    = Math.min(30, Math.max(1, Number($('msgCfgMaxAudioMbNum') ? $('msgCfgMaxAudioMbNum').value : 5) || 5));
      var qual   = $('msgCfgVoiceQuality') ? $('msgCfgVoiceQuality').value : 'medium';
      var tLen   = Math.min(10000, Math.max(300, Number($('msgCfgMaxTextLenNum') ? $('msgCfgMaxTextLenNum').value : 1800) || 1800));
      var paused = $('msgCfgPauseNew') ? $('msgCfgPauseNew').checked : false;
      var recOn  = $('msgCfgVoiceRec') ? $('msgCfgVoiceRec').checked : true;
      var uplOn  = $('msgCfgAudioUpl') ? $('msgCfgAudioUpl').checked : true;

      if ($('msgCfgVoiceSecVal'))    $('msgCfgVoiceSecVal').textContent    = Portal.formatVoiceDurationFa(vSec);
      if ($('msgCfgAdmVoiceSecVal')) $('msgCfgAdmVoiceSecVal').textContent = Portal.formatVoiceDurationFa(admSec);
      if ($('msgCfgAudioMbVal'))     $('msgCfgAudioMbVal').textContent     = toFa(aMb) + ' مگابایت';
      if ($('msgCfgTextLenVal'))     $('msgCfgTextLenVal').textContent     = toFa(tLen) + ' کاراکتر';

      var stuBtns = document.querySelectorAll('#msgVoicePresetBtns .msg-vp-btn');
      for (var i = 0; i < stuBtns.length; i++) {
        stuBtns[i].classList.toggle('active', Number(stuBtns[i].getAttribute('data-sec')) === vSec);
      }
      var admBtns = document.querySelectorAll('#msgAdmVoicePresetBtns .msg-vp-btn');
      for (var j = 0; j < admBtns.length; j++) {
        admBtns[j].classList.toggle('active', Number(admBtns[j].getAttribute('data-sec')) === admSec);
      }

      // Live Volume Estimator & Warning Check
      var maxDur = Math.max(vSec, admSec);
      var estStuMb = Portal.computeVoiceEstimatedMb(vSec, qual);
      var estMaxMb = Portal.computeVoiceEstimatedMb(maxDur, qual);
      var recNeededMb = Math.min(30, Math.max(1, Math.ceil(estMaxMb * 1.15)));
      var tooSmall = aMb < estMaxMb;

      var estBox = $('msgCfgSizeEstimator');
      var estTxt = $('msgCfgEstText');
      if (estBox) estBox.classList.toggle('is-warn', tooSmall);
      if (estTxt) {
        var qLbl = qual === 'low' ? '16 kbps' : (qual === 'high' ? '32 kbps' : '24 kbps');
        estTxt.innerHTML =
          '📊 <b>برآورد زنده حجم (' + qLbl + '):</b> برای ' + escHtml(Portal.formatVoiceDurationFa(vSec)) + ' کاربر ≈ <b>' + toFa(estStuMb) + ' MB</b>' +
          ' | حداکثر زمان انتخابی (' + escHtml(Portal.formatVoiceDurationFa(maxDur)) + ') ≈ <b>' + toFa(estMaxMb) + ' MB</b>' +
          (tooSmall ? ('<br><span style="color:var(--rose);font-weight:900">⚠️ سقف حجم فعلی (' + toFa(aMb) + ' MB) ممکن است برای ضبط کامل کم باشد — پیشنهاد: ' + toFa(recNeededMb) + ' MB</span>') : ' <span style="color:var(--emerald);font-weight:900">✓ سقف حجم مناسب است</span>');
      }

      var accModeNow = $('msgCfgAccessMode') ? $('msgCfgAccessMode').value : 'all';
      var bdg = $('msgCfgSummaryBadge');
      if (bdg) {
        if (accModeNow === 'none') {
          bdg.className = 'pill pill-rose';
          bdg.textContent = '🚫 بخش پیام بسته برای همه کاربران';
        } else if (accModeNow === 'selective') {
          bdg.className = 'pill pill-purple';
          bdg.textContent = '🎯 گزینشی (' + toFa((state.draftMsgAllowedIds || []).length) + ' کاربر مجاز)';
        } else if (paused) {
          bdg.className = 'pill pill-amber';
          bdg.textContent = '⏸️ ثبت پیام جدید در حالت مکث موقت';
        } else {
          bdg.className = 'pill pill-indigo';
          var txt = [];
          txt.push(recOn ? ('🎙️ کاربر: ' + Portal.formatVoiceDurationFa(vSec)) : '🎙️ میکروفون بسته');
          txt.push('👑 مدیر: ' + Portal.formatVoiceDurationFa(admSec));
          if (recOn || uplOn) txt.push(toFa(aMb) + ' MB');
          bdg.textContent = txt.join(' • ');
        }
      }
    },

    setMsgVoicePreset: function (who, sec) {
      if (who === 'adm') {
        if ($('msgCfgAdmMaxVoiceSec')) $('msgCfgAdmMaxVoiceSec').value = String(sec);
        if ($('msgCfgAdmMaxVoiceSecNum')) $('msgCfgAdmMaxVoiceSecNum').value = String(sec);
      } else {
        if ($('msgCfgMaxVoiceSec')) $('msgCfgMaxVoiceSec').value = String(sec);
        if ($('msgCfgMaxVoiceSecNum')) $('msgCfgMaxVoiceSecNum').value = String(sec);
      }
      Portal.updateMsgCfgReadouts();
    },

    autoFitAudioSizeForDuration: function () {
      var vSec   = Number($('msgCfgMaxVoiceSecNum') ? $('msgCfgMaxVoiceSecNum').value : 180) || 180;
      var admSec = Number($('msgCfgAdmMaxVoiceSecNum') ? $('msgCfgAdmMaxVoiceSecNum').value : 600) || 600;
      var maxDur = Math.max(vSec, admSec);
      if (maxDur >= 900 && $('msgCfgVoiceQuality') && $('msgCfgVoiceQuality').value === 'high') {
        $('msgCfgVoiceQuality').value = 'low';
      }
      var qual = $('msgCfgVoiceQuality') ? $('msgCfgVoiceQuality').value : 'medium';
      var estMb = Portal.computeVoiceEstimatedMb(maxDur, qual);
      var fitMb = Math.min(30, Math.max(1, Math.ceil(estMb * 1.2)));
      if ($('msgCfgMaxAudioMb')) $('msgCfgMaxAudioMb').value = String(fitMb);
      if ($('msgCfgMaxAudioMbNum')) $('msgCfgMaxAudioMbNum').value = String(fitMb);
      Portal.updateMsgCfgReadouts();
      showToast('سقف حجم فایل صوتی به‌طور خودکار روی ' + toFa(fitMb) + ' مگابایت تنظیم شد.', 'ok', 2800);
    },

    resetAdminMsgConfigDefaults: function () {
      state.msgConfig = {
        access_mode: 'all', allowed_user_ids: [], blocked_user_ids: [],
        enabled: true, pause_new_messages: false, pause_notice: '',
        allow_voice_record: true, allow_audio_upload: true, allow_voice: true,
        allow_image: true, allow_student_reply: true, allow_urgent_priority: true,
        require_subject: false, max_voice_sec: 180, admin_max_voice_sec: 600,
        voice_quality: 'medium', max_audio_mb: 5, image_quality_preset: 'medium',
        max_image_kb: 250, max_text_len: 1800, cooldown_minutes: 0,
        max_total_messages: 0, daily_limit: 0, welcome_note: ''
      };
      Portal.populateAdminMsgConfigForm();
      showToast('مقادیر پیش‌فرض قرار گرفت — برای ثبت نهایی دکمه «💾 ذخیره تنظیمات پیام» را بزنید.', 'ok', 3200);
    },

    saveAdminMsgConfig: function () {
      if (!isMasterUser()) return;
      var paused = $('msgCfgPauseNew') ? $('msgCfgPauseNew').checked : false;
      var allowRec = $('msgCfgVoiceRec') ? $('msgCfgVoiceRec').checked : true;
      var allowUpl = $('msgCfgAudioUpl') ? $('msgCfgAudioUpl').checked : true;
      var imgPres  = $('msgCfgImgQuality') ? $('msgCfgImgQuality').value : 'medium';
      var accModeSave = $('msgCfgAccessMode') ? $('msgCfgAccessMode').value : 'all';
      var payload = {
        access_mode:           (accModeSave === 'selective' || accModeSave === 'none') ? accModeSave : 'all',
        allowed_user_ids:      (state.draftMsgAllowedIds || []).slice(),
        blocked_user_ids:      (state.draftMsgBlockedIds || []).slice(),
        enabled:               !paused,
        pause_new_messages:    paused,
        pause_notice:          ($('msgCfgPauseNotice') ? $('msgCfgPauseNotice').value : '').trim(),
        allow_voice_record:    allowRec,
        allow_audio_upload:    allowUpl,
        allow_voice:           allowRec || allowUpl,
        allow_image:           $('msgCfgImage') ? $('msgCfgImage').checked : true,
        allow_student_reply:   $('msgCfgStuReply') ? $('msgCfgStuReply').checked : true,
        allow_urgent_priority: $('msgCfgUrgent') ? $('msgCfgUrgent').checked : true,
        require_subject:       $('msgCfgReqSubj') ? $('msgCfgReqSubj').checked : false,
        max_voice_sec:         Math.min(3600, Math.max(15, Math.round(Number($('msgCfgMaxVoiceSecNum') ? $('msgCfgMaxVoiceSecNum').value : 180) || 180))),
        admin_max_voice_sec:   Math.min(3600, Math.max(30, Math.round(Number($('msgCfgAdmMaxVoiceSecNum') ? $('msgCfgAdmMaxVoiceSecNum').value : 600) || 600))),
        voice_quality:         $('msgCfgVoiceQuality') ? $('msgCfgVoiceQuality').value : 'medium',
        max_audio_mb:          Math.min(30, Math.max(1, Math.round(Number($('msgCfgMaxAudioMbNum') ? $('msgCfgMaxAudioMbNum').value : 5) || 5))),
        image_quality_preset:  imgPres,
        max_image_kb:          imgPres === 'low' ? 150 : (imgPres === 'high' ? 450 : 250),
        max_text_len:          Math.min(10000, Math.max(300, Math.round(Number($('msgCfgMaxTextLenNum') ? $('msgCfgMaxTextLenNum').value : 1800) || 1800))),
        cooldown_minutes:      Math.min(60, Math.max(0, Math.round(Number($('msgCfgCooldownMin') ? $('msgCfgCooldownMin').value : 0) || 0))),
        max_total_messages:    Math.min(200, Math.max(0, Math.round(Number($('msgCfgMaxTotalMsgs') ? $('msgCfgMaxTotalMsgs').value : 0) || 0))),
        daily_limit:           Math.min(50, Math.max(0, Math.round(Number($('msgCfgDailyLimit') ? $('msgCfgDailyLimit').value : 0) || 0))),
        welcome_note:          ($('msgCfgWelcomeNote') ? $('msgCfgWelcomeNote').value : '').trim()
      };
      var btn = $('btnSaveMsgConfig');
      if (btn) btn.disabled = true;
      setInlineStatus('msgCfgInlineStatus', 'loading', 'در حال ذخیره تنظیمات پیشرفته پیام...');
      vaultCall('admin_msg_config_save', { msg_config: payload }).then(function (res) {
        if (btn) btn.disabled = false;
        if (res && res.ok) {
          state.msgConfig = extendObj(state.msgConfig, res.msg_config || payload);
          Portal.populateAdminMsgConfigForm();
          setInlineStatus('msgCfgInlineStatus', 'ok', res.message || 'تنظیمات ذخیره شد.');
          showToast(res.message || 'تنظیمات پیام با موفقیت ذخیره شد.', 'ok', 2800);
        } else {
          var em = (res && res.error) || 'خطا در ذخیره تنظیمات';
          setInlineStatus('msgCfgInlineStatus', 'err', em);
          showAlert('admMsgAlert', em, 'err');
        }
      }).catch(function () {
        if (btn) btn.disabled = false;
        setInlineStatus('msgCfgInlineStatus', 'err', 'خطا در ارتباط با سرور.');
      });
    },

    computeLocalAdminMsgStats: function () {
      var list = state.admMessages || [];
      var st = { total: list.length, unread: 0, read: 0, urgent: 0, important: 0, open: 0, replied: 0, closed: 0, with_audio: 0, with_image: 0, media: 0 };
      for (var i = 0; i < list.length; i++) {
        var m = list[i];
        if (m.unread_by_admin) st.unread++; else st.read++;
        if (m.priority === 'urgent') st.urgent++;
        else if (m.priority === 'important') st.important++;
        if (m.status === 'closed') st.closed++;
        else if (m.status === 'replied') st.replied++;
        else st.open++;
        if (m.has_audio) st.with_audio++;
        if (m.has_image) st.with_image++;
        if (m.has_audio || m.has_image) st.media++;
      }
      return st;
    },

    renderDashboardMessagesHub: function (stats, recentList, storageObj) {
      if ($('dashMsgStorageBadge') && storageObj) {
        var tkb = Number(storageObj.total_kb || 0);
        $('dashMsgStorageBadge').textContent = '💾 ' + (tkb > 0 ? Portal.formatSizeKbFa(tkb) : '۰ KB');
      }
      var s = stats || {};
      if ($('dmStatTotal'))   $('dmStatTotal').textContent   = toFa(s.total || 0);
      if ($('dmStatUnread'))  $('dmStatUnread').textContent  = toFa(s.unread || 0);
      if ($('dmStatRead'))    $('dmStatRead').textContent    = toFa(s.read || 0);
      if ($('dmStatUrgent'))  $('dmStatUrgent').textContent  = toFa(s.urgent || 0);
      if ($('dmStatOpen'))    $('dmStatOpen').textContent    = toFa(s.open || 0);
      if ($('dmStatReplied')) $('dmStatReplied').textContent = toFa(s.replied || 0);

      var bdg = $('dashMsgUnreadBadge');
      if (bdg) {
        var u = Number(s.unread || 0);
        bdg.textContent = toFa(u) + ' خوانده‌نشده';
        bdg.className = u > 0 ? 'pill pill-rose' : 'pill pill-green';
      }

      var box = $('dashMsgRecentList');
      if (!box) return;
      var list = Array.isArray(recentList) ? recentList : [];
      if (!list.length) {
        box.innerHTML = '<div style="font-size:0.85em;color:var(--muted);padding:8px 4px">هنوز پیامی از طرف کاربران ثبت نشده است.</div>';
        return;
      }
      var html = '';
      for (var i = 0; i < list.length; i++) {
        var m = list[i];
        html +=
          '<div class="dash-msg-recent-row' + (m.unread_by_admin ? ' is-unread' : '') + (m.priority === 'urgent' ? ' is-urgent' : '') + '" onclick="Portal.openMsgThread(\'' + escHtml(m.id) + '\')">' +
            '<div style="min-width:0;flex:1">' +
              '<div style="font-size:0.88em;font-weight:900;color:var(--text);display:flex;align-items:center;gap:5px;flex-wrap:wrap">' +
                '<span>👤 ' + escHtml(replaceStudentTerms(m.student_name || m.student_nid)) + '</span>' +
                (m.unread_by_admin ? '<span class="pill pill-rose" style="font-size:0.78em">جدید</span>' : '') +
                (m.priority === 'urgent' ? '<span class="pill pill-rose" style="font-size:0.78em">🔴 فوری</span>' : '') +
                (m.has_audio ? '<span class="pill pill-amber" style="font-size:0.78em">🎙️</span>' : '') +
                (m.has_image ? '<span class="pill pill-green" style="font-size:0.78em">🖼️</span>' : '') +
              '</div>' +
              '<div style="font-size:0.82em;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px">' +
                escHtml((m.subject ? (m.subject + ' — ') : '') + (m.text_preview || '')) +
              '</div>' +
            '</div>' +
            '<div style="display:flex;flex-direction:column;align-items:flex-end;gap:3px;flex-shrink:0">' +
              Portal.msgStatusPill(m.status) +
              '<span style="font-size:0.72em;color:var(--muted)">' + escHtml(m.updated_at || m.created_at || '') + '</span>' +
            '</div>' +
          '</div>';
      }
      box.innerHTML = html;
    },

    openAdminMessagesWithFilter: function (quickStat) {
      state.activeMsgQuickStat = quickStat || 'all';
      Portal.showAdminTab('messages');
      Portal.applyMsgQuickStatFilter(state.activeMsgQuickStat);
    },

    updateAdminMsgStatsCards: function (serverStats) {
      var loc = Portal.computeLocalAdminMsgStats();
      var s = serverStats ? extendObj(loc, serverStats) : loc;
      s.media = loc.media;
      state.admMsgStats = s;

      if ($('admMsgUnreadPill')) $('admMsgUnreadPill').textContent = toFa(s.unread || 0) + ' خوانده‌نشده از ' + toFa(s.total || 0);
      if ($('msStatTotal'))   $('msStatTotal').textContent   = toFa(s.total || 0);
      if ($('msStatUnread'))  $('msStatUnread').textContent  = toFa(s.unread || 0);
      if ($('msStatRead'))    $('msStatRead').textContent    = toFa(s.read || 0);
      if ($('msStatUrgent'))  $('msStatUrgent').textContent  = toFa(s.urgent || 0);
      if ($('msStatOpen'))    $('msStatOpen').textContent    = toFa(s.open || 0);
      if ($('msStatReplied')) $('msStatReplied').textContent = toFa(s.replied || 0);
      if ($('msStatClosed'))  $('msStatClosed').textContent  = toFa(s.closed || 0);
      if ($('msStatMedia'))   $('msStatMedia').textContent   = toFa(s.media || 0);
    },

    syncAdminMsgSchoolOptions: function () {
      var sel = $('admMsgFilterSchool');
      if (!sel) return;
      var prev = sel.value;
      var scMap = {};
      var schools = [];
      for (var i = 0; i < state.admMessages.length; i++) {
        var sc = String(state.admMessages[i].school_name || '').trim();
        if (sc && !scMap[sc]) { scMap[sc] = true; schools.push(sc); }
      }
      schools.sort();
      var html = '<option value="">🏫 همه مدارس</option>';
      for (var j = 0; j < schools.length; j++) {
        html += '<option value="' + escHtml(schools[j]) + '">🏫 ' + escHtml(schools[j]) + '</option>';
      }
      sel.innerHTML = html;
      sel.value = prev;
      if (sel.selectedIndex === -1) sel.selectedIndex = 0;
    },

    syncMsgQuickStatHighlight: function (statKey) {
      state.activeMsgQuickStat = statKey || 'all';
      var cards = document.querySelectorAll('#admMsgStatsGrid .msg-stat-card');
      for (var i = 0; i < cards.length; i++) {
        cards[i].classList.toggle('active', cards[i].getAttribute('data-mstat') === state.activeMsgQuickStat);
      }
    },

    applyMsgQuickStatFilter: function (statKey) {
      if ($('admMsgFilterStatus')) $('admMsgFilterStatus').value = '';
      if ($('admMsgFilterPrio'))   $('admMsgFilterPrio').value   = '';
      if ($('admMsgFilterMedia'))  $('admMsgFilterMedia').value  = '';

      if (statKey === 'unread' || statKey === 'read' || statKey === 'open' || statKey === 'replied' || statKey === 'closed') {
        if ($('admMsgFilterStatus')) $('admMsgFilterStatus').value = statKey;
      } else if (statKey === 'urgent') {
        if ($('admMsgFilterPrio')) $('admMsgFilterPrio').value = 'urgent';
      } else if (statKey === 'media') {
        if ($('admMsgFilterMedia')) $('admMsgFilterMedia').value = 'media';
      }
      Portal.syncMsgQuickStatHighlight(statKey || 'all');
      Portal.renderAdminMessagesList();
    },

    onMsgFilterDropdownChange: function () {
      var stF = $('admMsgFilterStatus') ? $('admMsgFilterStatus').value : '';
      var prF = $('admMsgFilterPrio') ? $('admMsgFilterPrio').value : '';
      var mdF = $('admMsgFilterMedia') ? $('admMsgFilterMedia').value : '';
      var k = 'all';
      if (stF) k = stF;
      else if (prF === 'urgent') k = 'urgent';
      else if (mdF === 'media' || mdF === 'audio' || mdF === 'image') k = 'media';
      Portal.syncMsgQuickStatHighlight(k);
      Portal.renderAdminMessagesList();
    },

    resetAdminMsgFilters: function () {
      if ($('admMsgSearch'))       $('admMsgSearch').value = '';
      if ($('admMsgFilterStatus')) $('admMsgFilterStatus').value = '';
      if ($('admMsgFilterCat'))    $('admMsgFilterCat').value = '';
      if ($('admMsgFilterPrio'))   $('admMsgFilterPrio').value = '';
      if ($('admMsgFilterSchool')) $('admMsgFilterSchool').value = '';
      if ($('admMsgFilterMedia'))  $('admMsgFilterMedia').value = '';
      if ($('admMsgSort'))         $('admMsgSort').value = 'newest';
      Portal.syncMsgQuickStatHighlight('all');
      Portal.renderAdminMessagesList();
    },

    getFilteredAdminMessages: function () {
      var q    = ($('admMsgSearch') ? $('admMsgSearch').value : '').trim().toLowerCase();
      var stF  = $('admMsgFilterStatus') ? $('admMsgFilterStatus').value : '';
      var catF = $('admMsgFilterCat') ? $('admMsgFilterCat').value : '';
      var prF  = $('admMsgFilterPrio') ? $('admMsgFilterPrio').value : '';
      var scF  = $('admMsgFilterSchool') ? $('admMsgFilterSchool').value : '';
      var mdF  = $('admMsgFilterMedia') ? $('admMsgFilterMedia').value : '';
      var sortBy = $('admMsgSort') ? $('admMsgSort').value : 'newest';

      var rows = (state.admMessages || []).filter(function (m) {
        if (stF === 'unread' && !m.unread_by_admin) return false;
        if (stF === 'read' && m.unread_by_admin) return false;
        if (stF && stF !== 'unread' && stF !== 'read' && m.status !== stF) return false;
        if (catF && m.category !== catF) return false;
        if (prF && m.priority !== prF) return false;
        if (scF && String(m.school_name || '').trim() !== scF) return false;
        if (mdF === 'media' && !m.has_audio && !m.has_image) return false;
        if (mdF === 'audio' && !m.has_audio) return false;
        if (mdF === 'image' && !m.has_image) return false;
        if (mdF === 'text_only' && (m.has_audio || m.has_image)) return false;
        if (q) {
          var hay = ((m.student_name || '') + ' ' + (m.student_nid || '') + ' ' + (m.school_name || '') + ' ' + (m.subject || '') + ' ' + (m.text_preview || '') + ' ' + (m.section_label || '')).toLowerCase();
          if (hay.indexOf(q) === -1 && hay.indexOf(toEn(q)) === -1) return false;
        }
        return true;
      });

      if (sortBy === 'oldest') {
        rows = rows.slice().reverse();
      } else if (sortBy === 'unread_first') {
        rows = rows.slice().sort(function (a, b) {
          return (b.unread_by_admin ? 1 : 0) - (a.unread_by_admin ? 1 : 0);
        });
      } else if (sortBy === 'urgent_first') {
        var pw = { urgent: 3, important: 2, normal: 1 };
        rows = rows.slice().sort(function (a, b) {
          return (pw[b.priority] || 1) - (pw[a.priority] || 1);
        });
      }
      return rows;
    },

    renderAdminMessagesList: function () {
      var box = $('admMsgListBox');
      if (!box) return;
      var rows = Portal.getFilteredAdminMessages();

      if ($('admMsgCountInfo')) {
        $('admMsgCountInfo').textContent = 'نمایش ' + toFa(rows.length) + ' از ' + toFa(state.admMessages.length) + ' پیام';
      }

      if (!rows.length) {
        box.innerHTML = '<div style="text-align:center;color:var(--muted);padding:22px;font-size:0.9em">پیامی با این فیلتر یافت نشد.</div>';
        return;
      }

      var html = '';
      for (var i = 0; i < rows.length; i++) {
        var m = rows[i];
        html +=
          '<div class="msg-card' + (m.unread_by_admin ? ' is-unread' : '') + (m.priority === 'urgent' ? ' is-urgent' : '') + '" onclick="Portal.openMsgThread(\'' + escHtml(m.id) + '\')">' +
            '<div class="msg-card-top">' +
              '<div class="msg-card-title">' +
                '<span>👤 ' + escHtml(replaceStudentTerms(m.student_name || m.student_nid)) + '</span>' +
                '<code dir="ltr" style="font-size:0.84em">' + escHtml(toFa(m.student_nid || '')) + '</code>' +
                (m.unread_by_admin ? '<span class="pill pill-rose">🔔 خوانده‌نشده</span>' : '<span class="pill" style="background:var(--surface-2);color:var(--muted)">👁️ خوانده‌شده</span>') +
                (m.master_only ? '<span class="pill pill-purple">🔒 فقط مدیر ارشد</span>' : '') +
              '</div>' +
              '<div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap">' +
                Portal.msgStatusPill(m.status) +
                '<button type="button" class="btn btn-soft btn-sm" style="padding:2px 7px;min-height:26px;font-size:0.78em" onclick="event.stopPropagation();Portal.toggleSingleMsgRead(\'' + escHtml(m.id) + '\')" title="تغییر وضعیت خوانده‌شده / خوانده‌نشده">' + (m.unread_by_admin ? '✓ خواندم' : '📩 خوانده‌نشده') + '</button>' +
              '</div>' +
            '</div>' +
            (m.subject ? ('<div style="font-weight:800;font-size:0.9em;color:var(--text)">' + escHtml(m.subject) + '</div>') : '') +
            '<div class="msg-card-preview">' + escHtml(m.text_preview || '—') + '</div>' +
            '<div class="msg-card-meta">' +
              '<div class="msg-badges-row">' +
                '<span class="pill pill-indigo">' + escHtml(Portal.msgCatLabel(m.category)) + '</span>' +
                '<span class="pill" style="background:var(--surface-2);color:var(--text-2)">' + escHtml(m.section_label || 'کلی') + '</span>' +
                (m.school_name ? ('<span class="pill pill-green">🏫 ' + escHtml(m.school_name) + '</span>') : '') +
                Portal.msgPrioPill(m.priority) +
                (m.has_audio ? '<span class="pill pill-amber">🎙️ صدا</span>' : '') +
                (m.has_image ? '<span class="pill pill-green">🖼️ عکس</span>' : '') +
                (m.reply_count ? ('<span class="pill" style="background:var(--surface-2);color:var(--text-2)">💬 ' + toFa(m.reply_count) + ' پاسخ</span>') : '') +
              '</div>' +
              '<span>' + escHtml(m.updated_at || m.created_at || '') + '</span>' +
            '</div>' +
          '</div>';
      }
      box.innerHTML = html;
    },

    markAllAdminMessagesRead: function () {
      if (!hasAdmPerm('tab_messages')) return;
      vaultCall('admin_msg_action', { sub_action: 'mark_all_read' }).then(function (res) {
        if (!res || !res.ok) { showAlert('admMsgAlert', (res && res.error) || 'خطا', 'err'); return; }
        showToast(res.message || 'همه پیام‌ها خوانده شدند.', 'ok', 2800);
        Portal.loadAdminMessages();
      });
    },

    formatBytesFa: function (bytes) {
      var b = Math.max(0, Number(bytes || 0));
      if (b === 0) return '۰ KB';
      if (b < 1024) return toFa(b) + ' B';
      var kb = b / 1024;
      if (kb >= 1024) return toFa((Math.round((kb / 1024) * 100) / 100).toFixed(2)) + ' MB';
      return toFa((Math.round(kb * 10) / 10).toFixed(1)) + ' KB';
    },

    renderAdminMsgStorage: function (serverStorage) {
      var st = serverStorage;
      if (!st) {
        var list = state.admMessages || [];
        var ab = 0, ib = 0, tb = 0, ac = 0, ic = 0;
        for (var i = 0; i < list.length; i++) {
          ab += Number(list[i].audio_bytes || 0);
          ib += Number(list[i].image_bytes || 0);
          tb += Number(list[i].text_bytes || 0);
          if (list[i].has_audio || Number(list[i].audio_bytes || 0) > 0) ac++;
          if (list[i].has_image || Number(list[i].image_bytes || 0) > 0) ic++;
        }
        st = { total_bytes: ab + ib + tb, audio_bytes: ab, image_bytes: ib, text_bytes: tb, audio_count: ac, image_count: ic, total_messages: list.length };
      }
      state.admMsgStorage = st;
      var tot = Math.max(0, Number(st.total_bytes || 0));
      var aud = Math.max(0, Number(st.audio_bytes || 0));
      var img = Math.max(0, Number(st.image_bytes || 0));
      var txt = Math.max(0, Number(st.text_bytes || 0));

      var pAud = tot > 0 ? Math.round((aud / tot) * 1000) / 10 : 0;
      var pImg = tot > 0 ? Math.round((img / tot) * 1000) / 10 : 0;
      var pTxt = tot > 0 ? Math.max(0, Math.round((100 - pAud - pImg) * 10) / 10) : 0;
      var pMedia = tot > 0 ? Math.round(((aud + img) / tot) * 100) : 0;

      if ($('msgStorTotalPill')) $('msgStorTotalPill').textContent = '💾 ' + Portal.formatBytesFa(tot);
      if ($('msStorTotal'))      $('msStorTotal').textContent      = Portal.formatBytesFa(tot);
      if ($('msStorTotalCnt'))   $('msStorTotalCnt').textContent   = toFa(st.total_messages || 0) + ' پیام کل';
      if ($('msStorAudio'))      $('msStorAudio').textContent      = Portal.formatBytesFa(aud);
      if ($('msStorAudioCnt'))   $('msStorAudioCnt').textContent   = toFa(st.audio_count || 0) + ' پیام صوتی';
      if ($('msStorImage'))      $('msStorImage').textContent      = Portal.formatBytesFa(img);
      if ($('msStorImageCnt'))   $('msStorImageCnt').textContent   = toFa(st.image_count || 0) + ' پیام تصویری';
      if ($('msStorText'))       $('msStorText').textContent       = Portal.formatBytesFa(txt);
      if ($('msStorMediaPct'))   $('msStorMediaPct').textContent   = 'سهم ویس/عکس: ' + toFa(pMedia) + '٪';

      if ($('msStorBarAudio')) $('msStorBarAudio').style.width = pAud + '%';
      if ($('msStorBarImage')) $('msStorBarImage').style.width = pImg + '%';
      if ($('msStorBarText'))  $('msStorBarText').style.width  = pTxt + '%';
      if ($('msStorPctAudio')) $('msStorPctAudio').textContent = toFa(pAud) + '٪';
      if ($('msStorPctImage')) $('msStorPctImage').textContent = toFa(pImg) + '٪';
      if ($('msStorPctText'))  $('msStorPctText').textContent  = toFa(pTxt) + '٪';
    },

    toggleMsgCleanupCal: function (ev) {
      if (ev && ev.stopPropagation) ev.stopPropagation();
      var pop = $('msgCleanupCalPop');
      if (!pop) return;
      if (!pop.classList.contains('hidden')) { pop.classList.add('hidden'); return; }
      var parsed = parseJalaliStr($('msgCleanupDate') ? $('msgCleanupDate').value : '');
      if (parsed) {
        state.msgCleanupCalYear = parsed.y;
        state.msgCleanupCalMonth = parsed.m;
      } else {
        var nowJ = gregorianToJalaliJs(new Date().getFullYear(), new Date().getMonth() + 1, new Date().getDate());
        state.msgCleanupCalYear = nowJ.y;
        state.msgCleanupCalMonth = nowJ.m;
      }
      renderMsgCleanupCalBody();
      pop.classList.remove('hidden');
      setTimeout(function () { if (pop.scrollIntoView) { try { pop.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {} } }, 30);
    },

    closeMsgCleanupCal: function () {
      var pop = $('msgCleanupCalPop');
      if (pop) pop.classList.add('hidden');
    },

    setMsgCleanupCalMonth: function (m) {
      state.msgCleanupCalMonth = Math.min(12, Math.max(1, Number(m || 1)));
      renderMsgCleanupCalBody();
    },

    setMsgCleanupCalYear: function (y) {
      state.msgCleanupCalYear = Math.min(1410, Math.max(1400, Number(y || 1405)));
      renderMsgCleanupCalBody();
    },

    stepMsgCleanupCalMonth: function (delta) {
      var m = (state.msgCleanupCalMonth || 1) + Number(delta || 0);
      var y = state.msgCleanupCalYear || 1405;
      if (m < 1) { m = 12; y--; }
      else if (m > 12) { m = 1; y++; }
      if (y < 1400) y = 1400;
      if (y > 1410) y = 1410;
      state.msgCleanupCalYear = y;
      state.msgCleanupCalMonth = m;
      renderMsgCleanupCalBody();
    },

    pickMsgCleanupDate: function (y, m, d) {
      var pad2 = function (n) { return n < 10 ? ('0' + n) : String(n); };
      if ($('msgCleanupDate')) $('msgCleanupDate').value = toFa(String(y) + '/' + pad2(m) + '/' + pad2(d));
      Portal.closeMsgCleanupCal();
      Portal.clearMsgCleanupPreview();
      Portal.previewAdminMsgCleanup();
    },

    setMsgCleanupDaysPreset: function (days) {
      if ($('msgCleanupDate')) $('msgCleanupDate').value = jalaliDateDaysAgo(days);
      Portal.closeMsgCleanupCal();
      Portal.clearMsgCleanupPreview();
      Portal.previewAdminMsgCleanup();
    },

    clearMsgCleanupPreview: function () {
      state.lastMsgCleanupPreview = null;
      if ($('msgCleanupPreviewBox')) $('msgCleanupPreviewBox').classList.add('hidden');
    },

    collectMsgCleanupPayload: function (isDryRun) {
      return {
        before_date:      toEn(($('msgCleanupDate') ? $('msgCleanupDate').value : '').trim()),
        cleanup_mode:     $('msgCleanupMode') ? $('msgCleanupMode').value : 'strip_media_only',
        status_filter:    $('msgCleanupStatus') ? $('msgCleanupStatus').value : 'all',
        media_filter:     $('msgCleanupMedia') ? $('msgCleanupMedia').value : 'all',
        keep_master_only: $('msgCleanupKeepMaster') ? $('msgCleanupKeepMaster').checked : true,
        dry_run:          !!isDryRun
      };
    },

    previewAdminMsgCleanup: function () {
      if (!hasAdmPerm('msg_delete')) return;
      var payload = Portal.collectMsgCleanupPayload(true);
      if (!payload.before_date) {
        setInlineStatus('msgCleanupInlineStatus', 'err', 'ابتدا تاریخ شمسی مورد نظر را انتخاب کنید.');
        return;
      }
      var btn = $('btnPreviewMsgCleanup');
      if (btn) btn.disabled = true;
      setInlineStatus('msgCleanupInlineStatus', 'loading', 'در حال محاسبه پیام‌های مشمول و حجم آزادشونده...');

      vaultCall('admin_msg_bulk_cleanup', payload).then(function (res) {
        if (btn) btn.disabled = false;
        if (!res || !res.ok) {
          setInlineStatus('msgCleanupInlineStatus', 'err', (res && res.error) || 'خطا در پیش‌نمایش پاک‌سازی');
          return;
        }
        state.lastMsgCleanupPreview = res;
        var box = $('msgCleanupPreviewBox');
        if (box) {
          var cnt = Number(res.matched_count || 0);
          var freedStr = Portal.formatBytesFa(res.freed_bytes || 0);
          var modeTxt = res.cleanup_mode === 'strip_media_only'
            ? 'حذف فقط ویس و عکس (متن گفتگوها حفظ می‌شود)'
            : 'حذف کامل پیام‌ها و پاسخ‌ها';
          box.classList.toggle('has-matches', cnt > 0);
          if (cnt === 0) {
            box.innerHTML = '✅ هیچ پیامی قدیمی‌تر از <b>' + escHtml(res.before_date) + '</b> با این فیلترها یافت نشد.';
          } else {
            box.innerHTML =
              '⚠️ <b>نتیجه پیش‌نمایش پاک‌سازی:</b> <b>' + toFa(cnt) + ' پیام</b> قدیمی‌تر از تاریخ <b>' + escHtml(res.before_date) + '</b> شناسایی شد.<br>' +
              '• نوع عملیات: <b>' + escHtml(modeTxt) + '</b><br>' +
              '• فضای قابل آزادسازی: <b dir="ltr">' + escHtml(freedStr) + '</b> (🎙️ صوتی: <b dir="ltr">' + escHtml(Portal.formatBytesFa(res.freed_audio_bytes || 0)) + '</b> • 🖼️ تصویری: <b dir="ltr">' + escHtml(Portal.formatBytesFa(res.freed_image_bytes || 0)) + '</b>)';
          }
          box.classList.remove('hidden');
        }
        setInlineStatus('msgCleanupInlineStatus', 'ok', 'پیش‌نمایش آماده است.');
      }).catch(function () {
        if (btn) btn.disabled = false;
        setInlineStatus('msgCleanupInlineStatus', 'err', 'خطا در ارتباط با سرور.');
      });
    },

    executeAdminMsgCleanup: function () {
      if (!hasAdmPerm('msg_delete')) return;
      var payload = Portal.collectMsgCleanupPayload(false);
      if (!payload.before_date) {
        setInlineStatus('msgCleanupInlineStatus', 'err', 'ابتدا تاریخ شمسی مورد نظر را انتخاب کنید.');
        return;
      }
      var modeWarn = payload.cleanup_mode === 'strip_media_only'
        ? 'فایل‌های صوتی و تصویری پیام‌های قدیمی‌تر از «' + toFa(payload.before_date) + '» پاک می‌شوند (متن پیام‌ها و پاسخ‌ها حفظ خواهد شد).'
        : 'تمامی پیام‌ها و پاسخ‌های قدیمی‌تر از «' + toFa(payload.before_date) + '» برای همیشه حذف می‌شوند و قابل بازگشت نیستند!';
      var prevNote = (state.lastMsgCleanupPreview && state.lastMsgCleanupPreview.matched_count > 0)
        ? ('<br>تعداد مشمول: <b>' + toFa(state.lastMsgCleanupPreview.matched_count) + ' پیام</b> • فضای آزادشونده: <b>' + escHtml(Portal.formatBytesFa(state.lastMsgCleanupPreview.freed_bytes || 0)) + '</b>')
        : '';
      Portal.openConfirmModal({
        tone: 'danger',
        icon: '🧹',
        title: 'تأیید پاک‌سازی گروهی پیام‌ها',
        descHtml: escHtml(modeWarn) + prevNote,
        confirmText: '🧹 تأیید و اجرای پاک‌سازی',
        btnClass: 'btn-rose',
        onConfirm: function (done) {
          var btn = $('btnExecMsgCleanup');
          if (btn) btn.disabled = true;
          vaultCall('admin_msg_bulk_cleanup', payload).then(function (res) {
            if (btn) btn.disabled = false;
            if (!res || !res.ok) {
              var em = (res && res.error) || 'خطا در اجرای پاک‌سازی گروهی';
              setInlineStatus('msgCleanupInlineStatus', 'err', em);
              done(false, em);
              return;
            }
            done(true);
            Portal.clearMsgCleanupPreview();
            setInlineStatus('msgCleanupInlineStatus', 'ok', res.message || 'پاک‌سازی انجام شد.');
            showAlert('admMsgAlert', res.message || 'پاک‌سازی گروهی با موفقیت انجام شد.', 'ok');
            Portal.loadAdminMessages();
            Portal.loadAdminOverview();
          }).catch(function () {
            if (btn) btn.disabled = false;
            done(false, 'خطا در ارتباط با سرور.');
          });
        }
      });
    },


    toggleSingleMsgRead: function (msgId) {
      if (!msgId || !hasAdmPerm('tab_messages')) return;
      vaultCall('admin_msg_action', { msg_id: msgId, sub_action: 'toggle_read' }).then(function (res) {
        if (!res || !res.ok) { showToast((res && res.error) || 'خطا', 'err', 2600); return; }
        showToast(res.message || 'بروزرسانی شد.', 'ok', 2200);
        Portal.loadAdminMessages();
      });
    },

    toggleMsgThreadRead: function () {
      var t = state.activeMsgThread;
      if (!t || !hasAdmPerm('tab_messages')) return;
      vaultCall('admin_msg_action', { msg_id: t.id, sub_action: 'toggle_read' }).then(function (res) {
        if (!res || !res.ok) { showAlert('msgThreadAlert', (res && res.error) || 'خطا', 'err'); return; }
        showToast(res.message || 'بروزرسانی شد.', 'ok', 2400);
        Portal.loadAdminMessages();
      });
    },

    previewMsgSenderStudent: function () {
      var t = state.activeMsgThread;
      if (!t || !t.student_uid || !hasAdmPerm('dash_student_preview')) return;
      var stu = findStudent(t.student_uid);
      if (!stu) {
        showToast('در حال بارگذاری فهرست کاربران...', 'ok', 2000);
        Portal.loadAdminStudents(true);
        setTimeout(function () {
          var s2 = findStudent(t.student_uid);
          if (s2) { Portal.closeMsgThreadModal(); Portal.previewSpecificStudent(s2.id); }
          else showToast('پرونده این کاربر در فهرست فعلی یافت نشد (ممکن است پیام پیش‌نمایش باشد).', 'warn', 3200);
        }, 750);
        return;
      }
      Portal.closeMsgThreadModal();
      Portal.previewSpecificStudent(stu.id);
    },

    exportMessages: function (format) {
      var rows = Portal.getFilteredAdminMessages();
      if (!rows.length) { showAlert('admMsgAlert', 'هیچ پیامی برای خروجی گرفتن وجود ندارد.', 'warn'); return; }
      var appName = (state.appearance && state.appearance.app_name) || 'سامانه جامع';
      var title = 'گزارش پیام‌ها و گزارش‌های کاربران';
      var stMap = { open: 'در انتظار پاسخ', replied: 'پاسخ داده‌شده', closed: 'حل‌شده و بسته' };
      var prMap = { urgent: 'فوری', important: 'مهم', normal: 'عادی' };

      var trs = '';
      for (var i = 0; i < rows.length; i++) {
        var m = rows[i];
        var bg = (i % 2 === 1) ? '#f8fafc' : '#ffffff';
        trs += '<tr style="background:' + bg + '">' +
          '<td style="text-align:center;font-weight:bold">' + toFa(i + 1) + '</td>' +
          '<td style="font-weight:bold">' + escHtml(m.student_name || '—') + '</td>' +
          '<td style="text-align:center;mso-number-format:\'\\@\'">' + escHtml(toFa(m.student_nid || '—')) + '</td>' +
          '<td>' + escHtml(m.school_name || '—') + '</td>' +
          '<td>' + escHtml(Portal.msgCatLabel(m.category)) + '</td>' +
          '<td>' + escHtml(m.section_label || 'کلی') + '</td>' +
          '<td style="text-align:center">' + escHtml(prMap[m.priority] || 'عادی') + '</td>' +
          '<td style="text-align:center">' + (m.unread_by_admin ? 'خوانده‌نشده' : 'خوانده‌شده') + '</td>' +
          '<td style="text-align:center">' + escHtml(stMap[m.status] || 'باز') + '</td>' +
          '<td>' + escHtml((m.subject ? (m.subject + ' — ') : '') + (m.text_preview || '—')) + '</td>' +
          '<td style="text-align:center">' + escHtml([m.has_audio ? 'ویس' : '', m.has_image ? 'عکس' : ''].filter(Boolean).join(' + ') || 'متنی') + '</td>' +
          '<td style="text-align:center">' + toFa(m.reply_count || 0) + '</td>' +
          '<td style="text-align:center;mso-number-format:\'\\@\'">' + escHtml(m.updated_at || m.created_at || '') + '</td>' +
        '</tr>';
      }

      var docHtml = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns:w="urn:schemas-microsoft-com:office:word" lang="fa" dir="rtl"><head><meta charset="UTF-8">' +
        '<!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>پیام‌های کاربران</x:Name><x:WorksheetOptions><x:DisplayRightToLeft/><x:FreezePanes/><x:FrozenNoSplit/><x:SplitHorizontal>3</x:SplitHorizontal><x:TopRowBottomPane>3</x:TopRowBottomPane></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]-->' +
        '<title>' + escHtml(title) + '</title>' +
        '<style>@page{size:A4 landscape;margin:10mm}html,body{color-scheme:light!important;background:#fff!important;color:#0f172a!important;direction:rtl;font-family:"B Nazanin","Vazirmatn",Tahoma,sans-serif;mso-font-charset:178;margin:0;padding:10px}table{border-collapse:collapse;width:100%}th,td{border:1px solid #94a3b8;padding:6px 7px;text-align:right;font-size:11pt;vertical-align:middle}th{background:#1e1b4b;color:#fff;font-weight:bold;text-align:center}.meta{background:#eef2ff;color:#312e81;font-weight:bold;text-align:center}</style></head><body>' +
        '<table><thead>' +
          '<tr><th colspan="13" style="font-size:14pt">' + escHtml(title + ' — ' + appName) + '</th></tr>' +
          '<tr><th colspan="13" class="meta">تعداد پیام‌ها: ' + toFa(rows.length) + ' | تاریخ تهیه گزارش: ' + escHtml(state.todayIran || '') + '</th></tr>' +
          '<tr><th>ردیف</th><th>کاربر</th><th>کد ملی</th><th>مدرسه</th><th>موضوع</th><th>بخش مرتبط</th><th>فوریت</th><th>خوانش</th><th>وضعیت</th><th>خلاصه پیام</th><th>پیوست</th><th>پاسخ‌ها</th><th>آخرین زمان</th></tr>' +
        '</thead><tbody>' + trs + '</tbody></table></body></html>';

      if (format === 'excel') {
        downloadFile('Messages_Report.xls', docHtml, 'application/vnd.ms-excel;charset=utf-8');
        showAlert('admMsgAlert', '✓ فایل Excel (.xls) گزارش پیام‌ها دانلود شد.', 'ok');
      } else if (format === 'word') {
        downloadFile('Messages_Report.doc', docHtml, 'application/msword;charset=utf-8');
        showAlert('admMsgAlert', '✓ فایل Word (.doc) گزارش پیام‌ها دانلود شد.', 'ok');
      } else {
        openInAppPrintPreview(docHtml, 'Print / PDF — ' + title, 'Messages_Report.doc');
      }
    },

    openMsgThread: function (msgId) {
      if (!msgId || !state.user) return;
      showAlert('msgThreadAlert', '');
      setInlineStatus('msgReplyInlineStatus', '', '');
      Portal.clearMsgAttachment('rep', 'audio');
      Portal.clearMsgAttachment('rep', 'image');
      if ($('msgReplyText')) $('msgReplyText').value = '';
      if ($('msgThreadBody')) $('msgThreadBody').innerHTML = '<div style="text-align:center;color:var(--muted);padding:20px">در حال بارگذاری متن، صدا و تصویر...</div>';
      $('msgThreadModal').classList.remove('hidden');

      var isAdm = state.user.role === 'admin' && !state.adminStudentPreview;
      var gp = { msg_id: msgId };
      if (!isAdm && isSpecificStudentPreview()) gp.preview_student_id = state.previewStudentId;
      vaultCall(isAdm ? 'admin_msg_get' : 'student_msg_get', gp).then(function (res) {
        if (!res || !res.ok || !res.thread) {
          showAlert('msgThreadAlert', (res && res.error) || 'خطا در بارگذاری پیام', 'err');
          if ($('msgThreadBody')) $('msgThreadBody').innerHTML = '';
          return;
        }
        state.activeMsgThread = res.thread;
        Portal.renderMsgThreadModal();
        // Refresh list & unread badge in background
        if (isAdm) Portal.loadAdminMessages();
        else Portal.loadStudentMessages();
      }).catch(function () {
        showAlert('msgThreadAlert', 'خطا در ارتباط با سرور.', 'err');
      });
    },

    closeMsgThreadModal: function () {
      if (window.SMMsgMedia && window.SMMsgMedia.isRecording() && state.activeRecScope === 'rep') {
        window.SMMsgMedia.cancelRecording();
        Portal.resetRecHudUi('rep');
      }
      Portal.clearMsgAttachment('rep', 'audio');
      Portal.clearMsgAttachment('rep', 'image');
      $('msgThreadModal').classList.add('hidden');
      state.activeMsgThread = null;
    },

    renderMsgThreadModal: function () {
      var t = state.activeMsgThread;
      if (!t || !state.user) return;
      var isAdm = state.user.role === 'admin' && !state.adminStudentPreview;

      $('msgThreadTitle').textContent = '💬 ' + (t.subject || Portal.msgCatLabel(t.category));
      var metaParts = [];
      if (isAdm) {
        metaParts.push('<b>فرستنده:</b> ' + escHtml(replaceStudentTerms(t.student_name || t.student_nid)) + ' (<code dir="ltr">' + escHtml(toFa(t.student_nid || '')) + '</code>)');
        if (t.school_name || t.grade || t.major) {
          metaParts.push('<b>مدرسه / پایه:</b> ' + escHtml([t.school_name, t.grade, t.major].filter(Boolean).join(' • ')));
        }
      }
      metaParts.push('<b>موضوع و بخش:</b> ' + escHtml(Portal.msgCatLabel(t.category) + ' ← ' + (t.section_label || 'کلی')));
      metaParts.push('<b>وضعیت:</b> ' + Portal.msgStatusPill(t.status) + ' ' + Portal.msgPrioPill(t.priority) + (t.master_only ? ' <span class="pill pill-purple">🔒 محرمانه (فقط مدیر ارشد)</span>' : ''));
      $('msgThreadMeta').innerHTML = metaParts.join('<br>');

      // Admin/Master tools bar
      var toolsBar = $('msgThreadAdminTools');
      if (toolsBar) {
        toolsBar.classList.toggle('hidden', !isAdm);
        if (isAdm) {
          var mBtn = $('btnMsgToggleMasterOnly');
          if (mBtn) {
            mBtn.classList.toggle('hidden', !isMasterUser());
            mBtn.textContent = t.master_only ? '🔓 لغو محرمانه (باز برای مدیران مجاز)' : '🔒 محرمانه (فقط مدیر ارشد)';
          }
          if ($('btnMsgMarkClosed')) $('btnMsgMarkClosed').classList.toggle('hidden', t.status === 'closed' || !hasAdmPerm('msg_reply'));
          if ($('btnMsgMarkOpen'))   $('btnMsgMarkOpen').classList.toggle('hidden', t.status !== 'closed' || !hasAdmPerm('msg_reply'));
          if ($('btnMsgDeleteThread')) $('btnMsgDeleteThread').classList.toggle('hidden', !hasAdmPerm('msg_delete'));
          if ($('btnMsgPreviewStudent')) {
            var isRealStuMsg = Boolean(t.student_uid && String(t.student_nid || '').indexOf('پیش‌نمایش-') !== 0);
            $('btnMsgPreviewStudent').classList.toggle('hidden', !isRealStuMsg || !hasAdmPerm('dash_student_preview'));
          }
        }
      }

      // Render Bubbles: Original Message + Replies
      var renderBubble = function (role, senderLabel, timeStr, text, audioUrl, imgUrl) {
        var bCls = role === 'admin' ? 'from-admin' : 'from-student';
        var h = '<div class="msg-bubble ' + bCls + '">' +
          '<div class="msg-bubble-hdr"><span>' + escHtml(senderLabel) + '</span><span>' + escHtml(timeStr || '') + '</span></div>';
        if (text) h += '<div class="msg-bubble-text">' + escHtml(text) + '</div>';
        if (audioUrl && /^data:audio\//i.test(audioUrl)) {
          h += '<audio class="msg-bubble-audio" controls preload="metadata" src="' + escHtml(audioUrl) + '"></audio>';
        }
        if (imgUrl && /^data:image\//i.test(imgUrl)) {
          h += '<img class="msg-bubble-img" src="' + escHtml(imgUrl) + '" alt="تصویر پیوست" onclick="Portal.openMsgLightbox(this.src)">';
        }
        h += '</div>';
        return h;
      };

      var bHtml = renderBubble(
        'student',
        isAdm ? ('🎓 ' + (t.student_name || t.student_nid)) : '🎓 پیام شما',
        t.created_at,
        t.text,
        t.audio_data_url,
        t.image_data_url
      );

      var reps = Array.isArray(t.replies) ? t.replies : [];
      for (var i = 0; i < reps.length; i++) {
        var r = reps[i];
        var lbl = r.sender_role === 'admin'
          ? ((r.is_master ? '👑 ' : '🛡️ ') + (r.sender_name || 'مدیریت') + (isAdm && r.sender_title ? (' (' + r.sender_title + ')') : ''))
          : (isAdm ? ('🎓 ' + (r.sender_name || t.student_name)) : '🎓 پاسخ شما');
        bHtml += renderBubble(r.sender_role, lbl, r.created_at, r.text, r.audio_data_url, r.image_data_url);
      }
      var bodyEl = $('msgThreadBody');
      bodyEl.innerHTML = bHtml;
      bodyEl.scrollTop = bodyEl.scrollHeight;

      // Reply box visibility & media config
      var stuRepAllowed = (!state.msgConfig || state.msgConfig.allow_student_reply !== false);
      var canReply = isAdm ? hasAdmPerm('msg_reply') : (!isSpecificStudentPreview() && t.status !== 'closed' && stuRepAllowed);
      $('msgReplyBox').classList.toggle('hidden', !canReply);
      var clNote = $('msgReplyClosedNote');
      if (clNote) {
        if (!canReply && !isAdm && !isSpecificStudentPreview()) {
          clNote.textContent = (t.status === 'closed')
            ? '🔒 این گفتگو توسط مدیریت بسته شده است. در صورت نیاز می‌توانید پیام جدیدی ثبت کنید.'
            : '🔕 ارسال پاسخ تکمیلی توسط مدیریت غیرفعال شده است.';
          clNote.classList.remove('hidden');
        } else {
          clNote.classList.add('hidden');
        }
      }
      if ($('msgReplyStatusSel')) {
        $('msgReplyStatusSel').classList.toggle('hidden', !isAdm);
        $('msgReplyStatusSel').value = 'replied';
      }
      if ($('msgReplyLabel')) $('msgReplyLabel').textContent = isAdm ? 'پاسخ مدیریت به کاربر' : 'ارسال پیام تکمیلی به مدیر';
      if ($('msgReplyText')) $('msgReplyText').setAttribute('maxlength', String(isAdm ? 5000 : ((state.msgConfig && state.msgConfig.max_text_len) || 1800)));

      var mCfg = state.msgConfig || {};
      var allowRecR = isAdm || (mCfg.allow_voice_record !== undefined ? Boolean(mCfg.allow_voice_record) : (mCfg.allow_voice !== false));
      var allowUplR = isAdm || (mCfg.allow_audio_upload !== undefined ? Boolean(mCfg.allow_audio_upload) : (mCfg.allow_voice !== false));
      var allowImgR = isAdm || mCfg.allow_image !== false;
      if ($('btnRepRecVoice'))  $('btnRepRecVoice').classList.toggle('hidden', !allowRecR);
      if ($('btnRepPickAudio')) $('btnRepPickAudio').classList.toggle('hidden', !allowUplR);
      if ($('btnRepPickImg'))   $('btnRepPickImg').classList.toggle('hidden', !allowImgR);
      Portal.renderSmartMsgReplySuggestions(t);
    },

    sendMsgReply: function (ev) {
      ev.preventDefault();
      var t = state.activeMsgThread;
      if (!t || !state.user) return;
      if (window.SMMsgMedia && window.SMMsgMedia.isRecording()) {
        setInlineStatus('msgReplyInlineStatus', 'err', 'ابتدا ضبط صدا را متوقف کنید.');
        return;
      }
      var text = ($('msgReplyText').value || '').trim();
      var audio = state.draftMsgAudio.rep || '';
      var image = state.draftMsgImage.rep || '';
      if (!text && !audio && !image) {
        setInlineStatus('msgReplyInlineStatus', 'err', 'متن، صدا یا تصویر پاسخ را وارد کنید.');
        return;
      }

      var isAdm = state.user.role === 'admin' && !state.adminStudentPreview;
      var btn = $('btnSendMsgReply');
      if (btn) btn.disabled = true;
      setInlineStatus('msgReplyInlineStatus', 'loading', 'در حال ارسال پاسخ...');

      var payload = {
        msg_id: t.id,
        text: text,
        audio_data_url: audio,
        audio_source: state.draftMsgAudioSource.stu || 'record',
        image_data_url: image
      };
      if (isAdm && $('msgReplyStatusSel')) payload.status = $('msgReplyStatusSel').value;

      vaultCall(isAdm ? 'admin_msg_reply' : 'student_msg_reply', payload).then(function (res) {
        if (btn) btn.disabled = false;
        if (!res || !res.ok) {
          setInlineStatus('msgReplyInlineStatus', 'err', (res && res.error) || 'خطا در ارسال پاسخ');
          return;
        }
        $('msgReplyText').value = '';
        Portal.clearMsgAttachment('rep', 'audio');
        Portal.clearMsgAttachment('rep', 'image');
        if (res.thread) state.activeMsgThread = res.thread;
        Portal.renderMsgThreadModal();
        setInlineStatus('msgReplyInlineStatus', 'ok', res.message || 'ارسال شد.');
        if (isAdm) Portal.loadAdminMessages();
        else Portal.loadStudentMessages();
      }).catch(function () {
        if (btn) btn.disabled = false;
        setInlineStatus('msgReplyInlineStatus', 'err', 'خطا در ارتباط با سرور.');
      });
    },

    toggleMsgMasterOnly: function () {
      var t = state.activeMsgThread;
      if (!t || !isMasterUser()) return;
      vaultCall('admin_msg_action', { msg_id: t.id, sub_action: 'toggle_master_only' }).then(function (res) {
        if (!res || !res.ok) { showAlert('msgThreadAlert', (res && res.error) || 'خطا', 'err'); return; }
        if (res.thread) state.activeMsgThread = res.thread;
        Portal.renderMsgThreadModal();
        Portal.loadAdminMessages();
        showToast(res.message || 'بروزرسانی شد.', 'ok', 2800);
      });
    },

    setMsgThreadStatus: function (st) {
      var t = state.activeMsgThread;
      if (!t || !hasAdmPerm('msg_reply')) return;
      vaultCall('admin_msg_action', { msg_id: t.id, sub_action: 'set_status', status: st }).then(function (res) {
        if (!res || !res.ok) { showAlert('msgThreadAlert', (res && res.error) || 'خطا', 'err'); return; }
        if (res.thread) state.activeMsgThread = res.thread;
        Portal.renderMsgThreadModal();
        Portal.loadAdminMessages();
        showToast(res.message || 'وضعیت تغییر کرد.', 'ok', 2400);
      });
    },

    deleteMsgThread: function () {
      var t = state.activeMsgThread;
      if (!t || !hasAdmPerm('msg_delete')) return;
      Portal.openConfirmModal({
        tone: 'danger',
        icon: '🗑️',
        title: 'حذف همیشگی پیام',
        descHtml: 'این پیام و تمامی پاسخ‌ها و پیوست‌های آن برای همیشه حذف می‌شوند.',
        confirmText: '🗑️ حذف پیام',
        btnClass: 'btn-rose',
        onConfirm: function (done) {
          vaultCall('admin_msg_action', { msg_id: t.id, sub_action: 'delete' }).then(function (res) {
            if (!res || !res.ok) { done(false, (res && res.error) || 'خطا در حذف'); return; }
            done(true);
            Portal.closeMsgThreadModal();
            showAlert('admMsgAlert', res.message || 'پیام حذف شد.', 'ok');
            Portal.loadAdminMessages();
          }).catch(function () { done(false, 'خطا در ارتباط با سرور.'); });
        }
      });
    },

    openMsgLightbox: function (src) {
      if (!src || !/^data:image\//i.test(src)) return;
      if ($('msgLightboxImg')) $('msgLightboxImg').src = src;
      if ($('msgLightboxDownload')) $('msgLightboxDownload').href = src;
      if ($('msgImgLightbox')) $('msgImgLightbox').classList.remove('hidden');
    },

    closeMsgLightbox: function () {
      if ($('msgImgLightbox')) $('msgImgLightbox').classList.add('hidden');
      if ($('msgLightboxImg')) $('msgLightboxImg').removeAttribute('src');
    },

    // =================================================================
    // V9.6 MASTER-ONLY MULTI-ADMIN DIRECTORY & GRANULAR RBAC CONTROLLER
    // =================================================================
    buildPresetPermissionsObj: function (presetName) {
      var next = extendObj(DEFAULT_ADMIN_PERMISSIONS, {});
      var modsMap = {};
      for (var m = 0; m < state.modules.length; m++) modsMap[state.modules[m].module_key] = true;
      next.allowed_schools = [];

      if (presetName === 'full') {
        next.tab_messages = true; next.msg_reply = true; next.msg_delete = true;
        next.allowed_admin_modules = modsMap;
      } else if (presetName === 'operator') {
        var opsOff = [
          'dash_autosave_toggle', 'stu_delete_all',
          'tab_modules', 'mod_create', 'mod_edit', 'mod_toggle_visible', 'mod_update_core', 'mod_rollback', 'mod_delete',
          'tab_appearance', 'ap_colors_theme', 'ap_fonts_layout', 'ap_logo_texts', 'ap_visual_studio', 'ap_export_import',
          'tab_hubupdate', 'hub_live_patch', 'hub_backup_export', 'hub_backup_restore',
          'tab_security', 'sec_edit_policy', 'sec_revoke_all', 'sec_view_alerts',
          'tab_settings', 'set_change_admin_code', 'set_change_vault_pass', 'set_view_audit'
        ];
        for (var i = 0; i < opsOff.length; i++) next[opsOff[i]] = false;
        next.allowed_admin_modules = modsMap;
      } else if (presetName === 'systems') {
        for (var ks in next) {
          if (Object.prototype.hasOwnProperty.call(next, ks) && typeof next[ks] === 'boolean') next[ks] = false;
        }
        next.tab_dashboard = true; next.dash_kpis = true; next.dash_modules_launch = true; next.dash_student_preview = true;
        next.tab_modules = true; next.mod_open_admin = true; next.mod_create = true;
        next.mod_edit = true; next.mod_toggle_visible = true; next.mod_update_core = true; next.mod_rollback = true;
        next.allowed_admin_modules = modsMap;
      } else if (presetName === 'viewer') {
        for (var k in next) {
          if (Object.prototype.hasOwnProperty.call(next, k) && typeof next[k] === 'boolean') next[k] = false;
        }
        next.tab_dashboard = true; next.dash_kpis = true; next.dash_stats_dist = true; next.dash_student_preview = true;
        next.tab_students = true; next.stu_export_excel = true; next.stu_export_word = true; next.stu_export_pdf = true;
        for (var mv = 0; mv < state.modules.length; mv++) modsMap[state.modules[mv].module_key] = false;
        next.allowed_admin_modules = modsMap;
      } else if (presetName === 'minimal') {
        for (var km in next) {
          if (Object.prototype.hasOwnProperty.call(next, km) && typeof next[km] === 'boolean') next[km] = false;
        }
        next.tab_dashboard = true; next.dash_kpis = true; next.dash_modules_launch = true; next.dash_student_preview = true; next.mod_open_admin = true;
        next.allowed_admin_modules = modsMap;
      }
      return next;
    },

    findAdminAccount: function (adminId) {
      var list = state.adminAccounts || [];
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === adminId) return list[i];
      }
      return list.length ? list[0] : null;
    },

    countAdminPerms: function (permsObj) {
      var p = permsObj || DEFAULT_ADMIN_PERMISSIONS;
      var total = 0, enabled = 0;
      for (var g = 0; g < ADMIN_PERM_GROUPS.length; g++) {
        var grp = ADMIN_PERM_GROUPS[g];
        var tabOn = p[grp.tabKey] !== false;
        total++;
        if (tabOn) enabled++;
        for (var i = 0; i < grp.items.length; i++) {
          total++;
          if (tabOn && p[grp.items[i].key] !== false) enabled++;
        }
      }
      var mods = state.modules || [];
      var modMap = (p.allowed_admin_modules && typeof p.allowed_admin_modules === 'object') ? p.allowed_admin_modules : {};
      var canModOpen = p.mod_open_admin !== false;
      for (var m = 0; m < mods.length; m++) {
        total++;
        var mAllow = Object.prototype.hasOwnProperty.call(modMap, mods[m].module_key) ? Boolean(modMap[mods[m].module_key]) : true;
        if (canModOpen && mAllow) enabled++;
      }
      return { enabled: enabled, total: total };
    },

    loadAdminPermissions: function () {
      if (!isMasterUser()) return;
      vaultCall('admin_permissions_get', {}).then(function (res) {
        if (!res || !res.ok) return;
        state.adminAccounts = Array.isArray(res.admins) ? res.admins : [];
        if (Array.isArray(res.modules)) state.modules = res.modules;
        state.allKnownSchools = Array.isArray(res.schools) ? res.schools : [];

        var target = Portal.findAdminAccount(state.selectedPermAdminId);
        if (!target && state.adminAccounts.length) target = state.adminAccounts[0];
        if (target) {
          state.selectedPermAdminId = target.id;
          state.editingAdminPerms = cloneDeepSafe(extendObj(DEFAULT_ADMIN_PERMISSIONS, target.permissions || {}));
        }
        if (res.ai_config && typeof res.ai_config === 'object') {
          state.aiConfig = extendObj(DEFAULT_AI_CONFIG, res.ai_config);
          state.editingAiConfig = extendObj(DEFAULT_AI_CONFIG, state.aiConfig);
        }
        Portal.renderAiGlobalConfigUi();
        Portal.renderAdminsDirectory();
        Portal.renderAdminPermissionsUi();
      });
    },

    selectAdminForPermissions: function (adminId) {
      var acc = Portal.findAdminAccount(adminId);
      if (!acc) return;
      state.selectedPermAdminId = acc.id;
      state.editingAdminPerms = cloneDeepSafe(extendObj(DEFAULT_ADMIN_PERMISSIONS, acc.permissions || {}));
      Portal.renderAdminsDirectory();
      Portal.renderAdminPermissionsUi();
      var strip = $('permActiveAdminTitle');
      if (strip && strip.scrollIntoView) {
        try { strip.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {}
      }
    },

    renderAdminsDirectory: function () {
      var grid = $('adminsListGrid');
      if (!grid) return;
      var list = state.adminAccounts || [];
      if ($('adminsTotalBadge')) {
        $('adminsTotalBadge').textContent = toFa(list.length) + ' مدیر ثبت‌شده';
      }
      if (!list.length) {
        grid.innerHTML = '<div style="color:var(--muted);padding:10px">در حال بارگذاری فهرست مدیران...</div>';
        return;
      }

      var html = '';
      for (var i = 0; i < list.length; i++) {
        var a = list[i];
        var isSel = (a.id === state.selectedPermAdminId);
        var cnt = Portal.countAdminPerms(a.permissions);
        var scList = (a.permissions && Array.isArray(a.permissions.allowed_schools)) ? a.permissions.allowed_schools : [];
        var scText = scList.length ? ('🏫 ' + toFa(scList.length) + ' مدرسه') : '🏫 همه مدارس';

        html +=
          '<div class="admin-acc-card' + (isSel ? ' is-selected' : '') + (a.is_active ? '' : ' is-locked') + '" onclick="Portal.selectAdminForPermissions(\'' + escHtml(a.id) + '\')">' +
            '<div class="admin-acc-top">' +
              '<div class="admin-acc-ident">' +
                '<div class="admin-acc-ava">' + (a.is_primary ? '🔑' : '👤') + '</div>' +
                '<div style="min-width:0;flex:1">' +
                  '<div class="admin-acc-name">' + escHtml(a.name || 'مدیر') + (a.is_online ? (' <span class="onl-badge-inline" title="' + escHtml(a.current_section_label || 'آنلاین') + '">● آنلاین</span>') : '') + '</div>' +
                  '<div class="admin-acc-title">' + escHtml(a.title || (a.is_primary ? 'مدیر اصلی سیستم' : 'مدیر فرعی')) + '</div>' +
                '</div>' +
              '</div>' +
              (a.is_active ? '<span class="pill pill-green">فعال</span>' : '<span class="pill pill-rose">مسدود</span>') +
            '</div>' +
            '<div class="admin-acc-meta">' +
              '<span class="pill pill-indigo">🛡️ ' + toFa(cnt.enabled) + ' / ' + toFa(cnt.total) + ' مجوز</span>' +
              '<span class="pill pill-amber">' + escHtml(scText) + '</span>' +
              '<span class="pill" style="background:var(--surface-2);color:var(--muted)">ورود: ' + toFa(a.login_count || 0) + '</span>' +
            '</div>' +
            (a.last_login_at ? ('<div style="font-size:0.75em;color:var(--muted)">آخرین ورود: ' + escHtml(a.last_login_at) + '</div>') : '') +
            '<div class="admin-acc-actions" onclick="event.stopPropagation()">' +
              '<button type="button" class="btn ' + (isSel ? 'btn-emerald' : 'btn-primary') + ' btn-sm" onclick="Portal.selectAdminForPermissions(\'' + escHtml(a.id) + '\')">🛡️ دسترسی‌ها</button>' +
              '<button type="button" class="btn btn-sky btn-sm" onclick="Portal.openActivityDossier(\'admin\', \'' + escHtml(a.id) + '\')" title="خلاصه پرونده فعالیت و زمان‌بندی استفاده">📊 پرونده</button>' +
              '<button type="button" class="btn btn-soft btn-sm" onclick="Portal.openAdminAccountModal(\'' + escHtml(a.id) + '\')">✏️ ویرایش</button>' +
              '<button type="button" class="btn btn-soft btn-sm" onclick="Portal.subAdminAction(\'' + escHtml(a.id) + '\', \'revoke_session\')" title="قطع فوری نشست فعال">⚡ نشست</button>' +
              '<button type="button" class="btn btn-amber btn-sm" onclick="Portal.subAdminAction(\'' + escHtml(a.id) + '\', \'toggle_active\')">' + (a.is_active ? '🔒 قفل' : '🔓 باز') + '</button>' +
              (!a.is_primary ? ('<button type="button" class="btn btn-rose btn-sm" onclick="Portal.subAdminAction(\'' + escHtml(a.id) + '\', \'delete\')">🗑️ حذف</button>') : '') +
            '</div>' +
          '</div>';
      }
      grid.innerHTML = html;
    },

    openAdminAccountModal: function (adminId) {
      if (!isMasterUser()) return;
      showAlert('aaModalAlert', '');
      setInlineStatus('aaInlineStatus', '', '');
      var acc = adminId ? Portal.findAdminAccount(adminId) : null;

      $('aa_adminId').value = acc ? acc.id : '';
      $('aaModalTitle').textContent = acc
        ? ('✏️ ویرایش مدیر: ' + (acc.name || acc.id))
        : '➕ افزودن مدیر جدید با دسترسی مجزا';
      $('aa_name').value = acc ? (acc.name || '') : '';
      $('aa_title').value = acc ? (acc.title || '') : '';
      $('aa_code').value = '';
      $('aa_notes').value = acc ? (acc.notes || '') : '';
      $('aa_isActive').checked = acc ? (acc.is_active !== false) : true;

      if (acc) {
        $('aa_code').required = false;
        $('aa_codeLabel').innerHTML = 'کد ورود جدید (اختیاری — خالی بگذارید تا کد قبلی حفظ شود)';
        $('aa_code').placeholder = 'در صورت نیاز به تغییر کد، کد جدید بنویسید...';
        if ($('aa_presetRow')) $('aa_presetRow').classList.add('hidden');
      } else {
        $('aa_code').required = true;
        $('aa_codeLabel').innerHTML = 'کد ورود اختصاصی مدیر (حداقل ۴ کاراکتر) <span class="req">*</span>';
        $('aa_code').placeholder = 'کد ورود اختصاصی و یکتا...';
        if ($('aa_presetRow')) $('aa_presetRow').classList.remove('hidden');
        if ($('aa_preset')) $('aa_preset').value = 'operator';
      }

      $('adminAccountModal').classList.remove('hidden');
      setTimeout(function () { $('aa_name').focus(); }, 50);
    },

    closeAdminAccountModal: function () {
      $('adminAccountModal').classList.add('hidden');
    },

    saveAdminAccountModal: function (ev) {
      ev.preventDefault();
      if (!isMasterUser()) return;
      var targetId = $('aa_adminId').value.trim();
      var payload = {
        admin_id: targetId,
        name: $('aa_name').value.trim(),
        title: $('aa_title').value.trim(),
        access_code: toEn($('aa_code').value).trim(),
        notes: $('aa_notes').value.trim(),
        is_active: $('aa_isActive').checked
      };
      if (!targetId && $('aa_preset')) {
        payload.permissions = Portal.buildPresetPermissionsObj($('aa_preset').value);
      }

      var btn = $('btnSaveAdminAcc');
      if (btn) btn.disabled = true;
      setInlineStatus('aaInlineStatus', 'loading', 'در حال ذخیره مدیر...');

      vaultCall('admin_subadmin_save', payload).then(function (res) {
        if (btn) btn.disabled = false;
        if (!res || !res.ok) {
          var em = (res && res.error) || 'خطا در ذخیره مدیر';
          setInlineStatus('aaInlineStatus', 'err', em);
          showAlert('aaModalAlert', em, 'err');
          return;
        }
        Portal.closeAdminAccountModal();
        if (Array.isArray(res.admins)) state.adminAccounts = res.admins;
        if (res.admin_id) state.selectedPermAdminId = res.admin_id;
        var selAcc = Portal.findAdminAccount(state.selectedPermAdminId);
        if (selAcc) state.editingAdminPerms = cloneDeepSafe(extendObj(DEFAULT_ADMIN_PERMISSIONS, selAcc.permissions || {}));
        Portal.renderAdminsDirectory();
        Portal.renderAdminPermissionsUi();
        showAlert('permAlert', res.message || 'مدیر ذخیره شد.', 'ok');
      }).catch(function () {
        if (btn) btn.disabled = false;
        setInlineStatus('aaInlineStatus', 'err', 'خطا در ارتباط با سرور.');
      });
    },

    subAdminAction: function (adminId, subAct) {
      if (!isMasterUser()) return;
      var acc = Portal.findAdminAccount(adminId);
      if (!acc) return;
      var runSubAdminAct = function (doneCb) {
        if (!doneCb) showAlert('permAlert', 'در حال انجام عملیات...', 'info');
        vaultCall('admin_subadmin_action', { admin_id: adminId, sub_action: subAct }).then(function (res) {
          if (!res || !res.ok) {
            var em = (res && res.error) || 'خطا در عملیات';
            if (doneCb) doneCb(false, em);
            else showAlert('permAlert', em, 'err');
            return;
          }
          if (Array.isArray(res.admins)) state.adminAccounts = res.admins;
          if (subAct === 'delete' && state.selectedPermAdminId === adminId) {
            state.selectedPermAdminId = 'primary';
          }
          var selAcc = Portal.findAdminAccount(state.selectedPermAdminId);
          if (selAcc) state.editingAdminPerms = cloneDeepSafe(extendObj(DEFAULT_ADMIN_PERMISSIONS, selAcc.permissions || {}));
          if (doneCb) doneCb(true);
          Portal.renderAdminsDirectory();
          Portal.renderAdminPermissionsUi();
          showAlert('permAlert', res.message || 'انجام شد.', 'ok');
        }).catch(function () {
          if (doneCb) doneCb(false, 'خطا در ارتباط با سرور.');
          else showAlert('permAlert', 'خطا در ارتباط با سرور.', 'err');
        });
      };
      if (subAct === 'delete') {
        Portal.openConfirmModal({
          tone: 'danger',
          icon: '🗑️',
          title: 'حذف حساب مدیر «' + acc.name + '»',
          descHtml: 'آیا از حذف کامل حساب مدیر <b>«' + escHtml(acc.name) + '»</b> و قطع فوری دسترسی او مطمئن هستید؟',
          confirmText: '🗑️ حذف مدیر',
          btnClass: 'btn-rose',
          onConfirm: runSubAdminAct
        });
      } else {
        runSubAdminAct(null);
      }
    },

    updatePermCounterBadge: function () {
      var cnt = Portal.countAdminPerms(state.editingAdminPerms);
      if ($('permCountBadge')) {
        $('permCountBadge').textContent = toFa(cnt.enabled) + ' از ' + toFa(cnt.total) + ' مجوز فعال';
      }
    },

    renderSchoolScopeChips: function () {
      var box = $('permSchoolsChipsBox');
      var hint = $('permSchoolScopeHint');
      if (!box) return;
      var p = state.editingAdminPerms || DEFAULT_ADMIN_PERMISSIONS;
      var selected = Array.isArray(p.allowed_schools) ? p.allowed_schools : [];
      var schools = (state.allKnownSchools || []).slice();
      // Ensure any previously selected school still appears
      for (var s = 0; s < selected.length; s++) {
        if (schools.indexOf(selected[s]) === -1) schools.push(selected[s]);
      }

      if (hint) {
        hint.innerHTML = selected.length
          ? ('این مدیر فقط به <b>' + toFa(selected.length) + ' مدرسه انتخاب‌شده</b> دسترسی دارد: ' + escHtml(selected.join('، ')))
          : 'هیچ محدودیتی انتخاب نشده است — این مدیر به کاربران <b>همه مدارس</b> دسترسی دارد.';
      }

      if (!schools.length) {
        box.innerHTML = '<span style="font-size:0.82em;color:var(--muted)">هنوز نام مدرسه‌ای در پرونده کاربران ثبت نشده است (پس از ثبت نام مدرسه، لیست مدارس اینجا نمایش داده می‌شود).</span>';
        return;
      }

      var html = '';
      for (var i = 0; i < schools.length; i++) {
        var sc = schools[i];
        var isOn = selected.indexOf(sc) !== -1;
        html +=
          '<label class="school-scope-chip' + (isOn ? ' is-checked' : '') + '">' +
            '<input type="checkbox" ' + (isOn ? 'checked ' : '') + 'onchange="Portal.toggleAdminSchoolScope(\'' + escHtml(sc) + '\', this.checked)">' +
            '<span>🏫 ' + escHtml(sc) + '</span>' +
          '</label>';
      }
      box.innerHTML = html;
    },

    toggleAdminSchoolScope: function (schoolName, checked) {
      if (!state.editingAdminPerms) state.editingAdminPerms = extendObj(DEFAULT_ADMIN_PERMISSIONS, {});
      var cur = Array.isArray(state.editingAdminPerms.allowed_schools) ? state.editingAdminPerms.allowed_schools.slice() : [];
      var idx = cur.indexOf(schoolName);
      if (checked && idx === -1) cur.push(schoolName);
      else if (!checked && idx !== -1) cur.splice(idx, 1);
      state.editingAdminPerms.allowed_schools = cur;
      Portal.renderSchoolScopeChips();
    },

    clearAdminSchoolScope: function () {
      if (!state.editingAdminPerms) state.editingAdminPerms = extendObj(DEFAULT_ADMIN_PERMISSIONS, {});
      state.editingAdminPerms.allowed_schools = [];
      Portal.renderSchoolScopeChips();
    },

    renderAdminPermissionsUi: function () {
      var grid = $('permGroupsGrid');
      if (!grid) return;
      var acc = Portal.findAdminAccount(state.selectedPermAdminId);
      var p = state.editingAdminPerms || DEFAULT_ADMIN_PERMISSIONS;

      if ($('permActiveAdminTitle')) {
        $('permActiveAdminTitle').textContent = '🛡️ در حال تنظیم دسترسی‌های: ' + (acc ? acc.name : 'مدیر اصلی سامانه');
      }
      if ($('permActiveAdminSub')) {
        $('permActiveAdminSub').textContent = acc
          ? ((acc.title ? (acc.title + ' • ') : '') + 'تغییرات زیر فقط برای این مدیر ذخیره و اعمال می‌شوند.')
          : 'تغییرات زیر فقط روی همین مدیر اعمال می‌شوند.';
      }

      Portal.renderSchoolScopeChips();

      var html = '';
      for (var g = 0; g < ADMIN_PERM_GROUPS.length; g++) {
        var grp = ADMIN_PERM_GROUPS[g];
        var tabOn = p[grp.tabKey] !== false;

        var rowsHtml = '';
        for (var i = 0; i < grp.items.length; i++) {
          var it = grp.items[i];
          var isOn = p[it.key] !== false;
          rowsHtml +=
            '<label class="perm-row' + (it.danger ? ' is-danger' : '') + '">' +
              '<div class="perm-row-info">' +
                '<div class="perm-row-title">' + escHtml(it.label) + (it.danger ? ' <span class="pill pill-rose" style="font-size:0.75em">حساس</span>' : '') + '</div>' +
                '<div class="perm-row-sub">' + escHtml(it.sub) + '</div>' +
              '</div>' +
              '<input type="checkbox" ' + (isOn ? 'checked ' : '') + 'onchange="Portal.togglePermSwitch(\'' + escHtml(it.key) + '\', this.checked)">' +
              '<span class="perm-switch"></span>' +
            '</label>';
        }

        html +=
          '<div class="perm-card' + (tabOn ? '' : ' is-tab-off') + '" id="permCard_' + escHtml(grp.id) + '">' +
            '<div class="perm-card-hdr">' +
              '<div class="perm-card-title"><span>' + escHtml(grp.icon) + '</span><span>' + escHtml(grp.title) + '</span></div>' +
              '<div class="perm-card-hdr-actions">' +
                '<button type="button" class="btn btn-soft btn-sm" style="padding:3px 7px;min-height:0;font-size:0.78em" onclick="Portal.setPermGroupAll(\'' + escHtml(grp.id) + '\', true)">همه ✓</button>' +
                '<button type="button" class="btn btn-soft btn-sm" style="padding:3px 7px;min-height:0;font-size:0.78em" onclick="Portal.setPermGroupAll(\'' + escHtml(grp.id) + '\', false)">بستن ✕</button>' +
                '<label class="switch-pill" style="padding:3px 8px;font-size:0.8em" title="نمایش یا مخفی‌سازی کامل این تب برای این مدیر">' +
                  '<input type="checkbox" ' + (tabOn ? 'checked ' : '') + 'onchange="Portal.togglePermSwitch(\'' + escHtml(grp.tabKey) + '\', this.checked)">' +
                  '<span class="switch-track"></span>' +
                  '<span>' + (tabOn ? 'فعال' : 'مخفی') + '</span>' +
                '</label>' +
              '</div>' +
            '</div>' +
            '<div class="perm-card-body">' + rowsHtml + '</div>' +
          '</div>';
      }

      // Dynamic Card 8: Per-Module Admin Access
      var mods = (state.modules || []).slice();
      var modMap = (p.allowed_admin_modules && typeof p.allowed_admin_modules === 'object') ? p.allowed_admin_modules : {};
      var canModOpen = p.mod_open_admin !== false;
      var modRowsHtml = '';
      if (!mods.length) {
        modRowsHtml = '<div style="font-size:0.84em;color:var(--muted);padding:8px">هنوز سامانه‌ای متصل نشده است.</div>';
      } else {
        for (var m = 0; m < mods.length; m++) {
          var mod = mods[m];
          var mOn = Object.prototype.hasOwnProperty.call(modMap, mod.module_key) ? Boolean(modMap[mod.module_key]) : true;
          modRowsHtml +=
            '<label class="perm-row">' +
              '<div class="perm-row-info">' +
                '<div class="perm-row-title" style="gap:6px">' + renderModuleMiniHtml(mod) + '<span>' + escHtml(mod.title) + '</span></div>' +
                '<div class="perm-row-sub">امکان ورود این مدیر به پنل مدیریت داخلی سامانه و نمایش آن در منو</div>' +
              '</div>' +
              '<input type="checkbox" ' + (mOn ? 'checked ' : '') + 'onchange="Portal.toggleAdminModulePerm(\'' + escHtml(mod.module_key) + '\', this.checked)">' +
              '<span class="perm-switch"></span>' +
            '</label>';
        }
      }

      html +=
        '<div class="perm-card' + (canModOpen ? '' : ' is-tab-off') + '">' +
          '<div class="perm-card-hdr">' +
            '<div class="perm-card-title"><span>🔌</span><span>دسترسی این مدیر به سامانه‌های متصل</span></div>' +
            '<div class="perm-card-hdr-actions">' +
              '<button type="button" class="btn btn-soft btn-sm" style="padding:3px 7px;min-height:0;font-size:0.78em" onclick="Portal.setAllAdminModulesPerm(true)">همه ✓</button>' +
              '<button type="button" class="btn btn-soft btn-sm" style="padding:3px 7px;min-height:0;font-size:0.78em" onclick="Portal.setAllAdminModulesPerm(false)">هیچ‌کدام ✕</button>' +
            '</div>' +
          '</div>' +
          '<div class="perm-card-body">' + modRowsHtml + '</div>' +
        '</div>';

      grid.innerHTML = html;
      initCollapsiblePanels(grid);
      Portal.updatePermCounterBadge();
    },

    togglePermSwitch: function (permKey, checked) {
      if (!state.editingAdminPerms) state.editingAdminPerms = extendObj(DEFAULT_ADMIN_PERMISSIONS, {});
      state.editingAdminPerms[permKey] = !!checked;
      Portal.renderAdminPermissionsUi();
    },

    toggleAdminModulePerm: function (moduleKey, checked) {
      if (!state.editingAdminPerms) state.editingAdminPerms = extendObj(DEFAULT_ADMIN_PERMISSIONS, {});
      if (!state.editingAdminPerms.allowed_admin_modules) state.editingAdminPerms.allowed_admin_modules = {};
      state.editingAdminPerms.allowed_admin_modules[moduleKey] = !!checked;
      Portal.updatePermCounterBadge();
    },

    setAllAdminModulesPerm: function (allowed) {
      if (!state.editingAdminPerms) state.editingAdminPerms = extendObj(DEFAULT_ADMIN_PERMISSIONS, {});
      if (!state.editingAdminPerms.allowed_admin_modules) state.editingAdminPerms.allowed_admin_modules = {};
      for (var i = 0; i < state.modules.length; i++) {
        state.editingAdminPerms.allowed_admin_modules[state.modules[i].module_key] = !!allowed;
      }
      Portal.renderAdminPermissionsUi();
    },

    setPermGroupAll: function (groupId, allowed) {
      if (!state.editingAdminPerms) state.editingAdminPerms = extendObj(DEFAULT_ADMIN_PERMISSIONS, {});
      for (var g = 0; g < ADMIN_PERM_GROUPS.length; g++) {
        var grp = ADMIN_PERM_GROUPS[g];
        if (grp.id === groupId) {
          state.editingAdminPerms[grp.tabKey] = !!allowed;
          for (var i = 0; i < grp.items.length; i++) {
            state.editingAdminPerms[grp.items[i].key] = !!allowed;
          }
          break;
        }
      }
      Portal.renderAdminPermissionsUi();
    },

    applyPermPreset: function (presetName) {
      var prevSchools = (state.editingAdminPerms && Array.isArray(state.editingAdminPerms.allowed_schools))
        ? state.editingAdminPerms.allowed_schools.slice() : [];
      var next = Portal.buildPresetPermissionsObj(presetName);
      next.allowed_schools = prevSchools;
      state.editingAdminPerms = next;
      Portal.renderAdminPermissionsUi();
      showToast('الگوی دسترسی اعمال شد — برای ثبت نهایی دکمه «💾 ذخیره دسترسی‌های این مدیر» را بزنید.', 'ok', 3500);
    },

    saveAdminPermissions: function () {
      if (!isMasterUser()) return;
      var targetId = state.selectedPermAdminId || 'primary';
      var btn = $('btnSaveAdminPerms');
      if (btn) btn.disabled = true;
      setInlineStatus('permInlineStatus', 'loading', 'در حال ذخیره تنظیمات دسترسی...');
      showAlert('permAlert', 'در حال ذخیره مجوزهای دسترسی مدیر...', 'info');
      vaultCall('admin_permissions_save', {
        target_admin_id: targetId,
        admin_permissions: state.editingAdminPerms
      }).then(function (res) {
        if (btn) btn.disabled = false;
        if (!res || !res.ok) {
          var em = (res && res.error) || 'خطا در ذخیره دسترسی‌ها';
          setInlineStatus('permInlineStatus', 'err', em);
          showAlert('permAlert', em, 'err');
          return;
        }
        if (Array.isArray(res.admins)) state.adminAccounts = res.admins;
        if (res.admin_permissions) state.editingAdminPerms = cloneDeepSafe(extendObj(DEFAULT_ADMIN_PERMISSIONS, res.admin_permissions));
        Portal.renderAdminsDirectory();
        Portal.renderAdminPermissionsUi();
        setInlineStatus('permInlineStatus', 'ok', res.message || 'ذخیره شد.');
        showAlert('permAlert', res.message || 'تنظیمات دسترسی ذخیره شد.', 'ok');
      }).catch(function () {
        if (btn) btn.disabled = false;
        setInlineStatus('permInlineStatus', 'err', 'خطا در ارتباط با سرور.');
      });
    },

    // =================================================================
    // ADMIN OVERVIEW
    // =================================================================
    loadAdminOverview: function (onDone) {
      vaultCall('admin_overview', {}).then(function (res) {
        if (!res || !res.ok) return;
        state.adminOverviewLoaded = true;
        state.modules = Array.isArray(res.modules) ? res.modules : [];
        state.hubPatch = res.hub_patch || {};
        state.hubApiVersion = res.hub_api_version || '—';
        state.hubSchemaVersion = res.hub_schema_version || '—';
        state.autoSaveEnabled = !(res.portal_config && res.portal_config.auto_save_enabled === false);
        if (res.today_iran) state.todayIran = res.today_iran;
        if (res.admin_permissions && typeof res.admin_permissions === 'object') {
          state.adminPermissions = extendObj(DEFAULT_ADMIN_PERMISSIONS, res.admin_permissions);
        }
        if (res.ai_config && typeof res.ai_config === 'object') {
          state.aiConfig = extendObj(DEFAULT_AI_CONFIG, res.ai_config);
          if (!state.editingAiConfig) state.editingAiConfig = extendObj(DEFAULT_AI_CONFIG, state.aiConfig);
        }
        if (!state.apAutoSaveTimer && !state.apSaving && !state.veActive && state.activeSection !== 'adm_appearance') {
          if (res.hub_appearance && typeof res.hub_appearance === 'object' && Object.keys(res.hub_appearance).length) {
            applyAppearance(res.hub_appearance, true);
            populateAppearanceForm();
          }
        }
        syncAutoSaveUi();
        syncDynamicModuleSelectors();
        renderNav();
        applyAdminPermissionsToUi();
        applyAllVisualOverrides();

        if (res.msg_stats && typeof res.msg_stats === 'object') {
          state.admMsgStats = extendObj(state.admMsgStats, res.msg_stats);
          state.unreadMessagesCount = Number(res.msg_stats.unread || 0);
          syncHeaderMessagesBadge();
          renderNav();
          if (res.msg_storage) state.admMsgStorage = extendObj(state.admMsgStorage, res.msg_storage);
          Portal.renderDashboardMessagesHub(res.msg_stats, res.recent_messages || [], res.msg_storage || null);
        }
        $('kpiStuTotal').textContent = toFa(res.kpis.total_students) + ' نفر';
        $('kpiStuActive').textContent = toFa(res.kpis.active_students) + ' کد';
        $('kpiModTotal').textContent = toFa(res.kpis.total_modules) + ' سامانه';
        $('kpiIoTotal').innerHTML = '<span class="kpi-io-part">' + toFa(res.kpis.total_student_logins || 0) + ' ورود</span><span class="kpi-io-sep">/</span><span class="kpi-io-part">' + toFa(res.kpis.total_student_logouts || 0) + ' خروج</span>';

        if (res.online_presence && typeof res.online_presence === 'object') Portal.renderDashboardOnlineCard(res.online_presence);
        if (res.cleanup_counts && typeof res.cleanup_counts === 'object') state.cleanupCounts = res.cleanup_counts;
        if (res.cloud_space) renderCloudSpaceMetrics(res.cloud_space);

        var counts = res.module_counts || {};
        var launchHtml = '';
        for (var i = 0; i < state.modules.length; i++) {
          var m = state.modules[i];
          if (!isMasterUser() && !isAdminModuleAllowed(m.module_key)) continue;
          var th = escHtml(m.color_theme || 'indigo');
          var cnt = counts[m.module_key] || 0;
          launchHtml += '<div class="mod-card mod-strip-' + th + '">' +
            '<div class="mod-card-top">' +
              '<div class="mod-icon-box' + (isValidLogoDataUrl(m.logo_data_url) ? ' has-logo' : '') + ' theme-' + th + '">' + renderModuleGraphicHtml(m) + '</div>' +
              '<div style="min-width:0;flex:1">' +
                '<div class="mod-title">' + escHtml(m.title) + '</div>' +
                '<div class="mod-desc">نسخه <b>' + escHtml(m.version) + '</b> • ' + toFa(cnt) + ' پرونده</div>' +
              '</div>' +
            '</div>' +
            '<div class="mod-footer">' +
              (m.enabled ? '<span class="pill pill-green">فعال</span>' : '<span class="pill pill-rose">مخفی</span>') +
              (isAdminModuleAllowed(m.module_key) ? '<button type="button" class="btn ' + colorBtnClass(m.color_theme) + ' btn-sm" onclick="Portal.openModule(\'' + escHtml(m.module_key) + '\', true)">' + (m.has_admin_view !== false ? 'پنل مدیریت ←' : 'ورود به سامانه ←') + '</button>' : '<span style="font-size:0.84em;color:var(--muted)">محدودشده</span>') +
            '</div>' +
          '</div>';
        }
        $('admModulesLaunchGrid').innerHTML = launchHtml || '<div style="color:var(--muted)">هنوز سامانه‌ای متصل نشده است.</div>';

        if (res.hub_security && typeof res.hub_security === 'object') {
          state.securityPolicy = extendObj(DEFAULT_SECURITY_POLICY, res.hub_security);
        }
        var sec = res.security || {};
        state.masterCodeConfigured = !!sec.master_code_configured;
        var mBadge = $('settingsMasterStatusBadge');
        if (mBadge) {
          mBadge.className = state.masterCodeConfigured ? 'pill pill-green' : 'pill pill-amber';
          mBadge.textContent = state.masterCodeConfigured ? 'فعال و محافظت‌شده ✓' : 'تنظیم‌نشده (توصیه می‌شود ثبت کنید)';
        }
        Portal.updatePassFormHints();
        var alCnt = Number((res.kpis && res.kpis.security_alerts) || 0);
        $('admSecuritySummary').innerHTML =
          '<div>• رمزنگاری: <span class="pill pill-green">AES-256-GCM فعال</span></div>' +
          '<div>• مدیر ارشد: ' + (state.masterCodeConfigured ? '<span class="pill pill-green">فعال ✓</span>' : '<span class="pill pill-amber">تنظیم‌نشده</span>') + '</div>' +
          '<div>• سپر ضدکپی کاربر: ' + (state.securityPolicy.block_right_click ? '<span class="pill pill-green">فعال ✓</span>' : '<span class="pill pill-amber">سفارشی</span>') + '</div>' +
          '<div>• قفل دامنه: ' + (sec.domain_lock ? '<span class="pill pill-green">فعال</span>' : '<span class="pill pill-amber">تنظیم در Secrets</span>') + ' • هشدارها: <b>' + toFa(alCnt) + '</b></div>';

        var scHtml = '';
        (res.by_school || []).forEach(function (r) {
          scHtml += '<div style="display:flex;justify-content:space-between;gap:8px;padding:4px 0;border-bottom:1px solid var(--border)"><span>🏫 ' + escHtml(r.label) + '</span><b>' + toFa(r.cnt) + ' نفر</b></div>';
        });
        if ($('admSchoolDist')) $('admSchoolDist').innerHTML = scHtml || '<span style="color:var(--muted)">هنوز کاربری ثبت نشده است.</span>';

        var gHtml = '';
        (res.by_grade || []).forEach(function (r) {
          gHtml += '<div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid var(--border)"><span>' + escHtml(r.label) + '</span><b>' + toFa(r.cnt) + ' نفر</b></div>';
        });
        $('admGradeDist').innerHTML = gHtml || '<span style="color:var(--muted)">هنوز کاربری ثبت نشده است.</span>';

        var mHtml = '';
        (res.by_major || []).forEach(function (r) {
          mHtml += '<div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid var(--border)"><span>' + escHtml(r.label) + '</span><b>' + toFa(r.cnt) + ' نفر</b></div>';
        });
        $('admMajorDist').innerHTML = mHtml || '<span style="color:var(--muted)">هنوز کاربری ثبت نشده است.</span>';

        $('hubVerFront').textContent = 'v' + HUB_FRONTEND_VERSION;
        $('hubVerApi').textContent = 'v' + state.hubApiVersion;
        $('hubVerPatch').textContent = state.hubPatch.patch_version || '—';

        $('hpAnnText').value = state.hubPatch.announcement_text || '';
        $('hpAnnType').value = state.hubPatch.announcement_type || 'info';
        $('hpVer').value = state.hubPatch.patch_version || '';
        $('hpCss').value = state.hubPatch.custom_css || '';
        $('hpMaint').checked = !!state.hubPatch.maintenance_mode;

        if (typeof onDone === 'function') onDone();
      });
    },

    // =================================================================
    // ADMIN: STUDENTS CRUD, BULK MODULE TOGGLE, DEMO SEED & DELETE ALL
    // =================================================================
    loadAdminStudents: function (silent) {
      vaultCall('admin_students', {}).then(function (res) {
        if (!res || !res.ok) return;
        state.modules = Array.isArray(res.modules) ? res.modules : state.modules;
        state.adminStudents = res.students || [];
        state.adminStudentsLoaded = true;
        syncDynamicModuleSelectors();
        renderNav();
        syncDynamicSchoolOptions();
        if (state.adminStudentPreview) populatePreviewStudentDropdown();
        if (!silent || state.activeSection === 'adm_students') {
          Portal.renderAdminStudents();
        }
      });
    },

    onStudentFilterChange: function () {
      state.stuPage = 1;
      Portal.renderAdminStudents();
    },

    setStudentPage: function (p) {
      state.stuPage = Math.max(1, Number(p || 1));
      Portal.renderAdminStudents();
      if ($('mainViewport')) $('mainViewport').scrollTop = 0;
    },

    setStudentPageSize: function (sz) {
      state.stuPageSize = Number(sz || 20);
      state.stuPage = 1;
      Portal.renderAdminStudents();
    },

    renderAdminStudents: function () {
      var rows = getFilteredStudents();
      var totalFiltered = rows.length;
      var pageSize = Number(state.stuPageSize || 20);
      var totalPages = pageSize > 0 ? Math.max(1, Math.ceil(totalFiltered / pageSize)) : 1;
      if (state.stuPage > totalPages) state.stuPage = totalPages;
      if (state.stuPage < 1) state.stuPage = 1;

      var startIdx = pageSize > 0 ? (state.stuPage - 1) * pageSize : 0;
      var endIdx = pageSize > 0 ? Math.min(totalFiltered, startIdx + pageSize) : totalFiltered;
      var pageRows = rows.slice(startIdx, endIdx);

      if ($('admStuCountInfo')) {
        if (totalFiltered === 0) {
          $('admStuCountInfo').textContent = '۰ از ' + toFa(state.adminStudents.length) + ' کاربر';
        } else if (totalPages > 1) {
          $('admStuCountInfo').textContent = 'نمایش ' + toFa(startIdx + 1) + ' تا ' + toFa(endIdx) + ' از ' + toFa(totalFiltered) + ' کاربر (خروجی و دسترسی گروهی روی کل ' + toFa(totalFiltered) + ' نفر اعمال می‌شود)';
        } else {
          $('admStuCountInfo').textContent = 'نمایش ' + toFa(totalFiltered) + ' از ' + toFa(state.adminStudents.length) + ' کاربر';
        }
      }

      var tbody = $('admStudentsTbody');
      var mobBox = $('admStudentsMobCards');
      var pagerEl = $('admStudentsPager');

      if (!totalFiltered) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:var(--muted);padding:22px">کاربری یافت نشد.</td></tr>';
        mobBox.innerHTML = '<div style="text-align:center;color:var(--muted);padding:18px;font-size:0.9em">کاربری یافت نشد. از دکمه‌های بالا کاربر جدید یا آزمایشی اضافه کنید.</div>';
        if (pagerEl) pagerEl.classList.add('hidden');
        return;
      }

      var isMobileLayout = window.innerWidth <= TABLE_CARD_BP;
      var tbHtml = '';
      var mbHtml = '';

      for (var i = 0; i < pageRows.length; i++) {
        var s = pageRows[i];
        var fullName = ((s.firstName || '') + ' ' + (s.lastName || '')).trim() || 'بدون نام';
        var fatherTxt = s.fatherName ? ('فرزند ' + s.fatherName) : '';
        var birthTxt = s.birthDate ? (' • ' + toFa(s.birthDate)) : '';

        var canToggleMod = hasAdmPerm('stu_toggle_modules');
        var canPrevStu   = hasAdmPerm('dash_student_preview');
        var canEditStu   = hasAdmPerm('stu_edit');
        var canWordStu   = hasAdmPerm('stu_export_word');
        var canPdfStu    = hasAdmPerm('stu_export_pdf');
        var canRevStu    = hasAdmPerm('stu_revoke_session');
        var canLockStu   = hasAdmPerm('stu_toggle_lock');
        var canDelStu    = hasAdmPerm('stu_delete_one');
        var anyRowAct    = true;

        var modChips = '';
        var allowed = s.allowed_modules || {};
        for (var m = 0; m < state.modules.length; m++) {
          var mod = state.modules[m];
          var isOn = allowed[mod.module_key] !== false;
          if (canToggleMod) {
            modChips += '<button type="button" class="mini-toggle ' + (isOn ? 'on' : 'off') + '" ' +
              'onclick="Portal.toggleStudentModule(' + s.id + ', \'' + escHtml(mod.module_key) + '\', ' + (!isOn) + ')">' +
              (isOn ? '✓ ' : '✕ ') + escHtml(getModuleShortTitle(mod, false)) +
            '</button>';
          } else {
            modChips += '<span class="mini-toggle ' + (isOn ? 'on' : 'off') + '" style="cursor:default">' +
              (isOn ? '✓ ' : '✕ ') + escHtml(getModuleShortTitle(mod, false)) +
            '</span>';
          }
        }

        if (!isMobileLayout) {
          var ioHtml = '<div class="io-stat-line">' +
            '<span class="io-badge-in" title="تعداد ورود">ورود: ' + toFa(s.login_count || 0) + '</span>' +
            '<span class="io-badge-out" title="تعداد خروج">خروج: ' + toFa(s.logout_count || 0) + '</span>' +
          '</div>' +
          '<div style="font-size:0.74em;color:var(--muted);margin-top:2px;line-height:1.55">' +
            'اولین ورود: ' + escHtml(s.first_login_at || '—') +
            '<br>آخرین ورود: ' + escHtml(s.last_login_at || '—') +
            '<br>آخرین خروج: ' + escHtml(s.last_logout_at || '—') +
          '</div>';

          tbHtml += '<tr>' +
            '<td><b>' + escHtml(fullName) + '</b>' + (s.is_online ? (' <span class="onl-badge-inline" title="' + escHtml(s.current_section_label || 'آنلاین') + '">● آنلاین</span>') : '') + '<div style="font-size:0.84em;color:var(--muted)">' + escHtml(fatherTxt + birthTxt || '—') + '</div></td>' +
            '<td><code dir="ltr">' + escHtml(toFa(s.nationalId)) + '</code>' + ioHtml + '</td>' +
            '<td>' + (s.schoolName ? ('<div class="school-chip">🏫 ' + escHtml(s.schoolName) + '</div>') : '') + '<div style="margin-top:2px">' + escHtml(s.grade || '—') + '</div><div style="font-size:0.84em;color:var(--muted)">' + escHtml(s.major || '—') + '</div></td>' +
            '<td style="font-size:0.86em"><div>📱 ' + escHtml(toFa(s.studentMobile || '—')) + (s.parentMobile ? (' | ولی: ' + escHtml(toFa(s.parentMobile))) : '') + '</div><div style="color:var(--muted)">📍 ' + escHtml(s.address || '—') + '</div></td>' +
            '<td>' + (modChips || '—') + '</td>' +
            '<td>' + (s.is_active ? '<span class="pill pill-green">فعال</span>' : '<span class="pill pill-rose">مسدود</span>') + '</td>' +
            (anyRowAct ? ('<td><div class="desk-act-wrap">' +
              '<button type="button" class="btn btn-emerald btn-sm" onclick="Portal.openActivityDossier(\'student\', ' + s.id + ')" title="خلاصه پرونده فعالیت و زمان‌بندی استفاده">📊</button> ' +
              (canPrevStu ? '<button type="button" class="btn btn-sky btn-sm" onclick="Portal.previewSpecificStudent(' + s.id + ')" title="مشاهده پنل این کاربر (فقط خواندنی)">👁️</button> ' : '') +
              (canEditStu ? '<button type="button" class="btn btn-primary btn-sm" onclick="Portal.openStudentModal(' + s.id + ')" title="ویرایش">✏️</button> ' : '') +
              ((canWordStu || canPdfStu) ? '<button type="button" class="btn btn-soft btn-sm export-dd-btn is-mini" onclick="Portal.openExportMenu(event, \'student_one\', ' + s.id + ')" title="خروجی و چاپ پرونده">📤 <span class="dd-caret">▾</span></button> ' : '') +
              (canRevStu  ? '<button type="button" class="btn btn-soft btn-sm" onclick="Portal.adminStudentRevokeSession(' + s.id + ')" title="قطع فوری نشست فعال">⚡</button> ' : '') +
              (canLockStu ? '<button type="button" class="btn btn-amber btn-sm" onclick="Portal.adminStudentToggle(' + s.id + ')">' + (s.is_active ? 'قفل' : 'باز') + '</button> ' : '') +
              (canDelStu  ? '<button type="button" class="btn btn-rose btn-sm" onclick="Portal.adminStudentDelete(' + s.id + ')">حذف</button>' : '') +
            '</div></td>') : '') + '</tr>';
        } else {
          mbHtml += '<div class="stu-mob-card">' +
            '<div class="smc-top">' +
              '<div style="min-width:0"><b style="font-size:1.05em">' + escHtml(fullName) + '</b>' + (s.is_online ? ' <span class="onl-badge-inline">● آنلاین</span>' : '') + (fatherTxt ? (' <span style="font-size:0.84em;color:var(--muted)">(' + escHtml(fatherTxt) + ')</span>') : '') + '</div>' +
              (s.is_active ? '<span class="pill pill-green">فعال</span>' : '<span class="pill pill-rose">مسدود</span>') +
            '</div>' +
            '<div class="smc-grid">' +
              '<div class="smc-kv"><span class="smc-k">کد ملی (ورود)</span><span class="smc-v"><code dir="ltr">' + escHtml(toFa(s.nationalId)) + '</code></span></div>' +
              '<div class="smc-kv"><span class="smc-k">نام مدرسه</span><span class="smc-v">' + escHtml(s.schoolName || '—') + '</span></div>' +
              '<div class="smc-kv"><span class="smc-k">پایه / رشته</span><span class="smc-v">' + escHtml((s.grade || '—') + (s.major ? (' • ' + s.major) : '')) + '</span></div>' +
              '<div class="smc-kv"><span class="smc-k">تاریخ تولد</span><span class="smc-v">' + escHtml(toFa(s.birthDate) || '—') + '</span></div>' +
              '<div class="smc-kv"><span class="smc-k">اولین ورود</span><span class="smc-v" style="font-size:0.84em">' + escHtml(s.first_login_at || '—') + '</span></div>' +
              '<div class="smc-kv"><span class="smc-k">آخرین ورود (' + toFa(s.login_count || 0) + ')</span><span class="smc-v" style="font-size:0.84em">' + escHtml(s.last_login_at || '—') + '</span></div>' +
              '<div class="smc-kv"><span class="smc-k">آخرین خروج (' + toFa(s.logout_count || 0) + ')</span><span class="smc-v" style="font-size:0.84em">' + escHtml(s.last_logout_at || '—') + '</span></div>' +
              '<div class="smc-kv"><span class="smc-k">تماس</span><span class="smc-v">' + escHtml(toFa(s.studentMobile || s.parentMobile || '—')) + '</span></div>' +
            '</div>' +
            (s.address ? ('<div style="font-size:0.84em;color:var(--muted)">📍 ' + escHtml(s.address) + '</div>') : '') +
            '<div class="smc-mods">' + (modChips || '<span style="font-size:0.84em;color:var(--muted)">بدون سامانه</span>') + '</div>' +
            (anyRowAct ? ('<div class="smc-actions">' +
              '<button type="button" class="btn btn-emerald btn-sm" onclick="Portal.openActivityDossier(\'student\', ' + s.id + ')">📊 پرونده</button>' +
              (canPrevStu ? '<button type="button" class="btn btn-sky btn-sm" onclick="Portal.previewSpecificStudent(' + s.id + ')">👁️ نمای پنل</button>' : '') +
              (canEditStu ? '<button type="button" class="btn btn-primary btn-sm" onclick="Portal.openStudentModal(' + s.id + ')">✏️ ویرایش</button>' : '') +
              ((canWordStu || canPdfStu) ? '<button type="button" class="btn btn-soft btn-sm export-dd-btn" onclick="Portal.openExportMenu(event, \'student_one\', ' + s.id + ')">📤 خروجی / چاپ <span class="dd-caret">▾</span></button>' : '') +
              (canRevStu  ? '<button type="button" class="btn btn-soft btn-sm" onclick="Portal.adminStudentRevokeSession(' + s.id + ')">⚡ نشست</button>' : '') +
              (canLockStu ? '<button type="button" class="btn btn-amber btn-sm" onclick="Portal.adminStudentToggle(' + s.id + ')">' + (s.is_active ? '🔒 قفل' : '🔓 باز') + '</button>' : '') +
              (canDelStu  ? '<button type="button" class="btn btn-rose btn-sm" onclick="Portal.adminStudentDelete(' + s.id + ')">🗑 حذف</button>' : '') +
            '</div>') : '') +
          '</div>';
        }
      }

      var anyActHdr = hasAdmPerm('dash_student_preview') || hasAdmPerm('stu_edit') || hasAdmPerm('stu_export_word') || hasAdmPerm('stu_export_pdf') || hasAdmPerm('stu_revoke_session') || hasAdmPerm('stu_toggle_lock') || hasAdmPerm('stu_delete_one');
      if ($('admStuActionsTh')) $('admStuActionsTh').classList.toggle('perm-hidden', !anyActHdr);
      if (!isMobileLayout) { tbody.innerHTML = tbHtml; mobBox.innerHTML = ''; }
      else { mobBox.innerHTML = mbHtml; tbody.innerHTML = ''; }
      applyAllVisualOverrides();

      // Render Pagination Controls when > 15 students
      if (pagerEl) {
        if (totalFiltered <= 15 && pageSize <= 20) {
          pagerEl.classList.add('hidden');
        } else {
          pagerEl.classList.remove('hidden');
          pagerEl.innerHTML =
            '<div>صفحه ' + toFa(state.stuPage) + ' از ' + toFa(totalPages) + '</div>' +
            '<div class="pager-controls">' +
              '<select class="filter-input pager-size-sel" onchange="Portal.setStudentPageSize(this.value)" title="تعداد در هر صفحه">' +
                '<option value="15"' + (pageSize === 15 ? ' selected' : '') + '>۱۵ نفر</option>' +
                '<option value="20"' + (pageSize === 20 ? ' selected' : '') + '>۲۰ نفر</option>' +
                '<option value="50"' + (pageSize === 50 ? ' selected' : '') + '>۵۰ نفر</option>' +
                '<option value="0"' + (pageSize === 0 ? ' selected' : '') + '>همه</option>' +
              '</select>' +
              '<button type="button" class="btn btn-soft btn-sm" ' + (state.stuPage <= 1 ? 'disabled ' : '') + 'onclick="Portal.setStudentPage(' + (state.stuPage - 1) + ')">قبلی</button>' +
              '<button type="button" class="btn btn-soft btn-sm" ' + (state.stuPage >= totalPages ? 'disabled ' : '') + 'onclick="Portal.setStudentPage(' + (state.stuPage + 1) + ')">بعدی</button>' +
            '</div>';
        }
      }
    },

    // Optimistic 0ms instant toggle!
    toggleStudentModule: function (uid, moduleKey, nextAllowed) {
      var stu = findStudent(uid);
      var prevVal = true;
      if (stu) {
        if (!stu.allowed_modules) stu.allowed_modules = {};
        prevVal = stu.allowed_modules[moduleKey] !== false;
        stu.allowed_modules[moduleKey] = !!nextAllowed;
        Portal.renderAdminStudents(); // Immediate 0ms visual feedback!
      }
      vaultCall('admin_student_toggle_module', { user_id: uid, module_key: moduleKey, allowed: !!nextAllowed }).then(function (res) {
        if (!res || !res.ok) {
          if (stu) { stu.allowed_modules[moduleKey] = prevVal; Portal.renderAdminStudents(); }
          showAlert('admStuAlert', (res && res.error) || 'خطا در تغییر دسترسی', 'err');
        }
      }).catch(function () {
        if (stu) { stu.allowed_modules[moduleKey] = prevVal; Portal.renderAdminStudents(); }
        showAlert('admStuAlert', 'خطا در ارتباط با سرور.', 'err');
      });
    },

    // Bulk Enable / Disable a Selected Dynamic System for All Filtered Students (Optimistic 0ms!)
    bulkSetModuleAccess: function (allowed) {
      var sel = $('admBulkModSelect');
      var mk = sel ? sel.value : '';
      if (!mk) { showAlert('admStuAlert', 'لطفاً ابتدا یک سامانه انتخاب کنید.', 'warn'); return; }
      var rows = getFilteredStudents();
      if (!rows.length) { showAlert('admStuAlert', 'هیچ کاربری در فهرست فعلی وجود ندارد.', 'warn'); return; }

      var mod = findModule(mk);
      var modName = mod ? mod.title : mk;
      Portal.openConfirmModal({
        tone: allowed ? 'info' : 'warn',
        icon: allowed ? '✅' : '⛔',
        title: (allowed ? 'فعال‌سازی گروهی سامانه' : 'غیرفعال‌سازی گروهی سامانه'),
        descHtml: 'سامانه <b>«' + escHtml(modName) + '»</b> برای <b>' + toFa(rows.length) + ' کاربر</b> موجود در فهرست ' + (allowed ? 'فعال' : 'غیرفعال') + ' شود؟',
        confirmText: allowed ? '✓ فعال برای همه' : '✕ غیرفعال برای همه',
        btnClass: allowed ? 'btn-emerald' : 'btn-rose',
        onConfirm: function (done) {
          var ids = [];
          for (var i = 0; i < rows.length; i++) {
            ids.push(rows[i].id);
            if (!rows[i].allowed_modules) rows[i].allowed_modules = {};
            rows[i].allowed_modules[mk] = !!allowed;
          }
          Portal.renderAdminStudents();
          vaultCall('admin_students_bulk_module', { module_key: mk, allowed: !!allowed, user_ids: ids }).then(function (res) {
            if (!res || !res.ok) {
              Portal.loadAdminStudents(false);
              done(false, (res && res.error) || 'خطا در اعمال گروهی');
              return;
            }
            done(true);
            showAlert('admStuAlert', res.message, 'ok');
          }).catch(function () {
            Portal.loadAdminStudents(false);
            done(false, 'خطا در ارتباط با سرور.');
          });
        }
      });
    },

    // Add 1 or 5 Demo Students instantly!
    seedDemoStudents: function (count) {
      var alertId = (state.activeSection === 'adm_students') ? 'admStuAlert' : 'admDashAlert';
      showAlert(alertId, 'در حال ایجاد ' + toFa(count) + ' کاربر آزمایشی...', 'info');
      vaultCall('admin_students_seed_demo', { count: count }).then(function (res) {
        if (!res || !res.ok) { showAlert(alertId, (res && res.error) || 'خطا در افزودن آزمایشی', 'err'); return; }
        var sampleCodes = (res.codes && res.codes.length) ? res.codes.slice(0, 3) : [];
        var extraCnt = Math.max(0, Number(res.created_count || sampleCodes.length) - sampleCodes.length);
        var codesTxt = sampleCodes.length ? (' (نمونه کد: ' + toFa(sampleCodes.join(' ، ')) + (extraCnt > 0 ? (' و ' + toFa(extraCnt) + ' کد دیگر') : '') + ')') : '';
        showAlert(alertId, res.message + codesTxt, 'ok');
        Portal.loadAdminStudents(false);
        Portal.loadAdminOverview();
      }).catch(function () {
        showAlert(alertId, 'خطا در ارتباط با سرور.', 'err');
      });
    },

    // Delete ALL Students with strong confirmation
    deleteAllStudents: function () {
      var alertId = (state.activeSection === 'adm_students') ? 'admStuAlert' : 'admDashAlert';
      Portal.openConfirmModal({
        tone: 'danger',
        icon: '🎓',
        title: 'پاک کردن همه کاربران (' + toFa(Portal.getLiveCleanupCounts().total_students) + ' نفر)',
        descHtml: '⚠️ با تأیید این عملیات، <b>تمام کاربران، کدهای ورود و پرونده‌های آن‌ها</b> برای همیشه پاک می‌شوند.<br><span style="font-size:0.9em;opacity:0.86">حساب‌های مدیریت، سامانه‌های متصل و تنظیمات پوسته دست‌نخورده باقی می‌مانند.</span>',
        requireCheck: true,
        checkLabel: 'متوجه‌ام که این عملیات غیرقابل بازگشت است و همه کاربران پاک شوند.',
        confirmText: '🗑️ تأیید و پاک کردن همه کاربران',
        btnClass: 'btn-rose',
        onConfirm: function (done) {
          vaultCall('admin_students_delete_all', { confirm: true }).then(function (res) {
            if (!res || !res.ok) { done(false, (res && res.error) || 'خطا در پاک‌سازی'); return; }
            done(true);
            state.adminStudents = [];
            Portal.renderAdminStudents();
            Portal.loadAdminOverview();
            hideAlert(alertId);
            showToast(res.message || 'تمامی کاربران با موفقیت پاکسازی شدند.', 'ok', 3600);
          }).catch(function () {
            done(false, 'خطا در ارتباط با سرور.');
          });
        }
      });
    },

    openStudentModal: function (uid) {
      if (!hasAdmPerm(uid ? 'stu_edit' : 'stu_create')) return;
      showAlert('stuModalAlert', '');
      var stu = uid ? findStudent(uid) : null;
      $('sm_userId').value = stu ? String(stu.id) : '0';
      $('stuModalTitle').textContent = stu
        ? ('✏️ ویرایش: ' + (((stu.firstName || '') + ' ' + (stu.lastName || '')).trim() || stu.nationalId))
        : '➕ ثبت کاربر جدید';

      $('sm_nationalId').value = stu ? (stu.nationalId || '') : '';
      $('sm_isActive').checked = stu ? !!stu.is_active : true;
      $('sm_firstName').value = stu ? (stu.firstName || '') : '';
      $('sm_lastName').value = stu ? (stu.lastName || '') : '';
      $('sm_fatherName').value = stu ? (stu.fatherName || '') : '';
      $('sm_birthDate').value = stu ? (stu.birthDate || '') : '';
      $('sm_studentMobile').value = stu ? (stu.studentMobile || '') : '';
      $('sm_parentMobile').value = stu ? (stu.parentMobile || '') : '';
      $('sm_grade').value = stu ? (stu.grade || '') : '';
      $('sm_major').value = stu ? (stu.major || '') : '';
      var defSc = '';
      if (!stu && !isMasterUser() && state.adminPermissions && Array.isArray(state.adminPermissions.allowed_schools) && state.adminPermissions.allowed_schools.length === 1) {
        defSc = state.adminPermissions.allowed_schools[0];
      }
      $('sm_schoolName').value = stu ? (stu.schoolName || '') : defSc;
      Portal.closeJalaliPicker();
      syncDynamicSchoolOptions();
      $('sm_address').value = stu ? (stu.address || '') : '';
      $('sm_gpa').value = stu ? (stu.gpa || '') : '';
      $('sm_notes').value = stu ? (stu.notes || '') : '';

      var allowed = (stu && stu.allowed_modules) ? stu.allowed_modules : {};
      var box = $('sm_modulesAccessBox');
      var mHtml = '';
      for (var i = 0; i < state.modules.length; i++) {
        var m = state.modules[i];
        var chk = stu ? (allowed[m.module_key] !== false) : true;
        mHtml += '<label class="mod-access-chip"><input type="checkbox" class="sm-mod-chk" data-mkey="' + escHtml(m.module_key) + '"' + (chk ? ' checked' : '') + '><span style="display:inline-flex;align-items:center;gap:5px">' + renderModuleMiniHtml(m) + '<span>' + escHtml(shortModuleTitle(m.title, false)) + '</span></span></label>';
      }
      box.innerHTML = mHtml || '<span style="color:var(--muted)">هیچ سامانه‌ای ثبت نشده است.</span>';

      $('studentModal').classList.remove('hidden');
      setTimeout(function () { $('sm_nationalId').focus(); }, 60);
    },

    closeStudentModal: function () { Portal.closeJalaliPicker(); $('studentModal').classList.add('hidden'); },

    toggleJalaliPicker: function (ev) {
      if (ev && ev.stopPropagation) ev.stopPropagation();
      var pop = $('jalaliPickerPop');
      if (!pop) return;
      if (!pop.classList.contains('hidden')) {
        pop.classList.add('hidden');
        return;
      }
      var parsed = parseJalaliStr($('sm_birthDate') ? $('sm_birthDate').value : '');
      state.jpYear = parsed ? parsed.y : 1388;
      state.jpMonth = parsed ? parsed.m : 1;
      renderJalaliPickerBody();
      pop.classList.remove('hidden');
      setTimeout(function () { if (pop.scrollIntoView) { try { pop.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {} } }, 30);
    },

    closeJalaliPicker: function () {
      var pop = $('jalaliPickerPop');
      if (pop) pop.classList.add('hidden');
    },

    setJalaliMonth: function (m) {
      state.jpMonth = Math.min(12, Math.max(1, Number(m || 1)));
      renderJalaliPickerBody();
    },

    setJalaliYear: function (y) {
      state.jpYear = Math.min(1405, Math.max(1350, Number(y || 1388)));
      renderJalaliPickerBody();
    },

    stepJalaliMonth: function (delta) {
      var m = (state.jpMonth || 1) + Number(delta || 0);
      var y = state.jpYear || 1388;
      if (m < 1) { m = 12; y--; }
      else if (m > 12) { m = 1; y++; }
      if (y < 1350) y = 1350;
      if (y > 1405) y = 1405;
      state.jpYear = y;
      state.jpMonth = m;
      renderJalaliPickerBody();
    },

    pickJalaliDate: function (y, m, d) {
      var pad2 = function (n) { return n < 10 ? ('0' + n) : String(n); };
      var formatted = toFa(String(y) + '/' + pad2(m) + '/' + pad2(d));
      if ($('sm_birthDate')) $('sm_birthDate').value = formatted;
      Portal.closeJalaliPicker();
    },

    clearBirthDate: function () {
      if ($('sm_birthDate')) $('sm_birthDate').value = '';
      Portal.closeJalaliPicker();
    },



    // =================================================================
    // V9.4 SMART STUDENT FILE IMPORTER (EXCEL / WORD / PDF)
    // =================================================================
    openImportStudentsModal: function (preloadedRows) {
      if (!hasAdmPerm('stu_import')) return;
      showAlert('impModalAlert', '');
      setInlineStatus('impInlineStatus', '', '');
      Portal.clearDroppedFile('impStudentsFile');

      // Populate module access checkboxes
      var mBox = $('impModulesBox');
      if (mBox) {
        var mHtml = '';
        for (var i = 0; i < state.modules.length; i++) {
          var m = state.modules[i];
          mHtml += '<label class="mod-access-chip"><input type="checkbox" class="imp-mod-chk" data-mkey="' + escHtml(m.module_key) + '" checked><span style="display:inline-flex;align-items:center;gap:5px">' + renderModuleMiniHtml(m) + '<span>' + escHtml(shortModuleTitle(m.title, false)) + '</span></span></label>';
        }
        mBox.innerHTML = mHtml || '<span style="color:var(--muted)">سامانه‌ای ثبت نشده است.</span>';
      }

      if (Array.isArray(preloadedRows) && preloadedRows.length) {
        state.importedCandidates = preloadedRows.map(function (r) { return extendObj({ _selected: true }, r); });
        Portal.renderImportPreviewList();
        $('impPreviewSection').classList.remove('hidden');
        $('btnConfirmBulkImport').classList.remove('hidden');
      } else {
        state.importedCandidates = [];
        $('impPreviewSection').classList.add('hidden');
        $('btnConfirmBulkImport').classList.add('hidden');
        if ($('impPreviewList')) $('impPreviewList').innerHTML = '';
      }

      $('importStudentsModal').classList.remove('hidden');
    },

    closeImportStudentsModal: function () {
      $('importStudentsModal').classList.add('hidden');
      state.importedCandidates = [];
    },

    downloadSampleStudentsExcel: function () {
      if (!window.SMStudentImporter) return;
      downloadFile('Sample_Users_Import.xls', window.SMStudentImporter.buildSampleExcelHtml(), 'application/vnd.ms-excel;charset=utf-8');
      showToast('فایل نمونه Excel دانلود شد.', 'ok', 2800);
    },

    handleSingleModalImportFile: function (ev) {
      var file = ev.target && ev.target.files && ev.target.files[0];
      if (!file || !window.SMStudentImporter) return;
      showAlert('stuModalAlert', 'در حال خواندن و استخراج اطلاعات از فایل...', 'info');
      window.SMStudentImporter.parseFile(file).then(function (rows) {
        if ($('smQuickImportFile')) $('smQuickImportFile').value = '';
        if (!rows || !rows.length) {
          showAlert('stuModalAlert', 'هیچ ردیف معتبری شامل کد ملی در این فایل یافت نشد.', 'warn');
          return;
        }
        if (rows.length === 1) {
          var s = rows[0];
          $('sm_nationalId').value = s.nationalId || '';
          $('sm_isActive').checked = s.is_active !== false;
          $('sm_firstName').value = s.firstName || '';
          $('sm_lastName').value = s.lastName || '';
          $('sm_fatherName').value = s.fatherName || '';
          $('sm_birthDate').value = s.birthDate ? toFa(s.birthDate) : '';
          $('sm_studentMobile').value = s.studentMobile || '';
          $('sm_parentMobile').value = s.parentMobile || '';
          $('sm_grade').value = s.grade || '';
          $('sm_major').value = s.major || '';
          $('sm_schoolName').value = s.schoolName || '';
          $('sm_address').value = s.address || '';
          $('sm_gpa').value = s.gpa || '';
          $('sm_notes').value = s.notes || '';
          showAlert('stuModalAlert', 'مشخصات کاربر از فایل استخراج و در فرم جایگذاری شد. بررسی کرده و ذخیره کنید.', 'ok');
        } else {
          // Multiple students detected -> switch seamlessly to Bulk Import Preview Modal!
          Portal.closeStudentModal();
          Portal.openImportStudentsModal(rows);
          showAlert('impModalAlert', toFa(rows.length) + ' کاربر از فایل استخراج شد. پس از بررسی روی «ثبت نهایی» بزنید.', 'ok');
        }
      }).catch(function (err) {
        if ($('smQuickImportFile')) $('smQuickImportFile').value = '';
        showAlert('stuModalAlert', (err && err.message) || 'خطا در خواندن فایل.', 'err');
      });
    },

    handleImportStudentsFile: function (ev) {
      var file = ev.target && ev.target.files && ev.target.files[0];
      if (!file || !window.SMStudentImporter) return;
      Portal.syncGenericDropZoneUi('impStudentsFile', file, false);
      setInlineStatus('impInlineStatus', 'loading', 'در حال خواندن و تحلیل فایل...');
      showAlert('impModalAlert', '');

      window.SMStudentImporter.parseFile(file).then(function (rows) {
        if (!rows || !rows.length) {
          state.importedCandidates = [];
          $('impPreviewSection').classList.add('hidden');
          $('btnConfirmBulkImport').classList.add('hidden');
          setInlineStatus('impInlineStatus', 'err', 'هیچ کاربری با کد ملی معتبر در این فایل شناسایی نشد.');
          return;
        }
        state.importedCandidates = rows.map(function (r) { return extendObj({ _selected: true }, r); });
        Portal.renderImportPreviewList();
        $('impPreviewSection').classList.remove('hidden');
        $('btnConfirmBulkImport').classList.remove('hidden');
        setInlineStatus('impInlineStatus', 'ok', toFa(rows.length) + ' کاربر با موفقیت از فایل استخراج شد.');
      }).catch(function (err) {
        setInlineStatus('impInlineStatus', 'err', (err && err.message) || 'خطا در پردازش فایل.');
      });
    },

    renderImportPreviewList: function () {
      var listEl = $('impPreviewList');
      if (!listEl) return;
      var rows = state.importedCandidates || [];
      var existingMap = {};
      for (var e = 0; e < state.adminStudents.length; e++) {
        existingMap[toEn(String(state.adminStudents[e].nationalId || '')).trim()] = true;
      }

      var selCnt = 0;
      var dupCnt = 0;
      var html = '';
      for (var i = 0; i < rows.length; i++) {
        var r = rows[i];
        var isDup = !!existingMap[r.nationalId];
        if (isDup) dupCnt++;
        if (r._selected) selCnt++;
        var fullName = ((r.firstName || '') + ' ' + (r.lastName || '')).trim() || 'بدون نام';
        var extras = [];
        if (r.fatherName) extras.push('پدر: ' + r.fatherName);
        if (r.schoolName) extras.push('🏫 ' + r.schoolName);
        if (r.grade) extras.push(r.grade);
        if (r.major) extras.push(r.major);
        if (r.studentMobile) extras.push('📱 ' + toFa(r.studentMobile));
        if (r.birthDate) extras.push('تولد: ' + toFa(r.birthDate));

        html += '<label class="imp-row-item" style="cursor:pointer">' +
          '<input type="checkbox" ' + (r._selected ? 'checked ' : '') + 'onchange="Portal.toggleImportRow(' + i + ', this.checked)">' +
          '<div class="imp-row-main">' +
            '<div style="min-width:0">' +
              '<b>' + toFa(i + 1) + '. ' + escHtml(fullName) + '</b> ' +
              '<code dir="ltr">' + escHtml(toFa(r.nationalId)) + '</code>' +
              (extras.length ? ('<div class="imp-row-meta">' + escHtml(extras.join(' • ')) + '</div>') : '') +
            '</div>' +
            (isDup ? '<span class="pill pill-amber">تکراری</span>' : '<span class="pill pill-green">جدید</span>') +
          '</div>' +
        '</label>';
      }
      listEl.innerHTML = html;

      if ($('impSelectAll')) $('impSelectAll').checked = (selCnt === rows.length && rows.length > 0);
      if ($('impSummaryPill')) {
        $('impSummaryPill').textContent = toFa(selCnt) + ' انتخاب‌شده از ' + toFa(rows.length) + (dupCnt ? (' (' + toFa(dupCnt) + ' تکراری)') : '');
      }
      if ($('btnConfirmBulkImport')) {
        $('btnConfirmBulkImport').disabled = (selCnt === 0);
      }
    },

    toggleAllImportRows: function (checked) {
      for (var i = 0; i < state.importedCandidates.length; i++) {
        state.importedCandidates[i]._selected = !!checked;
      }
      Portal.renderImportPreviewList();
    },

    toggleImportRow: function (idx, checked) {
      if (state.importedCandidates[idx]) {
        state.importedCandidates[idx]._selected = !!checked;
      }
      Portal.renderImportPreviewList();
    },

    confirmBulkImportStudents: function () {
      var selected = [];
      for (var i = 0; i < state.importedCandidates.length; i++) {
        if (state.importedCandidates[i]._selected) {
          var copy = extendObj({}, state.importedCandidates[i]);
          delete copy._selected;
          selected.push(copy);
        }
      }
      if (!selected.length) {
        setInlineStatus('impInlineStatus', 'err', 'حداقل یک کاربر را انتخاب کنید.');
        return;
      }

      var allowedMap = {};
      var chks = document.querySelectorAll('.imp-mod-chk');
      for (var m = 0; m < chks.length; m++) {
        allowedMap[chks[m].getAttribute('data-mkey')] = !!chks[m].checked;
      }

      var btn = $('btnConfirmBulkImport');
      if (btn) btn.disabled = true;
      setInlineStatus('impInlineStatus', 'loading', 'در حال ثبت ' + toFa(selected.length) + ' کاربر در فضای ابری...');

      vaultCall('admin_students_bulk_import', {
        students: selected,
        duplicate_mode: $('impDupMode') ? $('impDupMode').value : 'update',
        allowed_modules: allowedMap
      }).then(function (res) {
        if (btn) btn.disabled = false;
        if (!res || !res.ok) {
          setInlineStatus('impInlineStatus', 'err', (res && res.error) || 'خطا در ثبت گروهی.');
          return;
        }
        Portal.closeImportStudentsModal();
        showAlert('admStuAlert', res.message || 'ورود گروهی با موفقیت انجام شد.', 'ok');
        Portal.loadAdminStudents(false);
        Portal.loadAdminOverview();
      }).catch(function () {
        if (btn) btn.disabled = false;
        setInlineStatus('impInlineStatus', 'err', 'خطا در ارتباط با سرور.');
      });
    },

    saveStudentModal: function (ev) {
      ev.preventDefault();
      var allowedMap = {};
      var chks = document.querySelectorAll('.sm-mod-chk');
      for (var i = 0; i < chks.length; i++) allowedMap[chks[i].getAttribute('data-mkey')] = !!chks[i].checked;

      var payload = {
        user_id: Number($('sm_userId').value || 0),
        nationalId: toEn($('sm_nationalId').value.trim()),
        is_active: $('sm_isActive').checked,
        firstName: $('sm_firstName').value.trim(),
        lastName: $('sm_lastName').value.trim(),
        fatherName: $('sm_fatherName').value.trim(),
        birthDate: $('sm_birthDate').value.trim(),
        studentMobile: toEn($('sm_studentMobile').value.trim()),
        parentMobile: toEn($('sm_parentMobile').value.trim()),
        grade: $('sm_grade').value,
        major: $('sm_major').value,
        schoolName: $('sm_schoolName').value.trim(),
        address: $('sm_address').value.trim(),
        gpa: $('sm_gpa').value.trim(),
        notes: $('sm_notes').value.trim(),
        allowed_modules: allowedMap
      };

      showAlert('stuModalAlert', 'در حال ذخیره پرونده...', 'info');
      vaultCall('admin_student_save', payload).then(function (res) {
        if (!res || !res.ok) { showAlert('stuModalAlert', (res && res.error) || 'خطا در ذخیره پرونده.', 'err'); return; }
        Portal.closeStudentModal();
        showAlert('admStuAlert', res.message, 'ok');
        if (state.activeSection === 'adm_students') Portal.loadAdminStudents(false);
        else Portal.showAdminTab('students');
        Portal.loadAdminOverview();
      }).catch(function () { showAlert('stuModalAlert', 'خطا در ارتباط با سرور.', 'err'); });
    },

    // Optimistic 0ms Active/Lock Toggle!
    adminStudentToggle: function (uid) {
      var stu = findStudent(uid);
      var prev = stu ? stu.is_active : true;
      if (stu) { stu.is_active = !prev; Portal.renderAdminStudents(); }
      vaultCall('admin_student_action', { sub_action: 'toggle_active', user_id: uid }).then(function (res) {
        if (!res || !res.ok) {
          if (stu) { stu.is_active = prev; Portal.renderAdminStudents(); }
          showAlert('admStuAlert', (res && res.error) || 'خطا در تغییر وضعیت', 'err');
        }
      }).catch(function () {
        if (stu) { stu.is_active = prev; Portal.renderAdminStudents(); }
      });
    },

    // Optimistic 0ms Single Student Delete!
    adminStudentDelete: function (uid) {
      var stu = findStudent(uid);
      var stuLabel = stu ? ((((stu.firstName || '') + ' ' + (stu.lastName || '')).trim()) || stu.nationalId || '') : '';
      Portal.openConfirmModal({
        tone: 'danger',
        icon: '🗑️',
        title: stuLabel ? ('حذف کاربر «' + stuLabel + '»') : 'حذف کاربر',
        descHtml: 'آیا از حذف کامل این کاربر، کد ورود و داده‌های ثبت‌شده او مطمئن هستید؟',
        confirmText: '🗑️ حذف کاربر',
        btnClass: 'btn-rose',
        onConfirm: function (done) {
          var backupList = state.adminStudents.slice();
          state.adminStudents = state.adminStudents.filter(function (s) { return Number(s.id) !== Number(uid); });
          Portal.renderAdminStudents();
          vaultCall('admin_student_action', { sub_action: 'delete', user_id: uid }).then(function (res) {
            if (!res || !res.ok) {
              state.adminStudents = backupList;
              Portal.renderAdminStudents();
              done(false, (res && res.error) || 'خطا در حذف');
              return;
            }
            done(true);
            showAlert('admStuAlert', res.message, 'ok');
            Portal.loadAdminOverview();
          }).catch(function () {
            state.adminStudents = backupList;
            Portal.renderAdminStudents();
            done(false, 'خطا در ارتباط با سرور.');
          });
        }
      });
    },

    exportStudents: function (format) {
      var pNeed = format === 'excel' ? 'stu_export_excel' : (format === 'word' ? 'stu_export_word' : 'stu_export_pdf');
      if (!hasAdmPerm(pNeed)) { showAlert('admStuAlert', 'دسترسی این نوع خروجی برای شما غیرفعال است.', 'err'); return; }
      var rows = getFilteredStudents();
      if (!rows.length) { showAlert('admStuAlert', 'هیچ کاربری برای خروجی گرفتن وجود ندارد.', 'warn'); return; }
      var title = 'فهرست مشخصات، کدهای ورود و آمار کاربران';
      if (format === 'excel') {
        downloadFile('Users_List.xls', buildExcelExportHtml(rows, title), 'application/vnd.ms-excel;charset=utf-8');
        showAlert('admStuAlert', '✓ فایل Excel (.xls) دانلود شد.', 'ok');
      } else if (format === 'word') {
        downloadFile('Users_List.doc', buildPrintAndWordListHtml(rows, title), 'application/msword;charset=utf-8');
        showAlert('admStuAlert', '✓ فایل Word (.doc) دانلود شد.', 'ok');
      } else if (format === 'pdf') {
        openInAppPrintPreview(buildPrintAndWordListHtml(rows, title), 'Print / PDF — فهرست کاربران', 'Users_List.doc');
      }
    },

    exportSingleStudent: function (uid, format) {
      if (!hasAdmPerm(format === 'word' ? 'stu_export_word' : 'stu_export_pdf')) { showAlert('admStuAlert', 'دسترسی این نوع خروجی برای شما غیرفعال است.', 'err'); return; }
      var s = findStudent(uid);
      if (!s) return;
      var html = buildSingleStudentCardHtml(s);
      var fname = 'User_' + (s.nationalId || s.id) + '.doc';
      if (format === 'word') {
        downloadFile(fname, html, 'application/msword;charset=utf-8');
        showAlert('admStuAlert', '✓ پرونده فردی Word دانلود شد.', 'ok');
      } else {
        var fullName = ((s.firstName || '') + ' ' + (s.lastName || '')).trim() || s.nationalId;
        openInAppPrintPreview(html, 'پرونده فردی: ' + fullName, fname);
      }
    },

    // =================================================================
    // ADMIN: MODULES REGISTRY, UPDATER, HUB PATCH, BACKUP & AUDIT
    // =================================================================
    loadAdminModules: function () {
      vaultCall('admin_vault_list_modules', {}).then(function (res) {
        if (!res || !res.ok) return;
        state.modules = Array.isArray(res.modules) ? res.modules : [];
        syncDynamicModuleSelectors();
        renderNav();

        var html = '';
        var selOpts = '';
        for (var i = 0; i < state.modules.length; i++) {
          var m = state.modules[i];
          var th = escHtml(m.color_theme || 'indigo');
          var kb = Math.round((m.orig_bytes || 0) / 1024);
          selOpts += '<option value="' + escHtml(m.module_key) + '">' + escHtml((m.icon || '📦') + ' ' + m.title) + '</option>';

          html += '<div class="mod-card mod-strip-' + th + '">' +
            '<div class="mod-card-top">' +
              '<div class="mod-icon-box' + (isValidLogoDataUrl(m.logo_data_url) ? ' has-logo' : '') + ' theme-' + th + '">' + renderModuleGraphicHtml(m) + '</div>' +
              '<div style="flex:1;min-width:0">' +
                '<div class="mod-title">' + escHtml(m.title) + '</div>' +
                '<div class="mod-desc" style="margin-bottom:5px">' + escHtml(m.subtitle || '—') + '</div>' +
                '<div style="font-size:0.86em;line-height:1.8">' +
                  (m.is_starter ? '<span class="pill pill-amber">نسخه اولیه</span> ' : '<span class="pill pill-green">نصب کامل ✓</span> ') +
                  (m.enabled ? '<span class="pill pill-green">فعال</span>' : '<span class="pill pill-rose">مخفی</span>') +
                  '<br>نام در منوی راست: <b>' + escHtml(getModuleShortTitle(m, false)) + '</b>' + (m.short_title ? ' <span class="pill pill-indigo" style="font-size:0.78em;padding:1px 6px">سفارشی</span>' : '') + '<br>نسخه: <b>' + escHtml(m.version) + '</b> • حجم: <b>' + toFa(kb) + ' KB</b>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="mod-footer" style="justify-content:flex-end">' +
              (isAdminModuleAllowed(m.module_key) ? '<button type="button" class="btn btn-emerald btn-sm" onclick="Portal.openModule(\'' + escHtml(m.module_key) + '\', true)">ورود</button>' : '') +
              (hasAdmPerm('mod_toggle_visible') ? '<button type="button" class="btn btn-soft btn-sm" onclick="Portal.toggleModuleEnabled(\'' + escHtml(m.module_key) + '\', ' + (!m.enabled) + ')">' + (m.enabled ? 'مخفی' : 'فعال') + '</button>' : '') +
              (hasAdmPerm('mod_edit') ? '<button type="button" class="btn btn-soft btn-sm" onclick="Portal.openModuleEditModal(\'' + escHtml(m.module_key) + '\')">✏️ ویرایش</button>' : '') +
              (hasAdmPerm('mod_update_core') ? '<button type="button" class="btn btn-primary btn-sm" onclick="Portal.selectModuleForUpdate(\'' + escHtml(m.module_key) + '\')">🔄 آپدیت</button>' : '') +
              (hasAdmPerm('mod_delete') ? '<button type="button" class="btn btn-rose btn-sm" onclick="Portal.deleteModule(\'' + escHtml(m.module_key) + '\')">حذف</button>' : '') +
            '</div>' +
          '</div>';
        }
        $('admModulesManagerList').innerHTML = html || '<div style="color:var(--muted)">هنوز سامانه‌ای متصل نشده است.</div>';
        $('upModKey').innerHTML = selOpts;
        Portal.syncUpdateModShortTitle();
        applyAllVisualOverrides();

        var rps = res.restore_points || [];
        if (!rps.length) {
          $('vaultRestorePointsList').innerHTML = '<div style="color:var(--muted)">هنوز نقطه بازیابی ثبت نشده است.</div>';
        } else {
          var rHtml = '';
          for (var j = 0; j < rps.length; j++) {
            var r = rps[j];
            rHtml += '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid var(--border)">' +
              '<div style="min-width:0"><b>' + escHtml(r.module_key) + ' — ' + escHtml(r.version) + '</b><div style="font-size:0.84em;color:var(--muted)">' + escHtml(r.packed_at) + ' (' + toFa(r.size_kb) + ' KB)</div></div>' +
              '<button type="button" class="btn btn-amber btn-sm" onclick="Portal.rollbackModule(\'' + escHtml(r.filename) + '\')">بازگردانی</button>' +
            '</div>';
          }
          $('vaultRestorePointsList').innerHTML = rHtml;
        }
      });
    },

    selectModuleForUpdate: function (mk) {
      expandPanelContaining($('upModKey'));
      $('upModKey').value = mk;
      Portal.syncUpdateModShortTitle();
      if ($('upModVer') && $('upModVer').blur) {
        try { $('upModVer').blur(); } catch (e) {}
      }
      $('upModKey').scrollIntoView({ behavior: 'smooth', block: 'center' });
    },

    onModTitleChanged: function (which) {
      var isNew = (which === 'new');
      var isUp  = (which === 'up');
      var titleEl = $(isNew ? 'newModTitle' : (isUp ? 'upModTitle' : 'em_title'));
      var shortEl = $(isNew ? 'newModShortTitle' : (isUp ? 'upModShortTitle' : 'em_shortTitle'));
      var hintEl  = $(isNew ? 'newModShortTitleHint' : (isUp ? 'upModShortTitleHint' : 'emShortTitleHint'));
      var titleVal = titleEl ? titleEl.value.trim() : '';
      var defShort = titleVal ? shortModuleTitle(titleVal, false) : '';
      if (hintEl) {
        hintEl.textContent = defShort ? ('پیش‌فرض منو: «' + defShort + '»') : 'پیش‌فرض منو: —';
      }
      if (shortEl && shortEl.dataset.manual !== '1') {
        shortEl.value = defShort;
      }
      if (isNew) {
        var keyEl = $('newModKey');
        var kHint = $('newModKeyHint');
        var srcFileName = state.draftNewModFile ? state.draftNewModFile.name : '';
        var autoKey = titleVal ? suggestSmartModuleIdentity(titleVal, srcFileName).key : '';
        if (kHint) kHint.textContent = autoKey ? ('شناسه خودکار: ' + autoKey) : 'شناسه خودکار: —';
        if (keyEl && keyEl.dataset.manual !== '1') {
          keyEl.value = autoKey;
        }
      }
    },

    onModKeyInput: function () {
      var el = $('newModKey');
      if (el) el.dataset.manual = el.value.trim() ? '1' : '0';
    },

    resetModKeyToAuto: function () {
      var keyEl = $('newModKey');
      var titleEl = $('newModTitle');
      var kHint = $('newModKeyHint');
      var titleVal = titleEl ? titleEl.value.trim() : '';
      var srcFileName = state.draftNewModFile ? state.draftNewModFile.name : '';
      var autoKey = (titleVal || srcFileName) ? suggestSmartModuleIdentity(titleVal, srcFileName).key : '';
      if (keyEl) {
        keyEl.value = autoKey;
        keyEl.dataset.manual = '0';
      }
      if (kHint) kHint.textContent = autoKey ? ('شناسه خودکار: ' + autoKey) : 'شناسه خودکار: —';
    },

    onModShortTitleInput: function (which) {
      var idMap = { new: 'newModShortTitle', edit: 'em_shortTitle', up: 'upModShortTitle' };
      var el = $(idMap[which]);
      if (el) el.dataset.manual = el.value.trim() ? '1' : '0';
    },

    resetModShortTitleToDefault: function (which) {
      if (which === 'up') {
        var upT = $('upModTitle') ? $('upModTitle').value.trim() : '';
        var mod = findModule($('upModKey') ? $('upModKey').value : '');
        var defUp = upT ? shortModuleTitle(upT, false) : (mod ? shortModuleTitle(mod.title || mod.module_key, false) : '');
        if ($('upModShortTitle')) {
          $('upModShortTitle').value = defUp;
          $('upModShortTitle').dataset.manual = '0';
        }
        if ($('upModShortTitleHint')) {
          $('upModShortTitleHint').textContent = defUp ? ('پیش‌فرض منو: «' + defUp + '»') : 'پیش‌فرض منو: —';
        }
        return;
      }
      var isNew = (which === 'new');
      var titleEl = $(isNew ? 'newModTitle' : 'em_title');
      var shortEl = $(isNew ? 'newModShortTitle' : 'em_shortTitle');
      var hintEl  = $(isNew ? 'newModShortTitleHint' : 'emShortTitleHint');
      var defVal  = (titleEl && titleEl.value.trim()) ? shortModuleTitle(titleEl.value.trim(), false) : '';
      if (shortEl) {
        shortEl.value = defVal;
        shortEl.dataset.manual = '0';
      }
      if (hintEl) {
        hintEl.textContent = defVal ? ('پیش‌فرض منو: «' + defVal + '»') : 'پیش‌فرض منو: —';
      }
    },

    onModVersionInput: function (which) {
      var map = {
        up:   { inp: 'upModVer',  hint: 'upModVerHint' },
        new:  { inp: 'newModVer', hint: 'newModVerHint' },
        edit: { inp: 'em_version', hint: 'emVerHint' }
      };
      var cfg = map[which];
      if (!cfg) return;
      var inp = $(cfg.inp);
      var hint = $(cfg.hint);
      var val = inp ? inp.value.trim() : '';
      if (inp) inp.dataset.manual = val ? '1' : '0';
      if (hint) {
        if (val) {
          hint.className = 'mod-ver-hint is-manual';
          hint.textContent = 'نسخه دستی واردشده: «' + val + '»';
        } else {
          Portal.refreshModVersionHint(which, null);
        }
      }
    },

    refreshModVersionHint: function (which, meta) {
      var map = {
        up:   { inp: 'upModVer',   hint: 'upModVerHint' },
        new:  { inp: 'newModVer',  hint: 'newModVerHint' },
        edit: { inp: 'em_version', hint: 'emVerHint' }
      };
      var cfg = map[which];
      if (!cfg) return;
      var hint = $(cfg.hint);
      if (!hint) return;

      var curVer = '';
      if (which === 'up') {
        var modU = findModule($('upModKey') ? $('upModKey').value : '');
        curVer = modU ? String(modU.version || '—') : '—';
      } else if (which === 'edit') {
        var modE = findModule($('em_key') ? $('em_key').value : '');
        curVer = modE ? String(modE.version || '—') : '—';
      }

      if (meta && meta.version) {
        var srcDesc = '';
        if (meta.version_source === 'smvault') {
          srcDesc = 'خوانده‌شده از بسته رمزنگاری‌شده';
        } else if (meta.version_source === 'filename') {
          if (meta.actual_lines && meta.version === ('v' + String(meta.actual_lines))) {
            srcDesc = 'منطبق با نام فایل و ' + toFa(meta.actual_lines) + ' خط واقعی ✓';
          } else if (meta.actual_lines) {
            srcDesc = 'از نام فایل • تعداد خطوط واقعی: ' + toFa(meta.actual_lines) + ' خط';
          } else {
            srcDesc = 'استخراج‌شده از نام فایل';
          }
        } else if (meta.version_source === 'lines') {
          srcDesc = 'محاسبه‌شده از تعداد واقعی خطوط فایل (' + toFa(meta.actual_lines || 0) + ' خط)';
        }
        hint.className = 'mod-ver-hint is-auto';
        if (which === 'up' || which === 'edit') {
          hint.textContent = 'نسخه فعلی: «' + curVer + '» ← جدید: «' + meta.version + '» (' + srcDesc + ')';
        } else {
          hint.textContent = 'نسخه تشخیص‌داده‌شده: «' + meta.version + '» (' + srcDesc + ')';
        }
        return;
      }

      hint.className = 'mod-ver-hint';
      if (which === 'up') {
        hint.textContent = 'نسخه فعلی نصب‌شده: «' + curVer + '» • با انتخاب فایل جدید، نسخه دقیق خودکار پر می‌شود';
      } else if (which === 'edit') {
        hint.textContent = 'نسخه فعلی ثبت‌شده در سرور: «' + curVer + '»';
      } else {
        hint.textContent = 'با انتخاب فایل، نسخه دقیق از نام فایل یا تعداد واقعی خطوط محاسبه می‌شود';
      }
    },

    syncUpdateModShortTitle: function () {
      var mk = $('upModKey') ? $('upModKey').value : '';
      var mod = findModule(mk);
      var titleEl = $('upModTitle');
      var subEl   = $('upModSub');
      var shortEl = $('upModShortTitle');
      var hintEl  = $('upModShortTitleHint');
      state.draftUpModIcon = '';
      state.draftUpModColor = '';
      if (!mod) {
        if (titleEl) titleEl.value = '';
        if (subEl) subEl.value = '';
        if (shortEl) { shortEl.value = ''; shortEl.dataset.manual = '0'; }
        if (hintEl) hintEl.textContent = 'پیش‌فرض منو: —';
        return;
      }
      if (titleEl) titleEl.value = mod.title || '';
      if (subEl) subEl.value = mod.subtitle || '';
      var autoDef = shortModuleTitle(mod.title || mod.module_key, false);
      var curDisp = String(mod.short_title || '').trim() || autoDef;
      if (shortEl) {
        shortEl.value = curDisp;
        shortEl.dataset.manual = mod.short_title ? '1' : '0';
      }
      if (hintEl) {
        hintEl.textContent = 'پیش‌فرض منو: «' + autoDef + '»';
      }
      var hasPickedUp = Boolean((state.droppedFiles && state.droppedFiles.upModFile) || ($('upModFile') && $('upModFile').files && $('upModFile').files[0]));
      if (!hasPickedUp && $('upModVer')) {
        $('upModVer').value = '';
        $('upModVer').dataset.manual = '0';
        Portal.refreshModVersionHint('up', null);
      }
    },

    toggleModuleEnabled: function (mk, nextEnabled) {
      vaultCall('admin_module_update_meta', { module_key: mk, enabled: !!nextEnabled }).then(function (res) {
        showAlert('modAlert', res.ok ? res.message : res.error, res.ok ? 'ok' : 'err');
        if (res && res.ok) {
          if (Array.isArray(res.modules)) { state.modules = res.modules; syncDynamicModuleSelectors(); renderNav(); }
          Portal.loadAdminModules();
        }
      });
    },

    refreshModuleLogoThumb: function (which) {
      var isNew = (which === 'new');
      var thumb = $(isNew ? 'newModLogoThumb' : 'emLogoThumb');
      var clrBtn = $(isNew ? 'btnClearNewModLogo' : 'btnClearEmLogo');
      var iconInp = $(isNew ? 'newModIcon' : 'em_icon');
      var logoUrl = isNew ? state.draftNewModLogo : state.draftEditModLogo;
      if (!thumb) return;
      if (isValidLogoDataUrl(logoUrl)) {
        thumb.innerHTML = '<img src="' + escHtml(logoUrl) + '" alt="لوگو">';
        if (clrBtn) clrBtn.classList.remove('hidden');
      } else {
        thumb.textContent = (iconInp && iconInp.value.trim()) ? iconInp.value.trim() : '📦';
        if (clrBtn) clrBtn.classList.add('hidden');
      }
    },

    handleModuleCustomLogoUpload: function (ev, which) {
      var file = ev.target && ev.target.files && ev.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function (e) {
        compressModuleLogoDataUrl(String(e.target.result || ''), function (outUrl) {
          if (which === 'new') state.draftNewModLogo = outUrl;
          else state.draftEditModLogo = outUrl;
          Portal.refreshModuleLogoThumb(which);
        });
      };
      reader.readAsDataURL(file);
    },

    clearModuleCustomLogo: function (which) {
      if (which === 'new') {
        state.draftNewModLogo = '';
        if ($('newModLogoFile')) $('newModLogoFile').value = '';
      } else {
        state.draftEditModLogo = '';
        if ($('emLogoFile')) $('emLogoFile').value = '';
      }
      Portal.refreshModuleLogoThumb(which);
    },

    openModuleEditModal: function (mk) {
      if (!hasAdmPerm('mod_edit')) return;
      var mod = findModule(mk);
      if (!mod) return;
      showAlert('emModalAlert', '');
      setInlineStatus('emInlineStatus', '', '');
      $('emModalTitle').textContent = '✏️ ویرایش کامل: ' + (mod.title || mk);
      $('em_key').value = mod.module_key;
      $('em_keyView').value = mod.module_key;
      $('em_title').value = mod.title || '';
      var autoEmShort = shortModuleTitle(mod.title || mod.module_key, false);
      if ($('em_shortTitle')) {
        $('em_shortTitle').value = String(mod.short_title || '').trim() || autoEmShort;
        $('em_shortTitle').dataset.manual = mod.short_title ? '1' : '0';
      }
      if ($('emShortTitleHint')) {
        $('emShortTitleHint').textContent = 'پیش‌فرض منو: «' + autoEmShort + '»';
      }
      $('em_icon').value = mod.icon || '📦';
      $('em_color').value = mod.color_theme || 'indigo';
      $('em_subtitle').value = mod.subtitle || '';
      $('em_order').value = String(mod.sort_order !== undefined ? mod.sort_order : 10);
      $('em_version').value = mod.version || '';
      $('em_version').dataset.manual = '0';
      Portal.refreshModVersionHint('edit', null);
      $('em_enabled').checked = mod.enabled !== false;
      $('em_hasAdmin').checked = mod.has_admin_view !== false;
      $('em_hide').value = Array.isArray(mod.hide_for_student) ? mod.hide_for_student.join(', ') : '';
      Portal.clearDroppedFile('em_file');
      $('em_vaultPass').value = '';
      $('em_notes').value = '';
      if ($('emLogoFile')) $('emLogoFile').value = '';
      state.draftEditModLogo = isValidLogoDataUrl(mod.logo_data_url) ? mod.logo_data_url : '';
      Portal.refreshModuleLogoThumb('edit');
      $('moduleEditModal').classList.remove('hidden');
      setTimeout(function () { $('em_title').focus(); }, 60);
    },

    closeModuleEditModal: function () {
      $('moduleEditModal').classList.add('hidden');
    },

    saveModuleEditModal: function (ev) {
      ev.preventDefault();
      var btn = $('btnSaveModEdit');
      var hideRaw = ($('em_hide').value || '').trim();
      var hideArr = hideRaw ? hideRaw.split(/[,\s،]+/).filter(Boolean) : [];
      var basePayload = {
        module_key: $('em_key').value,
        title: $('em_title').value.trim(),
        short_title: (function () {
          var el = $('em_shortTitle');
          var v = el ? el.value.trim() : '';
          var autoD = shortModuleTitle($('em_title').value.trim(), false);
          if (!v || (v === autoD && el && el.dataset.manual !== '1')) return '';
          return v;
        })(),
        subtitle: $('em_subtitle').value.trim(),
        icon: $('em_icon').value.trim() || '📦',
        logo_data_url: state.draftEditModLogo || '',
        color_theme: $('em_color').value,
        sort_order: Number($('em_order').value || 10),
        version: $('em_version').value.trim(),
        enabled: $('em_enabled').checked,
        has_admin_view: $('em_hasAdmin').checked,
        hide_for_student: hideArr,
        notes: $('em_notes').value.trim(),
        vault_password: toEn($('em_vaultPass').value).trim()
      };

      function sendSave(extra) {
        if (btn) btn.disabled = true;
        setInlineStatus('emInlineStatus', 'loading', 'در حال ذخیره تغییرات سامانه...');
        vaultCall('admin_module_update_meta', extendObj(basePayload, extra || {})).then(function (res) {
          if (btn) btn.disabled = false;
          if (!res || !res.ok) {
            var errMsg = (res && res.error) || 'خطا در ویرایش سامانه';
            setInlineStatus('emInlineStatus', 'err', errMsg);
            showAlert('emModalAlert', errMsg, 'err');
            return;
          }
          if (Array.isArray(res.modules)) { state.modules = res.modules; syncDynamicModuleSelectors(); renderNav(); }
          Portal.closeModuleEditModal();
          showAlert('modAlert', res.message || 'تغییرات سامانه ذخیره شد.', 'ok');
          Portal.loadAdminModules();
          Portal.loadAdminOverview();
        }).catch(function () {
          if (btn) btn.disabled = false;
          setInlineStatus('emInlineStatus', 'err', 'خطا در ارتباط با سرور.');
          showAlert('emModalAlert', 'خطا در ارتباط با سرور.', 'err');
        });
      }

      var fi = $('em_file');
      var pickedEm = (state.droppedFiles && state.droppedFiles.em_file) || (fi && fi.files && fi.files[0]) || null;
      if (pickedEm) {
        if (!basePayload.vault_password) {
          setInlineStatus('emInlineStatus', 'err', 'برای آپلود فایل جدید، رمز اختصاصی گاوصندوق را وارد کنید.');
          return;
        }
        var file = pickedEm;
        if (btn) btn.disabled = true;
        setInlineStatus('emInlineStatus', 'loading', 'در حال فشرده‌سازی و ارسال فایل...');
        var reader = new FileReader();
        reader.onload = function (e) {
          prepareUploadFilePayload(file.name, String(e.target.result || '')).then(sendSave);
        };
        reader.onerror = function () {
          if (btn) btn.disabled = false;
          setInlineStatus('emInlineStatus', 'err', 'خطا در خواندن فایل.');
        };
        reader.readAsText(file, 'UTF-8');
      } else {
        sendSave({});
      }
    },

    onNewModDragOver: function (ev) {
      if (ev && ev.preventDefault) ev.preventDefault();
      if (ev && ev.stopPropagation) ev.stopPropagation();
      var dz = $('newModDropZone');
      if (dz) dz.classList.add('is-dragover');
      if ($('newModDropIcon') && !state.draftNewModFile) $('newModDropIcon').textContent = '📥';
    },

    onNewModDragLeave: function (ev) {
      if (ev && ev.preventDefault) ev.preventDefault();
      var dz = $('newModDropZone');
      if (dz && ev && ev.relatedTarget && dz.contains(ev.relatedTarget)) return;
      if (dz) dz.classList.remove('is-dragover');
      if ($('newModDropIcon') && !state.draftNewModFile) $('newModDropIcon').textContent = '📂';
    },

    onNewModFileDrop: function (ev) {
      if (ev && ev.preventDefault) ev.preventDefault();
      if (ev && ev.stopPropagation) ev.stopPropagation();
      var dz = $('newModDropZone');
      if (dz) dz.classList.remove('is-dragover');
      var files = ev && ev.dataTransfer && ev.dataTransfer.files;
      if (!files || !files[0]) return;
      var file = files[0];
      // Sync into file input when browser supports DataTransfer constructor
      try {
        if (typeof DataTransfer === 'function' && $('newModFile')) {
          var dt = new DataTransfer();
          dt.items.add(file);
          $('newModFile').files = dt.files;
        }
      } catch (e) {}
      Portal.processNewModFile(file);
    },

    clearNewModFile: function () {
      state.draftNewModFile = null;
      if ($('newModFile')) $('newModFile').value = '';
      var dz = $('newModDropZone');
      if (dz) dz.classList.remove('has-file', 'is-dragover');
      if ($('newModDropIcon')) $('newModDropIcon').textContent = '📂';
      if ($('newModDropTitle')) $('newModDropTitle').textContent = 'فایل سامانه (.html یا .smvault) را بکشید و اینجا رها کنید';
      if ($('newModDropSub')) $('newModDropSub').textContent = 'یا برای انتخاب فایل از دستگاه کلیک کنید — عنوان، لوگو، نسخه و شناسه انگلیسی به‌طور خودکار شناسایی می‌شوند';
      if ($('newModDropBadge')) {
        $('newModDropBadge').className = 'pill pill-indigo';
        $('newModDropBadge').textContent = 'انتخاب فایل';
      }
      if ($('btnClearNewModFile')) $('btnClearNewModFile').classList.add('hidden');
      if ($('newModAutoInspectBox')) $('newModAutoInspectBox').classList.add('hidden');
      if ($('newModVer') && $('newModVer').dataset.manual !== '1') $('newModVer').value = '';
      Portal.refreshModVersionHint('new', null);
    },

    handleNewModFileSelected: function (ev) {
      var fi = ev && ev.target;
      if (!fi || !fi.files || !fi.files[0]) {
        Portal.clearNewModFile();
        return;
      }
      Portal.processNewModFile(fi.files[0]);
    },

    processNewModFile: function (file) {
      var box = $('newModAutoInspectBox');
      if (!file) {
        Portal.clearNewModFile();
        return;
      }
      if (!/\.(html|htm|smvault)$/i.test(file.name || '')) {
        var extErr = 'فرمت فایل نامعتبر است. لطفاً فایل .html یا .smvault سامانه را انتخاب یا رها کنید.';
        if (box) {
          box.className = 'smart-file-meta err';
          box.textContent = '❌ ' + extErr;
          box.classList.remove('hidden');
        }
        setInlineStatus('newModInlineStatus', 'err', extErr);
        return;
      }

      state.draftNewModFile = file;
      var dz = $('newModDropZone');
      if (dz) dz.classList.add('has-file');
      if ($('newModDropIcon')) $('newModDropIcon').textContent = '✅';
      if ($('newModDropTitle')) $('newModDropTitle').textContent = file.name;
      if ($('newModDropSub')) $('newModDropSub').textContent = 'حجم فایل: ' + toFa(Math.max(1, Math.round((file.size || 0) / 1024))) + ' KB • برای تعویض، فایل دیگری را بکشید و رها کنید یا کلیک کنید';
      if ($('newModDropBadge')) {
        $('newModDropBadge').className = 'pill pill-green';
        $('newModDropBadge').textContent = 'آماده اتصال ✓';
      }
      if ($('btnClearNewModFile')) $('btnClearNewModFile').classList.remove('hidden');

      if (box) {
        box.className = 'smart-file-meta';
        box.textContent = '⏳ در حال خواندن و بررسی فنی فایل سامانه...';
        box.classList.remove('hidden');
      }
      var reader = new FileReader();
      reader.onload = function (e) {
        var meta = extractModuleMetaFromHtml(file.name, String(e.target.result || ''));
        if (!meta.valid) {
          state.draftNewModFile = null;
          if (dz) dz.classList.remove('has-file');
          if ($('newModDropIcon')) $('newModDropIcon').textContent = '⚠️';
          if ($('newModDropBadge')) {
            $('newModDropBadge').className = 'pill pill-rose';
            $('newModDropBadge').textContent = 'فایل نامعتبر';
          }
          if (box) {
            box.className = 'smart-file-meta err';
            box.textContent = '❌ ' + meta.error;
          }
          setInlineStatus('newModInlineStatus', 'err', meta.error);
          return;
        }
        $('newModTitle').value = meta.title;
        if ($('newModShortTitle')) $('newModShortTitle').dataset.manual = '0';
        if ($('newModKey')) $('newModKey').dataset.manual = '0';
        Portal.onModTitleChanged('new');
        $('newModKey').value = meta.module_key;
        if ($('newModKeyHint')) $('newModKeyHint').textContent = 'شناسه خودکار: ' + meta.module_key;
        $('newModSub').value = meta.subtitle;
        $('newModVer').value = meta.version || '';
        $('newModVer').dataset.manual = '0';
        Portal.refreshModVersionHint('new', meta);
        $('newModIcon').value = meta.icon;
        $('newModColor').value = meta.color_theme;
        state.draftNewModLogo = '';
        if (meta.logo_data_url) {
          compressModuleLogoDataUrl(meta.logo_data_url, function (optLogo) {
            state.draftNewModLogo = optLogo;
            Portal.refreshModuleLogoThumb('new');
          });
        } else {
          Portal.refreshModuleLogoThumb('new');
        }
        $('newModOrder').value = String((state.modules ? state.modules.length : 0) + 1);
        $('newModHasAdm').checked = meta.has_admin_view !== false;
        $('fm_hide').value = meta.hide_for_student.join(', ');

        if (box) {
          var badges = [];
          badges.push('شناسه: ' + meta.module_key);
          badges.push('حجم خام: ' + toFa(meta.checks.sizeKb) + ' KB');
          if (meta.checks.hasStudent) badges.push('پنل کاربر ✓');
          if (meta.checks.hasAdmin) badges.push('پنل مدیریت ✓');
          if (meta.checks.hasTheme) badges.push('هماهنگ با تم روز/شب ✓');
          if (meta.logo_data_url) badges.push('لوگوی اختصاصی استخراج شد ✓');
          box.className = 'smart-file-meta ok';
          box.innerHTML = '✅ <b>فایل سالم است و تمام مشخصات خودکار پر شد</b> (پیش از تأیید می‌توانید هر فیلد را ویرایش کنید)<br><span style="opacity:0.9">' + escHtml(badges.join(' • ')) + '</span>';
        }
        setInlineStatus('newModInlineStatus', '', '');
      };
      reader.onerror = function () {
        if (box) {
          box.className = 'smart-file-meta err';
          box.textContent = '❌ خطا در خواندن فایل انتخاب‌شده.';
        }
      };
      reader.readAsText(file, 'UTF-8');
    },

    syncGenericDropZoneUi: function (inputId, file, isErr) {
      var cfgMap = {
        upModFile: {
          zone: 'upModDropZone', ico: 'upModDropIcon', ttl: 'upModDropTitle', sub: 'upModDropSub', bdg: 'upModDropBadge', clr: 'btnClearUpModFile',
          defIco: '🔄', defTtl: 'فایل نسخه جدید سامانه (.html یا .smvault) را بکشید و اینجا رها کنید',
          defSub: 'یا برای انتخاب فایل کلیک کنید — نام سامانه، توضیح کوتاه، شماره نسخه و لوگو به‌طور خودکار شناسایی و بروزرسانی می‌شوند'
        },
        em_file: {
          zone: 'emFileDropZone', ico: 'emFileDropIcon', ttl: 'emFileDropTitle', sub: 'emFileDropSub', bdg: 'emFileDropBadge', clr: 'btnClearEmFile',
          defIco: '📂', defTtl: 'فایل اوپن‌سورس (.html) یا بسته (.smvault) را بکشید و رها کنید',
          defSub: 'یا کلیک کنید تا فایل جدید انتخاب شود (اختیاری)'
        },
        bakRestoreFile: {
          zone: 'bakDropZone', ico: 'bakDropIcon', ttl: 'bakDropTitle', sub: 'bakDropSub', bdg: 'bakDropBadge', clr: 'btnClearBakFile',
          defIco: '💾', defTtl: 'فایل پشتیبان رمزنگاری‌شده (.smbak) را بکشید و رها کنید',
          defSub: 'یا برای انتخاب فایل از دستگاه کلیک کنید'
        },
        impStudentsFile: {
          zone: 'impStuDropZone', ico: 'impStuDropIcon', ttl: 'impStuDropTitle', sub: 'impStuDropSub', bdg: 'impStuDropBadge', clr: '',
          defIco: '📥', defTtl: 'فایل لیست کاربران (Excel / Word / PDF / CSV) را بکشید و اینجا رها کنید',
          defSub: 'یا برای انتخاب فایل کلیک کنید — نام، کد ملی، مدرسه، پایه و شماره تماس خودکار استخراج می‌شوند'
        }
      };
      var c = cfgMap[inputId];
      if (!c) return;
      var dz = $(c.zone);
      if (!file) {
        if (dz) dz.classList.remove('has-file', 'is-dragover');
        if ($(c.ico)) $(c.ico).textContent = c.defIco;
        if ($(c.ttl)) $(c.ttl).textContent = c.defTtl;
        if ($(c.sub)) $(c.sub).textContent = c.defSub;
        if ($(c.bdg)) { $(c.bdg).className = 'pill pill-indigo'; $(c.bdg).textContent = 'انتخاب فایل'; }
        if (c.clr && $(c.clr)) $(c.clr).classList.add('hidden');
        return;
      }
      if (dz) dz.classList.toggle('has-file', !isErr);
      if ($(c.ico)) $(c.ico).textContent = isErr ? '⚠️' : '✅';
      if ($(c.ttl)) $(c.ttl).textContent = file.name || 'فایل انتخاب‌شده';
      if ($(c.sub)) $(c.sub).textContent = 'حجم: ' + toFa(Math.max(1, Math.round((file.size || 0) / 1024))) + ' KB • برای تعویض، فایل دیگری بکشید یا کلیک کنید';
      if ($(c.bdg)) {
        $(c.bdg).className = isErr ? 'pill pill-rose' : 'pill pill-green';
        $(c.bdg).textContent = isErr ? 'فایل نامعتبر' : 'آماده ✓';
      }
      if (c.clr && $(c.clr)) $(c.clr).classList.remove('hidden');
    },

    clearDroppedFile: function (inputId) {
      if (state.droppedFiles) delete state.droppedFiles[inputId];
      var fi = $(inputId);
      if (fi) fi.value = '';
      if (inputId === 'upModFile') {
        state.draftUpModLogo = ''; state.draftUpModIcon = ''; state.draftUpModColor = '';
        setInlineStatus('upModInlineStatus', '', '');
        if ($('upModVer')) { $('upModVer').value = ''; $('upModVer').dataset.manual = '0'; }
        Portal.refreshModVersionHint('up', null);
      } else if (inputId === 'em_file') {
        setInlineStatus('emInlineStatus', '', '');
        var curEmMod = findModule($('em_key') ? $('em_key').value : '');
        if ($('em_version') && curEmMod && $('em_version').dataset.manual !== '1') $('em_version').value = curEmMod.version || '';
        Portal.refreshModVersionHint('edit', null);
      }
      else if (inputId === 'bakRestoreFile') { setInlineStatus('bakInlineStatus', '', ''); }
      Portal.syncGenericDropZoneUi(inputId, null, false);
    },

    onAnyFileDragOver: function (ev, zoneId) {
      if (ev && ev.preventDefault) ev.preventDefault();
      if (ev && ev.stopPropagation) ev.stopPropagation();
      var dz = $(zoneId);
      if (dz) dz.classList.add('is-dragover');
    },

    onAnyFileDragLeave: function (ev, zoneId) {
      if (ev && ev.preventDefault) ev.preventDefault();
      var dz = $(zoneId);
      if (dz && ev && ev.relatedTarget && dz.contains(ev.relatedTarget)) return;
      if (dz) dz.classList.remove('is-dragover');
    },

    onAnyFileDrop: function (ev, inputId, zoneId) {
      if (ev && ev.preventDefault) ev.preventDefault();
      if (ev && ev.stopPropagation) ev.stopPropagation();
      var dz = $(zoneId);
      if (dz) dz.classList.remove('is-dragover');
      var files = ev && ev.dataTransfer && ev.dataTransfer.files;
      if (!files || !files[0]) return;
      var file = files[0];

      // Validate file type against target input's accept attribute
      var fi = $(inputId);
      var acceptAttr = fi ? String(fi.getAttribute('accept') || '') : '';
      var fnLow = String(file.name || '').toLowerCase();
      var tpLow = String(file.type || '').toLowerCase();
      if (acceptAttr) {
        var parts = acceptAttr.split(',');
        var matched = false;
        for (var i = 0; i < parts.length; i++) {
          var p = parts[i].trim().toLowerCase();
          if (!p) continue;
          if (p === 'image/*' && (tpLow.indexOf('image/') === 0 || /\.(png|jpe?g|webp|gif|svg|ico)$/.test(fnLow))) { matched = true; break; }
          if (p === 'audio/*' && (tpLow.indexOf('audio/') === 0 || /\.(mp3|wav|ogg|m4a|webm|aac|opus)$/.test(fnLow))) { matched = true; break; }
          if (p.charAt(0) === '.' && fnLow.slice(-p.length) === p) { matched = true; break; }
        }
        if (!matched) {
          showToast('فرمت فایل «' + file.name + '» برای این بخش مجاز نیست.', 'err', 3200);
          return;
        }
      }

      if (!state.droppedFiles) state.droppedFiles = {};
      state.droppedFiles[inputId] = file;
      try {
        if (typeof DataTransfer === 'function' && fi) {
          var dt = new DataTransfer();
          dt.items.add(file);
          fi.files = dt.files;
        }
      } catch (e) {}

      var synthEv = { target: { files: [file], value: '' } };
      if (inputId === 'upModFile') Portal.handleUpdateModFileSelected(synthEv, 'upModVer', 'upModInlineStatus');
      else if (inputId === 'em_file') Portal.handleUpdateModFileSelected(synthEv, 'em_version', 'emInlineStatus');
      else if (inputId === 'bakRestoreFile') Portal.handleBakFileSelected(synthEv);
      else if (inputId === 'impStudentsFile') Portal.handleImportStudentsFile(synthEv);
      else if (inputId === 'smQuickImportFile') Portal.handleSingleModalImportFile(synthEv);
      else if (inputId === 'apLogoInput') Portal.handleLogoUpload(synthEv);
      else if (inputId === 'newModLogoFile') Portal.handleModuleCustomLogoUpload(synthEv, 'new');
      else if (inputId === 'emLogoFile') Portal.handleModuleCustomLogoUpload(synthEv, 'edit');
      else if (inputId === 'apImportJsonInput') Portal.importAppearanceJson(synthEv);
      else if (inputId === 'veLogoFileInput') Portal.handleVisualLogoUpload(synthEv);
      else if (inputId === 'veBgImgFileInput') Portal.handleVisualBgImageUpload(synthEv);
    },

    onMessageMediaDrop: function (ev, scope, zoneId) {
      if (ev && ev.preventDefault) ev.preventDefault();
      if (ev && ev.stopPropagation) ev.stopPropagation();
      var dz = $(zoneId);
      if (dz) dz.classList.remove('is-dragover');
      var files = ev && ev.dataTransfer && ev.dataTransfer.files;
      if (!files || !files[0]) return;
      var file = files[0];
      var fnLow = String(file.name || '').toLowerCase();
      var tpLow = String(file.type || '').toLowerCase();
      var synthEv = { target: { files: [file], value: '' } };
      if (tpLow.indexOf('image/') === 0 || /\.(png|jpe?g|webp|gif|bmp)$/.test(fnLow)) {
        Portal.handleImageFilePicked(synthEv, scope);
      } else if (tpLow.indexOf('audio/') === 0 || /\.(mp3|wav|ogg|m4a|webm|aac|opus)$/.test(fnLow)) {
        Portal.handleAudioFilePicked(synthEv, scope);
      } else {
        showToast('فقط فایل‌های صوتی یا تصویری برای پیوست پیام مجاز هستند.', 'warn', 3000);
      }
    },

    handleBakFileSelected: function (ev) {
      var file = ev && ev.target && ev.target.files && ev.target.files[0];
      if (!file) { Portal.clearDroppedFile('bakRestoreFile'); return; }
      if (!/\.smbak$/i.test(file.name || '')) {
        Portal.syncGenericDropZoneUi('bakRestoreFile', file, true);
        setInlineStatus('bakInlineStatus', 'err', 'فرمت فایل پشتیبان باید .smbak باشد.');
        return;
      }
      if (!state.droppedFiles) state.droppedFiles = {};
      state.droppedFiles.bakRestoreFile = file;
      Portal.syncGenericDropZoneUi('bakRestoreFile', file, false);
      setInlineStatus('bakInlineStatus', 'ok', 'فایل پشتیبان آماده بازیابی است.');
    },

    handleUpdateModFileSelected: function (ev, verInputId, statusElId) {
      var fi = ev && ev.target;
      var inputKey = (verInputId === 'em_version') ? 'em_file' : 'upModFile';
      if (!fi || !fi.files || !fi.files[0]) {
        Portal.clearDroppedFile(inputKey);
        return;
      }
      var file = fi.files[0];
      if (!state.droppedFiles) state.droppedFiles = {};
      state.droppedFiles[inputKey] = file;
      Portal.syncGenericDropZoneUi(inputKey, file, false);
      var reader = new FileReader();
      reader.onload = function (e) {
        var meta = extractModuleMetaFromHtml(file.name, String(e.target.result || ''));
        if (!meta.valid) {
          delete state.droppedFiles[inputKey];
          Portal.syncGenericDropZoneUi(inputKey, file, true);
          setInlineStatus(statusElId, 'err', meta.error);
          return;
        }
        var isEditModal = (verInputId === 'em_version');
        var verEl = $(verInputId);
        if (verEl && meta.version) {
          verEl.value = meta.version;
          verEl.dataset.manual = '0';
        }
        Portal.refreshModVersionHint(isEditModal ? 'edit' : 'up', meta);

        var detectedChanges = [];
        var isGenericSub = !meta.subtitle || (meta.subtitle === 'بخش آموزشی متصل به سامانه جامع هوشمند' || meta.subtitle === 'بخش آموزشی متصل به سامانه جامع') || meta.subtitle === 'بسته رمزنگاری‌شده آماده نصب در گاوصندوق';
        var isRealTitle = meta.title && meta.title !== 'سامانه جدید' && !/\.smvault$/i.test(file.name || '');

        if (isEditModal) {
          var emTitleEl = $('em_title');
          var prevEmTitle = emTitleEl ? emTitleEl.value.trim() : '';
          if (isRealTitle && emTitleEl) {
            if (meta.title !== prevEmTitle) {
              emTitleEl.value = meta.title;
              if ($('em_shortTitle')) $('em_shortTitle').dataset.manual = '0';
              Portal.onModTitleChanged('edit');
              detectedChanges.push('نام جدید: «' + meta.title + '»');
            }
          }
          var emSubEl = $('em_subtitle');
          if (!isGenericSub && emSubEl && meta.subtitle !== emSubEl.value.trim()) {
            emSubEl.value = meta.subtitle;
            detectedChanges.push('توضیح کوتاه بروز شد');
          }
          if (meta.icon && meta.icon !== '📦' && $('em_icon')) {
            $('em_icon').value = meta.icon;
          }
          if (meta.color_theme && $('em_color')) {
            $('em_color').value = meta.color_theme;
          }
          if (meta.logo_data_url) {
            compressModuleLogoDataUrl(meta.logo_data_url, function (optLogo) {
              state.draftEditModLogo = optLogo;
              Portal.refreshModuleLogoThumb('edit');
            });
            detectedChanges.push('لوگو شناسایی شد');
          } else {
            Portal.refreshModuleLogoThumb('edit');
          }
        } else {
          var upTitleEl = $('upModTitle');
          var prevUpTitle = upTitleEl ? upTitleEl.value.trim() : '';
          if (isRealTitle && upTitleEl) {
            if (meta.title !== prevUpTitle) {
              upTitleEl.value = meta.title;
              if ($('upModShortTitle')) $('upModShortTitle').dataset.manual = '0';
              Portal.onModTitleChanged('up');
              detectedChanges.push('نام جدید: «' + meta.title + '»');
            } else {
              Portal.onModTitleChanged('up');
            }
          }
          var upSubEl = $('upModSub');
          if (!isGenericSub && upSubEl && meta.subtitle !== upSubEl.value.trim()) {
            upSubEl.value = meta.subtitle;
            detectedChanges.push('توضیح کوتاه بروز شد');
          }
          state.draftUpModIcon = (meta.icon && meta.icon !== '📦') ? meta.icon : '';
          state.draftUpModColor = meta.color_theme || '';
          if (meta.logo_data_url) {
            compressModuleLogoDataUrl(meta.logo_data_url, function (optLogo) {
              state.draftUpModLogo = optLogo;
            });
            detectedChanges.push('لوگو شناسایی شد');
          }
        }

        Portal.syncGenericDropZoneUi(inputKey, file, false);
        var infoSummary = 'فایل تأیید شد (نسخه ' + meta.version + ' — ' + toFa(meta.checks.sizeKb) + ' KB' + (detectedChanges.length ? (' • ' + detectedChanges.join(' • ')) : '') + ')';
        setInlineStatus(statusElId, 'ok', infoSummary);
      };
      reader.readAsText(file, 'UTF-8');
    },

    // =================================================================
    // MASTER-ONLY INTERNAL INTELLIGENCE ENGINE (100% LOCAL / ZERO API!)
    // =================================================================
    renderAiGlobalConfigUi: function () {
      if (!isMasterUser()) return;
      var cfg = extendObj(DEFAULT_AI_CONFIG, state.editingAiConfig || state.aiConfig || {});
      state.editingAiConfig = cfg;

      var onCnt = 0;
      var subTot = AI_GLOBAL_TOGGLE_DEFS.length - 1;
      for (var k = 1; k < AI_GLOBAL_TOGGLE_DEFS.length; k++) {
        if (cfg[AI_GLOBAL_TOGGLE_DEFS[k].key] !== false) onCnt++;
      }
      var bdg = $('aiGlobalCfgBadge');
      if (bdg) {
        if (!cfg.enabled) {
          bdg.className = 'pill pill-rose';
          bdg.textContent = 'خاموش (سراسری)';
        } else {
          bdg.className = 'pill pill-green';
          bdg.textContent = toFa(onCnt) + ' از ' + toFa(subTot) + ' قابلیت فعال';
        }
      }

      var html = '';
      for (var i = 0; i < AI_GLOBAL_TOGGLE_DEFS.length; i++) {
        var d = AI_GLOBAL_TOGGLE_DEFS[i];
        var isOn = cfg[d.key] !== false;
        var isDim = (!d.masterSwitch && !cfg.enabled) || !isOn;
        html +=
          '<label class="ai-cfg-item' + (d.masterSwitch ? ' is-master-switch' : '') + (isDim ? ' is-off' : '') + '">' +
            '<div class="ai-cfg-info">' +
              '<div class="ai-cfg-title">' + d.icon + ' ' + escHtml(d.title) + '</div>' +
              '<div class="ai-cfg-sub">' + escHtml(d.sub) + '</div>' +
            '</div>' +
            '<input type="checkbox"' + (isOn ? ' checked' : '') + ' onchange="Portal.toggleAiGlobalFeature(\'' + escHtml(d.key) + '\', this.checked)">' +
            '<span class="perm-switch"></span>' +
          '</label>';
      }
      if ($('aiGlobalCfgGrid')) $('aiGlobalCfgGrid').innerHTML = html;
      if ($('aiQuickCfgGrid')) $('aiQuickCfgGrid').innerHTML = html;
    },

    toggleAiGlobalFeature: function (key, checked) {
      if (!isMasterUser()) return;
      if (!state.editingAiConfig) state.editingAiConfig = extendObj(DEFAULT_AI_CONFIG, state.aiConfig || {});
      state.editingAiConfig[key] = !!checked;
      if (key !== 'enabled' && checked) state.editingAiConfig.enabled = true;
      state.aiConfig = extendObj(DEFAULT_AI_CONFIG, state.editingAiConfig);
      Portal.renderAiGlobalConfigUi();
      Portal.applyAiVisibilityToUi();
      renderNav();
    },

    setAllAiGlobalConfig: function (enableAll) {
      if (!isMasterUser()) return;
      var next = {};
      for (var i = 0; i < AI_GLOBAL_TOGGLE_DEFS.length; i++) {
        next[AI_GLOBAL_TOGGLE_DEFS[i].key] = !!enableAll;
      }
      state.editingAiConfig = next;
      state.aiConfig = extendObj(DEFAULT_AI_CONFIG, next);
      Portal.renderAiGlobalConfigUi();
      Portal.applyAiVisibilityToUi();
      renderNav();
      showToast(enableAll ? 'تمام قابلیت‌های هوشمند روشن شد — برای ثبت نهایی ذخیره کنید.' : 'تمام قابلیت‌های هوشمند خاموش شد — برای ثبت نهایی ذخیره کنید.', 'ok', 2800);
    },

    toggleAiQuickConfigPanel: function (forceState) {
      if (!isMasterUser()) return;
      var p = $('aiQuickConfigPanel');
      if (!p) return;
      var show = (forceState !== undefined) ? !!forceState : p.classList.contains('hidden');
      p.classList.toggle('hidden', !show);
      if (show) Portal.renderAiGlobalConfigUi();
    },

    saveAiGlobalConfig: function () {
      if (!isMasterUser()) return;
      var payload = extendObj(DEFAULT_AI_CONFIG, state.editingAiConfig || state.aiConfig || {});
      if ($('btnSaveAiGlobalCfg')) $('btnSaveAiGlobalCfg').disabled = true;
      if ($('btnSaveAiQuickCfg')) $('btnSaveAiQuickCfg').disabled = true;
      setInlineStatus('aiGlobalCfgStatus', 'loading', 'در حال ذخیره تنظیمات هوشمندسازی...');
      setInlineStatus('aiQuickCfgStatus', 'loading', 'در حال ذخیره...');

      vaultCall('admin_ai_config_save', { ai_config: payload }).then(function (res) {
        if ($('btnSaveAiGlobalCfg')) $('btnSaveAiGlobalCfg').disabled = false;
        if ($('btnSaveAiQuickCfg')) $('btnSaveAiQuickCfg').disabled = false;
        if (!res || !res.ok) {
          var em = (res && res.error) || 'خطا در ذخیره تنظیمات هوشمندسازی';
          setInlineStatus('aiGlobalCfgStatus', 'err', em);
          setInlineStatus('aiQuickCfgStatus', 'err', em);
          return;
        }
        state.aiConfig = extendObj(DEFAULT_AI_CONFIG, res.ai_config || payload);
        state.editingAiConfig = extendObj(DEFAULT_AI_CONFIG, state.aiConfig);
        Portal.renderAiGlobalConfigUi();
        Portal.applyAiVisibilityToUi();
        renderNav();
        var okM = res.message || 'تنظیمات ذخیره شد.';
        setInlineStatus('aiGlobalCfgStatus', 'ok', okM);
        setInlineStatus('aiQuickCfgStatus', 'ok', okM);
        showToast(okM, 'ok', 3000);
        if (!state.aiConfig.enabled && state.activeSection === 'adm_intelligence') {
          Portal.showAdminTab('permissions');
        }
      }).catch(function () {
        if ($('btnSaveAiGlobalCfg')) $('btnSaveAiGlobalCfg').disabled = false;
        if ($('btnSaveAiQuickCfg')) $('btnSaveAiQuickCfg').disabled = false;
        setInlineStatus('aiGlobalCfgStatus', 'err', 'خطا در ارتباط با سرور.');
        setInlineStatus('aiQuickCfgStatus', 'err', 'خطا در ارتباط با سرور.');
      });
    },

    applyAiVisibilityToUi: function () {
      var isM = isMasterUser();
      if ($('btnAiQuickCfg')) $('btnAiQuickCfg').classList.toggle('hidden', !isM);
      if ($('aiGlobalConfigCard')) $('aiGlobalConfigCard').classList.toggle('hidden', !isM);

      var showCmd = isAiFeatureActive('cmd_console', 'ai_cmd_console');
      var showHealth = isAiFeatureActive('health_score', 'ai_health_insights');
      var showIns = isAiFeatureActive('insights', 'ai_health_insights');
      var showRiskTop = isAiFeatureActive('users_risk_top', 'ai_users_risk_top');
      var showModSch = isAiFeatureActive('modules_schools', 'ai_modules_schools');
      var showSec = isAiFeatureActive('security_radar', 'ai_sec_radar_heatmap');
      var showHeat = isAiFeatureActive('hourly_heatmap', 'ai_sec_radar_heatmap');
      var showAdmEval = isM && isAiFeatureActive('admins_report', 'ai_admins_report');
      var showNarr = isAiFeatureActive('admins_report', 'ai_admins_report');

      if ($('aiCmdCard')) $('aiCmdCard').classList.toggle('hidden', !showCmd);
      if ($('aiHealthCard')) $('aiHealthCard').classList.toggle('hidden', !showHealth);
      if ($('aiInsightsCard')) $('aiInsightsCard').classList.toggle('hidden', !showIns);
      if ($('aiUsersRiskTopGrid')) $('aiUsersRiskTopGrid').classList.toggle('hidden', !showRiskTop);
      if ($('aiModulesSchoolsGrid')) $('aiModulesSchoolsGrid').classList.toggle('hidden', !showModSch);
      if ($('aiSecRadarCard')) $('aiSecRadarCard').classList.toggle('hidden', !showSec);
      if ($('aiHeatmapCard')) $('aiHeatmapCard').classList.toggle('hidden', !showHeat);
      if ($('aiSecHeatmapGrid')) $('aiSecHeatmapGrid').classList.toggle('hidden', !showSec && !showHeat);
      if ($('aiAdminsEvalCard')) $('aiAdminsEvalCard').classList.toggle('hidden', !showAdmEval);
      if ($('aiNarrativeCard')) $('aiNarrativeCard').classList.toggle('hidden', !showNarr);
      if ($('aiAdminsReportGrid')) $('aiAdminsReportGrid').classList.toggle('hidden', !showAdmEval && !showNarr);
      if ($('btnAiCopyReport')) $('btnAiCopyReport').classList.toggle('hidden', !showNarr);
      if ($('btnAiPrintReport')) $('btnAiPrintReport').classList.toggle('hidden', !showNarr);
      if ($('aiHeroEyebrow')) {
        $('aiHeroEyebrow').textContent = isM
          ? '👑 تحت کنترل مدیر ارشد • پردازش ۱۰۰٪ داخلی و رایگان بدون نیاز به API خارجی'
          : '🧠 مرکز هوشمندسازی • فعال‌شده توسط مدیر ارشد (متناسب با دسترسی و مدارس مجاز شما)';
      }
    },

    loadAdminIntelligence: function (forceToast) {
      if (!isAiFeatureActive(null, 'tab_intelligence')) return;
      Portal.applyAiVisibilityToUi();
      hideAlert('aiCenterAlert');
      if ($('aiLoadingBox') && !state.aiIntelligenceData) $('aiLoadingBox').classList.remove('hidden');
      if ($('aiMainContent') && !state.aiIntelligenceData) $('aiMainContent').classList.add('hidden');
      vaultCall('admin_master_intelligence', {}).then(function (res) {
        if ($('aiLoadingBox')) $('aiLoadingBox').classList.add('hidden');
        if (!res || !res.ok || !res.intelligence) {
          showAlert('aiCenterAlert', (res && res.error) || 'خطا در دریافت تحلیل هوشمند.', 'err');
          return;
        }
        if (res.ai_config && typeof res.ai_config === 'object') { state.aiConfig = extendObj(DEFAULT_AI_CONFIG, res.ai_config); state.editingAiConfig = extendObj(DEFAULT_AI_CONFIG, state.aiConfig); }
        state.aiIntelligenceData = res.intelligence;
        Portal.applyAiVisibilityToUi();
        if ($('aiMainContent')) $('aiMainContent').classList.remove('hidden');
        Portal.renderAdminIntelligence(res.intelligence);
        if (forceToast) showToast('تحلیل هوشمند سامانه بروزرسانی شد.', 'ok', 2200);
      }).catch(function () {
        if ($('aiLoadingBox')) $('aiLoadingBox').classList.add('hidden');
        showAlert('aiCenterAlert', 'خطا در ارتباط با سرور.', 'err');
      });
    },

    renderAdminIntelligence: function (intel) {
      if (!intel) return;
      var h = intel.health || {};
      var pils = h.pillars || {};
      var score = Number(h.overall_score || 0);

      if ($('aiHealthGeneratedAt')) $('aiHealthGeneratedAt').textContent = 'آخرین تحلیل زنده: ' + (intel.generated_at || '—');
      if ($('aiHealthScoreVal')) $('aiHealthScoreVal').textContent = toFa(score) + '٪';
      if ($('aiHealthGradePill')) {
        $('aiHealthGradePill').textContent = 'وضعیت: ' + (h.grade || '—');
        $('aiHealthGradePill').className = 'pill ' + (score >= 85 ? 'pill-green' : (score >= 70 ? 'pill-indigo' : (score >= 50 ? 'pill-amber' : 'pill-rose')));
      }
      if ($('aiHealthScoreRing')) {
        var deg = Math.round((score / 100) * 360);
        var ringCol = score >= 85 ? '#10b981' : (score >= 70 ? '#4f46e5' : (score >= 50 ? '#f59e0b' : '#e11d48'));
        $('aiHealthScoreRing').style.background = 'conic-gradient(' + ringCol + ' ' + deg + 'deg, rgba(148,163,184,0.22) ' + deg + 'deg)';
      }
      var sm = intel.summary || {};
      if ($('aiHealthSummaryTxt')) {
        $('aiHealthSummaryTxt').textContent = toFa(sm.total_students || 0) + ' کاربر • میانگین مشارکت: ' + toFa(sm.avg_engagement || 0) + ' از ۱۰۰';
      }

      var setPillar = function (vId, bId, sId, obj) {
        var sc = Number((obj && obj.score) || 0);
        if ($(vId)) $(vId).textContent = toFa(sc) + '٪';
        if ($(bId)) $(bId).style.width = Math.min(100, Math.max(0, sc)) + '%';
        if ($(sId)) $(sId).textContent = (obj && obj.sub) || '—';
      };
      setPillar('aiPilSecVal', 'aiPilSecBar', 'aiPilSecSub', pils.security);
      setPillar('aiPilEngVal', 'aiPilEngBar', 'aiPilEngSub', pils.engagement);
      setPillar('aiPilMsgVal', 'aiPilMsgBar', 'aiPilMsgSub', pils.messages);
      setPillar('aiPilSysVal', 'aiPilSysBar', 'aiPilSysSub', pils.systems);

      // Insights
      var ins = Array.isArray(intel.insights) ? intel.insights : [];
      if ($('aiInsightsCountPill')) $('aiInsightsCountPill').textContent = toFa(ins.length) + ' مورد';
      if ($('aiInsightsList')) {
        var iHtml = '';
        for (var i = 0; i < ins.length; i++) {
          var it = ins[i];
          iHtml +=
            '<div class="ai-insight-card is-' + escHtml(it.severity || 'info') + '">' +
              '<div class="ai-insight-top"><span>' + escHtml((it.icon || '💡') + ' ' + (it.title || '')) + '</span></div>' +
              '<div class="ai-insight-body">' + escHtml(it.detail || '') + '</div>' +
              (it.action_tab ? ('<div style="margin-top:2px"><button type="button" class="btn btn-soft btn-sm" style="padding:3px 9px;min-height:0;font-size:0.78em" onclick="Portal.showAdminTab(\'' + escHtml(it.action_tab) + '\')">' + escHtml(it.action_label || 'مشاهده ←') + '</button></div>') : '') +
            '</div>';
        }
        $('aiInsightsList').innerHTML = iHtml;
      }

      Portal.renderAiWatchlist();

      // Top Active Users
      var tops = Array.isArray(intel.top_users) ? intel.top_users : [];
      if ($('aiTopUsersCountPill')) $('aiTopUsersCountPill').textContent = toFa(tops.length) + ' نفر';
      if ($('aiTopUsersList')) {
        if (!tops.length) {
          $('aiTopUsersList').innerHTML = '<div class="onl-empty-txt" style="padding:12px;text-align:center">هنوز کاربر فعالی ثبت نشده است.</div>';
        } else {
          var tHtml = '';
          for (var t = 0; t < tops.length; t++) {
            var tu = tops[t];
            var medal = t === 0 ? '🥇' : (t === 1 ? '🥈' : (t === 2 ? '🥉' : toFa(t + 1) + '.'));
            tHtml +=
              '<div class="ai-row-card">' +
                '<div class="ai-row-main">' +
                  '<div class="ai-row-title"><span>' + medal + ' ' + escHtml(tu.name) + '</span>' +
                    '<span class="pill pill-green" style="font-size:0.76em">امتیاز: ' + toFa(tu.engagement_score) + '</span>' +
                    (tu.is_online ? '<span class="onl-badge-inline">● آنلاین</span>' : '') +
                  '</div>' +
                  '<div class="ai-row-sub">' + escHtml([tu.school !== 'ثبت‌نشده' ? ('🏫 ' + tu.school) : '', tu.grade !== 'ثبت‌نشده' ? tu.grade : '', toFa(tu.login_count) + ' ورود', toFa(tu.saved_modules) + ' سامانه فعال'].filter(Boolean).join(' • ')) + '</div>' +
                '</div>' +
                '<div class="ai-row-actions">' +
                  '<button type="button" class="btn btn-emerald btn-sm" onclick="Portal.openActivityDossier(\'student\', ' + Number(tu.id) + ')" title="خلاصه پرونده">📊 پرونده</button>' +
                '</div>' +
              '</div>';
          }
          $('aiTopUsersList').innerHTML = tHtml;
        }
      }

      // Modules Analytics
      var modsA = Array.isArray(intel.modules_analytics) ? intel.modules_analytics : [];
      if ($('aiModulesHealthList')) {
        if (!modsA.length) {
          $('aiModulesHealthList').innerHTML = '<div class="onl-empty-txt" style="padding:12px;text-align:center">هنوز زیرسامانه‌ای متصل نشده است.</div>';
        } else {
          var mHtml = '';
          for (var m = 0; m < modsA.length; m++) {
            var ma = modsA[m];
            var tagCls = !ma.enabled ? 'pill-rose' : (ma.adoption_pct >= 50 || ma.visits >= 15 ? 'pill-green' : (ma.saved_records === 0 && ma.visits === 0 ? 'pill-amber' : 'pill-indigo'));
            mHtml +=
              '<div class="ai-row-card" style="flex-direction:column;align-items:stretch;gap:5px">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">' +
                  '<b style="font-size:0.86em">' + escHtml((ma.icon || '🧩') + ' ' + ma.title) + '</b>' +
                  '<span class="pill ' + tagCls + '" style="font-size:0.74em">' + escHtml(ma.status_tag) + '</span>' +
                '</div>' +
                '<div class="ai-bar-track"><div class="ai-bar-fill is-indigo" style="width:' + Math.min(100, ma.adoption_pct) + '%"></div></div>' +
                '<div class="ai-row-sub" style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px">' +
                  '<span>نرخ استقبال: <b>' + toFa(ma.adoption_pct) + '٪</b> (' + toFa(ma.saved_records) + ' از ' + toFa(ma.allowed_users) + ' مجاز)</span>' +
                  '<span>بازدید: <b>' + toFa(ma.visits) + '</b> • ' + toFa(ma.size_kb) + ' KB</span>' +
                '</div>' +
              '</div>';
          }
          $('aiModulesHealthList').innerHTML = mHtml;
        }
      }

      // School & Grade Matrix
      var scMat = Array.isArray(intel.school_matrix) ? intel.school_matrix : [];
      var grMat = Array.isArray(intel.grade_matrix) ? intel.grade_matrix : [];
      if ($('aiSchoolMatrixList')) {
        if (!scMat.length && !grMat.length) {
          $('aiSchoolMatrixList').innerHTML = '<div class="onl-empty-txt" style="padding:12px;text-align:center">داده‌ای برای مقایسه مدارس ثبت نشده است.</div>';
        } else {
          var smHtml = '';
          for (var s = 0; s < scMat.length; s++) {
            var sc = scMat[s];
            smHtml +=
              '<div class="ai-row-card" style="flex-direction:column;align-items:stretch;gap:4px">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">' +
                  '<b style="font-size:0.85em">🏫 ' + escHtml(sc.label) + '</b>' +
                  '<span class="pill ' + (sc.active_pct >= 60 ? 'pill-green' : (sc.active_pct >= 30 ? 'pill-amber' : 'pill-rose')) + '" style="font-size:0.74em">فعال ۷ روز: ' + toFa(sc.active_pct) + '٪</span>' +
                '</div>' +
                '<div class="ai-bar-track"><div class="ai-bar-fill is-emerald" style="width:' + Math.min(100, sc.active_pct) + '%"></div></div>' +
                '<div class="ai-row-sub">' + toFa(sc.total) + ' نفر • میانگین امتیاز: <b>' + toFa(sc.avg_score) + '</b> • بدون ورود: <b>' + toFa(sc.zero_login) + '</b> • پرونده‌ها: <b>' + toFa(sc.records_count) + '</b></div>' +
              '</div>';
          }
          if (grMat.length) {
            smHtml += '<div style="font-size:0.76em;font-weight:900;color:var(--muted);margin-top:6px">تفکیک پایه‌های تحصیلی:</div>';
            for (var g = 0; g < grMat.length; g++) {
              var gr = grMat[g];
              smHtml += '<div class="ai-row-card" style="padding:6px 9px"><span style="font-size:0.82em;font-weight:800">📚 ' + escHtml(gr.label) + '</span><span style="font-size:0.76em;color:var(--muted)">' + toFa(gr.total) + ' نفر • فعال: <b>' + toFa(gr.active_pct) + '٪</b> • امتیاز: <b>' + toFa(gr.avg_score) + '</b></span></div>';
            }
          }
          $('aiSchoolMatrixList').innerHTML = smHtml;
        }
      }

      // Security Radar
      var sr = intel.security_radar || {};
      var hasThreat = (Number(sr.active_ip_locks || 0) > 0 || Number(sr.rate_lockouts || 0) > 0 || Number(sr.failed_logins || 0) >= 8);
      if ($('aiSecStatusPill')) {
        $('aiSecStatusPill').textContent = hasThreat ? 'نیازمند توجه' : 'پایدار و امن ✓';
        $('aiSecStatusPill').className = 'pill ' + (hasThreat ? 'pill-rose' : 'pill-green');
      }
      if ($('aiSecRadarBox')) {
        var rHtml =
          '<div class="ai-sec-grid">' +
            '<div class="ai-sec-stat"><span>❌ ورودهای ناموفق</span><b>' + toFa(sr.failed_logins || 0) + '</b></div>' +
            '<div class="ai-sec-stat"><span>🚫 قفل فعال IP</span><b>' + toFa(sr.active_ip_locks || 0) + '</b></div>' +
            '<div class="ai-sec-stat"><span>🛡️ هشدارهای سپر</span><b>' + toFa(sr.shield_events || 0) + '</b></div>' +
            '<div class="ai-sec-stat"><span>📱 ورود هم‌زمان</span><b>' + toFa(sr.concurrent_kicks || 0) + '</b></div>' +
          '</div>';
        var tips = Array.isArray(sr.top_threat_ips) ? sr.top_threat_ips : [];
        if (tips.length) {
          rHtml += '<div style="font-size:0.76em;font-weight:900;color:var(--rose);margin-bottom:5px">IPهای دارای تکرار خطا یا هشدار:</div><div style="display:flex;flex-direction:column;gap:5px">';
          for (var ti = 0; ti < tips.length; ti++) {
            var tx = tips[ti];
            rHtml += '<div class="ai-row-card" style="padding:6px 9px"><code dir="ltr">' + escHtml(tx.ip) + '</code><span style="font-size:0.76em;color:var(--muted)">خطا: <b>' + toFa(tx.fails) + '</b> • هشدار: <b>' + toFa(tx.alerts) + '</b></span></div>';
          }
          rHtml += '</div>';
        } else {
          rHtml += '<div style="font-size:0.8em;color:var(--emerald);font-weight:800;padding:4px 2px">✓ هیچ IP مشکوکی با تکرار خطا شناسایی نشده است.</div>';
        }
        $('aiSecRadarBox').innerHTML = rHtml;
      }

      // 24h Peak Activity Heatmap
      var hrs = Array.isArray(intel.hourly_activity) ? intel.hourly_activity : [];
      var maxHr = Math.max(1, Number(intel.peak_value || 0));
      if ($('aiPeakHourSub')) {
        $('aiPeakHourSub').textContent = Number(intel.peak_value || 0) > 0
          ? ('اوج فعالیت حوالی ساعت ' + toFa(String(intel.peak_hour || 0)) + ':۰۰ (' + toFa(intel.peak_value) + ' رویداد ثبت‌شده)')
          : 'هنوز رویداد کافی برای ترسیم اوج ساعتی ثبت نشده است.';
      }
      if ($('aiHourlyHeatmap')) {
        var hHtml = '';
        for (var hr = 0; hr < 24; hr++) {
          var v = Number(hrs[hr] || 0);
          var pct = Math.max(5, Math.round((v / maxHr) * 100));
          var bCls = v > 0 && v >= maxHr * 0.75 ? 'is-peak' : (v > 0 ? 'is-mid' : '');
          hHtml +=
            '<div class="ai-hm-col" title="ساعت ' + toFa(hr) + ':۰۰ — ' + toFa(v) + ' رویداد">' +
              '<div class="ai-hm-bar ' + bCls + '" style="height:' + pct + '%"></div>' +
              '<span class="ai-hm-lbl">' + (hr % 3 === 0 ? toFa(hr) : '') + '</span>' +
            '</div>';
        }
        $('aiHourlyHeatmap').innerHTML = hHtml;
      }

      // Sub-Admins Governance Evaluation
      var sEv = Array.isArray(intel.sub_admins_eval) ? intel.sub_admins_eval : [];
      if ($('aiSubAdminsEvalList')) {
        if (!sEv.length) {
          $('aiSubAdminsEvalList').innerHTML = '<div class="onl-empty-txt" style="padding:12px;text-align:center">مدیری ثبت نشده است.</div>';
        } else {
          var aHtml = '';
          for (var ai = 0; ai < sEv.length; ai++) {
            var sa = sEv[ai];
            aHtml +=
              '<div class="ai-row-card">' +
                '<div class="ai-row-main">' +
                  '<div class="ai-row-title">' +
                    '<span>' + (sa.is_primary ? '🔑 ' : '👤 ') + escHtml(sa.name) + '</span>' +
                    '<span class="pill ' + (!sa.is_active ? 'pill-rose' : (sa.is_online ? 'pill-green' : 'pill-indigo')) + '" style="font-size:0.74em">' + escHtml(sa.status_tag) + '</span>' +
                  '</div>' +
                  '<div class="ai-row-sub">' + toFa(sa.login_count) + ' ورود • ' + toFa(sa.visits) + ' بازدید • 🏫 ' + escHtml(sa.schools_label) + (sa.last_login_at ? (' • آخرین: ' + escHtml(sa.last_login_at)) : '') + '</div>' +
                '</div>' +
                '<div class="ai-row-actions">' +
                  '<button type="button" class="btn btn-sky btn-sm" onclick="Portal.openActivityDossier(\'admin\', \'' + escHtml(sa.id) + '\')">📊 پرونده</button>' +
                '</div>' +
              '</div>';
          }
          $('aiSubAdminsEvalList').innerHTML = aHtml;
        }
      }

      if ($('aiExecutiveNarrative')) {
        $('aiExecutiveNarrative').textContent = intel.executive_narrative || '—';
      }
    },

    setAiWatchFilter: function (filterKey) {
      state.aiWatchFilter = filterKey || 'all';
      var btns = document.querySelectorAll('#secAdmIntelligence .ai-tab-btn');
      for (var i = 0; i < btns.length; i++) {
        btns[i].classList.toggle('active', btns[i].getAttribute('data-wf') === state.aiWatchFilter);
      }
      Portal.renderAiWatchlist();
    },

    renderAiWatchlist: function () {
      var box = $('aiAtRiskList');
      if (!box || !state.aiIntelligenceData) return;
      var raw = Array.isArray(state.aiIntelligenceData.at_risk_users) ? state.aiIntelligenceData.at_risk_users : [];
      var wf = state.aiWatchFilter || 'all';
      var list = raw.filter(function (u) {
        if (wf === 'high') return u.risk_level === 'high';
        if (wf === 'zero') return Number(u.login_count || 0) === 0 && Number(u.days_inactive || 0) >= 999;
        if (wf === 'dormant') return Number(u.login_count || 0) > 0 && Number(u.days_inactive || 0) >= 7;
        return true;
      });

      if ($('aiAtRiskCountPill')) $('aiAtRiskCountPill').textContent = toFa(list.length) + ' نفر';
      if (!list.length) {
        box.innerHTML = '<div class="onl-empty-txt" style="padding:14px;text-align:center">✅ کاربری در این دسته ریسک وجود ندارد.</div>';
        return;
      }

      var html = '';
      for (var i = 0; i < list.length; i++) {
        var u = list[i];
        var rPill = u.risk_level === 'high' ? '<span class="pill pill-rose" style="font-size:0.74em">ریسک بالا</span>' : '<span class="pill pill-amber" style="font-size:0.74em">پیگیری</span>';
        html +=
          '<div class="ai-row-card">' +
            '<div class="ai-row-main">' +
              '<div class="ai-row-title"><span>' + escHtml(u.name) + '</span>' + rPill + '<span class="pill" style="font-size:0.72em;background:var(--surface)">امتیاز ' + toFa(u.engagement_score) + '</span></div>' +
              '<div class="ai-row-sub">' + escHtml((u.reasons || []).join(' • ')) + (u.school !== 'ثبت‌نشده' ? (' • 🏫 ' + escHtml(u.school)) : '') + (u.grade !== 'ثبت‌نشده' ? (' • ' + escHtml(u.grade)) : '') + '</div>' +
            '</div>' +
            '<div class="ai-row-actions">' +
              '<button type="button" class="btn btn-emerald btn-sm" onclick="Portal.openActivityDossier(\'student\', ' + Number(u.id) + ')" title="خلاصه پرونده">📊</button>' +
              '<button type="button" class="btn btn-sky btn-sm" onclick="Portal.previewSpecificStudent(' + Number(u.id) + ')" title="نمای پنل کاربر">👁️</button>' +
            '</div>' +
          '</div>';
      }
      box.innerHTML = html;
    },

    runAiQuickPrompt: function (q) {
      if ($('aiCmdInput')) $('aiCmdInput').value = q;
      Portal.runAiCommand(null, q);
    },

    runAiCommand: function (ev, forcedQuery) {
      if (ev && ev.preventDefault) ev.preventDefault();
      if (!isAiFeatureActive('cmd_console', 'ai_cmd_console')) return;
      var qRaw = String(forcedQuery !== undefined ? forcedQuery : ($('aiCmdInput') ? $('aiCmdInput').value : '')).trim();
      var box = $('aiCmdAnswerBox');
      if (!box) return;
      if (!qRaw) {
        box.classList.add('hidden');
        return;
      }
      var intel = state.aiIntelligenceData;
      if (!intel) {
        showToast('در حال بارگذاری داده‌های تحلیلی...', 'info', 2000);
        Portal.loadAdminIntelligence(false);
        return;
      }

      var q = toEn(qRaw).toLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک');
      var allUsers = Array.isArray(intel.users_directory) ? intel.users_directory : [];
      var sm = intel.summary || {};
      var title = '🧠 پاسخ موتور تحلیل داخلی';
      var bodyHtml = '';

      // 1. Draft announcement / message generator
      if (q.indexOf('اطلاعیه') !== -1 || q.indexOf('متن') !== -1 || q.indexOf('پیام بساز') !== -1 || q.indexOf('بنویس') !== -1) {
        title = '✍️ پیش‌نویس آماده اطلاعیه مدیریتی (بر اساس آمار زنده)';
        var appN = (state.appearance && state.appearance.app_name) || 'سامانه جامع';
        var draftText =
          'سلام و احترام خدمت کاربران گرامی ' + appN + '\n' +
          'با توجه به پایش فعالیت‌های اخیر، از عزیزانی که هنوز وارد سامانه نشده‌اند یا طی روزهای گذشته فعالیت خود را ثبت نکرده‌اند دعوت می‌شود حداکثر تا پایان هفته با کد ورود اختصاصی وارد شده و بخش‌های مجاز خود را تکمیل نمایند.\n' +
          'در صورت هرگونه مشکل فنی یا سؤال، از طریق بخش «ارتباط با مدیر» پیام خود را ارسال کنید تا در سریع‌ترین زمان پیگیری شود.\n' +
          'با آرزوی موفقیت — مدیریت ' + appN;
        bodyHtml =
          '<textarea id="aiGeneratedDraftTa" rows="5" style="width:100%;font-family:inherit;font-size:0.94em;padding:9px;border-radius:9px;border:1px solid var(--border);background:var(--surface);color:var(--text);line-height:1.7">' + escHtml(draftText) + '</textarea>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:7px">' +
            '<button type="button" class="btn btn-primary btn-sm" onclick="Portal.copyAiElementText(\'aiGeneratedDraftTa\')">📋 کپی متن اطلاعیه</button>' +
            '<button type="button" class="btn btn-soft btn-sm" onclick="Portal.applyAiDraftToAnnouncement()">📢 درج مستقیم در نوار اطلاعیه سامانه</button>' +
          '</div>';
      }
      // 2. Security query
      else if (q.indexOf('امنیت') !== -1 || q.indexOf('هشدار') !== -1 || q.indexOf('هک') !== -1 || q.indexOf('قفل') !== -1 || q.indexOf('ip') !== -1) {
        var sr = intel.security_radar || {};
        title = '🛡️ تحلیل وضعیت امنیت و تهدیدها';
        bodyHtml =
          'امتیاز امنیتی فعلی: <b>' + toFa((intel.health && intel.health.pillars && intel.health.pillars.security && intel.health.pillars.security.score) || 0) + '٪</b><br>' +
          '• تلاش‌های ناموفق ورود: <b>' + toFa(sr.failed_logins || 0) + '</b> | قفل موقت IP: <b>' + toFa(sr.rate_lockouts || 0) + '</b> (قفل فعال فعلی: <b>' + toFa(sr.active_ip_locks || 0) + '</b>)<br>' +
          '• هشدارهای سپر ضدکپی: <b>' + toFa(sr.shield_events || 0) + '</b> | ورودهای هم‌زمان قطع‌شده: <b>' + toFa(sr.concurrent_kicks || 0) + '</b>' +
          '<div style="margin-top:7px"><button type="button" class="btn btn-primary btn-sm" onclick="Portal.showAdminTab(\'security\')">باز کردن مرکز سپر امنیتی ←</button></div>';
      }
      // 3. Messages query
      else if (q.indexOf('پیام') !== -1 || q.indexOf('فوری') !== -1 || q.indexOf('خوانده') !== -1) {
        title = '💬 تحلیل هوشمند صندوق پیام‌ها';
        bodyHtml =
          'کل پیام‌ها: <b>' + toFa(sm.total_messages || 0) + '</b> | خوانده‌نشده: <b>' + toFa(sm.unread_messages || 0) + '</b> | پیام‌های فوری در انتظار: <b>' + toFa(sm.urgent_unread || 0) + '</b>' +
          '<div style="margin-top:7px"><button type="button" class="btn btn-primary btn-sm" onclick="Portal.openAdminMessagesWithFilter(\'unread\')">باز کردن پیام‌های خوانده‌نشده ←</button> ' +
          '<button type="button" class="btn btn-rose btn-sm" onclick="Portal.openAdminMessagesWithFilter(\'urgent\')">پیام‌های فوری ←</button></div>';
      }
      // 4. Schools / Grades comparison query
      else if (q.indexOf('مدرسه') !== -1 || q.indexOf('مدارس') !== -1 || q.indexOf('مقایسه') !== -1) {
        var scM = Array.isArray(intel.school_matrix) ? intel.school_matrix : [];
        title = '🏫 مقایسه هوشمند عملکرد مدارس';
        if (!scM.length) {
          bodyHtml = 'هنوز نام مدرسه‌ای ثبت نشده است.';
        } else {
          var sh = '<div class="ai-cmd-ans-list">';
          for (var si = 0; si < Math.min(8, scM.length); si++) {
            sh += '<div>🏫 <b>' + escHtml(scM[si].label) + '</b>: ' + toFa(scM[si].total) + ' نفر • فعال هفته اخیر: <b>' + toFa(scM[si].active_pct) + '٪</b> • میانگین امتیاز: <b>' + toFa(scM[si].avg_score) + '</b> • بدون ورود: <b>' + toFa(scM[si].zero_login) + '</b></div>';
          }
          sh += '</div>';
          bodyHtml = sh;
        }
      }
      // 5. Sub-admins query
      else if (q.indexOf('مدیر') !== -1) {
        var adms = Array.isArray(intel.sub_admins_eval) ? intel.sub_admins_eval : [];
        title = '👥 وضعیت مدیران تعریف‌شده';
        var ah = '<div class="ai-cmd-ans-list">';
        for (var ai = 0; ai < adms.length; ai++) {
          ah += '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap"><span><b>' + escHtml(adms[ai].name) + '</b> (' + escHtml(adms[ai].status_tag) + ') — ' + toFa(adms[ai].login_count) + ' ورود</span><button type="button" class="btn btn-sky btn-sm" style="padding:2px 8px;min-height:0" onclick="Portal.openActivityDossier(\'admin\', \'' + escHtml(adms[ai].id) + '\')">📊 پرونده</button></div>';
        }
        ah += '</div>';
        bodyHtml = ah;
      }
      // 6. Modules query
      else if (q.indexOf('زیرسامانه') !== -1 || q.indexOf('سامانه') !== -1 && (q.indexOf('محبوب') !== -1 || q.indexOf('استقبال') !== -1 || q.indexOf('آمار') !== -1)) {
        var ms = Array.isArray(intel.modules_analytics) ? intel.modules_analytics : [];
        title = '🧩 آمار استقبال از زیرسامانه‌ها';
        var mh = '<div class="ai-cmd-ans-list">';
        for (var mi = 0; mi < ms.length; mi++) {
          mh += '<div>' + escHtml((ms[mi].icon || '🧩') + ' ' + ms[mi].title) + ': استقبال <b>' + toFa(ms[mi].adoption_pct) + '٪</b> (' + toFa(ms[mi].saved_records) + ' پرونده • ' + toFa(ms[mi].visits) + ' بازدید) — ' + escHtml(ms[mi].status_tag) + '</div>';
        }
        mh += '</div>';
        bodyHtml = mh || 'سامانه‌ای ثبت نشده است.';
      }
      // 7. Full report query
      else if (q.indexOf('گزارش کامل') !== -1 || q.indexOf('خلاصه امروز') !== -1 || q.indexOf('وضعیت کل') !== -1) {
        title = '📄 گزارش جامع زنده سامانه';
        bodyHtml = '<div style="white-space:pre-line">' + escHtml(intel.executive_narrative || '') + '</div>';
      }
      // 8. Smart User Search & Multi-Criteria Filter (grade, major, risk, zero-login, inactive days, name/nationalId)
      else {
        var wantZero = (q.indexOf('بدون ورود') !== -1 || q.indexOf('وارد نشد') !== -1 || q.indexOf('هرگز') !== -1);
        var wantHigh = (q.indexOf('ریسک') !== -1 || q.indexOf('غایب') !== -1 || q.indexOf('غیبت') !== -1 || q.indexOf('ریزش') !== -1);
        var wantTop  = (q.indexOf('برتر') !== -1 || q.indexOf('فعال') !== -1 || q.indexOf('بهترین') !== -1) && !wantZero && !wantHigh;
        var wantBlocked = (q.indexOf('مسدود') !== -1 || q.indexOf('قفل') !== -1);
        var daysMatch = q.match(/(\d+)\s*روز/);
        var minDays = daysMatch ? Number(daysMatch[1]) : 0;

        var gradeFilter = '';
        var gradeKws = ['هفتم', 'هشتم', 'نهم', 'دهم', 'یازدهم', 'دوازدهم'];
        for (var gi = 0; gi < gradeKws.length; gi++) {
          if (q.indexOf(gradeKws[gi]) !== -1) { gradeFilter = gradeKws[gi]; break; }
        }
        var majorFilter = '';
        var majorKws = ['ریاضی', 'تجربی', 'انسانی', 'فنی'];
        for (var mji = 0; mji < majorKws.length; mji++) {
          if (q.indexOf(majorKws[mji]) !== -1) { majorFilter = majorKws[mji]; break; }
        }

        var matched = allUsers.filter(function (u) {
          if (gradeFilter && String(u.grade || '').indexOf(gradeFilter) === -1) return false;
          if (majorFilter && String(u.major || '').indexOf(majorFilter) === -1) return false;
          if (wantBlocked && u.is_active) return false;
          if (wantZero && (Number(u.login_count || 0) > 0 || Number(u.days_inactive || 0) < 999)) return false;
          if (minDays > 0 && Number(u.days_inactive || 0) < minDays) return false;
          if (wantHigh && !wantZero && minDays === 0 && u.risk_level !== 'high' && u.risk_level !== 'medium') return false;
          if (wantTop && (!u.is_active || Number(u.engagement_score || 0) < 40)) return false;
          // If no structured filter matched, do direct name/code/school search
          if (!gradeFilter && !majorFilter && !wantBlocked && !wantZero && !wantHigh && !wantTop && minDays === 0) {
            var cleanQ = q.replace(/خلاصه|پرونده|کاربر|دانش‌آموز|دانش آموز|نشان بده|بده/g, '').trim();
            if (!cleanQ) return true;
            var hay = toEn((u.name || '') + ' ' + (u.nationalId || '') + ' ' + (u.school || '') + ' ' + (u.grade || '')).toLowerCase();
            return hay.indexOf(cleanQ) !== -1;
          }
          return true;
        });

        if (wantTop) matched.sort(function (a, b) { return b.engagement_score - a.engagement_score; });
        else if (wantHigh || wantZero) matched.sort(function (a, b) { return a.engagement_score - b.engagement_score; });

        title = '🔎 نتیجه جستجوی هوشمند: ' + toFa(matched.length) + ' کاربر یافت شد';
        if (!matched.length) {
          bodyHtml = 'هیچ کاربری با شرایط <b>«' + escHtml(qRaw) + '»</b> یافت نشد.';
        } else {
          var uh = '<div class="ai-cmd-ans-list">';
          var lim = Math.min(12, matched.length);
          for (var ui = 0; ui < lim; ui++) {
            var mu = matched[ui];
            uh +=
              '<div class="ai-row-card" style="padding:6px 9px;background:var(--surface)">' +
                '<div class="ai-row-main"><b style="font-size:0.86em">' + escHtml(mu.name) + '</b> <code dir="ltr">' + escHtml(toFa(mu.nationalId)) + '</code> <span style="font-size:0.78em;color:var(--muted)">• ' + escHtml((mu.reasons || []).join('، ')) + ' • امتیاز ' + toFa(mu.engagement_score) + '</span></div>' +
                '<button type="button" class="btn btn-emerald btn-sm" style="padding:2px 8px;min-height:0" onclick="Portal.openActivityDossier(\'student\', ' + Number(mu.id) + ')">📊 پرونده</button>' +
              '</div>';
          }
          if (matched.length > lim) uh += '<div style="font-size:0.8em;color:var(--muted)">و ' + toFa(matched.length - lim) + ' کاربر دیگر...</div>';
          uh += '</div>';
          bodyHtml = uh;
        }
      }

      box.innerHTML =
        '<div class="ai-cmd-ans-hdr"><span>' + escHtml(title) + '</span><button type="button" class="btn btn-soft btn-sm" style="padding:2px 7px;min-height:0;font-size:0.76em" onclick="document.getElementById(\'aiCmdAnswerBox\').classList.add(\'hidden\')">✕ بستن</button></div>' +
        '<div>' + bodyHtml + '</div>';
      box.classList.remove('hidden');
    },

    copyAiElementText: function (elId) {
      var el = $(elId);
      if (!el) return;
      var txt = (el.value !== undefined) ? el.value : (el.textContent || '');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { showToast('متن در حافظه کپی شد ✓', 'ok', 2200); }).catch(function () {});
      }
    },

    applyAiDraftToAnnouncement: function () {
      var ta = $('aiGeneratedDraftTa');
      if (!ta || !ta.value.trim()) return;
      Portal.showAdminTab('hubupdate');
      if ($('hpAnnText')) {
        $('hpAnnText').value = ta.value.trim().replace(/\n+/g, ' — ');
        $('hpAnnText').focus();
      }
      showToast('متن در کادر اطلاعیه سراسری قرار گرفت؛ برای انتشار ذخیره کنید.', 'ok', 3400);
    },

    copyAiExecutiveReport: function () {
      if (!state.aiIntelligenceData || !state.aiIntelligenceData.executive_narrative) {
        showToast('ابتدا تحلیل هوشمند را بارگذاری کنید.', 'warn', 2400);
        return;
      }
      var txt = state.aiIntelligenceData.executive_narrative;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { showToast('گزارش تحلیلی جامع کپی شد ✓', 'ok', 2400); }).catch(function () {});
      }
    },

    printAiExecutiveReport: function () {
      var intel = state.aiIntelligenceData;
      if (!intel) { showToast('ابتدا تحلیل هوشمند را بارگذاری کنید.', 'warn', 2400); return; }
      var appName = (state.appearance && state.appearance.app_name) || 'سامانه جامع';
      var scRows = (intel.school_matrix || []).map(function (s, idx) {
        return '<tr><td>' + toFa(idx + 1) + '</td><td><b>' + escHtml(s.label) + '</b></td><td>' + toFa(s.total) + '</td><td>' + toFa(s.active_pct) + '٪</td><td>' + toFa(s.zero_login) + '</td><td>' + toFa(s.avg_score) + '</td></tr>';
      }).join('') || '<tr><td colspan="6" style="text-align:center">—</td></tr>';
      var riskRows = (intel.at_risk_users || []).slice(0, 20).map(function (u, idx) {
        return '<tr><td>' + toFa(idx + 1) + '</td><td><b>' + escHtml(u.name) + '</b></td><td dir="ltr">' + escHtml(toFa(u.nationalId)) + '</td><td>' + escHtml(u.school) + '</td><td>' + toFa(u.engagement_score) + '</td><td>' + escHtml((u.reasons || []).join(' • ')) + '</td></tr>';
      }).join('') || '<tr><td colspan="6" style="text-align:center">موردی وجود ندارد ✓</td></tr>';

      var htmlDoc = '<!DOCTYPE html><html lang="fa" dir="rtl"><head><meta charset="UTF-8"><title>گزارش تحلیلی هوشمند — ' + escHtml(appName) + '</title>' +
        '<style>@page{size:A4;margin:12mm}body{font-family:Vazirmatn,Tahoma,sans-serif;font-size:12px;color:#0f172a;background:#fff;margin:0;padding:12px;direction:rtl}h2{margin:0 0 6px;color:#1e1b4b}h3{margin:14px 0 6px;font-size:13px;color:#312e81;border-bottom:1px solid #cbd5e1;padding-bottom:4px}.nar{background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;padding:10px;white-space:pre-line;line-height:1.85;margin-bottom:10px}table{width:100%;border-collapse:collapse;margin-bottom:10px}th,td{border:1px solid #cbd5e1;padding:6px 8px;text-align:right;font-size:11px}th{background:#eef2ff;color:#1e1b4b}</style></head><body>' +
        '<h2>🧠 گزارش تحلیلی هوشمند ' + escHtml(appName) + ' (اختصاصی مدیر ارشد)</h2>' +
        '<div class="nar">' + escHtml(intel.executive_narrative || '') + '</div>' +
        '<h3>ماتریس عملکرد مدارس</h3>' +
        '<table><thead><tr><th>ردیف</th><th>مدرسه</th><th>کل کاربران</th><th>فعال هفته اخیر</th><th>بدون ورود</th><th>میانگین امتیاز</th></tr></thead><tbody>' + scRows + '</tbody></table>' +
        '<h3>کاربران نیازمند پیگیری (اولویت بالا)</h3>' +
        '<table><thead><tr><th>ردیف</th><th>نام کاربر</th><th>کد ملی</th><th>مدرسه</th><th>امتیاز</th><th>علت شناسایی</th></tr></thead><tbody>' + riskRows + '</tbody></table>' +
        '</body></html>';
      openInAppPrintPreview(htmlDoc, 'گزارش تحلیلی هوشمند — ' + appName, 'Smart_Intelligence_Report.doc');
    },

    renderDossierSmartAnalysis: function (d) {
      var box = $('adSmartAnalysisBox');
      if (!box) return;
      if (!d || !isAiFeatureActive('dossier_analysis', 'ai_dossier_analysis')) {
        box.classList.add('hidden');
        box.innerHTML = '';
        return;
      }
      var st = d.stats || {};
      var pr = d.presence || {};
      var secs = Array.isArray(d.sections) ? d.sections : [];
      var logins = Number(st.login_count || 0);
      var visits = Number(st.total_visits || 0);
      var daysAct = Number(st.active_days_count || 0);
      var savedM = Number(st.saved_modules_count || 0);

      var score = Math.min(100, (logins > 0 ? Math.min(35, 10 + logins * 5) : 0) + Math.min(25, savedM * 12) + Math.min(20, daysAct * 5) + Math.min(20, visits * 2));
      var badge = score >= 70 ? '<span class="pill pill-green">بسیار فعال و منظم</span>' : (score >= 35 ? '<span class="pill pill-indigo">فعالیت متوسط</span>' : '<span class="pill pill-rose">نیازمند پیگیری</span>');

      var favSec = secs.length ? secs.slice().sort(function (a, b) { return Number(b.count || 0) - Number(a.count || 0); })[0] : null;
      var lines = [];
      if (d.target_type === 'admin') {
        lines.push('این حساب مدیریتی تاکنون <b>' + toFa(logins) + ' بار</b> وارد شده و در <b>' + toFa(daysAct) + ' روز متفاوت</b> مجموعاً <b>' + toFa(visits) + ' بازدید بخش</b> ثبت کرده است.');
        if (favSec) lines.push('بیشترین تمرکز کاری روی بخش <b>«' + escHtml(favSec.label || favSec.key) + '»</b> (' + toFa(favSec.count) + ' بار) بوده است.');
      } else {
        if (logins === 0) {
          lines.push('این کاربر تاکنون هیچ ورودی به سامانه نداشته است؛ پیشنهاد می‌شود کد ورود و لینک سامانه مجدداً برای او ارسال شود.');
        } else {
          lines.push('میانگین امتیاز مشارکت این کاربر <b>' + toFa(score) + ' از ۱۰۰</b> است (' + toFa(logins) + ' ورود در ' + toFa(daysAct) + ' روز فعال، و داده ذخیره‌شده در ' + toFa(savedM) + ' زیرسامانه).');
          if (favSec) lines.push('پرکاربردترین بخش برای او <b>«' + escHtml(favSec.label || favSec.key) + '»</b> با ' + toFa(favSec.count) + ' بار استفاده بوده است.');
          if (savedM === 0) lines.push('توصیه هوشمند: با وجود ورود به سامانه، هنوز داده‌ای در زیرسامانه‌ها ذخیره نکرده است؛ راهنمایی کوتاه می‌تواند مشارکت او را افزایش دهد.');
        }
      }
      if (pr.is_online) lines.push('هم‌اکنون <b>آنلاین</b> و در بخش «' + escHtml(pr.current_section_label || 'داخل سامانه') + '» حضور دارد.');

      box.innerHTML =
        '<div class="ad-smart-hdr"><span>🧠 تحلیل هوشمند پرونده</span><span>' + badge + '</span></div>' +
        '<div>' + lines.join(' ') + '</div>';
      box.classList.remove('hidden');
    },

    renderSmartMsgReplySuggestions: function (t) {
      var box = $('msgSmartReplyBox');
      if (!box) return;
      if (!t || !state.user || state.user.role !== 'admin' || state.adminStudentPreview || !isAiFeatureActive('msg_smart_reply', 'ai_msg_smart_reply')) {
        box.classList.add('hidden');
        box.innerHTML = '';
        state.aiSmartReplyDrafts = [];
        return;
      }
      var fullTxt = (String(t.subject || '') + ' ' + String(t.text || '') + ' ' + String(t.section_label || '')).toLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک');
      var stuFirst = String(t.student_name || '').trim().split(/\s+/)[0] || 'کاربر گرامی';
      var secLbl = String(t.section_label || 'سامانه');

      var topicLbl = 'گفتگوی عمومی';
      var drafts = [];

      if (/رمز|کد|ورود|لاگین|مسدود|قفل|باز نمی/.test(fullTxt)) {
        topicLbl = '🔐 مشکل ورود / دسترسی';
        drafts = [
          'سلام ' + stuFirst + ' عزیز؛ وضعیت حساب و کد ورود شما بررسی شد و دسترسی شما فعال است. لطفاً یک‌بار دکمه «پاک‌سازی کش» را بزنید و مجدداً وارد شوید.',
          'سلام ' + stuFirst + ' گرامی؛ دسترسی شما به بخش «' + secLbl + '» بررسی و اصلاح گردید. لطفاً دوباره امتحان کرده و نتیجه را اطلاع دهید.',
          'سلام ' + stuFirst + '؛ برای رفع مشکل ورود لطفاً مطمئن شوید کیبورد روی حروف صحیح است و از یک دستگاه وارد می‌شوید.'
        ];
      } else if (/گوشی|موبایل|صفحه|سفید|به‌هم|بهم|نمایش|اسکرول|کند|باز نمیشه|خراب|خطا|ارور|باگ/.test(fullTxt) || t.category === 'bug' || t.category === 'module') {
        topicLbl = '🛠️ گزارش خطای فنی / نمایش';
        drafts = [
          'سلام ' + stuFirst + ' عزیز؛ بابت گزارش دقیق شما سپاسگزارم. مشکل بخش «' + secLbl + '» بررسی و برطرف شد؛ لطفاً دکمه «پاک‌سازی کش» را بزنید تا نسخه اصلاح‌شده بارگذاری شود.',
          'سلام ' + stuFirst + ' گرامی؛ گزارش شما ثبت شد و در حال بررسی فنی است. در صورت امکان بفرمایید با گوشی وارد می‌شوید یا کامپیوتر؟',
          'سلام ' + stuFirst + '؛ لطفاً یک‌بار صفحه را با دکمه پاک‌سازی کش تازه‌سازی کنید؛ اگر مشکل همچنان باقی بود اسکرین‌شات ارسال نمایید.'
        ];
      } else if (/مطالعه|درس|برنامه|مشاوره|آزمون|کنکور|تست|نمره|معدل/.test(fullTxt) || t.category === 'study') {
        topicLbl = '📚 درسی و مشاوره‌ای';
        drafts = [
          'سلام ' + stuFirst + ' عزیز؛ پیام شما را با دقت مطالعه کردم. برنامه و گزارش شما بررسی می‌شود و راهنمایی دقیق برایتان ثبت خواهد شد.',
          'سلام ' + stuFirst + ' گرامی؛ بسیار عالی است که پیگیر برنامه‌ریزی هستید. لطفاً گزارش روزانه خود را منظم در سامانه ثبت کنید تا در جلسه بعدی بررسی کنیم.',
          'سلام ' + stuFirst + '؛ موضوع مطرح‌شده کاملاً قابل حل است. لطفاً زمان مناسب خود را بفرمایید تا هماهنگی لازم برای راهنمایی انجام شود.'
        ];
      } else if (t.priority === 'urgent') {
        topicLbl = '🚨 پیام فوری و اولویت‌دار';
        drafts = [
          'سلام ' + stuFirst + ' عزیز؛ پیام فوری شما همین الان دریافت شد و در اولویت بررسی قرار گرفت. به‌زودی نتیجه را اعلام می‌کنم.',
          'سلام ' + stuFirst + ' گرامی؛ مورد فوری شما بررسی و پیگیری شد. لطفاً بخش مربوطه را چک کرده و تأیید کنید.',
          'سلام ' + stuFirst + '؛ برای پیگیری سریع‌تر لطفاً جزئیات دقیق‌تر را همین‌جا ارسال بفرمایید.'
        ];
      } else {
        topicLbl = '💡 پیشنهاد / پرسش عمومی';
        drafts = [
          'سلام ' + stuFirst + ' عزیز؛ از ارسال پیام و همراهی شما سپاسگزارم. مورد شما بررسی و ثبت گردید.',
          'سلام ' + stuFirst + ' گرامی؛ پیشنهاد بسیار خوبی مطرح کردید؛ حتماً در بروزرسانی‌های بعدی سامانه مد نظر قرار می‌گیرد.',
          'سلام ' + stuFirst + '؛ پیام شما دریافت شد. در صورت نیاز به توضیح بیشتر در خدمت شما هستم.'
        ];
      }

      state.aiSmartReplyDrafts = drafts;
      var btnsHtml = '';
      for (var i = 0; i < drafts.length; i++) {
        var shortPrev = drafts[i].length > 56 ? (drafts[i].slice(0, 56) + '…') : drafts[i];
        btnsHtml += '<button type="button" class="msg-smart-draft-btn" onclick="Portal.applySmartReplyDraft(' + i + ')" title="' + escHtml(drafts[i]) + '">✨ ' + escHtml(shortPrev) + '</button>';
      }
      box.innerHTML =
        '<div class="msg-smart-reply-hdr"><span>✨ پاسخ‌یار هوشمند</span><span class="pill pill-indigo" style="font-size:0.86em">' + escHtml(topicLbl) + '</span></div>' +
        '<div class="msg-smart-drafts">' + btnsHtml + '</div>';
      box.classList.remove('hidden');
    },

    applySmartReplyDraft: function (idx) {
      var list = state.aiSmartReplyDrafts || [];
      if (!list[idx]) return;
      var ta = $('msgReplyText');
      if (ta) {
        ta.value = list[idx];
        ta.focus();
      }
      showToast('پیش‌نویس پاسخ درج شد — پیش از ارسال می‌توانید ویرایش کنید.', 'ok', 2200);
    },

    renderDashboardOnlineCard: function (op) {
      if (!op || typeof op !== 'object') return;
      state.onlinePresence = op;
      var stuCnt = Number(op.online_students_count || 0);
      var subCnt = Number(op.online_defined_admins_count || 0);
      var subTot = Number(op.total_defined_admins_count || 0);

      var kpiSub = $('kpiStuOnlineSub');
      if (kpiSub) {
        kpiSub.textContent = '● ' + toFa(stuCnt) + ' آنلاین';
        kpiSub.classList.toggle('hidden', stuCnt <= 0);
      }
      if ($('onlStudentsCountPill')) {
        $('onlStudentsCountPill').textContent = toFa(stuCnt) + ' نفر';
        $('onlStudentsCountPill').className = stuCnt > 0 ? 'pill pill-green' : 'pill';
      }

      var stuBox = $('onlStudentsChips');
      if (stuBox) {
        var sList = Array.isArray(op.online_students) ? op.online_students : [];
        if (!sList.length) {
          stuBox.innerHTML = '<span class="onl-empty-txt">در حال حاضر کاربری آنلاین نیست.</span>';
        } else {
          var sHtml = '';
          for (var i = 0; i < sList.length; i++) {
            var u = sList[i];
            sHtml += '<button type="button" class="onl-chip" onclick="Portal.openActivityDossier(\'student\', ' + Number(u.id) + ')" title="کلیک برای مشاهده خلاصه پرونده فعالیت • آخرین حضور: ' + escHtml(u.last_seen_at || '') + '">' +
              '<span class="onl-chip-dot"></span>' +
              '<span>' + escHtml(u.name || 'کاربر') + '</span>' +
              (u.section_label ? ('<span class="onl-chip-sec">(' + escHtml(u.section_label) + ')</span>') : '') +
            '</button>';
          }
          stuBox.innerHTML = sHtml;
        }
      }

      var admPane = $('onlAdminsPane');
      if (admPane) admPane.classList.toggle('hidden', !isMasterUser());
      if ($('btnOnlOpenPerms')) $('btnOnlOpenPerms').classList.toggle('hidden', !isMasterUser());

      if (isMasterUser()) {
        if ($('onlSubAdminsCountPill')) {
          $('onlSubAdminsCountPill').textContent = toFa(subCnt) + ' از ' + toFa(subTot) + ' مدیر';
          $('onlSubAdminsCountPill').className = subCnt > 0 ? 'pill pill-green' : 'pill pill-indigo';
        }
        var admBox = $('onlAdminsChips');
        if (admBox) {
          var aList = Array.isArray(op.online_defined_admins) ? op.online_defined_admins : [];
          if (!aList.length) {
            admBox.innerHTML = '<span class="onl-empty-txt">' + (subTot > 0 ? 'در حال حاضر هیچ‌یک از مدیران تعریف‌شده آنلاین نیستند.' : 'هنوز مدیر زیرمجموعه‌ای توسط مدیر ارشد تعریف نشده است.') + '</span>';
          } else {
            var aHtml = '';
            for (var j = 0; j < aList.length; j++) {
              var a = aList[j];
              aHtml += '<button type="button" class="onl-chip is-admin" onclick="Portal.openActivityDossier(\'admin\', \'' + escHtml(a.id) + '\')" title="کلیک برای مشاهده خلاصه پرونده فعالیت مدیر • آخرین حضور: ' + escHtml(a.last_seen_at || '') + '">' +
                '<span class="onl-chip-dot"></span>' +
                '<span>👤 ' + escHtml(a.name || 'مدیر') + '</span>' +
                (a.section_label ? ('<span class="onl-chip-sec">(' + escHtml(a.section_label) + ')</span>') : '') +
              '</button>';
            }
            admBox.innerHTML = aHtml;
          }
        }
        var otherStrip = $('onlOtherAdminsStrip');
        if (otherStrip) {
          var oList = Array.isArray(op.online_other_admins) ? op.online_other_admins : [];
          if (!oList.length) {
            otherStrip.classList.add('hidden');
            otherStrip.innerHTML = '';
          } else {
            var oHtml = '<span>سایر سطوح آنلاین:</span>';
            for (var k = 0; k < oList.length; k++) {
              var oa = oList[k];
              oHtml += '<button type="button" class="btn btn-soft btn-sm onl-mini-btn" onclick="Portal.openActivityDossier(\'admin\', \'' + escHtml(oa.id) + '\')" title="مشاهده خلاصه پرونده فعالیت">' + (oa.is_master ? '👑 ' : '🔑 ') + escHtml(oa.name || oa.title || 'مدیر') + '</button>';
            }
            otherStrip.innerHTML = oHtml;
            otherStrip.classList.remove('hidden');
          }
        }
      }
    },

    refreshOnlinePresenceNow: function () {
      state.lastPresencePingAt = 0;
      sendPresencePing(false);
      showToast('آمار افراد آنلاین بروزرسانی شد.', 'ok', 1800);
    },

    openActivityDossier: function (targetType, targetId) {
      var modal = $('activityDossierModal');
      if (!modal) return;
      state.activeDossierTarget = { target_type: String(targetType || 'student'), target_id: String(targetId || '') };
      state.activeDossierData = null;

      hideAlert('adModalAlert');
      if ($('adModalTitle')) $('adModalTitle').textContent = 'خلاصه پرونده فعالیت';
      if ($('adModalSub')) $('adModalSub').textContent = 'در حال دریافت اطلاعات...';
      if ($('adModalBody')) $('adModalBody').classList.add('hidden');
      if ($('adModalLoading')) $('adModalLoading').classList.remove('hidden');
      modal.classList.remove('hidden');

      Portal.refreshActivityDossier();
    },

    closeActivityDossier: function () {
      if ($('activityDossierModal')) $('activityDossierModal').classList.add('hidden');
    },

    refreshActivityDossier: function () {
      var tgt = state.activeDossierTarget;
      if (!tgt || !tgt.target_id) return;
      hideAlert('adModalAlert');
      if ($('adModalLoading')) $('adModalLoading').classList.remove('hidden');
      if ($('adModalBody')) $('adModalBody').classList.add('hidden');

      vaultCall('admin_activity_dossier', {
        target_type: tgt.target_type,
        target_id: tgt.target_id
      }).then(function (res) {
        if ($('adModalLoading')) $('adModalLoading').classList.add('hidden');
        if (!res || !res.ok || !res.dossier) {
          showAlert('adModalAlert', (res && res.error) || 'خطا در دریافت خلاصه پرونده.', 'err');
          return;
        }
        state.activeDossierData = res.dossier;
        Portal.renderActivityDossier(res.dossier);
        if ($('adModalBody')) $('adModalBody').classList.remove('hidden');
      }).catch(function () {
        if ($('adModalLoading')) $('adModalLoading').classList.add('hidden');
        showAlert('adModalAlert', 'خطا در ارتباط با سرور.', 'err');
      });
    },

    renderActivityDossier: function (d) {
      if (!d) return;
      var idn = d.identity || {};
      var pr  = d.presence || {};
      var st  = d.stats || {};

      if ($('adModalAvatar')) $('adModalAvatar').textContent = idn.avatar || (d.target_type === 'admin' ? '🛡️' : '🎓');
      if ($('adModalTitle')) $('adModalTitle').textContent = 'خلاصه پرونده: ' + (idn.name || '—');
      if ($('adModalSub')) {
        var subParts = [idn.role_label || ''];
        if (idn.code) subParts.push('شناسه: ' + toFa(idn.code));
        $('adModalSub').textContent = subParts.filter(Boolean).join(' • ');
      }
      if ($('adOnlinePill')) {
        if (pr.is_online) {
          $('adOnlinePill').className = 'pill pill-green';
          $('adOnlinePill').textContent = '● آنلاین' + (pr.current_section_label ? (' — ' + pr.current_section_label) : '');
        } else {
          $('adOnlinePill').className = 'pill';
          $('adOnlinePill').textContent = 'آفلاین';
        }
      }

      if ($('adStatLoginOut')) $('adStatLoginOut').textContent = toFa(st.login_count || 0) + ' / ' + toFa(st.logout_count || 0);
      if ($('adStatVisits')) $('adStatVisits').textContent = toFa(st.total_visits || 0) + ' بار';
      if ($('adStatUniqueSec')) $('adStatUniqueSec').textContent = toFa(st.unique_sections_count || 0) + ' بخش';
      if ($('adStatActiveDays')) $('adStatActiveDays').textContent = toFa(st.active_days_count || 0) + ' روز';

      if ($('adTimingStrip')) {
        $('adTimingStrip').innerHTML =
          '<div class="ad-timing-item">🕒 اولین ورود / ثبت: <b>' + escHtml(st.first_login_at || '—') + '</b></div>' +
          '<div class="ad-timing-item">🔑 آخرین ورود: <b>' + escHtml(st.last_login_at || '—') + '</b></div>' +
          '<div class="ad-timing-item">🚪 آخرین خروج: <b>' + escHtml(st.last_logout_at || '—') + '</b></div>' +
          '<div class="ad-timing-item">📍 آخرین فعالیت: <b>' + escHtml(pr.last_seen_at || '—') + '</b></div>';
      }

      if ($('adMetaChips')) {
        var chips = [];
        chips.push(idn.is_active ? '<span class="pill pill-green">حساب فعال ✓</span>' : '<span class="pill pill-rose">حساب مسدود</span>');
        if (idn.school) chips.push('<span class="pill pill-indigo">🏫 ' + escHtml(idn.school) + '</span>');
        if (idn.grade) chips.push('<span class="pill pill-amber">' + escHtml(idn.grade) + (idn.major ? (' • ' + escHtml(idn.major)) : '') + '</span>');
        if (idn.mobile) chips.push('<span class="pill">📱 ' + escHtml(toFa(idn.mobile)) + '</span>');
        if (d.target_type === 'student') {
          chips.push('<span class="pill pill-purple">💾 ' + toFa(st.saved_modules_count || 0) + ' سامانه دارای داده</span>');
          chips.push('<span class="pill">💬 ' + toFa(st.messages_count || 0) + ' پیام</span>');
        }
        $('adMetaChips').innerHTML = chips.join('');
      }

      var secs = Array.isArray(d.sections) ? d.sections : [];
      if ($('adSecCountPill')) $('adSecCountPill').textContent = toFa(secs.length) + ' بخش';
      if ($('adSectionsList')) {
        if (!secs.length) {
          $('adSectionsList').innerHTML = '<div class="onl-empty-txt" style="padding:10px;text-align:center">هنوز استفاده‌ای از بخش‌ها و سامانه‌ها ثبت نشده است.</div>';
        } else {
          var sHtml = '';
          for (var i = 0; i < secs.length; i++) {
            var sc = secs[i];
            sHtml +=
              '<div class="ad-sec-row">' +
                '<div class="ad-sec-top">' +
                  '<span class="ad-sec-name">' + escHtml(sc.label || sc.key) + '</span>' +
                  '<span class="pill pill-indigo" style="font-size:0.74em;padding:1px 7px">' + toFa(sc.count || 0) + ' بار</span>' +
                '</div>' +
                '<div class="ad-sec-dates">' +
                  '<span>آخرین استفاده: <b>' + escHtml(sc.last_at || '—') + '</b></span>' +
                  (sc.has_saved_data ? '<span class="pill pill-green" style="font-size:0.86em;padding:0 6px">داده ذخیره‌شده ✓</span>' : '') +
                '</div>' +
              '</div>';
          }
          $('adSectionsList').innerHTML = sHtml;
        }
      }

      var tl = Array.isArray(d.timeline) ? d.timeline : [];
      if ($('adTimelineCountPill')) $('adTimelineCountPill').textContent = toFa(tl.length) + ' رویداد';
      if ($('adTimelineList')) {
        if (!tl.length) {
          $('adTimelineList').innerHTML = '<div class="onl-empty-txt" style="padding:10px;text-align:center">رویداد زمانی ثبت نشده است.</div>';
        } else {
          var tHtml = '';
          for (var j = 0; j < tl.length; j++) {
            var ev = tl[j];
            var kCls = (ev.kind === 'login') ? 'is-login' : ((ev.kind === 'logout') ? 'is-logout' : ((ev.kind === 'module') ? 'is-module' : ((ev.kind === 'sec') ? 'is-sec' : '')));
            tHtml +=
              '<div class="ad-tl-item ' + kCls + '">' +
                '<div class="ad-tl-top">' +
                  '<span class="ad-tl-lbl">' + escHtml(ev.label || '—') + '</span>' +
                  '<span class="ad-tl-at">' + escHtml(ev.at || '—') + '</span>' +
                '</div>' +
                (ev.note ? ('<div class="ad-tl-note">' + escHtml(ev.note) + '</div>') : '') +
              '</div>';
          }
          $('adTimelineList').innerHTML = tHtml;
        }
      }
      Portal.renderDossierSmartAnalysis(d);
    },

    printActivityDossier: function () {
      var d = state.activeDossierData;
      if (!d) return;
      var idn = d.identity || {};
      var pr  = d.presence || {};
      var st  = d.stats || {};
      var secs = Array.isArray(d.sections) ? d.sections : [];
      var tl   = Array.isArray(d.timeline) ? d.timeline : [];
      var appName = (state.appearance && state.appearance.app_name) || 'سامانه جامع';

      var secRows = secs.map(function (sc, idx) {
        return '<tr><td>' + toFa(idx + 1) + '</td><td><b>' + escHtml(sc.label || sc.key) + '</b></td><td>' + toFa(sc.count || 0) + ' بار</td><td>' + escHtml(sc.first_at || '—') + '</td><td>' + escHtml(sc.last_at || '—') + '</td></tr>';
      }).join('') || '<tr><td colspan="5" style="text-align:center">موردی ثبت نشده است.</td></tr>';

      var tlRows = tl.slice(0, 35).map(function (ev, idx) {
        return '<tr><td>' + toFa(idx + 1) + '</td><td>' + escHtml(ev.label || '—') + (ev.note ? (' — ' + escHtml(ev.note)) : '') + '</td><td dir="ltr">' + escHtml(ev.at || '—') + '</td></tr>';
      }).join('') || '<tr><td colspan="3" style="text-align:center">موردی ثبت نشده است.</td></tr>';

      var docHtml = '<!DOCTYPE html><html lang="fa" dir="rtl"><head><meta charset="UTF-8"><title>خلاصه پرونده فعالیت — ' + escHtml(idn.name || '') + '</title>' +
        '<style>@page{size:A4;margin:12mm}body{font-family:Vazirmatn,Tahoma,sans-serif;font-size:12px;color:#0f172a;background:#fff;margin:0;padding:14px;direction:rtl}h2{margin:0 0 6px;color:#1e1b4b}h3{margin:14px 0 6px;font-size:13px;color:#312e81;border-bottom:1px solid #cbd5e1;padding-bottom:4px}.meta{display:flex;flex-wrap:wrap;gap:12px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;padding:10px;margin-bottom:10px;font-size:11.5px}table{width:100%;border-collapse:collapse;margin-bottom:10px}th,td{border:1px solid #cbd5e1;padding:6px 8px;text-align:right;font-size:11px}th{background:#eef2ff;color:#1e1b4b}</style></head><body>' +
        '<h2>' + escHtml(appName) + ' — خلاصه پرونده فعالیت</h2>' +
        '<div class="meta">' +
          '<div>نام: <b>' + escHtml(idn.name || '—') + '</b></div>' +
          '<div>نقش: <b>' + escHtml(idn.role_label || '—') + '</b></div>' +
          '<div>شناسه: <b dir="ltr">' + escHtml(toFa(idn.code || '—')) + '</b></div>' +
          '<div>وضعیت: <b>' + (pr.is_online ? 'آنلاین' : 'آفلاین') + '</b></div>' +
          '<div>تعداد ورود / خروج: <b>' + toFa(st.login_count || 0) + ' / ' + toFa(st.logout_count || 0) + '</b></div>' +
          '<div>آخرین ورود: <b>' + escHtml(st.last_login_at || '—') + '</b></div>' +
          '<div>آخرین فعالیت: <b>' + escHtml(pr.last_seen_at || '—') + '</b></div>' +
        '</div>' +
        '<h3>بخش‌ها و سامانه‌های استفاده‌شده</h3>' +
        '<table><thead><tr><th>ردیف</th><th>نام بخش / سامانه</th><th>تعداد استفاده</th><th>اولین استفاده</th><th>آخرین استفاده</th></tr></thead><tbody>' + secRows + '</tbody></table>' +
        '<h3>ریز زمان‌بندی فعالیت‌ها</h3>' +
        '<table><thead><tr><th>ردیف</th><th>شرح فعالیت</th><th>تاریخ و ساعت</th></tr></thead><tbody>' + tlRows + '</tbody></table>' +
        '</body></html>';

      openInAppPrintPreview(docHtml, 'خلاصه پرونده فعالیت: ' + (idn.name || ''), 'Activity_Dossier_' + (d.target_id || 'user') + '.doc');
    },

    openConfirmModal: function (opts) {
      var o = opts || {};
      var modal = $('smConfirmModal');
      if (!modal) return;
      state.confirmModalHandler = (typeof o.onConfirm === 'function') ? o.onConfirm : null;

      var tone = o.tone || 'danger';
      var toneCls = (tone === 'warn') ? 'is-warn' : ((tone === 'info') ? 'is-info' : 'is-danger');
      if ($('cmModalIcon')) {
        $('cmModalIcon').textContent = o.icon || (tone === 'warn' ? '⚠️' : (tone === 'info' ? 'ℹ️' : '🗑️'));
        $('cmModalIcon').className = 'vp-modal-icon-ring ' + toneCls;
      }
      if ($('cmModalTitle')) $('cmModalTitle').textContent = o.title || 'تأیید عملیات';
      if ($('cmModalDesc')) {
        $('cmModalDesc').innerHTML = o.descHtml || escHtml(o.desc || 'آیا از انجام این عملیات مطمئن هستید؟');
        $('cmModalDesc').className = 'vp-modal-desc' + (tone === 'warn' ? ' is-warn' : (tone === 'info' ? ' is-info' : ''));
      }

      var reqCheck = !!o.requireCheck;
      var chkWrap = $('cmConfirmCheckWrap');
      var chkEl = $('cmConfirmCheckbox');
      if (chkWrap) chkWrap.classList.toggle('hidden', !reqCheck);
      if (chkEl) chkEl.checked = false;
      if ($('cmConfirmCheckText') && o.checkLabel) $('cmConfirmCheckText').textContent = o.checkLabel;

      var btn = $('btnCmModalConfirm');
      if (btn) {
        btn.disabled = reqCheck;
        btn.textContent = o.confirmText || 'تأیید و اجرا';
        btn.className = 'btn ' + (o.btnClass || (tone === 'warn' ? 'btn-amber' : (tone === 'info' ? 'btn-primary' : 'btn-rose'))) + ' btn-sm';
      }
      hideAlert('cmModalAlert');
      setInlineStatus('cmModalInlineStatus', '', '');
      modal.classList.remove('hidden');
      setTimeout(function () {
        if (reqCheck && chkEl) chkEl.focus();
        else if (btn) btn.focus();
      }, 50);
    },

    onConfirmModalCheckChange: function () {
      var chkWrap = $('cmConfirmCheckWrap');
      var chkEl = $('cmConfirmCheckbox');
      var btn = $('btnCmModalConfirm');
      if (!btn || !chkWrap || chkWrap.classList.contains('hidden')) return;
      btn.disabled = !(chkEl && chkEl.checked);
    },

    closeConfirmModal: function () {
      state.confirmModalHandler = null;
      if ($('cmConfirmCheckbox')) $('cmConfirmCheckbox').checked = false;
      if ($('btnCmModalConfirm')) $('btnCmModalConfirm').disabled = false;
      hideAlert('cmModalAlert');
      setInlineStatus('cmModalInlineStatus', '', '');
      if ($('smConfirmModal')) $('smConfirmModal').classList.add('hidden');
    },

    submitConfirmModal: function (ev) {
      if (ev && ev.preventDefault) ev.preventDefault();
      var chkWrap = $('cmConfirmCheckWrap');
      var chkEl = $('cmConfirmCheckbox');
      if (chkWrap && !chkWrap.classList.contains('hidden') && (!chkEl || !chkEl.checked)) {
        showAlert('cmModalAlert', 'لطفاً ابتدا تیک تأیید نهایی را فعال کنید.', 'warn');
        return;
      }
      var handler = state.confirmModalHandler;
      if (typeof handler !== 'function') {
        Portal.closeConfirmModal();
        return;
      }
      var btn = $('btnCmModalConfirm');
      if (btn) btn.disabled = true;
      hideAlert('cmModalAlert');
      setInlineStatus('cmModalInlineStatus', 'loading', 'در حال انجام عملیات...');

      var done = function (ok, errMsg) {
        if (btn) btn.disabled = false;
        if (ok) {
          Portal.closeConfirmModal();
        } else {
          var em = errMsg || 'خطا در اجرای عملیات.';
          setInlineStatus('cmModalInlineStatus', 'err', em);
          showAlert('cmModalAlert', em, 'err');
        }
      };
      handler(done);
    },

    getLiveCleanupCounts: function () {
      var c = extendObj({
        total_students: 0,
        inactive_students: 0,
        zero_login_students: 0,
        sub_admins_count: 0,
        preview_self_count: 0,
        preview_all_count: 0,
        messages_count: 0,
        restore_points_count: 0,
        restore_points_kb: 0,
        audit_logs_count: 0,
        modules_count: 0,
        records_count: 0
      }, state.cleanupCounts || {});

      if (state.adminStudentsLoaded && Array.isArray(state.adminStudents)) {
        var inact = 0, zeroL = 0;
        for (var i = 0; i < state.adminStudents.length; i++) {
          var s = state.adminStudents[i];
          if (!s.is_active) inact++;
          if (Number(s.login_count || 0) <= 0 && !String(s.last_login_at || '').trim()) zeroL++;
        }
        c.total_students = state.adminStudents.length;
        c.inactive_students = inact;
        c.zero_login_students = zeroL;
      }
      if (Array.isArray(state.modules)) {
        c.modules_count = state.modules.length;
      }
      if (Array.isArray(state.adminAccounts) && state.adminAccounts.length) {
        var saCnt = 0;
        for (var a = 0; a < state.adminAccounts.length; a++) {
          if (state.adminAccounts[a] && state.adminAccounts[a].id !== 'primary') saCnt++;
        }
        c.sub_admins_count = saCnt;
      }
      if (state.admMsgStats && typeof state.admMsgStats.total === 'number') {
        c.messages_count = Number(state.admMsgStats.total || 0);
      }
      if (state.cloudSpace && typeof state.cloudSpace.restore_points_count === 'number') {
        c.restore_points_count = Number(state.cloudSpace.restore_points_count || 0);
      }
      if (state.cloudSpace && typeof state.cloudSpace.backups_kb === 'number') {
        c.restore_points_kb = Number(state.cloudSpace.backups_kb || 0);
      }
      return c;
    },

    runTargetedCleanup: function (target) {
      var counts = Portal.getLiveCleanupCounts();
      var alertId = (state.activeSection === 'adm_students')
        ? 'admStuAlert'
        : (state.activeSection === 'adm_messages' ? 'admMsgAlert' : (state.activeSection === 'adm_modules' ? 'modAlert' : 'admDashAlert'));

      var cfg = null;
      if (target === 'inactive_students') {
        if (!hasAdmPerm('stu_delete_all')) return;
        if (!counts.inactive_students) { showToast('هیچ کاربر مسدودشده‌ای برای پاکسازی وجود ندارد.', 'info', 2600); return; }
        cfg = {
          tone: 'danger', icon: '🔒',
          title: 'پاکسازی کاربران مسدودشده (' + toFa(counts.inactive_students) + ' نفر)',
          descHtml: 'فقط <b>' + toFa(counts.inactive_students) + ' کاربر مسدودشده (غیرفعال)</b> به همراه کد ورود آن‌ها حذف می‌شوند.<br><span style="font-size:0.9em;opacity:0.86">تمامی کاربران فعال بدون هیچ تغییری حفظ خواهند شد.</span>',
          requireCheck: true,
          checkLabel: 'تأیید می‌کنم ' + toFa(counts.inactive_students) + ' کاربر مسدودشده حذف شوند.',
          confirmText: '🗑️ حذف کاربران مسدودشده', btnClass: 'btn-rose'
        };
      } else if (target === 'zero_login_students') {
        if (!hasAdmPerm('stu_delete_all')) return;
        if (!counts.zero_login_students) { showToast('همه کاربران حداقل یک‌بار وارد شده‌اند؛ موردی برای پاکسازی نیست.', 'info', 2800); return; }
        cfg = {
          tone: 'warn', icon: '👻',
          title: 'پاکسازی کاربران بدون ورود (' + toFa(counts.zero_login_students) + ' نفر)',
          descHtml: 'فقط <b>' + toFa(counts.zero_login_students) + ' کاربر</b> که تاکنون هیچ ورودی به سامانه ثبت نکرده‌اند پاک می‌شوند.<br><span style="font-size:0.9em;opacity:0.86">کاربرانی که سابقه ورود دارند کاملاً محفوظ می‌مانند.</span>',
          requireCheck: true,
          checkLabel: 'تأیید می‌کنم ' + toFa(counts.zero_login_students) + ' کاربر بدون ورود حذف شوند.',
          confirmText: '🗑️ حذف کاربران بدون ورود', btnClass: 'btn-amber'
        };
      } else if (target === 'restore_points') {
        if (!isMasterUser() && !hasAdmPerm('mod_rollback') && !hasAdmPerm('mod_update_core')) return;
        if (!counts.restore_points_count) { showToast('هیچ نقطه بازیابی برای پاکسازی وجود ندارد.', 'info', 2600); return; }
        var kbTxt = counts.restore_points_kb ? (' (آزادسازی حدود ' + toFa(counts.restore_points_kb) + ' KB)') : '';
        cfg = {
          tone: 'warn', icon: '⏪',
          title: 'پاکسازی نقاط بازیابی قدیمی (' + toFa(counts.restore_points_count) + ' نسخه)',
          descHtml: 'تمام <b>' + toFa(counts.restore_points_count) + ' نقطه بازیابی خودکار قبلی</b>' + escHtml(kbTxt) + ' حذف می‌شوند.<br><span style="font-size:0.9em;opacity:0.86">سامانه‌های فعلی نصب‌شده و تمام اطلاعات کاربران ۱۰۰٪ دست‌نخورده باقی می‌مانند.</span>',
          requireCheck: false,
          confirmText: '⏪ پاکسازی نقاط بازیابی', btnClass: 'btn-amber'
        };
      } else if (target === 'audit_logs') {
        if (!isMasterUser()) return;
        if (!counts.audit_logs_count) { showToast('تاریخچه لاگ‌ها در حال حاضر خالی است.', 'info', 2600); return; }
        cfg = {
          tone: 'warn', icon: '📜',
          title: 'پاکسازی تاریخچه ورود و لاگ‌ها (' + toFa(counts.audit_logs_count) + ' رویداد)',
          descHtml: 'کل <b>' + toFa(counts.audit_logs_count) + ' رویداد ثبت‌شده</b> در تاریخچه امنیتی و ورود/خروج پاکسازی می‌شود.<br><span style="font-size:0.9em;opacity:0.86">حساب‌های کاربری، آمار و سامانه‌ها تغییری نمی‌کنند.</span>',
          requireCheck: false,
          confirmText: '📜 پاکسازی تاریخچه لاگ‌ها', btnClass: 'btn-amber'
        };
      } else if (target === 'all_messages') {
        if (!hasAdmPerm('msg_delete')) return;
        if (!counts.messages_count) { showToast('هیچ پیامی برای پاکسازی وجود ندارد.', 'info', 2600); return; }
        cfg = {
          tone: 'danger', icon: '💬',
          title: 'پاک کردن همه پیام‌ها (' + toFa(counts.messages_count) + ' پیام)',
          descHtml: '⚠️ تمامی <b>' + toFa(counts.messages_count) + ' پیام</b> به همراه پاسخ‌ها، ویس‌ها و تصاویر پیوست آن‌ها برای همیشه پاکسازی می‌شوند.',
          requireCheck: true,
          checkLabel: 'تأیید می‌کنم تمام ' + toFa(counts.messages_count) + ' پیام برای همیشه حذف شوند.',
          confirmText: '🗑️ حذف همه پیام‌ها', btnClass: 'btn-rose'
        };
      }
      if (!cfg) return;

      cfg.onConfirm = function (done) {
        vaultCall('admin_cleanup_targeted', { target: target }).then(function (res) {
          if (!res || !res.ok) {
            done(false, (res && res.error) || 'خطا در اجرای پاکسازی.');
            return;
          }
          done(true);
          var okMsg = res.message || 'پاکسازی با موفقیت انجام شد.';
          hideAlert(alertId);
          showToast(okMsg, 'ok', 3600);
          if (target === 'inactive_students' || target === 'zero_login_students') {
            Portal.loadAdminStudents(false);
          } else if (target === 'restore_points') {
            if (state.activeSection === 'adm_modules') Portal.loadAdminModules();
          } else if (target === 'audit_logs') {
            state.adminAuditLogs = [];
            if (state.activeSection === 'adm_settings') Portal.loadAdminAudit();
          } else if (target === 'all_messages') {
            if (state.activeSection === 'adm_messages') Portal.loadAdminMessages();
          }
          Portal.loadAdminOverview();
        }).catch(function () {
          done(false, 'خطا در ارتباط با سرور.');
        });
      };
      Portal.openConfirmModal(cfg);
    },

    openClearAllMenu: function (ev, scope) {
      if (ev && ev.stopPropagation) ev.stopPropagation();
      if (ev && ev.preventDefault) ev.preventDefault();
      var trigger = (ev && ev.currentTarget) ? ev.currentTarget : null;
      var pop = $('smExportMenuPop');
      if (!pop || !trigger) return;

      var sig = 'clear_all:' + String(scope || 'dashboard');
      if (!pop.classList.contains('hidden') && state.activeExportTrigger === trigger && state.activeExportKey === sig) {
        Portal.closeExportMenu();
        return;
      }
      Portal.closeExportMenu();

      var cnt = Portal.getLiveCleanupCounts();
      var sections = [];

      // Group 1: Users & Admins
      var grpUsers = [];
      if (hasAdmPerm('stu_delete_all')) {
        grpUsers.push({
          ico: '🎓', lbl: 'پاک کردن همه کاربران', sub: 'حذف کل کدهای ورود و پرونده‌ها',
          cnt: cnt.total_students, unit: 'نفر', tone: 'danger', cls: 'is-pdf',
          fn: function () {
            if (!cnt.total_students) { showToast('هیچ کاربری برای پاکسازی ثبت نشده است.', 'info', 2500); return; }
            Portal.deleteAllStudents();
          }
        });
        grpUsers.push({
          ico: '🔒', lbl: 'کاربران مسدودشده', sub: 'فقط کدهای قفل و غیرفعال',
          cnt: cnt.inactive_students, unit: 'نفر', tone: 'danger', cls: 'is-pdf',
          fn: function () { Portal.runTargetedCleanup('inactive_students'); }
        });
        grpUsers.push({
          ico: '👻', lbl: 'کاربران بدون ورود', sub: 'کدهایی که هنوز وارد نشده‌اند',
          cnt: cnt.zero_login_students, unit: 'نفر', tone: 'warn', cls: 'is-amber',
          fn: function () { Portal.runTargetedCleanup('zero_login_students'); }
        });
      }
      if (isMasterUser()) {
        grpUsers.push({
          ico: '👥', lbl: 'پاک کردن همه مدیران', sub: 'حذف مدیران زیرمجموعه (ارشد محفوظ)',
          cnt: cnt.sub_admins_count, unit: 'نفر', tone: 'danger', cls: 'is-pdf',
          fn: function () {
            if (!cnt.sub_admins_count) { showToast('هیچ مدیر زیرمجموعه‌ای برای پاکسازی وجود ندارد.', 'info', 2600); return; }
            Portal.deleteAllSubAdmins();
          }
        });
      }
      if (grpUsers.length) sections.push({ title: 'کاربران و حساب‌ها', items: grpUsers });

      // Group 2: Preview Sandbox & Messages
      var grpData = [];
      if (hasAdmPerm('dash_student_preview')) {
        grpData.push({
          ico: '🧹', lbl: 'پاکسازی تست پیش‌نمایش', sub: 'داده‌ها و پیام‌های تستی نمای کاربر',
          cnt: cnt.preview_self_count, unit: 'مورد', tone: 'warn', cls: 'is-amber',
          fn: function () { Portal.clearStudentPreviewData(false); }
        });
        if (isMasterUser()) {
          grpData.push({
            ico: '🧹', lbl: 'پیش‌نمایش همه مدیران', sub: 'پاکسازی تست کل مدیران',
            cnt: cnt.preview_all_count, unit: 'مورد', tone: 'warn', cls: 'is-amber',
            fn: function () { Portal.clearStudentPreviewData(true); }
          });
        }
      }
      if (hasAdmPerm('msg_delete')) {
        grpData.push({
          ico: '💬', lbl: 'پاک کردن همه پیام‌ها', sub: 'حذف گفتگوها، ویس‌ها و تصاویر',
          cnt: cnt.messages_count, unit: 'پیام', tone: 'danger', cls: 'is-pdf',
          fn: function () { Portal.runTargetedCleanup('all_messages'); }
        });
      }
      if (grpData.length) sections.push({ title: 'تست پیش‌نمایش و پیام‌ها', items: grpData });

      // Group 3: Systems, Restore Points & Logs
      var grpSys = [];
      if (isMasterUser() || hasAdmPerm('mod_rollback') || hasAdmPerm('mod_update_core')) {
        var rpSub = cnt.restore_points_kb ? ('آزادسازی ' + toFa(cnt.restore_points_kb) + ' KB بدون حذف سامانه') : 'نسخه‌های پشتیبان قبلی سامانه‌ها';
        grpSys.push({
          ico: '⏪', lbl: 'نقاط بازیابی قدیمی', sub: rpSub,
          cnt: cnt.restore_points_count, unit: 'نسخه', tone: 'warn', cls: 'is-amber',
          fn: function () { Portal.runTargetedCleanup('restore_points'); }
        });
      }
      if (isMasterUser()) {
        grpSys.push({
          ico: '📜', lbl: 'تاریخچه ورود و لاگ‌ها', sub: 'گزارش‌های ثبت‌شده امنیتی',
          cnt: cnt.audit_logs_count, unit: 'مورد', tone: 'info', cls: 'is-primary',
          fn: function () { Portal.runTargetedCleanup('audit_logs'); }
        });
      }
      if (hasAdmPerm('mod_delete')) {
        grpSys.push({
          ico: '🧩', lbl: 'پاک کردن همه سامانه‌ها', sub: 'نیازمند رمز گاوصندوق (کاربران محفوظ)',
          cnt: cnt.modules_count, unit: 'سامانه', tone: 'danger', cls: 'is-pdf',
          fn: function () { Portal.clearAllModules(); }
        });
      }
      if (grpSys.length) sections.push({ title: 'سامانه‌ها و حافظه ابری', items: grpSys });

      if (!sections.length) {
        showToast('دسترسی به عملیات پاکسازی برای حساب شما فعال نیست.', 'warn', 2600);
        return;
      }

      pop.innerHTML = '';
      pop.classList.add('is-cleanup-pop');

      var hdr = document.createElement('div');
      hdr.className = 'sm-cleanup-hdr';
      hdr.innerHTML =
        '<span class="sm-cleanup-hdr-title">🧹 مرکز پاکسازی تخصصی</span>' +
        '<span class="pill pill-indigo" style="font-size:0.72em;padding:2px 7px">' + toFa(cnt.total_students) + ' کاربر • ' + toFa(cnt.modules_count) + ' سامانه</span>';
      pop.appendChild(hdr);

      for (var sIdx = 0; sIdx < sections.length; sIdx++) {
        var sec = sections[sIdx];
        if (sIdx > 0) {
          var sepEl = document.createElement('div');
          sepEl.className = 'sm-export-sep';
          pop.appendChild(sepEl);
        }
        var sLbl = document.createElement('div');
        sLbl.className = 'sm-cleanup-sec-lbl';
        sLbl.textContent = sec.title;
        pop.appendChild(sLbl);

        for (var j = 0; j < sec.items.length; j++) {
          (function (itemObj) {
            var nVal = Number(itemObj.cnt || 0);
            var isZero = (nVal <= 0);
            var badgeTone = isZero ? 'is-zero' : ('is-' + (itemObj.tone || 'danger'));
            var badgeText = toFa(nVal) + (itemObj.unit ? (' ' + itemObj.unit) : '');

            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'sm-export-item ' + (itemObj.cls || '') + (isZero ? ' is-empty-opt' : '');
            b.setAttribute('role', 'menuitem');
            b.innerHTML =
              '<span class="sm-export-ico">' + itemObj.ico + '</span>' +
              '<span class="sm-cleanup-item-info">' +
                '<span class="sm-cleanup-item-lbl">' + escHtml(itemObj.lbl) + '</span>' +
                (itemObj.sub ? ('<span class="sm-cleanup-item-sub">' + escHtml(itemObj.sub) + '</span>') : '') +
              '</span>' +
              '<span class="sm-cleanup-cnt ' + badgeTone + '">' + escHtml(badgeText) + '</span>';
            b.addEventListener('click', function (ce) {
              ce.stopPropagation();
              Portal.closeExportMenu();
              itemObj.fn();
            });
            pop.appendChild(b);
          })(sec.items[j]);
        }
      }

      pop.classList.remove('hidden');
      state.activeExportTrigger = trigger;
      state.activeExportKey = sig;
      trigger.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');

      var tr = trigger.getBoundingClientRect();
      var pw = pop.offsetWidth || 310;
      var ph = pop.offsetHeight || 340;
      var leftPos = tr.left;
      if (leftPos + pw > window.innerWidth - 8) leftPos = tr.right - pw;
      leftPos = Math.max(8, Math.min(window.innerWidth - pw - 8, leftPos));
      var topPos = tr.bottom + 6;
      if (topPos + ph > window.innerHeight - 8 && tr.top - ph - 6 >= 8) {
        topPos = tr.top - ph - 6;
      } else {
        topPos = Math.max(8, Math.min(window.innerHeight - ph - 8, topPos));
      }
      pop.style.left = leftPos + 'px';
      pop.style.top = topPos + 'px';
    },

    deleteAllSubAdmins: function () {
      if (!isMasterUser()) {
        showToast('حذف مدیران منحصراً در اختیار مدیر ارشد است.', 'warn', 3000);
        return;
      }
      var alertId = (state.activeSection === 'adm_permissions') ? 'permAlert' : ((state.activeSection === 'adm_students') ? 'admStuAlert' : 'admDashAlert');
      Portal.openConfirmModal({
        tone: 'danger',
        icon: '👥',
        title: 'پاک کردن همه مدیران (' + toFa(Portal.getLiveCleanupCounts().sub_admins_count) + ' نفر)',
        descHtml: '⚠️ آیا از حذف کامل <b>همه مدیران</b> و قطع فوری نشست فعال آن‌ها مطمئن هستید؟<br><span style="font-size:0.9em;opacity:0.86">حساب مدیر ارشد، مدیر اصلی، کاربران و سامانه‌ها کاملاً محفوظ می‌مانند.</span>',
        requireCheck: true,
        checkLabel: 'تأیید می‌کنم تمام مدیران حذف شوند.',
        confirmText: '🗑️ حذف همه مدیران',
        btnClass: 'btn-rose',
        onConfirm: function (done) {
          vaultCall('admin_subadmin_action', { sub_action: 'delete_all' }).then(function (res) {
            if (!res || !res.ok) {
              done(false, (res && res.error) || 'خطا در حذف مدیران');
              return;
            }
            if (Array.isArray(res.admins)) state.adminAccounts = res.admins;
            state.selectedPermAdminId = 'primary';
            var selAcc = Portal.findAdminAccount(state.selectedPermAdminId);
            if (selAcc) state.editingAdminPerms = cloneDeepSafe(extendObj(DEFAULT_ADMIN_PERMISSIONS, selAcc.permissions || {}));
            if (state.activeSection === 'adm_permissions') {
              Portal.renderAdminsDirectory();
              Portal.renderAdminPermissionsUi();
            }
            done(true);
            hideAlert(alertId);
            showToast(res.message || 'مدیران حذف شدند.', 'ok', 3600);
          }).catch(function () {
            done(false, 'خطا در ارتباط با سرور.');
          });
        }
      });
    },

    openVaultPassModal: function (opts) {
      var o = opts || {};
      var modal = $('vaultPassModal');
      if (!modal) return;
      state.vaultPassHandler = (typeof o.onConfirm === 'function') ? o.onConfirm : null;

      var isWarn = (o.tone === 'warn');
      if ($('vpModalIcon')) {
        $('vpModalIcon').textContent = o.icon || (isWarn ? '⏪' : '🗑️');
        $('vpModalIcon').className = 'vp-modal-icon-ring ' + (isWarn ? 'is-warn' : 'is-danger');
      }
      if ($('vpModalTitle')) $('vpModalTitle').textContent = o.title || 'تأیید امنیتی با رمز گاوصندوق';
      if ($('vpModalDesc')) {
        $('vpModalDesc').innerHTML = o.descHtml || escHtml(o.desc || 'برای انجام این عملیات، رمز اختصاصی گاوصندوق را وارد کنید.');
        $('vpModalDesc').className = 'vp-modal-desc' + (isWarn ? ' is-warn' : '');
      }
      var btn = $('btnVpModalConfirm');
      if (btn) {
        btn.disabled = false;
        btn.textContent = o.confirmText || 'تأیید و اجرا';
        btn.className = 'btn ' + (o.btnClass || (isWarn ? 'btn-amber' : 'btn-rose')) + ' btn-sm';
      }
      var inp = $('vpModalInput');
      if (inp) {
        inp.value = '';
        inp.type = 'password';
      }
      if ($('btnVpModalEye')) $('btnVpModalEye').textContent = '👁️';
      hideAlert('vpModalAlert');
      setInlineStatus('vpModalInlineStatus', '', '');
      modal.classList.remove('hidden');
      setTimeout(function () { if (inp) inp.focus(); }, 60);
    },

    closeVaultPassModal: function () {
      state.vaultPassHandler = null;
      var inp = $('vpModalInput');
      if (inp) {
        inp.value = '';
        inp.type = 'password';
      }
      if ($('btnVpModalEye')) $('btnVpModalEye').textContent = '👁️';
      if ($('btnVpModalConfirm')) $('btnVpModalConfirm').disabled = false;
      hideAlert('vpModalAlert');
      setInlineStatus('vpModalInlineStatus', '', '');
      if ($('vaultPassModal')) $('vaultPassModal').classList.add('hidden');
    },

    submitVaultPassModal: function (ev) {
      if (ev && ev.preventDefault) ev.preventDefault();
      var inp = $('vpModalInput');
      var vp = inp ? toEn(inp.value).trim() : '';
      if (!vp) {
        showAlert('vpModalAlert', 'وارد کردن رمز اختصاصی گاوصندوق (یا مدیر ارشد) الزامی است.', 'err');
        if (inp) inp.focus();
        return;
      }
      var handler = state.vaultPassHandler;
      if (typeof handler !== 'function') {
        Portal.closeVaultPassModal();
        return;
      }
      var btn = $('btnVpModalConfirm');
      if (btn) btn.disabled = true;
      hideAlert('vpModalAlert');
      setInlineStatus('vpModalInlineStatus', 'loading', 'در حال بررسی رمز و اجرای عملیات...');

      var done = function (ok, errMsg) {
        if (btn) btn.disabled = false;
        if (ok) {
          Portal.closeVaultPassModal();
        } else {
          var em = errMsg || 'رمز واردشده نادرست است یا خطایی رخ داد.';
          setInlineStatus('vpModalInlineStatus', 'err', em);
          showAlert('vpModalAlert', em, 'err');
          if (inp) { inp.focus(); inp.select(); }
        }
      };
      handler(vp, done);
    },

    clearAllModules: function () {
      if (!state.modules || !state.modules.length) {
        showAlert('modAlert', 'در حال حاضر هیچ سامانه‌ای ثبت نشده است.', 'warn');
        return;
      }
      Portal.openVaultPassModal({
        tone: 'danger',
        icon: '🗑️',
        title: 'حذف کامل همه سامانه‌ها (' + toFa(state.modules.length) + ' سامانه)',
        descHtml: '⚠️ آیا از حذف کامل تمام <b>' + toFa(state.modules.length) + ' سامانه فعلی</b> مطمئن هستید؟<br><span style="font-size:0.9em;opacity:0.86">کاربران، کدهای ورود و تنظیمات پوسته بدون تغییر حفظ می‌شوند.</span>',
        confirmText: '🗑️ تأیید و حذف همه سامانه‌ها',
        btnClass: 'btn-rose',
        onConfirm: function (vp, done) {
          vaultCall('admin_modules_clear_all', { vault_password: vp }).then(function (res) {
            if (!res || !res.ok) {
              done(false, (res && res.error) || 'خطا در حذف سامانه‌ها');
              return;
            }
            done(true);
            hideAlert('modAlert');
            showToast(res.message || 'تمامی سامانه‌ها حذف شدند.', 'ok', 3600);
            if (Array.isArray(res.modules)) { state.modules = res.modules; syncDynamicModuleSelectors(); renderNav(); }
            Portal.loadAdminModules();
            Portal.loadAdminOverview();
          }).catch(function () {
            done(false, 'خطا در ارتباط با سرور.');
          });
        }
      });
    },

    deleteModule: function (mk, title) {
      var modObj = findModule(mk);
      var modTitle = title || (modObj && modObj.title) || mk;
      Portal.openVaultPassModal({
        tone: 'danger',
        icon: '🗑️',
        title: 'حذف سامانه «' + modTitle + '»',
        descHtml: '⚠️ با تأیید این عملیات، سامانه <b>«' + escHtml(modTitle) + '»</b> به‌طور کامل از فهرست سامانه‌ها حذف می‌شود. برای تأیید، رمز گاوصندوق را وارد کنید.',
        confirmText: '🗑️ تأیید و حذف سامانه',
        btnClass: 'btn-rose',
        onConfirm: function (vp, done) {
          vaultCall('admin_module_delete', { module_key: mk, vault_password: vp }).then(function (res) {
            if (!res || !res.ok) {
              done(false, (res && res.error) || 'خطا در حذف سامانه');
              return;
            }
            done(true);
            showAlert('modAlert', res.message || 'سامانه با موفقیت حذف شد.', 'ok');
            if (Array.isArray(res.modules)) { state.modules = res.modules; syncDynamicModuleSelectors(); renderNav(); }
            Portal.loadAdminModules();
            Portal.loadAdminOverview();
          }).catch(function () {
            done(false, 'خطا در ارتباط با سرور.');
          });
        }
      });
    },

    createNewModule: function (ev) {
      ev.preventDefault();
      var btn = $('btnCreateModSubmit');
      var hideRaw = ($('fm_hide').value || '').trim();
      var hideArr = hideRaw ? hideRaw.split(/[,\s،]+/).filter(Boolean) : [];
      var basePayload = {
        module_key: (toEn($('newModKey').value.trim()).toLowerCase() || suggestSmartModuleIdentity($('newModTitle').value.trim(), state.draftNewModFile ? state.draftNewModFile.name : '').key),
        title: $('newModTitle').value.trim(),
        short_title: (function () {
          var el = $('newModShortTitle');
          var v = el ? el.value.trim() : '';
          var autoD = shortModuleTitle($('newModTitle').value.trim(), false);
          if (!v || (v === autoD && el && el.dataset.manual !== '1')) return '';
          return v;
        })(),
        subtitle: $('newModSub').value.trim(),
        icon: $('newModIcon').value.trim() || '📦',
        logo_data_url: state.draftNewModLogo || '',
        color_theme: $('newModColor').value,
        sort_order: Number($('newModOrder').value || 10),
        version: $('newModVer').value.trim(),
        has_admin_view: $('newModHasAdm').checked,
        vault_password: toEn($('newModVaultPass').value).trim(),
        hide_for_student: hideArr
      };

      function sendCreate(extra) {
        if (btn) btn.disabled = true;
        setInlineStatus('newModInlineStatus', 'loading', 'در حال ارسال و رمزنگاری سامانه...');
        showAlert('modAlert', 'در حال ثبت و اتصال سامانه جدید...', 'info');
        vaultCall('admin_module_create', extendObj(basePayload, extra || {})).then(function (res) {
          if (btn) btn.disabled = false;
          if (!res || !res.ok) {
            var errMsg = (res && res.error) || 'خطا در اتصال سامانه';
            setInlineStatus('newModInlineStatus', 'err', errMsg);
            showAlert('modAlert', errMsg, 'err');
            return;
          }
          var okMsg = res.message || 'سامانه با موفقیت متصل شد.';
          $('newModKey').value = ''; $('newModTitle').value = ''; $('newModSub').value = ''; if ($('newModShortTitle')) { $('newModShortTitle').value = ''; $('newModShortTitle').dataset.manual = '0'; } if ($('newModShortTitleHint')) $('newModShortTitleHint').textContent = 'پیش‌فرض منو: —';
          $('newModVer').value = ''; $('newModVer').dataset.manual = '0'; Portal.refreshModVersionHint('new', null); $('newModVaultPass').value = ''; if ($('newModKey')) $('newModKey').dataset.manual = '0'; if ($('newModKeyHint')) $('newModKeyHint').textContent = 'شناسه خودکار: —'; Portal.clearNewModFile(); state.draftNewModLogo = ''; if ($('newModLogoFile')) $('newModLogoFile').value = ''; Portal.refreshModuleLogoThumb('new');
          if (Array.isArray(res.modules)) { state.modules = res.modules; syncDynamicModuleSelectors(); renderNav(); }
          setInlineStatus('newModInlineStatus', 'ok', okMsg);
          showAlert('modAlert', okMsg, 'ok');
          Portal.loadAdminModules();
          Portal.loadAdminOverview();
        }).catch(function () {
          if (btn) btn.disabled = false;
          setInlineStatus('newModInlineStatus', 'err', 'خطا در ارتباط با سرور.');
          showAlert('modAlert', 'خطا در ارتباط با سرور.', 'err');
        });
      }

      var fi = $('newModFile');
      var pickedFile = state.draftNewModFile || (fi && fi.files && fi.files[0]) || null;
      if (pickedFile) {
        var file = pickedFile;
        if (btn) btn.disabled = true;
        setInlineStatus('newModInlineStatus', 'loading', 'در حال فشرده‌سازی فایل...');
        showAlert('modAlert', 'در حال فشرده‌سازی و ارسال فایل سامانه...', 'info');
        var reader = new FileReader();
        reader.onload = function (e) {
          prepareUploadFilePayload(file.name, String(e.target.result || '')).then(sendCreate);
        };
        reader.onerror = function () {
          if (btn) btn.disabled = false;
          setInlineStatus('newModInlineStatus', 'err', 'خطا در خواندن فایل انتخاب‌شده.');
          showAlert('modAlert', 'خطا در خواندن فایل انتخاب‌شده.', 'err');
        };
        reader.readAsText(file, 'UTF-8');
      } else { sendCreate({}); }
    },

    uploadModuleToVault: function (ev) {
      ev.preventDefault();
      var fi = $('upModFile');
      var pickedUp = (state.droppedFiles && state.droppedFiles.upModFile) || (fi && fi.files && fi.files[0]) || null;
      if (!pickedUp) {
        setInlineStatus('upModInlineStatus', 'err', 'لطفاً فایل سامانه را بکشید و رها کنید یا انتخاب نمایید.');
        showAlert('modAlert', 'لطفاً فایل سامانه را انتخاب کنید.', 'err');
        return;
      }
      var btn = $('btnUpdateModSubmit');
      if (btn) btn.disabled = true;
      var file = pickedUp;
      setInlineStatus('upModInlineStatus', 'loading', 'در حال فشرده‌سازی و رمزنگاری...');
      showAlert('modAlert', 'در حال فشرده‌سازی و بروزرسانی سامانه...', 'info');
      var reader = new FileReader();
      reader.onload = function (e) {
        prepareUploadFilePayload(file.name, String(e.target.result || '')).then(function (filePart) {
          var upTitleVal = $('upModTitle') ? $('upModTitle').value.trim() : '';
          var upSubVal = $('upModSub') ? $('upModSub').value.trim() : '';
          var upModRef = findModule($('upModKey').value);
          var effTitleForShort = upTitleVal || (upModRef ? (upModRef.title || upModRef.module_key) : '');
          return vaultCall('admin_vault_upload_module', extendObj({
            module_key: $('upModKey').value,
            title: upTitleVal,
            subtitle: upSubVal,
            version: $('upModVer').value.trim(),
            short_title: (function () {
              var el = $('upModShortTitle');
              var v = el ? el.value.trim() : '';
              var autoD = effTitleForShort ? shortModuleTitle(effTitleForShort, false) : '';
              if (!v || (v === autoD && el && el.dataset.manual !== '1')) return '';
              return v;
            })(),
            icon: state.draftUpModIcon || '',
            color_theme: state.draftUpModColor || '',
            notes: $('upModNotes').value.trim(),
            logo_data_url: state.draftUpModLogo || '',
            vault_password: toEn($('upVaultPass').value).trim()
          }, filePart));
        }).then(function (res) {
          if (btn) btn.disabled = false;
          if (!res || !res.ok) {
            var errMsg = (res && res.error) || 'خطا در بروزرسانی سامانه';
            setInlineStatus('upModInlineStatus', 'err', errMsg);
            showAlert('modAlert', errMsg, 'err');
            return;
          }
          var okMsg = (res.message || 'بروزرسانی انجام شد.') + (res.version ? (' (' + res.version + ')') : '');
          $('upVaultPass').value = ''; Portal.clearDroppedFile('upModFile'); state.draftUpModLogo = ''; state.draftUpModIcon = ''; state.draftUpModColor = '';
          if (Array.isArray(res.modules)) { state.modules = res.modules; syncDynamicModuleSelectors(); renderNav(); Portal.syncUpdateModShortTitle(); }
          setInlineStatus('upModInlineStatus', 'ok', okMsg);
          showAlert('modAlert', okMsg, 'ok');
          Portal.loadAdminModules();
          Portal.loadAdminOverview();
        }).catch(function () {
          if (btn) btn.disabled = false;
          setInlineStatus('upModInlineStatus', 'err', 'خطا در ارسال فایل به سرور.');
          showAlert('modAlert', 'خطا در ارسال فایل به سرور.', 'err');
        });
      };
      reader.onerror = function () {
        if (btn) btn.disabled = false;
        setInlineStatus('upModInlineStatus', 'err', 'خطا در خواندن فایل.');
        showAlert('modAlert', 'خطا در خواندن فایل.', 'err');
      };
      reader.readAsText(file, 'UTF-8');
    },

    rollbackModule: function (filename) {
      Portal.openVaultPassModal({
        tone: 'warn',
        icon: '⏪',
        title: 'بازگردانی نسخه قبلی سامانه',
        descHtml: 'فایل نسخه قبلی <code dir="ltr">' + escHtml(filename) + '</code> بازیابی می‌شود (تمامی پرونده‌ها و اطلاعات کاربران دست‌نخورده حفظ خواهند شد).',
        confirmText: '⏪ تأیید و بازگردانی نسخه',
        btnClass: 'btn-amber',
        onConfirm: function (vp, done) {
          vaultCall('admin_vault_restore_point', { filename: filename, vault_password: vp }).then(function (res) {
            if (!res || !res.ok) {
              done(false, (res && res.error) || 'خطا در بازگردانی نسخه');
              return;
            }
            done(true);
            showAlert('modAlert', '✓ ' + (res.message || 'نسخه قبلی بازگردانی شد.'), 'ok');
            Portal.loadAdminModules();
          }).catch(function () {
            done(false, 'خطا در ارتباط با سرور.');
          });
        }
      });
    },

    saveHubLivePatch: function (ev) {
      ev.preventDefault();
      var btn = $('btnHubPatchSubmit');
      if (btn) btn.disabled = true;
      setInlineStatus('hpInlineStatus', 'loading', 'در حال اعمال تغییرات زنده...');
      vaultCall('admin_hub_patch_save', {
        patch_version: $('hpVer').value.trim(),
        announcement_text: $('hpAnnText').value.trim(),
        announcement_type: $('hpAnnType').value,
        custom_css: $('hpCss').value,
        maintenance_mode: $('hpMaint').checked,
        vault_password: toEn($('hpVaultPass').value).trim()
      }).then(function (res) {
        if (btn) btn.disabled = false;
        if (!res || !res.ok) { var em = (res && res.error) || 'خطا در اعمال پچ'; setInlineStatus('hpInlineStatus', 'err', em); showAlert('hubUpdAlert', em, 'err'); return; }
        $('hpVaultPass').value = '';
        state.hubPatch = res.hub_patch || {};
        applyHubRuntimePatch();
        $('hubVerPatch').textContent = state.hubPatch.patch_version || '—';
        setInlineStatus('hpInlineStatus', 'ok', res.message || 'اعمال شد.'); showAlert('hubUpdAlert', res.message || 'اعمال شد.', 'ok');
      }).catch(function () {
        if (btn) btn.disabled = false;
        setInlineStatus('hpInlineStatus', 'err', 'خطا در ارتباط با سرور.');
      });
    },

    exportEncryptedBackup: function () {
      var vp = toEn($('bakVaultPass').value).trim();
      if (!vp) { setInlineStatus('bakInlineStatus', 'err', 'رمز اختصاصی گاوصندوق را وارد کنید.'); return; }
      setInlineStatus('bakInlineStatus', 'loading', 'در حال تهیه بکاپ کامل...');
      vaultCall('admin_vault_backup_export', { vault_password: vp }).then(function (res) {
        if (!res || !res.ok) { setInlineStatus('bakInlineStatus', 'err', (res && res.error) || 'خطای بکاپ'); return; }
        downloadFile(res.filename || 'Samane_Hub_v35384_Backup.smbak', res.content, 'application/octet-stream');
        setInlineStatus('bakInlineStatus', 'ok', 'پشتیبان کامل با موفقیت دانلود شد.'); showAlert('hubUpdAlert', 'پشتیبان کامل با موفقیت دانلود شد.', 'ok');
      }).catch(function () { setInlineStatus('bakInlineStatus', 'err', 'خطا در ارتباط با سرور.'); });
    },

    restoreEncryptedBackup: function () {
      var vp = toEn($('bakVaultPass').value).trim();
      var fi = $('bakRestoreFile');
      var pickedBak = (state.droppedFiles && state.droppedFiles.bakRestoreFile) || (fi && fi.files && fi.files[0]) || null;
      if (!vp || !pickedBak) { setInlineStatus('bakInlineStatus', 'err', 'رمز و فایل پشتیبان (.smbak) هر دو الزامی هستند.'); return; }
      Portal.openConfirmModal({
        tone: 'danger',
        icon: '💾',
        title: 'بازیابی فایل پشتیبان ابری',
        descHtml: '⚠️ بازیابی این فایل پشتیبان (<b>' + escHtml(pickedBak.name || '.smbak') + '</b>) کل دیتابیس فعلی را جایگزین می‌کند. ادامه می‌دهید؟',
        requireCheck: true,
        checkLabel: 'تأیید می‌کنم دیتابیس فعلی با این پشتیبان جایگزین شود.',
        confirmText: '⬆️ بازیابی دیتابیس',
        btnClass: 'btn-amber',
        onConfirm: function (done) {
          setInlineStatus('bakInlineStatus', 'loading', 'در حال بازیابی دیتابیس...');
          var reader = new FileReader();
          reader.onload = function (e) {
            vaultCall('admin_vault_backup_restore', { vault_password: vp, backup_content: String(e.target.result || '') }).then(function (res) {
              if (!res || !res.ok) {
                var em = (res && res.error) || 'خطا در بازیابی پشتیبان';
                setInlineStatus('bakInlineStatus', 'err', em);
                done(false, em);
                return;
              }
              done(true);
              Portal.clearDroppedFile('bakRestoreFile');
              Portal.loadAdminOverview();
              Portal.loadAdminStudents(false);
              setInlineStatus('bakInlineStatus', 'ok', res.message || 'بازیابی انجام شد.');
              showAlert('hubUpdAlert', res.message || 'بازیابی دیتابیس با موفقیت انجام شد.', 'ok');
            }).catch(function () {
              setInlineStatus('bakInlineStatus', 'err', 'خطا در ارتباط با سرور.');
              done(false, 'خطا در ارتباط با سرور.');
            });
          };
          reader.onerror = function () { done(false, 'خطا در خواندن فایل پشتیبان.'); };
          reader.readAsText(pickedBak, 'UTF-8');
        }
      });
    },

    updatePassFormHints: function () {
      var sel = $('chgPassType');
      var box = $('chgPassHintBox');
      var curLbl = $('chgPassCurLbl');
      var newLbl = $('chgPassNewLbl');
      var curInp = $('chgPassCur');
      var newInp = $('chgPassNew');
      if (!sel || !box) return;
      var t = sel.value;
      if (t === 'master_protective') {
        if (state.masterCodeConfigured) {
          box.innerHTML = '👑 <b>تغییر کد مدیر ارشد:</b> وارد کردن دقیق <b>رمز قبلی مدیر ارشد</b> الزامی است (کد مدیریت یا رمز گاوصندوق پذیرفته نمی‌شود).';
          if (curLbl) curLbl.innerHTML = 'رمز قبلی مدیر ارشد <span class="req">*</span>';
          if (curInp) curInp.placeholder = 'رمز قبلی مدیر ارشد...';
        } else {
          box.innerHTML = '👑 <b>اولین ثبت کد مدیر ارشد:</b> برای امنیت بالا، ابتدا <b>رمز فعلی گاوصندوق</b> را در کادر اول وارد کنید و رمز جدید مدیر ارشد (حداقل ۸ کاراکتر) را بسازید.';
          if (curLbl) curLbl.innerHTML = 'رمز فعلی گاوصندوق (برای تأیید اولیه) <span class="req">*</span>';
          if (curInp) curInp.placeholder = 'رمز فعلی گاوصندوق...';
        }
        if (newLbl) newLbl.innerHTML = 'رمز جدید مدیر ارشد (حداقل ۸ کاراکتر) <span class="req">*</span>';
        if (newInp) newInp.placeholder = 'حداقل ۸ کاراکتر ترکیبی...';
      } else if (t === 'vault') {
        box.innerHTML = '🛡️ برای تغییر رمز گاوصندوق، <b>رمز فعلی گاوصندوق</b> یا <b>مدیر ارشد</b> را وارد کنید.';
        if (curLbl) curLbl.innerHTML = 'رمز فعلی گاوصندوق (یا مدیر ارشد) <span class="req">*</span>';
        if (curInp) curInp.placeholder = 'رمز فعلی گاوصندوق...';
        if (newLbl) newLbl.innerHTML = 'رمز گاوصندوق جدید (حداقل ۶ کاراکتر) <span class="req">*</span>';
        if (newInp) newInp.placeholder = 'حداقل ۶ کاراکتر...';
      } else {
        box.innerHTML = '🔑 برای تغییر کد ورود مدیریت، <b>کد فعلی مدیریت</b> یا <b>مدیر ارشد</b> را وارد کنید.';
        if (curLbl) curLbl.innerHTML = 'کد فعلی مدیریت (یا مدیر ارشد) <span class="req">*</span>';
        if (curInp) curInp.placeholder = 'کد فعلی مدیریت...';
        if (newLbl) newLbl.innerHTML = 'کد ورود جدید مدیریت (حداقل ۵ کاراکتر) <span class="req">*</span>';
        if (newInp) newInp.placeholder = 'حداقل ۵ کاراکتر...';
      }
    },

    changeAdminPassword: function (ev) {
      ev.preventDefault();
      var btn = $('btnChgPassSubmit');
      if (btn) btn.disabled = true;
      setInlineStatus('passInlineStatus', 'loading', 'در حال ثبت کد / رمز جدید...');
      vaultCall('admin_change_passwords', {
        target_type: $('chgPassType').value,
        current_password: toEn($('chgPassCur').value).trim(),
        new_password: toEn($('chgPassNew').value).trim()
      }).then(function (res) {
        if (btn) btn.disabled = false;
        var pm = (res && (res.message || res.error)) || 'خطا';
        setInlineStatus('passInlineStatus', res && res.ok ? 'ok' : 'err', pm);
        showAlert('passAlert', pm, res && res.ok ? 'ok' : 'err');
        if (res && res.ok) {
          $('chgPassCur').value = '';
          $('chgPassNew').value = '';
          if (res.master_code_configured) {
            state.masterCodeConfigured = true;
            Portal.loadAdminOverview();
          }
        }
      }).catch(function () {
        if (btn) btn.disabled = false;
        setInlineStatus('passInlineStatus', 'err', 'خطا در ارتباط با سرور.');
      });
    },

    loadAdminAudit: function () {
      state.auditShowLimit = 25;
      vaultCall('admin_audit_logs', {}).then(function (res) {
        if (!res || !res.ok) return;
        state.adminAuditLogs = res.logs || [];
        Portal.renderAdminAudit();
      });
    },

    showMoreAuditLogs: function () {
      state.auditShowLimit += 35;
      Portal.renderAdminAudit();
    },

    renderAdminAudit: function () {
      var logs = state.adminAuditLogs || [];
      var tbody = $('admAuditTbody');
      var mobBox = $('admAuditMobCards');
      var pager = $('admAuditPager');
      if (!logs.length) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--muted)">موردی ثبت نشده است.</td></tr>';
        mobBox.innerHTML = '<div style="text-align:center;color:var(--muted);padding:12px">موردی ثبت نشده است.</div>';
        if (pager) pager.classList.add('hidden');
        return;
      }
      var isMob = window.innerWidth <= TABLE_CARD_BP;
      var slice = logs.slice(0, state.auditShowLimit || 25);
      var tbHtml = '';
      var mbHtml = '';
      for (var i = 0; i < slice.length; i++) {
        var l = slice[i];
        var detStr = JSON.stringify(l.details || {});
        var rolePill = '<span class="pill ' + (l.actor_role === 'admin' ? 'pill-green' : 'pill-indigo') + '">' + escHtml(l.actor_role) + '</span>';
        if (!isMob) {
          tbHtml += '<tr>' +
            '<td style="white-space:nowrap">' + escHtml(l.created_at) + '</td>' +
            '<td>' + rolePill + '</td>' +
            '<td><b>' + escHtml(l.action) + '</b></td>' +
            '<td dir="ltr">' + escHtml(l.ip) + '</td>' +
            '<td style="font-size:0.84em;color:var(--muted)">' + escHtml(detStr) + '</td></tr>';
        } else {
          mbHtml += '<div class="audit-mob-card">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px"><b>' + escHtml(l.action) + '</b>' + rolePill + '</div>' +
            '<div style="font-size:0.84em;color:var(--muted);display:flex;justify-content:space-between;gap:6px"><span>' + escHtml(l.created_at) + '</span><span dir="ltr">' + escHtml(l.ip) + '</span></div>' +
            (detStr !== '{}' ? ('<div style="font-size:0.8em;color:var(--muted);word-break:break-all">' + escHtml(detStr) + '</div>') : '') +
          '</div>';
        }
      }
      if (!isMob) { tbody.innerHTML = tbHtml; mobBox.innerHTML = ''; }
      else { mobBox.innerHTML = mbHtml; tbody.innerHTML = ''; }

      if (pager) {
        if (slice.length < logs.length) {
          pager.classList.remove('hidden');
          pager.innerHTML =
            '<span>نمایش ' + toFa(slice.length) + ' از ' + toFa(logs.length) + ' رویداد</span>' +
            '<button type="button" class="btn btn-soft btn-sm" onclick="Portal.showMoreAuditLogs()">نمایش بیشتر ↓</button>';
        } else {
          pager.classList.add('hidden');
        }
      }
    }
  };

  document.addEventListener('click', function () { Portal.closeJalaliPicker(); Portal.closeMsgCleanupCal(); Portal.closeExportMenu(); });
  window.addEventListener('resize', function () { Portal.closeExportMenu(); });
  window.addEventListener('popstate', function () {
    if (document.body.classList.contains('module-fullscreen-active')) {
      state.moduleHistoryPushed = false;
      Portal.goHome(true);
    }
  });
  window.addEventListener('beforeunload', function () { flushOpenModuleSync(false, true); revokeAdminOnPageUnload(); });
  window.addEventListener('pagehide', function (e) { flushOpenModuleSync(false, true); if (!e || !e.persisted) revokeAdminOnPageUnload(); });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') flushOpenModuleSync(false, true);
    else if (document.visibilityState === 'visible' && state.user) sendPresencePing(false);
  });
  window.addEventListener('online', function () { replayPendingModSyncs(); });
  window.addEventListener('orientationchange', function () { setTimeout(syncAppViewportHeight, 120); setTimeout(syncAppViewportHeight, 360); });
  if (window.visualViewport && window.visualViewport.addEventListener) {
    window.visualViewport.addEventListener('resize', syncAppViewportHeight);
  }
  window.addEventListener('dragover', function (e) { if (e && e.dataTransfer && e.dataTransfer.types && e.dataTransfer.types.indexOf && e.dataTransfer.types.indexOf('Files') !== -1) e.preventDefault(); });
  window.addEventListener('drop', function (e) { if (e && e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) e.preventDefault(); });
  document.addEventListener('DOMContentLoaded', function () { bootstrap(0); });
})();
