// ==========================================================
// simulateFlood.js — v12 (Full Integration + Lokasi Detail for Telegram)
// ==========================================================

if (typeof map === "undefined") {
  console.error("❌ Map belum siap. Muat simulateFlood.js setelah customMap.js");
}

const FLOOD_LAYER = L.layerGroup().addTo(map);
const DEFAULT_COORD = { lat: -0.5021, lon: 117.1536 };
const CITY_BOUNDS = { minLat: -0.60, maxLat: 0.80, minLng: 116.60, maxLng: 117.40 };

// ----------------------- Utils ----------------------------
const toNum = v => Number(v);
const isNum = v => Number.isFinite(toNum(v));
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const isLatLng = ll => !!ll && isNum(ll.lat) && isNum(ll.lng);

function safeLatLng(lat, lon) {
  const la = toNum(lat), lo = toNum(lon);
  if (!isNum(la) || !isNum(lo)) return L.latLng(DEFAULT_COORD.lat, DEFAULT_COORD.lon);
  return L.latLng(
    clamp(la, CITY_BOUNDS.minLat, CITY_BOUNDS.maxLat),
    clamp(lo, CITY_BOUNDS.minLng, CITY_BOUNDS.maxLng)
  );
}

function randomNearby(base, r = 0.03) {
  if (!isLatLng(base)) return L.latLng(DEFAULT_COORD.lat, DEFAULT_COORD.lon);
  return L.latLng(
    clamp(base.lat + (Math.random() - 0.5) * 2 * r, CITY_BOUNDS.minLat, CITY_BOUNDS.maxLat),
    clamp(base.lng + (Math.random() - 0.5) * 2 * r, CITY_BOUNDS.minLng, CITY_BOUNDS.maxLng)
  );
}

function randomFactor(min = 0.9, max = 1.1) {
  return Math.random() * (max - min) + min;
}

