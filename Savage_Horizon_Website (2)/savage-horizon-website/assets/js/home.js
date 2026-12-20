/* Home page: destination rail and the quick trip finder. */
(function () {
  var featured = ["masai-mara", "amboseli", "kilimanjaro", "mount-kenya", "tsavo-east", "samburu", "nairobi-np", "diani-beach", "serengeti", "lake-nakuru"];
  var typeLabel = { safari: "Safari", mountain: "Mountain trek", lake: "Lakes and wildlife", coast: "Beach" };
  var rail = document.getElementById("rail");
  rail.innerHTML = featured.map(function (id) {
    var d = SHEngine.dest(id);
    return '<a class="dcard" href="destinations.html#' + d.id + '"><div class="poster">' + SHArt.poster(d) + "</div><h3>" + d.name + '</h3><p class="meta">' + (d.country === "KE" ? "Kenya" : "Tanzania") + ", " + typeLabel[d.type].toLowerCase() + "</p></a>";
  }).join("");

  var sel = document.getElementById("fd-dest");
  sel.innerHTML = SH.destinations.map(function (d) { return '<option value="' + d.id + '">' + d.name + "</option>"; }).join("");
  document.getElementById("fd-nights").innerHTML = [1, 2, 3, 4, 5, 6, 7].map(function (n) { return '<option value="' + n + '"' + (n === 3 ? " selected" : "") + ">" + n + (n === 1 ? " night" : " nights") + "</option>"; }).join("");
  document.getElementById("fd-adults").innerHTML = [1, 2, 3, 4, 5, 6, 8, 10].map(function (n) { return '<option value="' + n + '"' + (n === 2 ? " selected" : "") + ">" + n + (n === 1 ? " adult" : " adults") + "</option>"; }).join("");
  document.getElementById("finder").addEventListener("submit", function (e) {
    e.preventDefault();
    location.href = "book.html?dest=" + encodeURIComponent(sel.value) + "&nights=" + document.getElementById("fd-nights").value + "&adults=" + document.getElementById("fd-adults").value;
  });
})();
