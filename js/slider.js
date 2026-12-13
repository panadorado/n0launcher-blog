// ============================================================
// "Feature tour" — ảnh xem trước bên trái, danh sách chú thích
// bên phải. Mỗi mục trong danh sách ứng với 1 ảnh; mục đang
// active có thanh tiến trình tự chạy để chuyển sang mục kế tiếp.
// ============================================================

(function initTour() {
  var tour = document.getElementById('tour');
  if (!tour) return;

  var images = Array.prototype.slice.call(tour.querySelectorAll('.tour-img'));
  var items = Array.prototype.slice.call(tour.querySelectorAll('.tour-item'));
  var prevBtn = document.getElementById('tourPrev');
  var nextBtn = document.getElementById('tourNext');
  var total = items.length;
  var current = 0;
  var AUTOPLAY_MS = 6000;
  var timer = null;
  var reduceMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function goTo(index, opts) {
    var restart = !opts || opts.restart !== false;
    current = (index + total) % total;

    images.forEach(function (img) {
      img.classList.toggle('active', Number(img.dataset.index) === current);
    });

    items.forEach(function (item) {
      var isActive = Number(item.dataset.index) === current;
      item.classList.toggle('active', isActive);
      if (isActive) {
        item.setAttribute('aria-current', 'true');
      } else {
        item.removeAttribute('aria-current');
      }
    });

    // Buộc reflow trên thanh tiến trình đang active để animation chạy lại từ đầu
    if (restart) {
      var activeFill = items[current].querySelector('.tour-progress-fill');
      if (activeFill) {
        activeFill.style.animation = 'none';
        // eslint-disable-next-line no-unused-expressions
        activeFill.offsetHeight; // trigger reflow
        activeFill.style.animation = '';
      }
    }
  }

  function next() {
    goTo(current + 1);
  }

  function prev() {
    goTo(current - 1);
  }

  function startAutoplay() {
    if (reduceMotion) return;
    stopAutoplay();
    timer = setInterval(next, AUTOPLAY_MS);
  }

  function stopAutoplay() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  items.forEach(function (item) {
    var select = function () {
      goTo(Number(item.dataset.index));
    };
    item.addEventListener('click', select);
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      prev();
      startAutoplay();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      next();
      startAutoplay();
    });
  }

  // Tạm dừng tự chạy khi rê chuột vào, tiếp tục khi rời đi
  tour.addEventListener('mouseenter', stopAutoplay);
  tour.addEventListener('mouseleave', startAutoplay);

  // Người dùng bàn phím đang ở trong tour thì không tự chuyển ảnh.
  tour.addEventListener('focusin', stopAutoplay);
  tour.addEventListener('focusout', function (e) {
    if (!tour.contains(e.relatedTarget)) startAutoplay();
  });

  // Hỗ trợ phím mũi tên khi tour đang được focus
  tour.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') {
      prev();
      startAutoplay();
    }
    if (e.key === 'ArrowRight') {
      next();
      startAutoplay();
    }
  });

  goTo(0, { restart: true });
  startAutoplay();
})();
