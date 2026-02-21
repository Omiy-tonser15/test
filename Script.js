// Initialize map
var map = L.map('map').setView([-6.1630, 39.1970], 12);

// Base map
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// MONUMENTS - RED
var monuments = L.geoJSON(null, {
    pointToLayer: (f, latlng) =>
        L.circleMarker(latlng, {
            radius: 6,
            fillColor: "red",
            color: "red",
            fillOpacity: 0.8
        }),
    onEachFeature: (f, l) =>
        l.bindPopup("<b>Monument:</b> " + f.properties.name)
}).addTo(map);

fetch("data/historic_monument_Zanzibar.geojson")
    .then(r => r.json())
    .then(d => monuments.addData(d));

// MUSEUMS - BLUE
var museums = L.geoJSON(null, {
    pointToLayer: (f, latlng) =>
        L.circleMarker(latlng, {
            radius: 6,
            fillColor: "blue",
            color: "blue",
            fillOpacity: 0.8
        }),
    onEachFeature: (f, l) =>
        l.bindPopup("<b>Museum:</b> " + f.properties.name)
}).addTo(map);

fetch("data/tourism_museum_Zanzibar.geojson")
    .then(r => r.json())
    .then(d => museums.addData(d));

// ROADS - ORANGE
var roads = L.geoJSON(null, {
    style: { color: "orange", weight: 3 }
}).addTo(map);

fetch("data/highway_primary_Zanzibar.geojson")
    .then(r => r.json())
    .then(d => roads.addData(d));

// BOUNDARY - GREEN
var boundary = L.geoJSON(null, {
    style: { color: "green", weight: 2, fillOpacity: 0 }
}).addTo(map);

fetch("data/boundary_administrative_Zanzibar.geojson")
    .then(r => r.json())
    .then(d => boundary.addData(d));

// CHECKBOX CONTROLS
document.getElementById("chkMonuments").onchange = e =>
    e.target.checked ? map.addLayer(monuments) : map.removeLayer(monuments);

document.getElementById("chkMuseums").onchange = e =>
    e.target.checked ? map.addLayer(museums) : map.removeLayer(museums);

document.getElementById("chkRoads").onchange = e =>
    e.target.checked ? map.addLayer(roads) : map.removeLayer(roads);

document.getElementById("chkBoundary").onchange = e =>
    e.target.checked ? map.addLayer(boundary) : map.removeLayer(boundary);


