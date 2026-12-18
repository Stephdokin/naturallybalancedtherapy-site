// Shrinks the sticky top menu (smaller logo, less padding) once the page is scrolled.
(function () {
  var nav = document.getElementById("myTopnav");
  if (!nav) return;
  var ticking = false;
  function update() {
    nav.classList.toggle("scrolled", window.scrollY > 40);
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
})();
