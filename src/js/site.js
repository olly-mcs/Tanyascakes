// Tanya's Patisserie: small progressive enhancements. Everything works without JavaScript.
(function () {
  // Client preview: switch every link on the home page off (site.clientPreview)
  if (document.body.classList.contains("preview-lock")) {
    document.querySelectorAll("a[href]").forEach(function (a) {
      if (a.classList.contains("skip-link")) return;
      a.removeAttribute("href");
      a.setAttribute("aria-disabled", "true");
    });
    document.addEventListener("click", function (e) { if (e.target.closest("a")) e.preventDefault(); }, true);
  }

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

  // Header on scroll: slide the full header away, then bring it back as a centred pill.
  var header = document.querySelector(".site-header");
  if (header) {
    var pill = false, busy = false, timer;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function setPill(on) {
      if (on === pill || busy) return;
      pill = on; busy = true;
      if (on) header.style.setProperty("--header-h", header.offsetHeight + "px");
      header.classList.add("is-hidden");
      clearTimeout(timer);
      timer = setTimeout(function () {
        header.classList.toggle("is-pill", on);
        header.classList.remove("is-hidden");
        busy = false;
        onScroll(); // catch up if the visitor kept scrolling meanwhile
      }, reduce ? 0 : 320);
    }
    function onScroll() {
      var y = window.scrollY;
      if (!pill && y > 160) setPill(true);
      else if (pill && y < 40) setPill(false);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Animated scales: a tap weighs on touch screens (hover does it with a mouse)
  document.querySelectorAll(".illo-scales").forEach(function (el) {
    el.addEventListener("click", function () { el.classList.toggle("is-weighing"); });
  });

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

// Card slider (home "Sweet things"): arrows, mouse drag, and the right-hand fade turned off at the end.
document.querySelectorAll("[data-slider]").forEach((slider) => {
  const track = slider.querySelector("[data-slider-track]");
  const prev = slider.querySelector("[data-slider-prev]");
  const next = slider.querySelector("[data-slider-next]");
  const step = () => {
    const item = track.querySelector(".slider__item");
    return item ? item.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0) : 300;
  };
  const update = () => {
    const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    slider.classList.toggle("is-end", end);
    if (prev) prev.disabled = track.scrollLeft <= 4;
    if (next) next.disabled = end;
  };
  prev && prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
  next && next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
  track.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();

  // Drag with a mouse (touch screens scroll natively)
  let startX = 0, startScroll = 0, moved = false, down = false;
  track.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    down = true; moved = false; startX = e.clientX; startScroll = track.scrollLeft;
  });
  window.addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (!moved && Math.abs(dx) > 5) { moved = true; track.classList.add("is-dragging"); }
    if (moved) track.scrollLeft = startScroll - dx;
  });
  window.addEventListener("pointerup", () => {
    if (!down) return;
    down = false;
    if (moved) {
      track.classList.remove("is-dragging");
      // settle on the nearest card
      const s = step();
      track.scrollTo({ left: Math.round(track.scrollLeft / s) * s, behavior: "smooth" });
      // swallow the click that follows a drag
      track.addEventListener("click", (ev) => ev.preventDefault(), { capture: true, once: true });
    }
  });
});
