// contact-kaart.js — Leaflet-kaart op de contactpagina

document.addEventListener("DOMContentLoaded", () => {
  const mapEl = document.getElementById("kaart");
  if (!mapEl || typeof L === "undefined") return;

  // Coördinaten van AP Hogeschool Antwerpen (omgeving campus)
  const lat = 51.2194;
  const lng = 4.4025;

  const map = L.map("kaart").setView([lat, lng], 15);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19
  }).addTo(map);

  const marker = L.marker([lat, lng]).addTo(map);
  marker.bindPopup("<strong>AP Hogeschool Antwerpen</strong><br>Campus in de buurt").openPopup();
});