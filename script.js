// =======================
// MAP
// =======================
var map = L.map('map').setView([-7.8, 110.36], 10);

// =======================
// BASEMAP
// =======================
var terrain = L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png');
var satelit = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png');
var hybrid = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png');

terrain.addTo(map);

// =======================
// POPUP + HOVER
// =======================
function highlight(e) {
    e.target.setStyle({
        color: "yellow"
    });
}

function reset(e) {
    admin.resetStyle(e.target);
}

function onEach(feature, layer) {
    let isi = "";

    for (let key in feature.properties) {
        isi += "<b>" + key + "</b>: " + feature.properties[key] + "<br>";
    }

    layer.bindPopup(isi);

    layer.on({
        mouseover: highlight,
        mouseout: reset
    });
}

// =======================
// LOAD DATA
// =======================

// ADMINISTRASI
fetch('data/administrasi_diy.geojson')
.then(res => res.json())
.then(data => {
    window.admin = L.geoJSON(data, {
        style: {
            color: "black",
            fillColor: "lightblue",
            fillOpacity: 0.5
        },
        onEachFeature: onEach
    }).addTo(map);
});

// JALAN
fetch('data/jalan_diy.geojson')
.then(res => res.json())
.then(data => {
    window.jalan = L.geoJSON(data, {
        style: {color: "red"},
        onEachFeature: onEach
    }).addTo(map);
});

// SUNGAI
fetch('data/sungai_diy.geojson')
.then(res => res.json())
.then(data => {
    window.sungai = L.geoJSON(data, {
        style: {color: "blue"},
        onEachFeature: onEach
    }).addTo(map);
});

// TITIK
var iconKab = L.icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
    iconSize: [30,30]
});

fetch('data/titik_kabupaten_diy.geojson')
.then(res => res.json())
.then(data => {
    window.titik = L.geoJSON(data, {
        pointToLayer: function(feature, latlng){
            return L.marker(latlng, {icon: iconKab});
        },
        onEachFeature: onEach
    }).addTo(map);
});

// =======================
// LAYER CONTROL
// =======================
setTimeout(function(){

    var baseMaps = {
        "Terrain": terrain,
        "Satelit": satelit,
        "Hybrid": hybrid
    };

    var overlayMaps = {
        "Administrasi": admin,
        "Jalan": jalan,
        "Sungai": sungai,
        "Titik Kabupaten": titik
    };

    L.control.layers(baseMaps, overlayMaps).addTo(map);

}, 2000);

// =======================
// LEGEND (ADMIN HITAM)
// =======================
var legend = L.control({position: 'bottomright'});

legend.onAdd = function () {
    var div = L.DomUtil.create('div', 'legend');
    div.innerHTML = `
        <b>Legenda</b><br>
        ⚫ Administrasi<br>
        🔴 Jalan<br>
        🔵 Sungai<br>
        📍 Titik Kabupaten
    `;
    return div;
};

legend.addTo(map);

// =======================
// EASY PRINT
// =======================
L.easyPrint({
    title: 'Print Map'
}).addTo(map);