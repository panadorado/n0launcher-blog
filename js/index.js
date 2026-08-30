var reduceMotion =
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Toast thành tựu kiểu Minecraft — hiện một lần khi vào trang, tự ẩn sau vài giây
var ach = document.getElementById('ach');
if (ach && !reduceMotion) {
  setTimeout(function () {
    ach.classList.add('show');
  }, 1000);
  setTimeout(function () {
    ach.classList.remove('show');
  }, 5200);
}
