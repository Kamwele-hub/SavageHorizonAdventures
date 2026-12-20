/* Destinations page: filters and detail dialog. */
(function () {
  var D = SH, E = SHEngine;
  var grid = document.getElementById("dgrid"), dlg = document.getElementById("dlg");
  var f = { type: "all", country: "all" };
  var typeLabel = { safari: "Safari", mountain: "Mountain trek", lake: "Lakes and wildlife", coast: "Beach" };

  function card(d) {
    var cheapest = Math.min.apply(null, d.hotels.map(function (h) { return h.rate; }));
    return '<button type="button" class="dcard" data-id="' + d.id + '"><div class="poster">' + (d.image ? '<img src="' + d.image + '" alt="" loading="lazy">' : SHArt.poster(d)) + "</div><h3>" + d.name + '</h3><p class="meta">' + (d.country === "KE" ? "Kenya" : "Tanzania") + ", " + typeLabel[d.type].toLowerCase() + "</p><p>" + d.blurb + '</p><p class="meta">Hotels from ' + E.money(cheapest, "USD") + " per room per night</p></button>";
  }
  function render() {
    var list = D.destinations.filter(function (d) { return (f.type === "all" || d.type === f.type) && (f.country === "all" || d.country === f.country); });
    grid.innerHTML = list.length ? list.map(card).join("") : '<p class="empty">No destinations match those filters.</p>';
    document.getElementById("count").textContent = list.length + (list.length === 1 ? " destination" : " destinations");
  }
  function chips(groupId, key) {
    var g = document.getElementById(groupId);
    g.addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      f[key] = b.getAttribute("data-v");
      Array.prototype.forEach.call(g.querySelectorAll(".chip"), function (c) { c.setAttribute("aria-pressed", c === b ? "true" : "false"); });
      render();
    });
  }
  chips("f-type", "type"); chips("f-country", "country");

  function open(id) {
    var d = E.dest(id); if (!d) return;
    var fee = d.fee.nonresident ? "Park fee, per adult per day (sample rates): " + E.money(d.fee.nonresident, "USD") + " non-resident, " + E.money(d.fee.resident, "USD") + " resident, " + E.money(d.fee.citizen, "USD") + " citizen. Children pay half." : "No park fee.";
    dlg.innerHTML = '<div class="dlg-top">' + (d.image ? '<img src="' + d.image + '" alt="">' : SHArt.poster(d)) + '<button class="dlg-close" type="button" aria-label="Close">&times;</button></div>' +
      '<div class="dlg-body"><h2>' + d.full + "</h2><div><p>" + d.blurb + "</p><h3>What you can do</h3><ul>" + d.highlights.map(function (h) { return "<li>" + h + "</li>"; }).join("") + "</ul><h3>Where you could stay</h3><ul>" +
      d.hotels.map(function (h) { return "<li><b>" + h.name + "</b>, " + h.tier.toLowerCase() + ", " + E.money(h.rate, "USD") + " per room per night. " + h.note + ".</li>"; }).join("") + "</ul></div>" +
      '<dl class="facts"><dt>When to go</dt><dd>' + d.bestTime + "</dd><dt>How long to stay</dt><dd>" + d.nights.min + " to " + d.nights.max + " nights. Most guests choose " + d.nights.def + ".</dd><dt>Entry point</dt><dd>" + d.gate + "</dd><dt>Fees</dt><dd>" + fee + "</dd></dl>" +
      '<div class="dlg-actions"><a class="btn btn-forest" href="book.html?dest=' + d.id + '">Plan a trip here</a><button class="btn btn-line" type="button" data-close>Keep browsing</button></div></div>';
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    history.replaceState(null, "", "#" + d.id);
  }
  grid.addEventListener("click", function (e) { var c = e.target.closest(".dcard"); if (c) open(c.getAttribute("data-id")); });
  dlg.addEventListener("click", function (e) {
    if (e.target === dlg || e.target.closest(".dlg-close") || e.target.hasAttribute("data-close")) { dlg.close ? dlg.close() : dlg.removeAttribute("open"); }
  });
  dlg.addEventListener("close", function () { history.replaceState(null, "", location.pathname); });
  render();
  if (location.hash.length > 1) open(location.hash.slice(1));
})();
