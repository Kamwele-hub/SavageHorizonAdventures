/* Cost engine and itinerary builder. No DOM access, so it can be tested in Node. */
(function (root) {
  var D = typeof SH !== "undefined" ? SH : require("./data.js");

  function byId(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function dest(id) { return byId(D.destinations, id); }
  function start(id) { return byId(D.starts, id); }
  function round2(n) { return Math.round(n * 100) / 100; }

  function seasonMultiplier(dateStr, dayOffset) {
    if (!dateStr) return 1;
    var d = new Date(dateStr + "T12:00:00");
    if (isNaN(d)) return 1;
    d.setDate(d.getDate() + (dayOffset || 0));
    return D.season.highMonths.indexOf(d.getMonth()) >= 0 ? D.season.highMultiplier : 1;
  }

  function defaultRooms(adults, children) { return Math.max(1, Math.ceil((adults + children) / 2)); }

  /* route = { legs:[{km, min}], totalKm, totalMin } for start -> stops (-> start). */
  function calc(state, route) {
    var adults = Math.max(1, +state.adults || 1), children = Math.max(0, +state.children || 0);
    var pax = adults + children;
    var rooms = state.rooms ? Math.max(1, +state.rooms) : defaultRooms(adults, children);
    var res = state.residency || "nonresident";
    var lines = [], stopCosts = [];
    var nightsSoFar = 0, hotelsTotal = 0, feesTotal = 0, servicesTotal = 0, onceTotal = 0;
    var vehicles = Math.ceil(pax / D.transport.seats);

    (state.stops || []).forEach(function (s) {
      var d = dest(s.id); if (!d) return;
      var nights = Math.max(d.nights.min, Math.min(d.nights.max, +s.nights || d.nights.def));
      var hotel = byId(d.hotels, s.hotel) || d.hotels[1] || d.hotels[0];
      var hotelNights = d.hotelNights != null ? d.hotelNights : nights;
      var mult = seasonMultiplier(state.startDate, nightsSoFar);
      var hotelCost = hotel.rate * rooms * hotelNights * mult;
      var feeUnit = (d.fee[res] != null ? d.fee[res] : d.fee.nonresident);
      var feeCost = (adults * feeUnit + children * feeUnit * 0.5) * nights;
      var svcCost = (adults + children * 0.5) * (d.service || 0) * nights;
      var once = d.oncePerVehicle ? d.oncePerVehicle * vehicles : 0;
      hotelsTotal += hotelCost; feesTotal += feeCost; servicesTotal += svcCost; onceTotal += once;
      stopCosts.push({ id: d.id, name: d.name, nights: nights, hotel: hotel, hotelNights: hotelNights, hotelCost: round2(hotelCost), feeCost: round2(feeCost), svcCost: round2(svcCost), once: once, seasonMult: mult });
      nightsSoFar += nights;
    });

    var totalNights = nightsSoFar;
    var totalDays = totalNights ? totalNights + 1 : 0;
    var km = route ? route.totalKm : 0;
    var transport = totalDays ? vehicles * (km * D.transport.perKm + totalDays * D.transport.perDay) : 0;

    var extrasTotal = 0, extraLines = [];
    var ids = (state.stops || []).map(function (s) { return s.id; });
    D.extras.forEach(function (e) {
      if (!state.extras || !state.extras[e.id]) return;
      if (e.only && !e.only.some(function (x) { return ids.indexOf(x) >= 0; })) return;
      var amt = e.unit === "person" ? e.price * pax : e.price;
      extrasTotal += amt; extraLines.push({ id: e.id, name: e.name, amount: round2(amt) });
    });

    if (hotelsTotal) lines.push({ label: "Accommodation (" + rooms + (rooms === 1 ? " room" : " rooms") + ")", amount: round2(hotelsTotal) });
    if (feesTotal) lines.push({ label: "Park and conservation fees", amount: round2(feesTotal) });
    if (servicesTotal) lines.push({ label: "Mountain crew, huts and meals", amount: round2(servicesTotal) });
    if (onceTotal) lines.push({ label: "Crater descent fee", amount: round2(onceTotal) });
    if (transport) lines.push({ label: "Vehicle and driver-guide (" + vehicles + (vehicles === 1 ? " vehicle" : " vehicles") + ")", amount: round2(transport) });
    extraLines.forEach(function (x) { lines.push({ label: x.name, amount: x.amount }); });

    var total = lines.reduce(function (a, l) { return a + l.amount; }, 0);
    return {
      pax: pax, adults: adults, children: children, rooms: rooms, vehicles: vehicles,
      totalNights: totalNights, totalDays: totalDays, stopCosts: stopCosts, lines: lines,
      total: round2(total), perPerson: pax ? round2(total / pax) : 0, deposit: round2(total * 0.3)
    };
  }

  /* Day-by-day outline. route.legs[i] is the drive into stop i (and the last leg is the return). */
  function itinerary(state, route, costs) {
    var days = [], day = 1, stops = costs.stopCosts, st = start(state.start) || D.starts[0];
    var legs = (route && route.legs) || [];
    stops.forEach(function (sc, i) {
      var d = dest(sc.id), leg = legs[i];
      var from = i === 0 ? st.name : stops[i - 1].name;
      days.push({ day: day, title: from + " to " + sc.name, drive: leg || null, note: d.type === "mountain" ? "Drive to the base, check in and brief with your guide." : "Drive, check in, and an evening game drive or walk where possible.", long: !!(leg && leg.min > 420) });
      for (var n = 1; n < sc.nights; n++) {
        var t = d.type === "mountain" ? "Trek day " + n : d.type === "coast" ? "Beach day" : "Full day at " + sc.name;
        days.push({ day: day + n, title: t, drive: null, note: d.type === "mountain" ? "Walk with your guide and crew, sleeping in huts or camp." : d.type === "coast" ? "Free time, reef trips and swimming." : "Morning and afternoon game drives with a picnic or lodge lunch.", long: false });
      }
      day += sc.nights;
      if (i === stops.length - 1 && !state.roundTrip) days.push({ day: day, title: "Trip ends in " + sc.name, drive: null, note: "Breakfast, then transfer to your onward travel.", long: false });
    });
    if (stops.length && state.roundTrip) {
      var back = legs[stops.length];
      days.push({ day: day, title: stops[stops.length - 1].name + " to " + st.name, drive: back || null, note: "Return drive with a lunch stop. Arrive in " + st.name + " in the evening.", long: !!(back && back.min > 420) });
    }
    return days;
  }

  function haversine(a, b) {
    var R = 6371, toR = Math.PI / 180;
    var dLat = (b.lat - a.lat) * toR, dLng = (b.lng - a.lng) * toR;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * toR) * Math.cos(b.lat * toR) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  function nearestOrder(startPoint, ids) {
    var left = ids.slice(), cur = startPoint, out = [];
    while (left.length) {
      var bi = 0, bd = Infinity;
      left.forEach(function (id, i) { var d = haversine(cur, dest(id)); if (d < bd) { bd = d; bi = i; } });
      cur = dest(left[bi]); out.push(left[bi]); left.splice(bi, 1);
    }
    return out;
  }

  function crossesBorder(state) {
    var st = start(state.start), c = st ? st.country : "KE", crosses = false;
    (state.stops || []).forEach(function (s) { var d = dest(s.id); if (d && d.country !== c) crosses = true; c = d ? d.country : c; });
    var first = state.stops && state.stops[0] && dest(state.stops[0].id);
    return crosses || (first && st && first.country !== st.country);
  }

  function fmtDuration(min) {
    if (!isFinite(min)) return "";
    var h = Math.floor(min / 60), m = Math.round(min % 60);
    if (m === 60) { h += 1; m = 0; }
    return h ? h + " h" + (m ? " " + m + " min" : "") : m + " min";
  }

  function money(usd, cur) {
    if (cur === "KES") return "KES " + Math.round(usd * D.currency.kesPerUsd).toLocaleString("en-US");
    return "$" + Math.round(usd).toLocaleString("en-US");
  }

  var api = { dest: dest, start: start, calc: calc, itinerary: itinerary, haversine: haversine, nearestOrder: nearestOrder, crossesBorder: crossesBorder, defaultRooms: defaultRooms, fmtDuration: fmtDuration, money: money, seasonMultiplier: seasonMultiplier };
  root.SHEngine = api;
  if (typeof module !== "undefined") module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
