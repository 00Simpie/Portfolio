document.addEventListener("DOMContentLoaded", function () {
  var el = document.getElementById("kaart");
  if (!el) {
    alert("Geen #kaart in de HTML");
    return;
  }
  if (typeof L === "undefined") {
    alert("Leaflet niet geladen");
    return;
  }

  var map = L.map("kaart").setView([51.2912, 4.4918], 13);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap"
  }).addTo(map);

  L.marker([51.2912, 4.4918]).addTo(map)
    .bindPopup("Brasschaat")
    .openPopup();

  setTimeout(function () {
    map.invalidateSize();
  }, 300);
});