// ============================================================
// Hệ thống đa ngôn ngữ (VI / EN) cho trang giới thiệu N0Launcher
// Cách hoạt động: mọi phần tử có thuộc tính data-i18n="key" sẽ được
// thay textContent theo từ điển bên dưới khi người dùng đổi ngôn ngữ.
// ============================================================

var translations = {
  vi: {
    'nav.skip': 'Bỏ qua đến nội dung',
    'nav.label': 'Điều hướng chính',
    'nav.language': 'Chọn ngôn ngữ',
    'nav.features': 'Tính năng',
    'nav.tour': 'Giao diện',
    'nav.tech': 'Công nghệ',
    'nav.faq': 'Hỏi đáp',
    'hero.title1': 'Thế giới của bạn.',
    'hero.title2': 'Cách chơi của bạn.',
    'stats.version': 'Phiên bản mới nhất',
    'stats.downloads': 'Lượt tải bộ cài',
    'stats.platform': 'Nền tảng',
    'loaders.label': 'Modloader được hỗ trợ',
    'tour.eyebrow': 'Giao diện',
    'tour.title': 'Nhìn trước khi tải',
    'tour.note': 'Ảnh chụp từ N0Launcher với dữ liệu minh hoạ.',
    'tour.prev': 'Ảnh trước',
    'tour.next': 'Ảnh sau',
    'tech.title': 'Công nghệ',
    'cta.title': 'Sẵn sàng vào game?',
    'cta.sub': 'Miễn phí và mã nguồn mở.',
    'alt.login': 'Màn hình đăng nhập N0Launcher',
    'alt.account': 'Xem và đổi skin trong N0Launcher',
    'alt.home': 'Giao diện chính N0Launcher',
    'alt.versions': 'Quản lý phiên bản và modloader trong N0Launcher',
    'alt.mods': 'Quản lý mods và resource packs trong N0Launcher',
    'alt.settings': 'Màn hình cài đặt N0Launcher',
    'meta.title': 'N0Launcher - Launcher Minecraft tiếng Việt | Tải miễn phí Windows',
    'meta.desc': 'Tải N0Launcher - Minecraft Launcher tối giản, giao diện tiếng Việt hoàn toàn. Hỗ trợ Vanilla, Forge, NeoForge, Fabric. Đăng nhập Microsoft, Ely.by hoặc Offline.',
    'cta.download': 'Tải xuống',
    'cta.downloadLatest': 'Tải bản mới nhất',
    'hero.eyebrow': 'Những khối vuông kì diệu =^-^=',
    'hero.lede':
      'N0Launcher là trình cài đặt tối giản, giao diện 12 ngôn ngữ (có tiếng Việt) — hỗ trợ Vanilla, Forge, NeoForge và Fabric, đăng nhập Microsoft, Ely.by hoặc Offline, kèm quản lý mod và resource pack ngay trong app.',

    'slide1.title': 'Đăng nhập tài khoản',
    'slide1.desc':
      'Tùy chọn đăng nhập bằng tài khoản Microsoft, Ely.by hoặc chơi Offline chỉ với một cái tên.',
    'slide2.title': 'Xem & đổi skin',
    'slide2.desc':
      'Xem trực tiếp skin nhân vật ngay trong launcher. Tài khoản Microsoft có thể đổi skin bằng cách upload ngay tại chỗ.',
    'slide3.title': 'Giao diện tối giản',
    'slide3.desc':
      'Lấy ý tưởng từ Minecraft Launcher chính thức, giao diện N0Launcher gọn gàng, thân thiện và dễ sử dụng hơn.',
    'slide4.title': 'Phiên bản & Modloader',
    'slide4.desc':
      'Tùy chọn khởi tạo phiên bản Minecraft, đặc biệt hơn là có thể cài đặt Forge, NeoForge và Fabric ngay trong launcher.',
    'slide5.title': 'Quản lý Mods & Resource Packs',
    'slide5.desc':
      'Bật / tắt từng mod và resource pack theo từng cấu hình một cách tiện lợi, ngay trong launcher.',
    'slide6.title': 'Cài đặt linh hoạt',
    'slide6.desc':
      'Chọn thư mục tải về, tự động set RAM, tự động cập nhật launcher, và hỗ trợ đa ngôn ngữ.',

    'features.eyebrow': 'Bên trong launcher',
    'features.title': 'Đầy đủ những gì bạn cần, không hơn không kém',
    'features.accounts.title': 'Đa tài khoản',
    'features.accounts.desc':
      'Thêm và chuyển đổi nhiều tài khoản Microsoft, Ely.by, Offline chỉ với một cú click, avatar luôn đồng bộ.',
    'features.security.title': 'Bảo mật token',
    'features.security.desc':
      'Thông tin đăng nhập được mã hoá bằng safeStorage của hệ điều hành, không lưu dạng văn bản thô.',
    'features.java.title': 'Tự dò Java',
    'features.java.desc':
      'Tự động tìm và tải Java phù hợp cho từng phiên bản, không cần tự cài đặt thủ công.',
    'features.mirror.title': 'Mirror thông minh',
    'features.mirror.desc':
      'Tự động chuyển sang mirror BMCLAPI khi nguồn chính chậm, kèm hỗ trợ proxy riêng.',
    'features.lang.title': '12 ngôn ngữ',
    'features.lang.desc':
      'Toàn bộ giao diện được dịch đầy đủ sang 12 ngôn ngữ, không chỉ riêng tiếng Việt.',
    'features.update.title': 'Tự động cập nhật',
    'features.update.desc':
      'Launcher tự kiểm tra bản mới mỗi lần mở, thông báo ngay khi có bản cập nhật.',

    'tech.eyebrow': 'Sử dụng NodeJS - Electron với các packages!',
    'tech.desc': 'Được tổng hợp và xây dựng trên các gói được cộng đồng tin cậy.',

    'faq.eyebrow': 'Hỏi đáp nhanh',
    'faq.title': 'Trước khi tải, có thể bạn sẽ hỏi',
    'faq.q1.q': 'N0Launcher có miễn phí không?',
    'faq.q1.a': 'Hoàn toàn miễn phí và mã nguồn mở. Bạn có thể xem toàn bộ mã nguồn trên GitHub.',
    'faq.q2.q': 'Đăng nhập bằng N0Launcher có an toàn không?',
    'faq.q2.a':
      'Có. Token đăng nhập được mã hoá bằng safeStorage của hệ điều hành và chỉ giao tiếp trực tiếp với máy chủ Microsoft / Ely.by / Mojang, không đi qua máy chủ trung gian nào khác.',
    'faq.q3.q': 'N0Launcher có hỗ trợ cài mod không?',
    'faq.q3.a':
      'Có. N0Launcher hỗ trợ cài đặt Forge, NeoForge và Fabric ngay trong app, kèm quản lý mod và resource pack theo từng cấu hình.',
    'faq.q4.q': 'Tôi có thể đổi skin ở đâu?',
    'faq.q4.a':
      'Tài khoản Microsoft có thể upload skin trực tiếp trong launcher. Tài khoản Ely.by hiện đổi skin tại ely.by/skins rồi khởi động lại launcher.',

    'footer.copyright': 'Copyright © 2026 N0Launcher — Panadorado.',
    'footer.reportBug': 'Báo lỗi',
    'footer.disclaimer': 'N0Launcher không phải sản phẩm chính thức của Mojang hay Microsoft.',

    'download.checking': 'Đang kiểm tra bản mới...',
    'download.downloading': 'Đang tải {version}...',
    'download.done': 'Đã tải xong!',
    'download.error': 'Lỗi, mở trang Releases',
  },
  en: {
    'nav.skip': 'Skip to content',
    'nav.label': 'Main navigation',
    'nav.language': 'Choose language',
    'nav.features': 'Features',
    'nav.tour': 'Screenshots',
    'nav.tech': 'Technology',
    'nav.faq': 'FAQ',
    'hero.title1': 'Your world.',
    'hero.title2': 'Your way to play.',
    'stats.version': 'Latest version',
    'stats.downloads': 'Installer downloads',
    'stats.platform': 'Platforms',
    'loaders.label': 'Supported mod loaders',
    'tour.eyebrow': 'Screenshots',
    'tour.title': 'Look before you download',
    'tour.note': 'Screenshots of N0Launcher with sample data.',
    'tour.prev': 'Previous image',
    'tour.next': 'Next image',
    'tech.title': 'Technology',
    'cta.title': 'Ready to play?',
    'cta.sub': 'Free and open source.',
    'alt.login': 'N0Launcher sign-in screen',
    'alt.account': 'Viewing and changing a skin in N0Launcher',
    'alt.home': 'N0Launcher home screen',
    'alt.versions': 'Managing versions and mod loaders in N0Launcher',
    'alt.mods': 'Managing mods and resource packs in N0Launcher',
    'alt.settings': 'N0Launcher settings screen',
    'meta.title': 'N0Launcher - Minecraft Launcher | Free download for Windows',
    'meta.desc': 'Download N0Launcher, a minimal Minecraft launcher with Vanilla, Forge, NeoForge and Fabric support and Microsoft, Ely.by or Offline sign-in.',
    'cta.download': 'Download',
    'cta.downloadLatest': 'Download Latest',
    'hero.eyebrow': 'Magical little cubes =^-^=',
    'hero.lede':
      'N0Launcher is a minimal launcher available in 12 languages — supporting Vanilla, Forge, NeoForge and Fabric, with Microsoft, Ely.by or Offline login, plus built-in mod and resource pack management.',

    'slide1.title': 'Sign in',
    'slide1.desc':
      'Sign in with a Microsoft account, Ely.by, or just play Offline with a name of your choice.',
    'slide2.title': 'View & change skin',
    'slide2.desc':
      'Preview your character skin right inside the launcher. Microsoft accounts can upload a new skin on the spot.',
    'slide3.title': 'Minimal interface',
    'slide3.desc':
      'Inspired by the official Minecraft Launcher, N0Launcher keeps things clean, friendly, and easier to use.',
    'slide4.title': 'Versions & mod loaders',
    'slide4.desc':
      'Set up any Minecraft version you like, and install Forge, NeoForge or Fabric right inside the launcher.',
    'slide5.title': 'Mods & resource pack manager',
    'slide5.desc':
      'Toggle individual mods and resource packs per profile, conveniently, without leaving the launcher.',
    'slide6.title': 'Flexible settings',
    'slide6.desc':
      'Pick a download folder, set RAM automatically, auto-update the launcher, and switch between languages.',

    'features.eyebrow': 'Inside the launcher',
    'features.title': 'Everything you need, nothing you don\u2019t',
    'features.accounts.title': 'Multi-account',
    'features.accounts.desc':
      'Add and switch between Microsoft, Ely.by and Offline accounts in one click, avatars always in sync.',
    'features.security.title': 'Token security',
    'features.security.desc':
      'Credentials are encrypted with the OS-level safeStorage API, never stored as plain text.',
    'features.java.title': 'Java auto-detect',
    'features.java.desc':
      'Automatically finds and downloads a compatible Java runtime for each version, no manual setup needed.',
    'features.mirror.title': 'Smart mirrors',
    'features.mirror.desc':
      'Automatically falls back to the BMCLAPI mirror when the official source is slow, with optional proxy support.',
    'features.lang.title': '12 languages',
    'features.lang.desc':
      'The entire interface is fully translated into 12 languages, not just Vietnamese.',
    'features.update.title': 'Auto-update',
    'features.update.desc':
      'The launcher checks for new releases on every launch and notifies you the moment one is out.',

    'tech.eyebrow': 'Built with Node.js & Electron and these packages!',
    'tech.desc': 'Assembled and built on packages trusted by the community.',

    'faq.eyebrow': 'Quick FAQ',
    'faq.title': 'Before you download, you might be asking',
    'faq.q1.q': 'Is N0Launcher free?',
    'faq.q1.a': 'Completely free and open source. You can browse the full source code on GitHub.',
    'faq.q2.q': 'Is signing in through N0Launcher safe?',
    'faq.q2.a':
      'Yes. Login tokens are encrypted with the OS-level safeStorage API and only talk directly to Microsoft / Ely.by / Mojang servers \u2014 no third-party server in between.',
    'faq.q3.q': 'Does N0Launcher support mods?',
    'faq.q3.a':
      'Yes. N0Launcher can install Forge, NeoForge and Fabric right inside the app, plus manage mods and resource packs per profile.',
    'faq.q4.q': 'Where can I change my skin?',
    'faq.q4.a':
      'Microsoft accounts can upload a skin directly in the launcher. Ely.by accounts currently change their skin at ely.by/skins, then restart the launcher.',

    'footer.copyright': 'Copyright © 2026 N0Launcher — Panadorado.',
    'footer.reportBug': 'Report a bug',
    'footer.disclaimer': 'N0Launcher is not an official Mojang or Microsoft product.',

    'download.checking': 'Checking for the latest release...',
    'download.downloading': 'Downloading {version}...',
    'download.done': 'Download complete!',
    'download.error': 'Something went wrong, opening Releases page',
  },
};

