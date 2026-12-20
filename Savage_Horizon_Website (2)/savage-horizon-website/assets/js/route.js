/* Road routing.
   Uses the public OSRM demo server, which routes over OpenStreetMap data (https://router.project-osrm.org).
   The demo server is for light use. For a busy live site, host your own OSRM or use a routing provider
   (OpenRouteService, Mapbox, GraphHopper) and change OSRM_URL below.
   If the request fails, an estimate is shown instead (straight-line distance x 1.35 at 55 km/h). */
(function (root) {
  var OSRM_URL = "https://router.project-osrm.org/route/v1/driving/";
  var CACHE_KEY = "sh_route_cache_v1";

  function readCache() { try { return JSON.parse(localStorage.getItem(CACHE_KEY) || "{}"); } catch (e) { return {}; } }
  function writeCache(c) { try { localStorage.setItem(CACHE_KEY, JSON.stringify(c)); } catch (e) { /* storage full or blocked */ } }

  function estimate(points) {
    var legs = [], line = [], km = 0, min = 0;
    for (var i = 0; i < points.length - 1; i++) {
      var k = SHEngine.haversine(points[i], points[i + 1]) * 1.35;
      legs.push({ km: k, min: k / 55 * 60 });
      km += k; min += k / 55 * 60;
    }
    points.forEach(function (p) { line.push([p.lat, p.lng]); });
    return { legs: legs, totalKm: km, totalMin: min, line: line, source: "estimate" };
  }

  function get(points) {
    if (points.length < 2) return Promise.resolve({ legs: [], totalKm: 0, totalMin: 0, line: [], source: "none" });
    var coords = points.map(function (p) { return p.lng.toFixed(5) + "," + p.lat.toFixed(5); }).join(";");
    var cache = readCache();
    if (cache[coords]) return Promise.resolve(cache[coords]);
    var url = OSRM_URL + coords + "?overview=full&geometries=geojson&steps=false";
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 12000);
    return fetch(url, ctrl ? { signal: ctrl.signal } : undefined)
      .then(function (r) { clearTimeout(timer); if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (j) {
        if (!j.routes || !j.routes.length) throw new Error("No route");
        var r = j.routes[0];
        var res = {
          legs: r.legs.map(function (l) { return { km: l.distance / 1000, min: l.duration / 60 }; }),
          totalKm: r.distance / 1000, totalMin: r.duration / 60,
          line: r.geometry.coordinates.map(function (c) { return [c[1], c[0]]; }),
          source: "osrm"
        };
        // Real roads in parks and on safari tracks are slower than the main-road figures OSRM returns.
        res.legs.forEach(function (l) { l.min *= 1.15; });
        res.totalMin *= 1.15;
        cache[coords] = res; writeCache(cache);
        return res;
      })
      .catch(function () { clearTimeout(timer); return estimate(points); });
  }

  root.SHRoute = { get: get, estimate: estimate };
})(window);
