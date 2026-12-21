// Tanya's Patisserie: small progressive enhancements. Everything works without JavaScript.
(function () {
  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
  }

  // Cookie banner. Choice is kept in localStorage as "accepted" or "declined".
  // Optional scripts (e.g. analytics) go in loadOptionalScripts() and only run after "accepted".
  var KEY = "tp-cookie-consent";
  var banner = document.querySelector(".cookie-banner");
  function loadOptionalScripts() {
    // Nothing to load yet. Add analytics here if it is ever wanted.
  }
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function store(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  if (banner) {
    if (!stored()) banner.hidden = false;
    if (stored() === "accepted") loadOptionalScripts();
    banner.addEventListener("click", function (e) {
      var choice = e.target.getAttribute("data-cookie-choice");
      if (!choice) return;
      store(choice);
      banner.hidden = true;
      if (choice === "accepted") loadOptionalScripts();
    });
    document.querySelectorAll("[data-cookie-settings]").forEach(function (b) {
      b.addEventListener("click", function () { banner.hidden = false; banner.querySelector("button").focus(); });
    });
  }

  // Gallery filters
  var filters = document.querySelector(".filters");
  if (filters) {
    filters.hidden = false;
    filters.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-filter]");
      if (!btn) return;
      var f = btn.getAttribute("data-filter");
      filters.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      document.querySelectorAll(".gallery__item").forEach(function (item) {
        item.hidden = f !== "all" && item.getAttribute("data-category") !== f;
      });
    });
  }

  // Lightbox for gallery photos
  var box = document.querySelector(".lightbox");
  if (box && box.showModal) {
    var img = box.querySelector("img");
    var cap = box.querySelector("p");
    document.querySelectorAll("[data-lightbox]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        img.src = a.getAttribute("href");
        img.alt = a.querySelector("img").alt;
        cap.textContent = img.alt;
        box.showModal();
      });
    });
    box.addEventListener("click", function (e) { if (e.target === box || e.target.closest(".lightbox__close")) box.close(); });
  }

  // My Bakes: "Read review" pop-ups
  document.querySelectorAll("[data-review-open]").forEach(function (btn) {
    var modal = document.getElementById(btn.getAttribute("data-review-open"));
    if (!modal || !modal.showModal) { btn.hidden = true; return; }
    btn.addEventListener("click", function () { modal.showModal(); });
  });
  document.querySelectorAll(".review-modal").forEach(function (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal || e.target.closest("[data-review-close]")) modal.close();
    });
  });

  // Gentle fade-in as sections scroll into view
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -10% 0px" });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-visible"); });
  }
})();
