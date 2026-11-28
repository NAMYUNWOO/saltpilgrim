// Meta Pixel for the Salt Pilgrim and The Water Returned pages (2026-11-28) — lets Meta ads optimise for people who tap a store button,
// not just for people who tap the ad.
// Loads only for visitors who arrive from a Meta ad (utm_source ig/fb/meta + utm_medium paid — the ad's URL parameters).
// Everyone else gets no Meta requests, same as before.
// Events: PageView on load · InitiateCheckout when an App Store / Google Play button is tapped (content_category = store).
(function () {
  var ID = "1174697928399562";   // Meta dataset "Salt Pilgrim site" (business ArcMagic)
  if (!ID) return;
  var q = new URLSearchParams(location.search);
  var src = (q.get("utm_source") || "").toLowerCase(), med = (q.get("utm_medium") || "").toLowerCase();
  // fbclid alone is not enough: Instagram adds it to bio and post links too.
  var fromAd = /^(ig|fb|meta|instagram|facebook)$/.test(src) && /paid|cpc|ppc|^ads?$/.test(med);
  if (!fromAd) return;

  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
    t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
  }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  fbq("init", ID);
  fbq("track", "PageView");

  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var h = a.href, store = "", game = "SALT PILGRIM";
    if (/apps\.apple\.com\/.*id6819187251/.test(h)) store = "app_store";
    else if (/play\.google\.com\/store\/apps\/details\?id=com\.arcmagic\.saltpilgrim(&|$)/.test(h)) store = "google_play";
    else if (/apps\.apple\.com\/.*id6819164973/.test(h)) { store = "app_store"; game = "The Water Returned"; }
    else if (/play\.google\.com\/store\/apps\/details\?id=com\.arcmagic\.saltpilgrim\.water(&|$)/.test(h)) { store = "google_play"; game = "The Water Returned"; }
    if (store) fbq("track", "InitiateCheckout", { content_name: game, content_category: store });
  }, true);
})();
