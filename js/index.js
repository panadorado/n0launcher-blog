// Phiên bản mới nhất và lượt tải lấy trực tiếp từ GitHub Releases.
// Không lấy được thì giữ dấu "—", không hiển thị số đoán.
(function initReleaseStats() {
  var versionEl = document.getElementById('statVersion');
  var downloadsEl = document.getElementById('statDownloads');
  if (!versionEl || !downloadsEl) return;

  var API = window.n0Site.api + '?per_page=100';
  var CACHE_KEY = 'n0launcher-stats';
  var CACHE_MS = 10 * 60 * 1000;
  // Chỉ đếm bộ cài, bỏ latest.yml và blockmap (launcher tự tải khi kiểm tra cập nhật).
  var INSTALLER = /\.(exe|appimage|deb|rpm|dmg|pkg)$/i;
  var stats = null;

  function render() {
    if (!stats) return;
    var locale = window.n0CurrentLang || 'vi';
    versionEl.textContent = stats.version.replace(/^v/i, ''); // icon tag đứng thay chữ v
    downloadsEl.textContent = stats.downloads.toLocaleString(locale);
  }

  function summarize(releases) {
    var published = releases.filter(function (r) {
      return !r.draft;
    });
    var latest = published.find(function (r) {
      return !r.prerelease;
    });
    if (!latest) return null;
    var downloads = published.reduce(function (total, release) {
      return (release.assets || []).reduce(function (sum, asset) {
        return INSTALLER.test(asset.name) ? sum + asset.download_count : sum;
      }, total);
    }, 0);
    return { version: latest.tag_name, downloads: downloads, at: Date.now() };
  }

  document.addEventListener('n0:lang', render);

  try {
    var cached = JSON.parse(sessionStorage.getItem(CACHE_KEY));
    if (cached && Date.now() - cached.at < CACHE_MS) {
      stats = cached;
      render();
      return;
    }
  } catch (e) {
    /* không có bộ nhớ đệm cũng không sao */
  }

  fetch(API)
    .then(function (res) {
      if (!res.ok) throw new Error('GitHub API ' + res.status);
      return res.json();
    })
    .then(function (releases) {
      stats = summarize(releases);
      render();
      try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify(stats));
      } catch (e) {
        /* bỏ qua */
      }
    })
    .catch(function (err) {
      console.warn('[N0Launcher] Không lấy được thống kê release:', err.message);
    });
})();
