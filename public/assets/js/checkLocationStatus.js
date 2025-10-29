// ==========================================================
// checkLocationStatus.js — Cek Lokasi Saya (Radius 1000m, Real Sensor)
// ==========================================================

let myLocationMarker = null;
let myAccuracyCircle = null;

// 🔹 Icon lokasi pengguna
const myLocationIcon = L.divIcon({
  className: "my-location-marker",
  html: `
    <div style="
      background:#007bff;
      border:3px solid white;
      border-radius:50%;
      width:20px;height:20px;
      display:flex;align-items:center;justify-content:center;
      box-shadow:0 0 10px #007bff;">
      <div style="
        position:absolute;
        width:40px;height:40px;
        border:2px solid #007bff;
        border-radius:50%;
        opacity:0.3;
        animation:pulse 2s infinite;">
      </div>
    </div>`,
  iconSize: [26, 26],
  iconAnchor: [13, 13],
});

// ==========================================================
// FUNGSI UTAMA CEK LOKASI SAYA
// ==========================================================
function handleMyLocationCheck() {
  const btn = document.getElementById("my-location");
  btn.innerHTML = '<i class="bi bi-arrow-clockwise animate-spin"></i>';
  btn.disabled = true;

  const geoOptions = { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 };

  if (!navigator.geolocation) {
    alert("Browser Anda tidak mendukung geolokasi.");
    resetButton(btn);
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;
      const accuracy = pos.coords.accuracy;
      const latlng = L.latLng(lat, lon);

      // Ambil alamat
      const address = await getAddress(lat, lon);

      // Analisis sensor sekitar
      const report = analyzeNearbySensors(latlng, 1000);

      // Hapus marker lama jika ada
      if (myLocationMarker) map.removeLayer(myLocationMarker);
      if (myAccuracyCircle) map.removeLayer(myAccuracyCircle);

      // Tambahkan marker baru
      myLocationMarker = L.marker(latlng, { icon: myLocationIcon })
        .bindPopup(getLocationReportHTML(address, report))
        .addTo(map);

      // Tambahkan lingkaran radius 1 km
      myAccuracyCircle = L.circle(latlng, {
        radius: 1000,
        color: "#007bff",
        fillColor: "#007bff",
        fillOpacity: 0.1,
      }).addTo(map);

      map.flyTo(latlng, 15, { duration: 1.2 });
      myLocationMarker.openPopup();

      console.log(`📍 Lokasi ditemukan: ${lat}, ${lon} (${address})`);
      resetButton(btn);
    },
    (err) => {
      console.error("❌ Gagal mendapatkan lokasi:", err.message);
      alert("Gagal mendapatkan lokasi Anda: " + err.message);
      resetButton(btn);
    },
    geoOptions
  );
}

// ==========================================================
// BANTUAN
// ==========================================================
function resetButton(btn) {
  btn.innerHTML = '<i class="bi bi-geo-alt"></i>';
  btn.disabled = false;
}
// ==========================================================
// 🔹 Fungsi ambil alamat (Reverse Geocode)
// ==========================================================
async function getAddress(lat, lon) {
  try {
    const res = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=id`);

    if (!res.ok) throw new Error("Gagal ambil alamat");
    const data = await res.json();
    return data.display_name || "Alamat tidak diketahui";
  } catch (e) {
    console.warn("❌ Reverse geocode gagal:", e);
    return "Alamat tidak ditemukan";
  }
}

// 🔹 Analisis sensor di sekitar pengguna
function analyzeNearbySensors(latlng, radius = 1000) {
  let nearby = [];

  for (const id in sensorMarkers) {
    const marker = sensorMarkers[id];
    const distance = latlng.distanceTo(marker.getLatLng());
    if (distance <= radius) {
      const html = marker.getPopup().getContent();
      const match = html.match(/<b style="color:(.*?)">(.*?)<\/b>/);
      const status = match ? match[2] : "Tidak diketahui";
      nearby.push({ id, status, distance });
    }
  }

  const danger = nearby.filter((d) => ["Darurat", "Siaga"].includes(d.status));
  return { nearby, danger, isDanger: danger.length > 0 };
}

// 🔹 Template laporan popup
function getLocationReportHTML(address, report) {
  let html = `<div style="min-width:240px">
    <h6 class="fw-bold mb-1">📍 Lokasi Anda</h6>
    <p class="text-xs text-gray-600 mb-1">${address}</p>`;

  if (report.isDanger) {
    html += `
      <div class="p-2 rounded bg-red-600 text-white">
        <i class="bi bi-exclamation-triangle-fill"></i> PERINGATAN!
      </div>
      <p class="mt-1 mb-0"><small>Ditemukan ${report.danger.length} titik bahaya dalam radius 1 km:</small></p>
      <ul class="mt-1 text-xs">
        ${report.danger
          .map((d) => `<li>${d.status} – ${(d.distance).toFixed(0)} m</li>`)
          .join("")}
      </ul>`;
  } else {
    html += `
      <div class="p-2 rounded bg-green-600 text-white">
        <i class="bi bi-check-circle-fill"></i> AREA AMAN
      </div>
      <p class="mt-1 mb-0 text-xs">Tidak ada potensi banjir di radius 1 km.</p>`;
  }

  html += `</div>`;
  return html;
}

// ==========================================================
// EVENT LISTENER
// ==========================================================
document.getElementById("my-location").addEventListener("click", handleMyLocationCheck);
