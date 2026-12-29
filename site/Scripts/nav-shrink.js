// Shrinks the sticky top menu (smaller logo, less padding) once the page is scrolled.
(function () {
  var nav = document.getElementById("myTopnav");
  if (!nav) return;
  var ticking = false;
  function update() {
    // Two trigger points, so stopping near one of them can't flick the menu back and forth
    if (window.scrollY > 80) nav.classList.add("scrolled");
    else if (window.scrollY < 62) nav.classList.remove("scrolled");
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