// Cho download.js dùng chung từ điển (tránh lặp chuỗi ở 2 nơi)
window.n0Translations = translations;

// vi và en nằm sẵn ở trên; ngôn ngữ khác nạp từ js/i18n/ khi cần.
var SUPPORTED = ['vi', 'en', 'zh', 'ja', 'ko', 'th', 'id', 'fr', 'de', 'es', 'pt', 'ru'];
var requestedLang = null;

function setLanguage(lang) {
  if (SUPPORTED.indexOf(lang) === -1) lang = 'en';
  requestedLang = lang;
  if (translations[lang]) return applyLanguage(lang);

  var script = document.createElement('script');
  script.src = './js/i18n/' + lang + '.js';
  script.onload = function () {
    // Người dùng có thể đã chọn ngôn ngữ khác trong lúc chờ tải.
    if (requestedLang === lang) applyLanguage(lang);
  };
  script.onerror = function () {
    script.remove();
    if (requestedLang === lang) applyLanguage('en');
  };
  document.head.appendChild(script);
}

function detectLanguage() {
  var list = navigator.languages || [navigator.language || ''];
  for (var i = 0; i < list.length; i++) {
    var code = String(list[i]).toLowerCase().split('-')[0];
    if (SUPPORTED.indexOf(code) !== -1) return code;
  }
  return 'en';
}

