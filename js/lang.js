// ============================================================
// Hệ thống đa ngôn ngữ (12 ngôn ngữ) cho trang giới thiệu N0Launcher
// Phần tử có data-i18n="key" được thay chữ theo ngôn ngữ đang chọn.
// Chữ lấy từ data/site.json, không khai báo trong file này.
// ============================================================

// Từ điển do render.js dựng từ data/site.json.
var translations = window.n0Translations;
var SUPPORTED = window.n0Site.languages.map(function (l) {
  return l.code;
});

function setLanguage(lang) {
  if (SUPPORTED.indexOf(lang) === -1) lang = 'en';
  applyLanguage(lang);
}

function detectLanguage() {
  var list = navigator.languages || [navigator.language || ''];
  for (var i = 0; i < list.length; i++) {
    var code = String(list[i]).toLowerCase().split('-')[0];
    if (SUPPORTED.indexOf(code) !== -1) return code;
  }
  return 'en';
}

// URL ?lang=xx tự làm canonical cho đúng ngôn ngữ đó (khớp với hreflang).
// Địa chỉ gốc giữ canonical gốc: đó là bản x-default tự chọn ngôn ngữ.
function updateCanonical(lang) {
  var canonical = document.querySelector('link[rel="canonical"]');
  var ogUrl = document.querySelector('meta[property="og:url"]');
  if (!canonical) return;
  var base = canonical.getAttribute('href').split('?')[0];
  var fromUrl = new URLSearchParams(window.location.search).get('lang');
  var url = fromUrl === lang ? base + '?lang=' + lang : base;
  canonical.setAttribute('href', url);
  if (ogUrl) ogUrl.setAttribute('content', url);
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
  updateCanonical(lang);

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
