// ==========================================================
// customMap.js — PROFESSIONAL INTERACTIVE MAP (v3.6)
// Terintegrasi penuh dengan simulateFlood.js dan liveData.js
// ==========================================================

// 🗺️ Inisialisasi Peta
const map = L.map('map', {
  center: [-0.5021, 117.1536],
  zoom: 12,
  minZoom: 11,
  maxZoom: 18,
  maxBounds: [[-0.7, 116.6], [0.9, 117.4]],
  zoomControl: false
});

// ==========================================================
// TILE LAYER
// ==========================================================
L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap | Samarinda Smart Disaster Dashboard'
}).addTo(map);

// Tombol Zoom
L.control.zoom({ position: 'bottomright' }).addTo(map);

// ==========================================================
// FULLSCREEN TOGGLE
// ==========================================================
document.getElementById('fullscreen-map').addEventListener('click', function () {
  const mapEl = document.getElementById('map');
  if (!document.fullscreenElement) {
    mapEl.requestFullscreen();
    this.innerHTML = '<i class="bi bi-fullscreen-exit"></i>';
  } else {
    document.exitFullscreen();
    this.innerHTML = '<i class="bi bi-fullscreen"></i>';
  }
});

// ==========================================================
// LOKASI SAYA + ALAMAT
// ==========================================================
let myLocationMarker = null;
let myAccuracyCircle = null;

// 🔹 Icon lokasi pengguna
const myLocationIcon = L.divIcon({
  className: 'my-location-marker',
  html: `
    <div style="
      background:#007bff;
      border:3px solid white;
      border-radius:50%;
      width:20px;height:20px;
      display:flex;align-items:center;justify-content:center;
      box-shadow:0 0 10px #007bff;position:relative;">
      <div style="
        position:absolute;width:40px;height:40px;
        border:2px solid #007bff;border-radius:50%;
        opacity:0.3;animation:pulse 2s infinite;">
      </div>
    </div>`,
  iconSize: [26, 26],
  iconAnchor: [13, 13]
});

// 🔹 Reverse geocode ke backend
async function getAddress(lat, lon) {
  try {
    const res = await fetch(`/reverse-geocode?lat=${lat}&lon=${lon}`);
    if (!res.ok) throw new Error('Gagal ambil alamat');
    const data = await res.json();
    return data.display_name || 'Alamat tidak diketahui';
  } catch (e) {
    console.warn('❌ Reverse geocode gagal:', e);
    return 'Alamat tidak ditemukan';
  }
}

// ==========================================================
// 🔍 CEK TITIK BANJIR DARI SIMULASI (FLOOD_LAYER)
// ==========================================================
function checkNearbyFlood(latlng) {
  if (typeof FLOOD_LAYER === "undefined") return [];

  const radiusCheck = 1000;
  const nearbyFloods = [];

  FLOOD_LAYER.eachLayer(layer => {
    if (!layer.getLatLng) return;
    const fLatLng = layer.getLatLng();
    const distance = latlng.distanceTo(fLatLng);
    if (distance <= radiusCheck) {
      const popup = layer.getPopup()?.getContent?.() || "";
      const lokasiMatch = popup.match(/📍 <b>(.*?)<\/b>/);
      const lokasi = lokasiMatch ? lokasiMatch[1] : "Tidak diketahui";
      nearbyFloods.push({ lokasi, jarak: distance.toFixed(0), status: 'Banjir' });
    }
  });

  return nearbyFloods;
}

// ==========================================================
// 📊 CEK SENSOR (DARI sensorMarkers / liveData.js)
// ==========================================================
function checkNearbySensors(latlng) {
  const nearbySensors = [];
  const radiusCheck = 1000;

  if (!sensorMarkers) return nearbySensors;

  for (const id in sensorMarkers) {
    const marker = sensorMarkers[id];
    const distance = latlng.distanceTo(marker.getLatLng());
    if (distance <= radiusCheck) {
      const content = marker.getPopup().getContent();
      const match = content.match(/<b style="color:(.*?)">(.*?)<\/b>/);
      const status = match ? match[2] : 'Tidak diketahui';
      nearbySensors.push({ lokasi: id, jarak: distance.toFixed(0), status });
    }
  }

  return nearbySensors;
}