function applyLanguage(lang) {
  if (!translations[lang]) return;

  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var key = el.getAttribute('data-i18n');
    var text = translations[lang][key];
    if (text !== undefined) el.textContent = text;
  });

  [
    ['data-i18n-alt', 'alt'],
    ['data-i18n-aria', 'aria-label'],
  ].forEach(function (pair) {
    document.querySelectorAll('[' + pair[0] + ']').forEach(function (el) {
      var value = translations[lang][el.getAttribute(pair[0])];
      if (value !== undefined) el.setAttribute(pair[1], value);
    });
  });

  document.title = translations[lang]['meta.title'];
  var description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute('content', translations[lang]['meta.desc']);

  document.documentElement.setAttribute('lang', lang);

  var currentLabel = document.getElementById('langCurrent');
  if (currentLabel) currentLabel.textContent = lang.toUpperCase();

  document.querySelectorAll('.lang-option').forEach(function (opt) {
    opt.classList.toggle('active', opt.getAttribute('data-lang') === lang);
  });

  window.n0CurrentLang = lang;
  document.dispatchEvent(new CustomEvent('n0:lang'));
  try {
    localStorage.setItem('n0launcher-lang', lang);
  } catch (e) {
    /* localStorage có thể bị chặn (chế độ ẩn danh khắt khe) — bỏ qua, không chặn trải nghiệm */
  }
}
window.setLanguage = setLanguage;

(function initLangSwitcher() {
  var toggle = document.getElementById('langToggle');
  var menu = document.getElementById('langMenu');
  var wrap = document.getElementById('langSwitch');
  if (!toggle || !menu || !wrap) return;

  var closeMenu = function () {
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', function (e) {
    e.stopPropagation();
    var isOpen = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  menu.querySelectorAll('.lang-option').forEach(function (opt) {
    opt.addEventListener('click', function () {
      setLanguage(opt.getAttribute('data-lang'));
      closeMenu();
    });
  });

  // Đóng menu khi bấm ra ngoài, hoặc nhấn Esc
  document.addEventListener('click', function (e) {
    if (!wrap.contains(e.target)) closeMenu();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  // Khôi phục ngôn ngữ đã lưu, mặc định theo ngôn ngữ trình duyệt nếu chưa từng chọn
  var saved = null;
  try {
    saved = localStorage.getItem('n0launcher-lang');
  } catch (e) {
    /* bỏ qua */
  }
  // Liên kết hreflang (?lang=en) được ưu tiên hơn lựa chọn đã lưu.
  var fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (SUPPORTED.indexOf(fromUrl) !== -1) saved = fromUrl;
  setLanguage(saved || detectLanguage());
})();
