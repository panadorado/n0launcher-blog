// Dựng nội dung trang từ data/site.json. Muốn thêm thẻ tính năng, ảnh, câu hỏi,
// ngôn ngữ... chỉ cần sửa file JSON, không phải sửa HTML.
(function () {
  'use strict';

  function el(tag, attrs) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      node.setAttribute(k, attrs[k]);
    });
    for (var i = 2; i < arguments.length; i++) {
      if (arguments[i] != null) node.append(arguments[i]);
    }
    return node;
  }

  function icon(name) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'icon');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var use = document.createElementNS(ns, 'use');
    use.setAttribute('href', '#i-' + name);
    svg.appendChild(use);
    return svg;
  }

  function fill(id, nodes) {
    var box = document.getElementById(id);
    nodes.forEach(function (n) {
      box.appendChild(n);
    });
  }

  function build(data) {
    var codes = data.languages.map(function (l) {
      return l.code;
    });
    var dict = {};
    codes.forEach(function (c) {
      dict[c] = {};
    });

    // Đăng ký một chuỗi đa ngôn ngữ; thiếu bản dịch thì dùng tiếng Anh, rồi tiếng Việt.
    function add(key, value) {
      codes.forEach(function (c) {
        dict[c][key] = typeof value === 'string' ? value : value[c] || value.en || value.vi || '';
      });
      return key;
    }
    function tx(tag, key, value, attrs) {
      var node = el(tag, attrs);
      node.setAttribute('data-i18n', add(key, value));
      return node;
    }

    Object.keys(data.text).forEach(function (key) {
      add(key, data.text[key]);
    });

    var repo = data.site.repo;
    var links = { repo: repo, issues: repo + '/issues', releases: repo + '/releases', latest: repo + '/releases/latest' };
    window.n0Site = data;
    data.api = repo.replace('https://github.com/', 'https://api.github.com/repos/') + '/releases';

    fill('siteNav', data.nav.map(function (item, i) {
      return tx('a', 'nav.item.' + i, item.label, { href: links[item.href] || item.href });
    }));

    fill('langMenu', data.languages.map(function (l) {
      return el('button', { type: 'button', class: 'lang-option', 'data-lang': l.code, lang: l.code }, l.label);
    }));

    var hero = document.getElementById('heroImage');
    hero.srcset = hero.dataset.srcset = data.hero.imageSmall + ' 960w, ' + data.hero.image + ' 1600w';
    hero.src = data.hero.image;
    var homeSlide = data.tour.filter(function (s) {
      return s.image === data.hero.image;
    })[0] || data.tour[0];
    add('hero.alt', homeSlide.alt);

    // Icon tô bằng CSS mask nên tự ăn theo màu chữ.
    fill('statPlatform', data.site.platforms.map(function (p) {
      var mark = el('i', { class: 'os-icon', 'aria-hidden': 'true' });
      mark.style.setProperty('--os-icon', 'url("' + new URL(p.icon, document.baseURI).href + '")');
      return el('span', { class: 'os' }, mark, p.name);
    }));

    fill('loaderList', data.loaders.map(function (name) {
      return el('li', {}, name);
    }));

    fill('featureList', data.features.map(function (f, i) {
      return el('li', { class: 'card panel' },
        el('span', { class: 'card-icon' }, icon(f.icon)),
        tx('h3', 'feature.' + i + '.title', f.title),
        tx('p', 'feature.' + i + '.desc', f.desc));
    }));

    var frame = document.getElementById('tourFrame');
    var firstArrow = document.getElementById('tourPrev');
    data.tour.forEach(function (s, i) {
      var img = el('img', {
        class: 'tour-img' + (i ? '' : ' active'), 'data-index': i, width: 1600, height: 938,
        loading: 'lazy', decoding: 'async', alt: '', 'data-i18n-alt': add('tour.' + i + '.alt', s.alt),
      });
      img.src = s.image;
      frame.insertBefore(img, firstArrow);
    });

    fill('tourList', data.tour.map(function (s, i) {
      return el('li', {},
        el('button', { type: 'button', class: 'tour-item' + (i ? '' : ' active'), 'data-index': i },
          el('span', { class: 'tour-copy' },
            tx('strong', 'tour.' + i + '.title', s.title),
            tx('span', 'tour.' + i + '.desc', s.desc)),
          el('span', { class: 'tour-progress', 'aria-hidden': 'true' }, el('span', { class: 'tour-progress-fill' }))));
    }));

    fill('techList', data.tech.map(function (t) {
      return el('a', { class: 'chip', href: t.url }, t.name);
    }));

    fill('faqList', data.faq.map(function (f, i) {
      var item = el('details', { class: 'faq-item' },
        tx('summary', 'faq.' + i + '.q', f.q),
        tx('p', 'faq.' + i + '.a', f.a));
      item.open = i === 0;
      return item;
    }));

    document.querySelectorAll('[data-link]').forEach(function (a) {
      a.href = links[a.dataset.link];
    });

    window.n0Translations = dict;
  }

  // Các script này cần nội dung đã dựng xong nên nạp sau, đúng thứ tự.
  function loadScripts(list) {
    list.forEach(function (name) {
      var s = document.createElement('script');
      s.src = './js/' + name + '.js';
      s.async = false;
      if (name === 'slider') {
        s.onload = function () {
          var target = location.hash && document.getElementById(location.hash.slice(1));
          if (target) target.scrollIntoView();
        };
      }
      document.body.appendChild(s);
    });
  }

  fetch('./data/site.json', { cache: 'no-cache' })
    .then(function (res) {
      if (!res.ok) throw new Error('site.json ' + res.status);
      return res.json();
    })
    .then(function (data) {
      build(data);
      document.body.classList.remove('loading');
      loadScripts(['lang', 'download', 'index', 'slider']);
    })
    .catch(function (err) {
      console.error('[N0Launcher] Không nạp được nội dung:', err);
      document.body.classList.remove('loading');
      var box = el('p', { class: 'wrap', role: 'alert' },
        'Không tải được nội dung trang, hãy thử tải lại. / Could not load the page, please reload.');
      document.getElementById('main').replaceChildren(box);
    });
})();
