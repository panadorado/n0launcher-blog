// Sinh thẻ SEO trong index.html và sitemap.xml từ data/site.json.
// Chạy trong thư mục N0rach_web:  node seo/build-seo.js
// Chỉ đưa vào site.json những tính năng ĐÃ phát hành.
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const write = (p, s) => fs.writeFileSync(path.join(root, p), s.replace(/\r?\n/g, '\r\n'));
const data = JSON.parse(read('data/site.json'));
const site = data.site;
const cfg = {
  siteUrl: site.url,
  defaultLang: site.defaultLang,
  languages: Object.fromEntries(data.languages.map((l) => [l.code, l.locale])),
  repo: site.repo,
  author: site.author,
  image: site.ogImage,
  pages: data.pages,
  software: {
    name: site.name,
    operatingSystem: site.operatingSystem,
    applicationCategory: site.category,
    screenshots: data.tour.map((s) => s.image),
    features: site.featureList,
  },
};
const t = {
  'meta.title': data.text['meta.title'][site.defaultLang],
  'meta.desc': data.text['meta.desc'][site.defaultLang],
};

// Kiểm tra dữ liệu trước khi sinh: mỗi mục cần tối thiểu tiếng Việt và tiếng Anh, ảnh phải tồn tại.
const problems = [];
const check = (value, where) => {
  if (typeof value !== 'string' && (!value || !value.vi || !value.en)) problems.push(where + ': thiếu vi/en');
};
Object.entries(data.text).forEach(([k, v]) => check(v, 'text.' + k));
data.features.forEach((f, i) => (check(f.title, `features[${i}].title`), check(f.desc, `features[${i}].desc`)));
data.tour.forEach((s, i) => ['alt', 'title', 'desc'].forEach((k) => check(s[k], `tour[${i}].${k}`)));
data.faq.forEach((f, i) => (check(f.q, `faq[${i}].q`), check(f.a, `faq[${i}].a`)));
[data.hero.image, data.hero.imageSmall, site.ogImage, ...data.tour.map((s) => s.image)].forEach((p) => {
  if (!fs.existsSync(path.join(root, p))) problems.push('Thiếu ảnh ' + p);
});
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const abs = (p) => cfg.siteUrl + p;
const codes = Object.keys(cfg.languages);

const meta = (kind, name, value) => `<meta ${kind}="${name}" content="${esc(value)}" />`;
const image = abs(cfg.image);
const head = [
  `<title>${esc(t['meta.title'])}</title>`,
  meta('name', 'description', t['meta.desc']),
  `<link rel="canonical" href="${cfg.siteUrl}" />`,
  meta('property', 'og:type', 'website'),
  meta('property', 'og:url', cfg.siteUrl),
  meta('property', 'og:site_name', cfg.software.name),
  meta('property', 'og:title', t['meta.title']),
  meta('property', 'og:description', t['meta.desc']),
  meta('property', 'og:image', image),
  meta('property', 'og:image:width', '1200'),
  meta('property', 'og:image:height', '630'),
  meta('property', 'og:locale', cfg.languages[cfg.defaultLang]),
  ...codes.filter((c) => c !== cfg.defaultLang).map((c) => meta('property', 'og:locale:alternate', cfg.languages[c])),
  meta('name', 'twitter:card', 'summary_large_image'),
  meta('name', 'twitter:title', t['meta.title']),
  meta('name', 'twitter:description', t['meta.desc']),
  meta('name', 'twitter:image', image),
];

const alternates = (page) => [
  ...codes.map((c) => [c, `${abs(page.path)}?lang=${c}`]),
  ['x-default', abs(page.path)],
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: cfg.software.name, url: cfg.siteUrl, inLanguage: codes },
    {
      '@type': 'SoftwareApplication',
      name: cfg.software.name,
      description: t['meta.desc'],
      applicationCategory: cfg.software.applicationCategory,
      operatingSystem: cfg.software.operatingSystem,
      url: cfg.siteUrl,
      downloadUrl: cfg.repo + '/releases/latest',
      image,
      screenshot: cfg.software.screenshots.map(abs),
      featureList: cfg.software.features,
      inLanguage: codes,
      isAccessibleForFree: true,
      license: cfg.repo + '/blob/main/LICENSE',
      sameAs: [cfg.repo],
      author: { '@type': 'Person', ...cfg.author },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
  ],
};

const links = [
  `<link rel="preload" href="./data/site.json" as="fetch" crossorigin="anonymous" />`,
  `<link rel="preload" as="image" href="./${data.hero.image}" imagesrcset="./${data.hero.imageSmall} 960w, ./${data.hero.image} 1600w" imagesizes="(max-width: 960px) 100vw, 720px" />`,
  ...alternates(cfg.pages[0]).map(([c, href]) => `<link rel="alternate" hreflang="${c}" href="${href}" />`),
  `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`,
];

let html = read('index.html');
const fill = (name, lines) => {
  const re = new RegExp(`(<!-- seo:${name}[^>]*-->)[\\s\\S]*?( *<!-- /seo:${name} -->)`);
  if (!re.test(html)) throw new Error('Thiếu vùng seo:' + name + ' trong index.html');
  html = html.replace(re, (_, a, b) => `${a}\n${lines.map((l) => '    ' + l).join('\n')}\n    ${b.trim()}`);
};
fill('meta', head);
fill('links', links);
fill('noscript', [`<noscript><p><a href="${site.repo}/releases/latest">${esc(t['meta.title'])}</a></p></noscript>`]);
write('index.html', html);

const today = new Date().toISOString().slice(0, 10);
const urls = cfg.pages.flatMap((page) =>
  alternates(page).map(([, loc]) =>
    [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      `    <changefreq>${page.changefreq}</changefreq>`,
      `    <priority>${page.priority}</priority>`,
      ...alternates(page).map(([c, href]) => `    <xhtml:link rel="alternate" hreflang="${c}" href="${href}" />`),
      '  </url>',
    ].join('\n'),
  ),
);
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
);
console.log('SEO: ' + urls.length + ' URL trong sitemap, ' + head.length + ' thẻ meta.');
