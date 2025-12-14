"use strict";

// Define the bounds for the image overlay
var bounds = [[0, 0], [1000, 1000]];

// Initialize the map
var map = L.map('map', {
    crs: L.CRS.Simple,
    maxBounds: bounds,
    maxBoundsViscosity: 1.0,
    maxZoom: 2
});

// Add the image overlay
var image = L.imageOverlay('Assets/Vylheia_Cities.png', bounds).addTo(map);

// Fit the map to the bounds
map.fitBounds(bounds);

var minZoom = map.getBoundsZoom(bounds);
map.setMinZoom(minZoom - 0.8);

// first marker
var sol = L.latLng([488, 303]);
L.marker(sol).addTo(map);

// second marker
var marker2 = L.latLng([560, 936]);
L.marker(marker2).addTo(map);