// ==========================================================
// 🧾 POPUP LAPORAN KONDISI
// ==========================================================
function getReportHTML(latlng, address = 'Alamat tidak diketahui') {
  let dangerDetails = [];
  let isNearDanger = false;

  const sensors = checkNearbySensors(latlng);
  const floods = checkNearbyFlood(latlng);

  if (sensors.length > 0) {
    sensors.forEach(s => {
      dangerDetails.push({ sumber: 'Sensor', ...s });
      if (s.status === 'Darurat' || s.status === 'Siaga') isNearDanger = true;
    });
  }
  if (floods.length > 0) {
    floods.forEach(f => dangerDetails.push({ sumber: 'Simulasi', ...f }));
    isNearDanger = true;
  }

  let html = `
    <h6 class="fw-bold mb-1">📍 Lokasi Anda</h6>
    <p class="text-xs text-gray-600 mb-1">${address}</p>
  `;

  if (isNearDanger) {
    html += `
      <div class="p-2 rounded mt-2 bg-red-600 text-white">
        <i class="bi bi-exclamation-triangle-fill"></i> PERINGATAN!
      </div>
      <p class="mt-1 mb-0"><small>Potensi bahaya di radius 1 km dari lokasi Anda.</small></p>
      <ul>${dangerDetails.map(d => `<li>${d.sumber}: ${d.status} - ${d.lokasi} (${d.jarak}m)</li>`).join('')}</ul>
    `;
  } else {
    html += `
      <div class="p-2 rounded mt-2 bg-green-600 text-white">
        <i class="bi bi-check-circle-fill"></i> AREA AMAN
      </div>
      <p class="mt-1 mb-0"><small>Tidak ada potensi banjir terdeteksi di sekitar Anda.</small></p>
    `;
  }

  return `<div style="min-width:240px">${html}</div>`;
}

// ==========================================================
// 📍 KETIKA LOKASI DITEMUKAN
// ==========================================================
async function onLocationFound(e) {
  const latlng = e.latlng;
  const radius = e.accuracy || 30;
  const address = await getAddress(latlng.lat, latlng.lng);
  const safeRadius = Math.min(radius, 5000);

  if (myLocationMarker) map.removeLayer(myLocationMarker);
  if (myAccuracyCircle) map.removeLayer(myAccuracyCircle);

  myLocationMarker = L.marker(latlng, { icon: myLocationIcon })
    .bindPopup(getReportHTML(latlng, address))
    .addTo(map);

  // Tambahkan area akurasi ringan (tidak menutupi peta)
  myAccuracyCircle = L.circle(latlng, {
    radius: safeRadius,
    color: '#007bff',
    weight: 1,
    fillColor: '#007bff',
    fillOpacity: 0.08, // jauh lebih transparan
    interactive: false
  }).addTo(map);

  map.flyTo(latlng, 15, { duration: 1.2 });
  myLocationMarker.openPopup();

  console.log(`✅ Lokasi ditemukan: ${latlng.lat}, ${latlng.lng} (${address})`);
}

// ==========================================================
// GAGAL MENDAPATKAN LOKASI
// ==========================================================
function onLocationError(e) {
  console.error("❌ Gagal mendapatkan lokasi:", e.message);
  alert(`Gagal mendapatkan lokasi Anda: ${e.message}`);
}

// ==========================================================
// TOMBOL "LOKASI SAYA"
// ==========================================================
const btnLocation = document.getElementById('my-location');
btnLocation.addEventListener('click', function () {
  this.innerHTML = '<i class="bi bi-arrow-clockwise animate-spin"></i>';
  this.disabled = true;

  const geoOptions = { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 };

  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const latlng = L.latLng(pos.coords.latitude, pos.coords.longitude);
      const accuracy = pos.coords.accuracy;
      await onLocationFound({ latlng, accuracy });
      btnLocation.innerHTML = '<i class="bi bi-geo-alt-fill"></i>';
      btnLocation.disabled = false;
    },
    (err) => {
      onLocationError(err);
      btnLocation.innerHTML = '<i class="bi bi-geo-alt-fill"></i>';
      btnLocation.disabled = false;
    },
    geoOptions
  );
});

// ==========================================================
// SENSOR REALTIME
// ==========================================================
function getStatusColor(ketinggian, hujan, kecepatan) {
  if (ketinggian >= 260 || hujan >= 60 || kecepatan >= 2.0)
    return { color: '#dc2626', label: 'Darurat', icon: '🔥' };
  if (ketinggian >= 230 || hujan >= 40 || kecepatan >= 1.6)
    return { color: '#f59e0b', label: 'Siaga', icon: '⚠️' };
  if (ketinggian >= 200 || hujan >= 25 || kecepatan >= 1.2)
    return { color: '#3b82f6', label: 'Waspada', icon: '💧' };
  return { color: '#22c55e', label: 'Aman', icon: '✅' };
}

