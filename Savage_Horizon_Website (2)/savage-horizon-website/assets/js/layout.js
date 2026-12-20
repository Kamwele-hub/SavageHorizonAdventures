/* Builds the top bar, sliding sidebar menu and footer on every page, so they are edited in one place. */
(function () {
  var C = SH.company;
  var page = document.body.getAttribute("data-page") || "";
  var icons = {
    home: '<path d="M3 11.5 12 4l9 7.5M5.5 10v10h13V10"/>',
    pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.800 12 21 12 21Z"/><circle cx="12" cy="9.500" r="2.500"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.500 8.500-2 5-5 2 2-5Z"/>',
    ticket: '<path d="M3 9a2 2 0 0 0 0 6v3h18v-3a2 2 0 0 1 0-6V6H3Z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.500 7 8.500 6.500L20.500 7"/>'
  };
  function icon(n) { return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round">' + icons[n] + "</svg>"; }

  var links = [
    { id: "home", href: "index.html", label: "Home", ico: "home" },
    { id: "destinations", href: "destinations.html", label: "Destinations", ico: "pin" },
    { id: "experiences", href: "experiences.html", label: "Experiences", ico: "compass" },
    { id: "book", href: "book.html", label: "Book a trip", ico: "ticket" },
    { id: "about", href: "about.html", label: "About us", ico: "info" },
    { id: "contact", href: "contact.html", label: "Contact and FAQ", ico: "mail" }
  ];

  var nav = links.map(function (l) {
    return '<li><a href="' + l.href + '"' + (l.id === page ? ' aria-current="page"' : "") + ">" + icon(l.ico) + "<span>" + l.label + "</span></a></li>";
  }).join("");

  var drawer =
    '<aside id="drawer" class="drawer" aria-label="Site menu" tabindex="-1">' +
    '<div class="drawer-head"><a class="drawer-brand" href="index.html"><img src="assets/img/logo.svg" width="64" height="64" alt=""><span>' + C.short + "<small>Adventures Limited</small></span></a>" +
    '<button class="drawer-close" type="button" aria-label="Close menu"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>' +
    '<nav aria-label="Main"><ul class="drawer-nav">' + nav + "</ul></nav>" +
    '<div class="drawer-foot"><p class="drawer-tag">' + C.tagline + "</p>" +
    '<p><a href="tel:' + C.phone.replace(/\s/g, "") + '">' + C.phone + '</a><br><a href="mailto:' + C.email + '">' + C.email + "</a></p></div></aside>";

  var header =
    '<header class="topbar"><button class="menu-btn" type="button" aria-expanded="false" aria-controls="drawer">' +
    '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg><span>Menu</span></button>' +
    '<a class="brand" href="index.html"><img src="assets/img/logo.svg" width="44" height="44" alt=""><span class="brand-name">' + C.short + "</span></a>" +
    '<nav class="top-links" aria-label="Quick links"><a href="index.html"' + (page === "home" ? ' aria-current="page"' : "") + '>Home</a></nav>' +
    '<a class="btn btn-gold btn-sm" href="book.html">Book a trip</a></header>';

  var footer =
    '<footer class="footer"><div class="wrap footer-grid">' +
    '<div class="footer-brand"><img src="assets/img/logo.svg" width="96" height="96" alt="' + C.name + ' logo"><p class="footer-tag">' + C.tagline + "</p>" +
    "<p>Tours, safaris and treks across Kenya and northern Tanzania, for every kind of traveller.</p></div>" +
    '<div><h2 class="footer-h">Explore</h2><ul class="footer-list"><li><a href="destinations.html">Destinations</a></li><li><a href="experiences.html">Experiences</a></li><li><a href="book.html">Book a trip</a></li><li><a href="about.html">About us</a></li><li><a href="contact.html">Contact and FAQ</a></li></ul></div>' +
    '<div><h2 class="footer-h">Talk to us</h2><ul class="footer-list"><li><a href="tel:' + C.phone.replace(/\s/g, "") + '">' + C.phone + '</a></li><li><a href="mailto:' + C.email + '">' + C.email + "</a></li><li>" + C.address + "</li><li>" + C.hours + "</li></ul></div>" +
    '</div><div class="wrap footer-base"><p>&copy; ' + new Date().getFullYear() + " " + C.name + ". Prices shown on this site are indicative until confirmed in a written quote.</p>" + (C.licence ? "<p>Licensed tour operator, licence no. " + C.licence + ".</p>" : "") + "</div></footer>";

  document.getElementById("drawer-mount").innerHTML = drawer + '<div class="scrim" hidden></div>';
  document.getElementById("header-mount").innerHTML = header;
  document.getElementById("footer-mount").innerHTML = footer;

  var btn = document.querySelector(".menu-btn"), dr = document.getElementById("drawer"), scrim = document.querySelector(".scrim"), closeBtn = document.querySelector(".drawer-close");
  function setOpen(open) {
    document.body.classList.toggle("drawer-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    scrim.hidden = !open;
    if (open) { dr.focus({ preventScroll: true }); } else if (document.activeElement && dr.contains(document.activeElement)) { btn.focus(); }
  }
  btn.addEventListener("click", function () { setOpen(!document.body.classList.contains("drawer-open")); });
  closeBtn.addEventListener("click", function () { setOpen(false); });
  scrim.addEventListener("click", function () { setOpen(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && document.body.classList.contains("drawer-open")) setOpen(false); });
  dr.addEventListener("click", function (e) { var a = e.target.closest("a"); if (a && window.innerWidth < 1100) setOpen(false); });
})();