// ----------------------- Reverse Geocoding (OSM) ----------------------------
const addrCache = new Map();
async function reverseGeocode(latlng) {
  const key = `${latlng.lat.toFixed(5)},${latlng.lng.toFixed(5)}`;
  if (addrCache.has(key)) return addrCache.get(key);
  const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latlng.lat}&lon=${latlng.lng}&zoom=16&addressdetails=1`;

  try {
    await new Promise(r => setTimeout(r, 200));
    const res = await fetch(url, { headers: { "Accept": "application/json" } });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const json = await res.json();
    const a = json.address || {};
    const wilayah = a.village || a.suburb || a.town || a.city || "Samarinda";
    const jalan = a.road || a.residential || a.highway || "-";
    const out = { wilayah, jalan };
    addrCache.set(key, out);
    return out;
  } catch {
    const out = { wilayah: "Samarinda", jalan: "-" };
    addrCache.set(key, out);
    return out;
  }
}

// ----------------------- Marker Design ----------------------------
function floodIconHTML({ color, sizePx, opacity, label }) {
  return `
    <div class="flood-marker" style="--color:${color}; --size:${sizePx}px; --opacity:${opacity};">
      <div class="pulse"></div>
      <div class="dot"></div>
      <div class="badge">${label}</div>
    </div>
  `;
}
function makeDivMarker(latlng, html, sizePx) {
  return L.marker(latlng, {
    icon: L.divIcon({
      className: "flood-icon",
      html,
      iconSize: [sizePx, sizePx],
      iconAnchor: [sizePx / 2, sizePx / 2]
    })
  });
}

// ----------------------- Kirim Booster ke Backend ----------------------------
async function pushFloodBooster({ active = [], predicted = [] }) {
  try {
    if ((active.length === 0) && (predicted.length === 0)) {
      console.log("⚙️ Tidak ada sensor berisiko, gunakan booster global default.");
      await fetch("http://localhost:4000/force-flood", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ globalSeverity: 0.75 })
      });
      return;
    }

    const payload = {
      sensors: [
        ...active.map(o => ({
          id: o.id_sensor,
          severity: Math.min(Math.max(o.score, 0.6), 1)
        })),
        ...predicted.map(o => ({
          id: o.id_sensor,
          severity: 0.55
        }))
      ]
    };

    await fetch("http://localhost:4000/force-flood", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    console.log("📨 Booster banjir dikirim ke backend:", payload.sensors.length, "sensor");
  } catch (e) {
    console.warn("⚠️ Gagal kirim booster banjir:", e);
  }
}

// ----------------------- Helper: kirim webhook ke n8n ----------------------------
async function sendToN8N(payload) {
  const webhookURL = "https://timarjuna.app.n8n.cloud/webhook/Arjuna/Automation";
  console.groupCollapsed("📡 DEBUG: Kirim ke n8n Webhook");
  console.log("➡️ Endpoint:", webhookURL);
  console.log("📦 Payload:", payload);

  try {
    const res = await fetch(webhookURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const text = await res.text();
    console.log("📥 Response status:", res.status);
    console.log("📥 Response body:", text);
    if (!res.ok) throw new Error(`Status ${res.status} — ${text}`);

    Swal.fire({
      icon: "success",
      title: "✅ Webhook n8n Berhasil!",
      html: `<pre style="text-align:left">${text}</pre>`,
      confirmButtonText: "OK"
    });
  } catch (err) {
    console.error("❌ Gagal kirim ke n8n:", err);
    Swal.fire({
      icon: "error",
      title: "Gagal kirim ke n8n",
      html: `
        <b>Error:</b> ${err.message}<br>
        <small>Lihat console log untuk detail (CORS / network / path).</small>
      `,
      confirmButtonText: "Lihat Console"
    });
  } finally {
    console.groupEnd();
  }
}

// ----------------------- Main Simulation ----------------------------
async function simulateFloodEvent() {
  console.log("%c▶️ Simulasi banjir dimulai...", "color:#0ea5e9;font-weight:bold");

  try {
    const res = await fetch(`${window.location.origin}/data/dataSensor.json?cache=${Date.now()}`);
    if (!res.ok) throw new Error("Gagal memuat dataSensor.json");
    const sensors = await res.json();

    FLOOD_LAYER.clearLayers();
    const predicted = [];
    const active = [];

    for (const s of sensors) {
      const rain  = toNum(s.curah_hujan)      || 0;
      const water = toNum(s.ketinggian_air)   || 0;
      const flow  = toNum(s.kecepatan_aliran) || 0;

      const nRain  = Math.min(rain / 40, 1);
      const nWater = Math.min((water - 80) / 60, 1);
      const nFlow  = Math.min(flow / 1.5, 1);
      const score  = (nRain * 0.4 + nWater * 0.45 + nFlow * 0.15) * randomFactor(0.9, 1.2);

      const base   = safeLatLng(s.koordinat_lat, s.koordinat_lon);
      const latlng = randomNearby(base, 0.03);
      if (!isLatLng(latlng)) continue;

      const obj = { ...s, score, latlng };
      if (score > 0.7) active.push(obj);
      else if (score > 0.5) predicted.push(obj);
    }

    const points = [];
    const renderOne = async (obj, color) => {
      const size = Math.round(14 + obj.score * 10);
      const opacity = (0.6 + obj.score * 0.3).toFixed(2);
      const riskLabel = `${Math.round(obj.score * 100)}%`;
      const html = floodIconHTML({ color, sizePx: size, opacity, label: riskLabel });
      const marker = makeDivMarker(obj.latlng, html, size).addTo(FLOOD_LAYER);

      // 🔍 Ambil nama wilayah dan jalan
      const { wilayah, jalan } = await reverseGeocode(obj.latlng);
      obj.wilayah = wilayah;
      obj.jalan = jalan;

      const radiusMeters = Math.round(150 + obj.score * 650);
      const popup = `
        <div style="font-family:Inter,system-ui,sans-serif;min-width:190px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
            <b style="font-size:14px;color:${color}">${obj.id_sensor}</b>
            <span style="font-size:12px;background:${color}1A;color:${color};padding:2px 6px;border-radius:6px">
              ${riskLabel} Risiko
            </span>
          </div>
          <div style="font-size:12px;margin:6px 0 8px;color:#374151">
            📍 <b>${wilayah}</b><br>
            🛣️ ${jalan !== "-" ? jalan : "<i>(nama jalan tidak tersedia)</i>"}
          </div>
          <div style="line-height:1.45">
            🌧️ <b>Hujan:</b> ${obj.curah_hujan} mm/jam<br>
            💧 <b>Ketinggian:</b> ${obj.ketinggian_air} cm<br>
            🌊 <b>Aliran:</b> ${obj.kecepatan_aliran} m/s<br>
            ⭕ <b>Radius banjir:</b> ~${radiusMeters} m<br>
            📌 <i>${color === "#dc2626" ? "Sudah Banjir" : "Potensi Banjir"}</i>
          </div>
        </div>
      `;
      marker.bindPopup(popup);
      points.push(obj.latlng);
    };

    for (const s of predicted) await renderOne(s, "#facc15");
    for (const s of active)    await renderOne(s, "#dc2626");

    if (points.length) {
      try { map.fitBounds(L.latLngBounds(points).pad(0.2)); }
      catch (e) { console.warn("⚠️ fitBounds gagal:", e); }
    }

    await pushFloodBooster({ active, predicted });

    // 🔥 Payload ke webhook: lengkap dgn wilayah, jalan, koordinat
    const payload = {
      event: "flood_simulation",
      timestamp: new Date().toISOString(),
      total_active: active.length,
      total_predicted: predicted.length,
      message: `🌧️ Simulasi banjir: ${active.length} wilayah banjir, ${predicted.length} wilayah potensi banjir.`,
      data: {
        active: active.map(s => ({
          id_sensor: s.id_sensor,
          wilayah: s.wilayah || "-",
          jalan: s.jalan || "-",
          koordinat: s.latlng || {},
          ketinggian_air: s.ketinggian_air,
          curah_hujan: s.curah_hujan,
          kecepatan_aliran: s.kecepatan_aliran,
          score: s.score.toFixed(2)
        })),
        predicted: predicted.map(s => ({
          id_sensor: s.id_sensor,
          wilayah: s.wilayah || "-",
          jalan: s.jalan || "-",
          koordinat: s.latlng || {},
          ketinggian_air: s.ketinggian_air,
          curah_hujan: s.curah_hujan,
          kecepatan_aliran: s.kecepatan_aliran,
          score: s.score.toFixed(2)
        }))
      }
    };

    await sendToN8N(payload);

    Swal.fire({
      icon: "info",
      title: "Simulasi Banjir Aktif 🌧️",
      html: `
        <p><b>${predicted.length}</b> wilayah potensi banjir</p>
        <p><b>${active.length}</b> wilayah sudah banjir</p>
        <small>Data lengkap lokasi dikirim ke n8n untuk laporan Telegram.</small>
      `,
      confirmButtonText: "OK"
    });

  } catch (err) {
    console.error("❌ Error simulasi banjir:", err);
    Swal.fire({
      icon: "error",
      title: "Kesalahan",
      text: "Terjadi kesalahan saat simulasi banjir. Lihat console untuk detailnya."
    });
  }
}

// ----------------------- Hook UI --------------------------
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("btn-simulate-flood");
  if (!btn) return console.warn("⚠️ Tombol Simulasi Banjir tidak ditemukan.");
  btn.addEventListener("click", simulateFloodEvent);
});
