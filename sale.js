// Sale line on the Salt Pilgrim page. No cookies, no storage, no requests.
(function () {
  var now = Date.now(), end = Math.min(Date.UTC(2026, 11, 29), new Date(2026, 11, 29).getTime());
  if (now < Date.UTC(2026, 11, 25, 4) || now >= end) return;
  var line = document.getElementById("sale");
  if (line) line.hidden = false;
  var tags = document.querySelectorAll(".store.live .rel");
  for (var i = 0; i < tags.length; i++) tags[i].textContent = "50% OFF >";
  var sub = document.querySelector("#sticky-store .sticky-sub");
  if (sub) sub.textContent = sub.textContent.replace("out now", "50% OFF");
})();
