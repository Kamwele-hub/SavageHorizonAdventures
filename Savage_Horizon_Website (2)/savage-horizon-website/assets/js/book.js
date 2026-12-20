/* Book a trip: pick destinations, nights and hotels; see price, travel time and the road route. */
(function () {
  var E = SHEngine, D = SH, KEY = "sh_trip_v1";
  var $ = function (id) { return document.getElementById(id); };
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  function defaults() { return { start: "nairobi", roundTrip: true, startDate: "", adults: 2, children: 0, rooms: "", residency: "nonresident", stops: [], extras: {}, currency: "USD" }; }
  function mkStop(d, n) { return { id: d.id, nights: clamp(n || d.nights.def, d.nights.min, d.nights.max), hotel: (d.hotels[1] || d.hotels[0]).id }; }

  function load() {
    var s = defaults();
    try { var raw = JSON.parse(localStorage.getItem(KEY) || "null"); if (raw) for (var k in raw) s[k] = raw[k]; } catch (e) { /* ignore */ }
    s.stops = (s.stops || []).filter(function (x) { return E.dest(x.id); });
    var q = new URLSearchParams(location.search);
    if (q.get("dest")) {
      var n = parseInt(q.get("nights"), 10), list = q.get("dest").split(",").map(function (id) { return E.dest(id); }).filter(Boolean);
      if (list.length) s.stops = list.map(function (d) { return mkStop(d, list.length === 1 ? n : 0); });
    }
    if (q.get("adults")) s.adults = clamp(parseInt(q.get("adults"), 10) || 2, 1, 40);
    if (q.get("start") && E.start(q.get("start"))) s.start = q.get("start");
    return s;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }

  var state = load(), route = null, routeLoading = false, routeToken = 0, timer = null, map = null, layer = null;

  /* ---------- Step 1: fields ---------- */
  function fillFields() {
    $("f-start").innerHTML = D.starts.map(function (s) { return '<option value="' + s.id + '">' + s.name + "</option>"; }).join("");
    $("f-res").innerHTML = D.residency.map(function (r) { return '<option value="' + r.id + '">' + r.label + "</option>"; }).join("");
    $("f-start").value = state.start; $("f-res").value = state.residency; $("f-round").checked = !!state.roundTrip;
    $("f-date").value = state.startDate; $("f-adults").value = state.adults; $("f-children").value = state.children; $("f-rooms").value = state.rooms;
    $("f-rooms").placeholder = "Auto: " + E.defaultRooms(+state.adults, +state.children);
  }
  function readFields() {
    state.start = $("f-start").value; state.residency = $("f-res").value; state.roundTrip = $("f-round").checked; state.startDate = $("f-date").value;
    state.adults = clamp(parseInt($("f-adults").value, 10) || 1, 1, 40); state.children = clamp(parseInt($("f-children").value, 10) || 0, 0, 40);
    var r = parseInt($("f-rooms").value, 10); state.rooms = r > 0 ? clamp(r, 1, 40) : "";
    $("f-rooms").placeholder = "Auto: " + E.defaultRooms(state.adults, state.children);
  }

  /* ---------- Step 2: destination picker ---------- */
  function renderPicks() {
    var ids = state.stops.map(function (s) { return s.id; });
    $("picks").innerHTML = D.destinations.map(function (d) {
      var on = ids.indexOf(d.id) >= 0;
      return '<button type="button" class="pick" data-id="' + d.id + '" aria-pressed="' + on + '"><div class="poster">' + SHArt.poster(d) + "</div><span>" + esc(d.name) + "<small>" + (d.country === "KE" ? "Kenya" : "Tanzania") + "</small></span></button>";
    }).join("");
  }
  function togglePick(id) {
    var i = state.stops.map(function (s) { return s.id; }).indexOf(id);
    if (i >= 0) state.stops.splice(i, 1); else state.stops.push(mkStop(E.dest(id)));
    stopsChanged();
  }

  /* ---------- Step 3: stops, nights, hotels ---------- */
  function renderStops(focus) {
    var costs = E.calc(state, route), host = $("stops");
    if (!state.stops.length) { host.innerHTML = '<div class="empty">No destinations yet. Choose one or more places above and they will appear here, where you set the nights and pick a hotel for each.</div>'; return; }
    host.innerHTML = state.stops.map(function (s, i) {
      var d = E.dest(s.id), sc = costs.stopCosts[i], cur = state.currency;
      var hotels = d.hotels.map(function (h) {
        var shown = Math.round(h.rate * (sc.seasonMult || 1));
        return '<label class="hotel"><input type="radio" name="hotel-' + i + '" value="' + h.id + '" data-i="' + i + '"' + (h.id === s.hotel ? " checked" : "") + '><span class="tier">' + esc(h.tier) + "</span><b>" + esc(h.name) + '</b><div class="rate">' + E.money(shown, cur) + ' <span class="small">per room per night</span></div><div class="note">' + esc(h.note) + "</div></label>";
      }).join("");
      var note = d.mountainNote ? '<p class="hint">' + esc(d.mountainNote) + "</p>" : "";
      return '<div class="stop"><div class="stop-head"><span class="stop-n">' + (i + 1) + "</span><h3>" + esc(d.name) + "</h3>" +
        '<button type="button" class="icon-btn" data-act="up" data-i="' + i + '" aria-label="Move ' + esc(d.name) + ' earlier"' + (i === 0 ? " disabled" : "") + ">&uarr;</button>" +
        '<button type="button" class="icon-btn" data-act="down" data-i="' + i + '" aria-label="Move ' + esc(d.name) + ' later"' + (i === state.stops.length - 1 ? " disabled" : "") + ">&darr;</button>" +
        '<button type="button" class="icon-btn" data-act="remove" data-i="' + i + '" aria-label="Remove ' + esc(d.name) + '">&times;</button></div>' +
        '<div class="field"><span class="legend">' + (d.type === "mountain" ? "Trek days" : "Nights") + ' (' + d.nights.min + " to " + d.nights.max + ')</span><div class="stepper"><button type="button" data-act="minus" data-i="' + i + '" aria-label="Fewer nights in ' + esc(d.name) + '">&minus;</button><output aria-live="polite">' + sc.nights + '</output><button type="button" data-act="plus" data-i="' + i + '" aria-label="More nights in ' + esc(d.name) + '">+</button></div></div>' + note +
        '<fieldset style="border:0;padding:0;margin:0"><legend class="legend">' + (d.type === "mountain" ? "Hotel before the climb" : "Where to stay") + '</legend><div class="hotel-opts">' + hotels + "</div></fieldset>" +
        '<p class="hint" style="margin-top:10px">Cost for this stop: <b>' + E.money(sc.hotelCost + sc.feeCost + sc.svcCost + sc.once, cur) + "</b> (accommodation, park fees" + (d.service ? ", mountain crew" : "") + ")." + (sc.seasonMult > 1 ? " Includes the high-season hotel rate." : "") + "</p></div>";
    }).join("");
    if (focus) { var el = host.querySelector('[data-act="' + focus.act + '"][data-i="' + focus.i + '"]'); if (el && !el.disabled) el.focus(); }
  }
  $("stops").addEventListener("click", function (e) {
    var b = e.target.closest("[data-act]"); if (!b) return;
    var i = +b.getAttribute("data-i"), act = b.getAttribute("data-act"), s = state.stops[i], d = E.dest(s.id);
    if (act === "plus") s.nights = clamp(s.nights + 1, d.nights.min, d.nights.max);
    if (act === "minus") s.nights = clamp(s.nights - 1, d.nights.min, d.nights.max);
    if (act === "remove") { state.stops.splice(i, 1); return stopsChanged(); }
    if (act === "up" && i > 0) { state.stops.splice(i - 1, 0, state.stops.splice(i, 1)[0]); return stopsChanged({ act: "up", i: i - 1 }); }
    if (act === "down" && i < state.stops.length - 1) { state.stops.splice(i + 1, 0, state.stops.splice(i, 1)[0]); return stopsChanged({ act: "down", i: i + 1 }); }
    save(); renderStops({ act: act, i: i }); renderSummary();
  });
  $("stops").addEventListener("change", function (e) {
    if (e.target.name && e.target.name.indexOf("hotel-") === 0) { state.stops[+e.target.getAttribute("data-i")].hotel = e.target.value; save(); renderStops(); renderSummary(); var r = $("stops").querySelector('input[name="' + e.target.name + '"]:checked'); if (r) r.focus(); }
  });

  /* ---------- Step 4: extras ---------- */
  function renderExtras() {
    var ids = state.stops.map(function (s) { return s.id; });
    var list = D.extras.filter(function (x) { return !x.only || x.only.some(function (o) { return ids.indexOf(o) >= 0; }); });
    $("extras").innerHTML = list.map(function (x) {
      var price = E.money(x.price, state.currency) + (x.unit === "person" ? " per person" : "");
      return '<div class="extra check"><input type="checkbox" id="x-' + x.id + '" data-x="' + x.id + '"' + (state.extras[x.id] ? " checked" : "") + '><label for="x-' + x.id + '"><b>' + esc(x.name) + "</b> (" + price + ')<br><span class="small muted">' + esc(x.note) + "</span></label></div>";
    }).join("");
  }
  $("extras").addEventListener("change", function (e) { var id = e.target.getAttribute("data-x"); if (id) { state.extras[id] = e.target.checked; save(); renderSummary(); } });

  /* ---------- Map and route ---------- */
  function startPoint() { return E.start(state.start); }
  function points() {
    var pts = [startPoint()].concat(state.stops.map(function (s) { return E.dest(s.id); }));
    if (state.roundTrip && state.stops.length) pts.push(startPoint());
    return pts;
  }
  function initMap() {
    if (typeof L === "undefined") { $("map").innerHTML = '<div class="map-msg">The map could not load. Check your internet connection and refresh. Prices and times still work.</div>'; return; }
    map = L.map("map", { scrollWheelZoom: false }).setView([-1.9, 37.0], 6);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' }).addTo(map);
    layer = L.layerGroup().addTo(map);
  }
  function numIcon(label, cls) { return L.divIcon({ className: "", html: '<div class="num-icon ' + (cls || "") + '">' + label + "</div>", iconSize: [28, 28], iconAnchor: [14, 14] }); }
  function drawMap() {
    if (!map) return;
    layer.clearLayers();
    var st = startPoint(), bounds = [[st.lat, st.lng]];
    L.marker([st.lat, st.lng], { icon: numIcon("S", "start"), title: "Start: " + st.name }).addTo(layer).bindTooltip("Start: " + st.name);
    state.stops.forEach(function (s, i) {
      var d = E.dest(s.id); bounds.push([d.lat, d.lng]);
      L.marker([d.lat, d.lng], { icon: numIcon(i + 1), title: d.name }).addTo(layer).bindTooltip((i + 1) + ". " + d.name + " (" + d.gate + ")");
    });
    if (route && route.line && route.line.length > 1) {
      var pl = L.polyline(route.line, { color: "#E8651A", weight: 4, opacity: 0.95, dashArray: route.source === "estimate" ? "8 8" : null }).addTo(layer);
      bounds = bounds.concat(route.line.filter(function (_, i) { return i % 20 === 0; }));
    }
    if (bounds.length > 1) map.fitBounds(bounds, { padding: [30, 30] }); else map.setView(bounds[0], 8);
    setTimeout(function () { map.invalidateSize(); }, 50);
  }
  function scheduleRoute() {
    clearTimeout(timer);
    if (!state.stops.length) { route = null; routeLoading = false; renderSummary(); drawMap(); return; }
    routeLoading = true; renderSummary();
    var token = ++routeToken;
    timer = setTimeout(function () {
      SHRoute.get(points()).then(function (r) { if (token !== routeToken) return; route = r; routeLoading = false; renderSummary(); drawMap(); });
    }, 350);
  }

  /* ---------- Summary ---------- */
  function renderSummary() {
    var costs = E.calc(state, route), cur = state.currency, m = function (v) { return E.money(v, cur); };
    var has = state.stops.length > 0;
    $("sum-stats").innerHTML =
      '<div class="stat"><b>' + (has ? (routeLoading && !route ? "..." : Math.round(route ? route.totalKm : 0) + " km") : "0 km") + "</b><span>Road distance</span></div>" +
      '<div class="stat"><b>' + (has ? (routeLoading && !route ? "..." : E.fmtDuration(route ? route.totalMin : 0)) : "0 h") + "</b><span>Driving time</span></div>" +
      '<div class="stat"><b>' + costs.totalDays + '</b><span>' + (costs.totalDays === 1 ? "Day" : "Days") + " in total</span></div>";
    var notes = [];
    if (routeLoading) notes.push(["", "Working out the road route..."]);
    if (route && route.source === "estimate" && has) notes.push(["warn", "The live route service did not respond, so distance and time are estimates from straight-line distance. Refresh to try again."]);
    if (has && E.crossesBorder(state)) notes.push(["", "This trip crosses the Kenya and Tanzania border. Allow extra time at the crossing (often one to two hours) and carry valid passports. Visa rules depend on your nationality."]);
    if (route && route.legs) route.legs.forEach(function (l, i) { if (l.min > 420) notes.push(["warn", "Leg " + (i + 1) + " is a long drive of about " + E.fmtDuration(l.min) + ". Consider an extra night on the way or a bush flight."]); });
    if (costs.stopCosts.some(function (s) { return s.seasonMult > 1; })) notes.push(["", "Some of your dates fall in the high season, so hotel rates include a " + Math.round((D.season.highMultiplier - 1) * 100) + "% seasonal increase."]);
    if (has && !state.startDate) notes.push(["", "Add a start date in step 1 so we can apply the right seasonal rates."]);
    $("sum-notes").innerHTML = notes.map(function (n) { return '<p class="notice ' + n[0] + '">' + esc(n[1]) + "</p>"; }).join("");
    $("sum-lines").innerHTML = has ? costs.lines.map(function (l) { return "<div><dt>" + esc(l.label) + "</dt><dd>" + m(l.amount) + "</dd></div>"; }).join("") : '<p class="small">Add a destination to see the price.</p>';
    $("sum-total").innerHTML = has ? '<div class="total"><span>Estimated total</span><b>' + m(costs.total) + '</b></div><p class="small" style="margin:0">About <b>' + m(costs.perPerson) + "</b> per person for " + costs.pax + (costs.pax === 1 ? " traveller" : " travellers") + ". A 30% deposit (" + m(costs.deposit) + ") confirms the booking. Excludes flights, visas, tips and personal spending.</p>" : "";
    var days = has ? E.itinerary(state, route, costs) : [];
    $("sum-days").innerHTML = days.map(function (d) {
      var drive = d.drive ? '<span class="drive' + (d.long ? " long" : "") + '">Drive: ' + E.fmtDuration(d.drive.min) + ", " + Math.round(d.drive.km) + " km</span>" : "";
      return '<li><span class="d">Day ' + d.day + "</span><div><b>" + esc(d.title) + "</b>" + esc(d.note) + "<br>" + drive + "</div></li>";
    }).join("");
    $("sum-days-h").hidden = !days.length;
    Array.prototype.forEach.call(document.querySelectorAll(".seg button"), function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-cur") === cur ? "true" : "false"); });
    $("mt").textContent = has ? m(costs.total) : m(0);
  }

  /* ---------- Changes ---------- */
  function stopsChanged(focus) { save(); renderPicks(); renderStops(focus); renderExtras(); scheduleRoute(); }
  function fieldsChanged(routeAffected) { readFields(); save(); renderStops(); renderExtras(); if (routeAffected) { route = null; scheduleRoute(); } else renderSummary(); }
  ["f-start", "f-round"].forEach(function (id) { $(id).addEventListener("change", function () { fieldsChanged(true); }); });
  ["f-date", "f-adults", "f-children", "f-rooms", "f-res"].forEach(function (id) { $(id).addEventListener("input", function () { fieldsChanged(false); }); $(id).addEventListener("change", function () { fieldsChanged(false); }); });
  $("picks").addEventListener("click", function (e) { var b = e.target.closest(".pick"); if (!b) return; var id = b.getAttribute("data-id"); togglePick(id); var again = $("picks").querySelector('[data-id="' + id + '"]'); if (again) again.focus(); });
  $("optimise").addEventListener("click", function () {
    if (state.stops.length < 2) return;
    var order = E.nearestOrder(startPoint(), state.stops.map(function (s) { return s.id; }));
    state.stops = order.map(function (id) { return state.stops.filter(function (s) { return s.id === id; })[0]; });
    stopsChanged();
  });
  $("reset").addEventListener("click", function () { state = defaults(); route = null; save(); fillFields(); stopsChanged(); $("sent").hidden = true; });
  Array.prototype.forEach.call(document.querySelectorAll(".seg button"), function (b) { b.addEventListener("click", function () { state.currency = b.getAttribute("data-cur"); save(); renderStops(); renderExtras(); renderSummary(); }); });

  /* ---------- Send the request ---------- */
  function buildMessage(name, phone, notes) {
    var costs = E.calc(state, route), st = startPoint(), usd = function (v) { return E.money(v, "USD") + " (" + E.money(v, "KES") + ")"; };
    var L2 = ["Trip request for " + D.company.name, "", "Name: " + name, "Phone: " + (phone || "not given"), "", "Starting from: " + st.name + (state.roundTrip ? " (round trip)" : " (one way)"), "Start date: " + (state.startDate || "flexible"), "Travellers: " + costs.adults + " adults, " + costs.children + " children, " + costs.rooms + " room(s)", "Residency: " + (D.residency.filter(function (r) { return r.id === state.residency; })[0] || {}).label, "", "Itinerary:"];
    costs.stopCosts.forEach(function (s, i) { L2.push((i + 1) + ". " + s.name + ": " + s.nights + " night(s), " + s.hotel.name + " (" + s.hotel.tier + ")"); });
    if (route) L2.push("", "Road distance: " + Math.round(route.totalKm) + " km, driving time about " + E.fmtDuration(route.totalMin) + (route.source === "estimate" ? " (estimate)" : ""));
    L2.push("Total days: " + costs.totalDays, "", "Price breakdown:");
    costs.lines.forEach(function (l) { L2.push("- " + l.label + ": " + usd(l.amount)); });
    L2.push("", "Estimated total: " + usd(costs.total), "Per person: " + usd(costs.perPerson), "", "Notes: " + (notes || "none"));
    return L2.join("\n");
  }
  $("req-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var msg = $("form-msg"); msg.textContent = "";
    if (!state.stops.length) { msg.textContent = "Choose at least one destination in step 2 before sending your request."; $("picks").querySelector("button").focus(); return; }
    var name = $("r-name").value.trim(), email = $("r-email").value.trim(), phone = $("r-phone").value.trim(), notes = $("r-notes").value.trim();
    var text = buildMessage(name + " <" + email + ">", phone, notes);
    try { var all = JSON.parse(localStorage.getItem("sh_requests") || "[]"); all.push({ at: new Date().toISOString(), text: text }); localStorage.setItem("sh_requests", JSON.stringify(all.slice(-20))); } catch (err) { /* ignore */ }
    $("sent").hidden = false;
    $("send-wa").href = "https://wa.me/" + D.company.whatsapp + "?text=" + encodeURIComponent(text);
    $("send-mail").href = "mailto:" + D.company.email + "?subject=" + encodeURIComponent("Trip request from " + name) + "&body=" + encodeURIComponent(text);
    $("sent").setAttribute("data-text", text);
    $("sent").scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
  $("send-copy").addEventListener("click", function () {
    var t = $("sent").getAttribute("data-text") || "", b = $("send-copy");
    function done() { b.textContent = "Copied"; setTimeout(function () { b.textContent = "Copy details"; }, 2000); }
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, done); else done();
  });
  $("send-print").addEventListener("click", function () { window.print(); });

  /* ---------- Start ---------- */
  document.body.classList.add("has-mobile-total");
  fillFields(); initMap(); renderPicks(); renderStops(); renderExtras(); renderSummary();
  if (state.stops.length) scheduleRoute(); else drawMap();
})();
