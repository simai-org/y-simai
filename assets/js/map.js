// Map of the members' institutions on the People page.
// Data: the JSON in <script id="map-data">, built from _data/institutions.yml
// and _data/members.yml. Library: Leaflet (assets/vendor/leaflet), map tiles
// from OpenStreetMap.
(function () {
  var box = document.getElementById("people-map");
  var dataNode = document.getElementById("map-data");
  if (!box || !dataNode || typeof L === "undefined") return;

  var all = JSON.parse(dataNode.textContent);
  var places = all.filter(function (p) { return p.members.length > 0; });
  if (places.length === 0) { box.hidden = true; return; }
  var markers = {};

  var map = L.map(box, { scrollWheelZoom: false });
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  var bounds = [];
  places.forEach(function (p) {
    var ll = [p.lat, p.lon];
    var idx = all.indexOf(p);
    bounds.push(ll);
    var marker = L.circleMarker(ll, {
      radius: 7 + 2 * p.members.length,
      color: "#002e54",
      weight: 2,
      fillColor: "#005380",
      fillOpacity: 0.75
    }).addTo(map);
    marker.bindTooltip(esc(p.name) + " (" + p.members.length + ")");
    markers[idx] = marker;
    marker.bindPopup(
      "<strong>" + esc(p.name) + "</strong><br><span class=\"muted\">" + esc(p.city) + "</span>" +
      "<ul class=\"map-list\">" + p.members.map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("") + "</ul>"
    );
  });
  map.fitBounds(bounds, { padding: [30, 30], maxZoom: 8 });

  // The list next to the map opens the popup of the chosen institution.
  document.querySelectorAll(".map-legend button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var m = markers[btn.getAttribute("data-place")];
      if (m) m.openPopup();
    });
  });
})();
