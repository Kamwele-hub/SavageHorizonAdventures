/* Experiences page. */
(function () {
  var host = document.getElementById("exp-grid");
  host.innerHTML = SH.experiences.map(function (x, i) {
    var links = x.dests.map(function (id) { var d = SHEngine.dest(id); return '<li><a href="book.html?dest=' + id + '">' + d.name + "</a></li>"; }).join("");
    var body = "<h3>" + x.title + "</h3><p>" + x.text + "</p><p class=\"small\"><b>Popular places</b></p><ul>" + links + "</ul>";
    if (i === 0) return '<article class="exp big"><div>' + body + '</div><div class="poster">' + SHArt.poster(SHEngine.dest("masai-mara")) + "</div></article>";
    return '<article class="exp">' + body + "</article>";
  }).join("");
})();
