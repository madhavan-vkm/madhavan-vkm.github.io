(function () {
  // Theme toggle
  var t = document.getElementById("theme-toggle");
  if (t) t.addEventListener("click", function () {
    var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // Mobile menu
  var btn = document.getElementById("menu-btn"), nav = document.getElementById("nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
    });
  }

  // Scroll reveal
  var els = [].slice.call(document.querySelectorAll(".reveal"));
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    els.forEach(function (el) { el.classList.add("in-view"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in-view"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  // Blog topic filter
  var buttons = [].slice.call(document.querySelectorAll(".filters button"));
  var cards = [].slice.call(document.querySelectorAll("#post-grid .post-card"));
  var empty = document.querySelector(".empty");
  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.getAttribute("data-filter"), shown = 0;
      buttons.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      cards.forEach(function (c) {
        var ok = f === "All" || c.getAttribute("data-category") === f;
        c.hidden = !ok; if (ok) { shown++; c.classList.add("in-view"); }
      });
      if (empty) empty.hidden = shown > 0;
    });
  });
})();
