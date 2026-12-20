/* Illustrated destination posters, drawn in code with the brand palette.
   To use a real photo instead, add `image: "assets/img/your-photo.jpg"` to a destination in data.js. */
(function (root) {
  var C = { forest: "#0E3B2E", ember: "#E8651A", gold: "#F6B731", sand: "#F5E9D2", clay: "#A8421B", night: "#17201C", abyss: "#071E17", forest2: "#1D5A45", deep: "#6E2A14", olive: "#4A5A2B" };
  var uid = 0;

  function hash(str) { var h = 7; for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0; return Math.abs(h) + 1; }
  function rng(seed) { var s = seed; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }

  function ln(d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function fl(d, c) { return '<path d="' + d + '" fill="' + c + '"/>'; }

  var BODY = {
    giraffe: function (c) {
      return fl("M-15,-33 C-15,-41 -4,-43 6,-41 L13,-43 L26,-71 L31,-69 L19,-40 C21,-34 14,-27 4,-28 C-6,-27 -15,-27 -15,-33 Z", c) + fl("M24,-73 L36,-77 L37,-73 L26,-68 Z", c) +
        ln("M27,-72 L26,-77 M31,-74 L31,-78", c, 1.4) + ln("M-9,-29 L-11,0 M-4,-28 L-5,0 M8,-28 L8,0 M13,-30 L16,0", c, 2.2) + ln("M-15,-37 Q-21,-34 -20,-22", c, 1.2);
    },
    elephant: function (c) {
      return fl("M-26,-26 C-26,-40 -8,-44 8,-42 C20,-44 30,-38 30,-26 C30,-18 24,-14 18,-14 L-16,-14 C-22,-14 -26,-18 -26,-26 Z", c) +
        fl("M18,-42 C30,-48 40,-40 38,-28 C37,-22 33,-18 33,-12 C33,-6 37,-4 38,-1 L33,-1 C28,-6 26,-12 26,-22 Z", c) + fl("M20,-38 C12,-42 10,-26 18,-18 Z", c) +
        ln("M-19,-18 L-19,0 M-9,-16 L-9,0 M13,-16 L13,0 M23,-18 L23,0", c, 7) + ln("M-26,-34 Q-31,-26 -29,-14", c, 1.6);
    },
    zebra: function (c) {
      return fl("M-17,-27 C-17,-35 -4,-36 5,-35 L12,-37 L19,-48 L24,-47 L19,-35 C21,-30 15,-22 5,-22 C-6,-21 -17,-21 -17,-27 Z", c) + fl("M18,-50 L31,-44 L30,-41 L19,-45 Z", c) +
        ln("M-17,-30 Q-22,-26 -21,-16", c, 1.4) + ln("M-12,-23 L-13,0 M-7,-22 L-7,0 M8,-22 L8,0 M13,-24 L15,0", c, 2) + ln("M-10,-34 L-8,-23 M-4,-35 L-2,-22 M2,-35 L4,-22 M8,-35 L9,-23", "#8A6A2A", 1.3);
    }
  };

  function animal(kind, x, y, s, c, flip) {
    return '<g transform="translate(' + x + "," + y + ") scale(" + (flip ? -s : s) + "," + s + ')">' + BODY[kind](c) + "</g>";
  }
  function acacia(x, y, s, c) {
    return '<g transform="translate(' + x + "," + y + ") scale(" + s + ')" fill="' + c + '"><path d="M-2.2,0 L2.2,0 L1.6,-18 L12,-27 L10.6,-28.8 L1.2,-22 L0.6,-30 L-0.9,-30 L-1.3,-21 L-11,-29 L-12.4,-27.4 L-1.9,-17 Z"/><ellipse cx="0" cy="-33" rx="30" ry="5.6"/><ellipse cx="-13" cy="-37" rx="17" ry="4.6"/><ellipse cx="14" cy="-37.5" rx="15" ry="4.4"/></g>';
  }
  function bird(x, y, s, c) { return ln("M" + x + "," + y + " q" + 6 * s + "," + -7 * s + " " + 13 * s + ",0 q" + 7 * s + "," + -7 * s + " " + 13 * s + ",0", c, 1.8); }
  function hills(y, amp, seed, fill, w) {
    var r = rng(seed), pts = [], x, d;
    for (x = -20; x <= (w || 400) + 60; x += 60) pts.push([x, y + (r() - 0.5) * 2 * amp]);
    d = "M" + pts[0][0] + "," + pts[0][1].toFixed(1);
    for (var i = 1; i < pts.length - 1; i++) d += " Q" + pts[i][0] + "," + pts[i][1].toFixed(1) + " " + ((pts[i][0] + pts[i + 1][0]) / 2) + "," + ((pts[i][1] + pts[i + 1][1]) / 2).toFixed(1);
    return fl(d + " L" + pts[pts.length - 1][0] + ",320 L-20,320 Z", fill);
  }

  function sky(id, a, b) {
    return '<linearGradient id="s' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset="0.7" stop-color="' + C.ember + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>' +
      '<radialGradient id="g' + id + '" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFE9A8" stop-opacity="0.85"/><stop offset="1" stop-color="' + C.gold + '" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="d' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8A7A2E"/><stop offset="0.35" stop-color="' + C.forest2 + '"/><stop offset="1" stop-color="' + C.forest + '"/></linearGradient>';
  }
  function sun(id, x, y, r) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r * 3.2 + '" fill="url(#g' + id + ')"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + C.sand + '"/>';
  }
  function ground(id, y) { return '<rect x="-10" y="' + y + '" width="420" height="320" fill="url(#d' + id + ')"/>'; }

  var peaks = {
    kili: function (id) {
      return fl("M20,222 L120,170 L170,120 L200,96 L262,96 L292,122 L340,170 L395,222 Z", C.deep) +
        fl("M236,96 L262,96 L292,122 L340,170 L395,222 L300,222 L270,150 Z", "#B8501F") +
        fl("M200,96 L262,96 L276,114 L252,108 L236,122 L218,108 L196,118 Z", C.sand) + ln("M262,96 L292,122 L340,170", "#FFD27A", 1.6);
    },
    kenya: function () {
      return fl("M10,226 L110,168 L150,120 L178,92 L196,126 L214,100 L232,70 L252,112 L276,140 L330,176 L395,226 Z", C.deep) +
        fl("M232,70 L252,112 L276,140 L330,176 L395,226 L300,226 L262,150 Z", "#B8501F") +
        fl("M178,92 L196,126 L186,118 L176,128 L166,112 Z M232,70 L252,112 L244,106 L234,116 L224,100 Z", C.sand);
    }
  };

  var motifs = {
    savanna: function (d, id, r) {
      var s = sun(id, 110 + r() * 180, 168, 28) + hills(176, 8, d.seed, C.deep) + hills(196, 8, d.seed + 3, C.olive) + ground(id, 214);
      s += acacia(70 + r() * 40, 222, 1.1, C.abyss) + acacia(290 + r() * 60, 226, 0.8, C.abyss);
      (d.animals || []).forEach(function (k, i, arr) { s += animal(k, 110 + i * (170 / Math.max(1, arr.length - 0.5)) + r() * 16, 252 + (i % 2) * 14, 0.62 + (i % 2) * 0.12, C.abyss, i % 2); });
      return s + bird(250, 70, 1, C.night) + bird(282, 52, 0.8, C.night);
    },
    amboseli: function (d, id, r) {
      var s = sun(id, 310, 176, 22) + peaks.kili(id).replace(/<g[^>]*>/g, "") + hills(206, 7, d.seed, C.olive) + ground(id, 224);
      s += acacia(60, 232, 1.0, C.abyss) + animal("elephant", 150, 262, 0.95, C.abyss) + animal("elephant", 232, 270, 0.66, C.abyss, true) + animal("elephant", 322, 258, 0.5, C.abyss, true);
      return s + bird(60, 60, 1, C.night);
    },
    city: function (d, id, r) {
      var s = sun(id, 280, 170, 26) + hills(190, 6, d.seed, C.deep), i, x = 40;
      for (i = 0; i < 9; i++) { var w = 14 + r() * 16, h = 20 + r() * 52; s += '<rect x="' + x + '" y="' + (196 - h) + '" width="' + w + '" height="' + h + '" fill="' + C.night + '" fill-opacity="0.85"/>'; x += w + 4 + r() * 6; }
      s += '<rect x="' + (x - 10) + '" y="104" width="6" height="92" fill="' + C.night + '"/>';
      s += hills(204, 5, d.seed + 5, C.olive) + ground(id, 222) + acacia(310, 236, 1.2, C.abyss) + animal("giraffe", 120, 268, 1.4, C.abyss) + animal("giraffe", 176, 274, 1.0, C.abyss, true);
      return s;
    },
    lake: function (d, id, r) {
      var s = sun(id, 200, 150, 26) + hills(160, 10, d.seed, C.deep) + hills(176, 7, d.seed + 2, C.forest2);
      s += '<rect x="-10" y="182" width="420" height="70" fill="url(#s' + id + ')" fill-opacity="0.9"/>' + '<path d="M170,184 L230,184 L224,252 L176,252 Z" fill="' + C.gold + '" fill-opacity="0.35"/>';
      for (var i = 0; i < 26; i++) { var fx = 40 + r() * 320, fy = 196 + r() * 40; s += '<ellipse cx="' + fx.toFixed(0) + '" cy="' + fy.toFixed(0) + '" rx="3.4" ry="2" fill="#F29B86"/><path d="M' + (fx + 2).toFixed(0) + "," + (fy - 1).toFixed(0) + " q3,-5 5,-7" + '" stroke="#F29B86" stroke-width="1" fill="none"/>'; }
      s += ground(id, 250) + acacia(330, 262, 1.0, C.abyss) + acacia(52, 266, 0.8, C.abyss);
      (d.animals || []).forEach(function (k) { s += animal(k, 190, 290, 0.8, C.abyss); });
      return s + bird(150, 70, 1, C.night);
    },
    peak: function (d, id, r) {
      var s = sun(id, 90, 150, 20) + peaks[d.peak || "kili"](id) + hills(214, 6, d.seed, C.forest2);
      for (var i = 0; i < 30; i++) { var tx = r() * 400, ty = 226 + r() * 34, ts = 0.5 + r() * 0.8; s += '<path d="M' + tx.toFixed(0) + "," + ty.toFixed(0) + " l" + (-6 * ts).toFixed(1) + "," + (14 * ts).toFixed(1) + " l" + (12 * ts).toFixed(1) + ',0 Z" fill="' + C.abyss + '"/>'; }
      return s + '<rect x="-10" y="262" width="420" height="60" fill="' + C.abyss + '"/>' + bird(300, 60, 1, C.night);
    },
    coast: function (d, id, r) {
      var s = sun(id, 200, 176, 32) + '<rect x="-10" y="180" width="420" height="80" fill="#1F6F68"/>' + '<rect x="-10" y="180" width="420" height="30" fill="#2E8B82"/><path d="M150,182 L250,182 L240,260 L160,260 Z" fill="' + C.gold + '" fill-opacity="0.4"/>';
      for (var i = 0; i < 7; i++) s += ln("M" + (20 + i * 56) + "," + (196 + (i % 3) * 18) + " q10,-4 20,0 t20,0", C.sand, 1.2).replace('stroke-linecap="round"', 'stroke-opacity="0.5" stroke-linecap="round"');
      s += '<path d="M-10,250 Q120,236 260,250 T420,244 L420,320 L-10,320 Z" fill="' + C.sand + '"/><path d="M-10,270 Q120,258 260,270 T420,266 L420,320 L-10,320 Z" fill="#E4CFA6"/>';
      s += '<g fill="' + C.abyss + '"><path d="M318,256 C320,226 322,196 330,160 L335,160 C330,196 328,228 326,256 Z"/><path d="M332,160 C346,150 362,152 372,162 C358,156 346,156 332,162 Z M332,160 C322,146 306,144 292,152 C308,150 320,152 332,162 Z M333,159 C340,142 352,134 366,134 C352,140 344,148 334,162 Z M331,160 C324,142 312,134 298,134 C312,140 322,148 331,162 Z"/></g>';
      return s + bird(80, 80, 1, C.night) + bird(116, 62, 0.8, C.night);
    },
    crater: function (d, id, r) {
      var s = sun(id, 200, 130, 24) + fl("M-10,150 L70,130 L120,176 L130,230 L270,230 L280,176 L330,130 L410,150 L410,320 L-10,320 Z", C.deep);
      s += fl("M-10,170 L70,150 L120,196 L130,240 L270,240 L280,196 L330,150 L410,170 L410,320 L-10,320 Z", C.forest2);
      s += '<ellipse cx="200" cy="254" rx="70" ry="10" fill="#1F6F68"/><ellipse cx="200" cy="253" rx="70" ry="10" fill="' + C.gold + '" fill-opacity="0.2"/>';
      s += '<rect x="-10" y="196" width="420" height="22" fill="' + C.sand + '" fill-opacity="0.22"/>' + fl("M-10,270 Q100,252 200,268 T410,262 L410,320 L-10,320 Z", C.abyss);
      s += animal("elephant", 130, 262, 0.4, C.abyss) + animal("zebra", 250, 266, 0.4, C.abyss, true);
      return s + bird(190, 70, 1, C.night);
    },
    forest: function (d, id, r) {
      var s = sun(id, 280, 150, 22) + hills(170, 10, d.seed, C.deep);
      for (var layer = 0; layer < 4; layer++) {
        var y = 190 + layer * 24, col = ["#2F5A3B", "#1D5A45", "#12402F", C.abyss][layer], op = [0.7, 0.85, 1, 1][layer];
        for (var x = -10; x < 420; x += 18 + r() * 10) { var h = 34 + r() * 26; s += '<path d="M' + x.toFixed(0) + "," + y + " l-10," + h.toFixed(0) + " l20,0 Z" + '" fill="' + col + '" fill-opacity="' + op + '"/>'; }
        s += '<rect x="-10" y="' + (y + 28) + '" width="420" height="120" fill="' + col + '" fill-opacity="' + op + '"/><rect x="-10" y="' + (y + 6) + '" width="420" height="20" fill="' + C.sand + '" fill-opacity="0.12"/>';
      }
      return s + ln("M120,160 L120,214", C.sand, 2.2).replace('stroke-linecap="round"', 'stroke-opacity="0.7" stroke-linecap="round"');
    }
  };

  function poster(d, opts) {
    opts = opts || {};
    var id = ++uid, art = d.art || { motif: "savanna", sky: [C.forest, C.gold] };
    var cfg = { seed: hash(d.id), animals: art.animals, peak: art.peak };
    var r = rng(cfg.seed);
    var body = (motifs[art.motif] || motifs.savanna)(cfg, id, r);
    var label = opts.label ? ' role="img" aria-label="' + opts.label + '"' : ' aria-hidden="true"';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"' + label + "><defs>" + sky(id, art.sky[0], art.sky[1]) + '</defs><rect width="400" height="300" fill="url(#s' + id + ')"/>' + body + "</svg>";
  }

  root.SHArt = { poster: poster };
})(window);