const DATA_URL = `${window.location.origin}/data/dataSensor.json`;
const INFO_URL = `${window.location.origin}/data/dummy.json`;

const markerCluster = L.markerClusterGroup({
  chunkedLoading: true,
  maxClusterRadius: 60,
  spiderfyDistanceMultiplier: 2
});
map.addLayer(markerCluster);
let sensorMarkers = {};

async function fetchJson(url) {
  const res = await fetch(`${url}?t=${Date.now()}`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Gagal ambil data: ${url}`);
  return res.json();
}

function createSensorIcon(color, emoji) {
  return L.divIcon({
    className: 'sensor-marker',
    html: `
      <div style="
        background:${color};
        border:2px solid white;
        border-radius:50%;
        width:22px;height:22px;
        display:flex;align-items:center;justify-content:center;
        font-size:12px;box-shadow:0 0 6px ${color};
      ">${emoji}</div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12]
  });
}

async function updateSensorData() {
  try {
    const [sensorLive, sensorInfo] = await Promise.all([
      fetchJson(DATA_URL),
      fetchJson(INFO_URL)
    ]);

    const infoMap = {};
    sensorInfo.forEach(s => { infoMap[s.sensor_id] = s; });

    sensorLive.forEach(sensor => {
      const id = sensor.id_sensor;
      const info = infoMap[id] || {};
      const lokasi = info.lokasi || 'Tidak diketahui';
      const tinggi = +sensor.ketinggian_air;
      const hujan = +sensor.curah_hujan;
      const kecepatan = +sensor.kecepatan_aliran;
      const baterai = +sensor.status_baterai || 0;

      const { color, label, icon } = getStatusColor(tinggi, hujan, kecepatan);
      const lat = parseFloat(sensor.koordinat_lat);
      const lon = parseFloat(sensor.koordinat_lon);
      if (!isFinite(lat) || !isFinite(lon)) return;

      const popupHTML = `
        <div style="min-width:200px">
          <h6 class="fw-bold mb-1">${lokasi}</h6>
          <div>Status: <b style="color:${color}">${label}</b> ${icon}</div>
          <div>Sensor ID: <code>${id}</code></div>
          <hr class="my-1">
          <small>
            Ketinggian Air: ${tinggi.toFixed(1)} cm<br>
            Curah Hujan: ${hujan.toFixed(1)} mm<br>
            Kecepatan Aliran: ${kecepatan.toFixed(2)} m/s<br>
            Baterai: ${baterai.toFixed(1)}%
          </small>
          <hr class="my-1">
          <button class="btn btn-sm btn-outline-primary pilihSensor mt-1" data-id="${id}">
            <i class="bi bi-bar-chart"></i> Lihat Grafik
          </button>
        </div>`;

      if (!sensorMarkers[id]) {
        const marker = L.marker([lat, lon], { icon: createSensorIcon(color, icon) })
          .bindPopup(popupHTML)
          .on('mouseover', function () { this.openPopup(); });
        marker.status = label;
        markerCluster.addLayer(marker);
        sensorMarkers[id] = marker;
      } else {
        const marker = sensorMarkers[id];
        marker.setLatLng([lat, lon]);
        marker.setIcon(createSensorIcon(color, icon));
        marker.setPopupContent(popupHTML);
        marker.status = label;
      }
    });
  } catch (e) {
    console.warn('Update sensor gagal:', e);
  }
}

// ==========================================================
// LEGEND
// ==========================================================
const legend = L.control({ position: 'bottomleft' });
legend.onAdd = function () {
  const div = L.DomUtil.create('div', 'info legend shadow-lg rounded bg-white p-2');
  const categories = [
    { color: '#22c55e', text: 'Aman' },
    { color: '#3b82f6', text: 'Waspada' },
    { color: '#f59e0b', text: 'Siaga' },
    { color: '#dc2626', text: 'Darurat' }
  ];
  div.innerHTML = '<h6 class="mb-1">Status Sensor</h6>' +
    categories.map(c => `<div><span style="display:inline-block;width:14px;height:14px;background:${c.color};
      border-radius:3px;margin-right:6px;"></span>${c.text}</div>`).join('');
  return div;
};
legend.addTo(map);

// ==========================================================
// EVENT GRAFIK
// ==========================================================
$(document).on('click', '.pilihSensor', function () {
  const id = $(this).data('id');
  $("#dataSebaranSensor").text(id);
  $("#changeSensorTitle").text(id);
});

// ==========================================================
// INISIALISASI
// ==========================================================
map.whenReady(() => {
  updateSensorData();
  setInterval(updateSensorData, 7000);
});
