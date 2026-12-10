/* ==========================================================================
   DELHI PALACE: Christmas & New Year 25% OFF promo, pop-up + section.
   Runs on every page. Active until 2027-01-04T05:00:00Z (midnight 4 Jan,
   Toronto). After that this script does nothing: the new pop-up and section
   are never built, and the old Buy 2 pop-up ([data-dp-pop]) and old Buy 2
   section (#bogo-offer), which stay in the page code, show again.
   The html class dp-xmas-on is set by a tiny inline script in <head> (so the
   old items never flash) and by this file, using the same expiry.
   Loaded with defer, before dp-promo.js, so it can switch the old pop-up
   off before that script finds it.
   ========================================================================== */
(function () {
  "use strict";
  var EXPIRES = Date.parse("2027-01-04T05:00:00Z");
  var LINK = "https://orders.foodme.mobi/dt/delhipalace/brantford/main";
  var IMG_WEBP = "/assets/img/promo-xmas-25-off.webp";
  var IMG_JPG = "/assets/img/promo-xmas-25-off.jpg";
  var ALT = "Christmas and New Year Special at Delhi Palace Brantford: 25% off on selected favourites, only for 10th Dec to 3rd Jan. Butter Chicken, Butter Naan, Veg or Chicken Biryani and Mutter Paneer. Buy all together and get a pop free. Offer valid on the Delhi Palace app and web ordering. 46 Dalhousie St, Brantford. Delivery and pickup only.";

  var root = document.documentElement;
  if (Date.now() >= EXPIRES) { root.classList.remove("dp-xmas-on"); return; }
  root.classList.add("dp-xmas-on");

  function picture(cls) {
    return '<picture><source type="image/webp" srcset="' + IMG_WEBP + '">' +
      '<img class="' + cls + '" src="' + IMG_JPG + '" width="1080" height="1350" decoding="async" alt="' + ALT + '"></picture>';
  }

  /* take the old pop-up out of dp-promo.js's reach while the promo runs */
  var old = document.querySelector("[data-dp-pop]");
  if (old) { old.removeAttribute("data-dp-pop"); old.setAttribute("data-dp-pop-paused", ""); }

  /* ---------- pop-up on every page ---------- */
  function buildPop() {
    var pop = document.createElement("div");
    pop.id = "promoPopHoliday";
    pop.className = "dp-xpop";
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-modal", "true");
    pop.setAttribute("aria-labelledby", "dp-xpop-title");
    pop.setAttribute("aria-hidden", "true");
    pop.hidden = true;
    pop.innerHTML =
      '<div class="dp-xpop__backdrop"></div>' +
      '<div class="dp-xpop__dialog">' +
        '<h2 class="dp-xpop__title" id="dp-xpop-title">Christmas and New Year Special: 25% off on selected favourites at Delhi Palace</h2>' +
        '<button class="dp-xpop__close" type="button" aria-label="Close offer">&times;</button>' +
        '<a class="dp-xpop__imglink" href="' + LINK + '" target="_blank" rel="noopener" aria-label="Order online now">' +
          picture("dp-xpop__img") +
        '</a>' +
      '</div>';
    document.body.appendChild(pop);

    var dialog = pop.querySelector(".dp-xpop__dialog");
    var closeBtn = pop.querySelector(".dp-xpop__close");
    var last = null;

    function open() {
      if (pop.classList.contains("is-open")) return;
      last = document.activeElement;
      pop.hidden = false;
      pop.setAttribute("aria-hidden", "false");
      /* next frame so the fade-in runs */
      window.requestAnimationFrame(function () { pop.classList.add("is-open"); });
      document.body.classList.add("dp-xpop-open");
      try { closeBtn.focus({ preventScroll: true }); } catch (e) { closeBtn.focus(); }
    }
    function close() {
      if (!pop.classList.contains("is-open")) return;
      pop.classList.remove("is-open");
      pop.setAttribute("aria-hidden", "true");
      document.body.classList.remove("dp-xpop-open");
      window.setTimeout(function () { pop.hidden = true; }, 320);
      if (last && typeof last.focus === "function") { try { last.focus({ preventScroll: true }); } catch (e) {} }
    }
    closeBtn.addEventListener("click", close);
    pop.addEventListener("click", function (e) { if (!dialog.contains(e.target)) close(); });
    document.addEventListener("keydown", function (e) {
      if ((e.key === "Escape" || e.key === "Esc") && pop.classList.contains("is-open")) close();
    });
    pop.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") return;
      var items = dialog.querySelectorAll("a[href], button:not([disabled])");
      if (!items.length) return;
      var first = items[0], lastEl = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
    });
    window.setTimeout(open, 800);
  }

  /* ---------- section: right where the old Buy 2 section sits (home + order only) ---------- */
  function buildSection() {
    var anchor = document.getElementById("bogo-offer");
    if (!anchor) return;
    var sec = document.createElement("section");
    sec.id = "holidayOffer";
    sec.className = "section dp-bogo dp-xmas";
    sec.setAttribute("aria-labelledby", "xmas-heading");
    sec.innerHTML =
      '<div class="container"><div class="dp-bogo__grid">' +
        '<div class="dp-bogo__media">' +
          '<a class="dp-bogo__art" href="' + LINK + '" target="_blank" rel="noopener" aria-label="Order the Christmas and New Year 25% off special online">' +
            picture("") +
          '</a>' +
        '</div>' +
        '<div class="dp-bogo__copy">' +
          '<p class="eyebrow">Christmas &amp; New Year Special</p>' +
          '<h2 class="title" id="xmas-heading"><em>25% OFF</em> on Selected Favourites</h2>' +
          '<p class="dp-xmas__dates">Only for 10th Dec to 3rd Jan</p>' +
          '<ul class="dp-xmas__items">' +
            '<li>Butter Chicken</li><li>Butter Naan</li><li>Veg or Chicken Biryani</li><li>Mutter Paneer</li>' +
          '</ul>' +
          '<p class="dp-xmas__free">Buy all together &amp; get a POP FREE!</p>' +
          '<ul class="dp-bogo__facts">' +
            '<li><span class="dp-bogo__ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 18.5h3"/></svg></span>' +
              '<span><b>Delhi Palace app &amp; web ordering</b>Offer valid on app and web orders</span></li>' +
            '<li><span class="dp-bogo__ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg></span>' +
              '<span><b>Delivery and Pickup only!</b></span></li>' +
            '<li><span class="dp-bogo__ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.4"/></svg></span>' +
              '<span><b>46 Dalhousie St, Brantford</b></span></li>' +
          '</ul>' +
          '<div class="btn-row"><a class="btn btn-gold" href="' + LINK + '" target="_blank" rel="noopener">Order Now</a></div>' +
        '</div>' +
      '</div></div>';
    anchor.parentNode.insertBefore(sec, anchor);
  }

  function init() { buildSection(); buildPop(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
