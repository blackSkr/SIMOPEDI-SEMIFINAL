// ==========================================================
// generateRealtimeData.js — Realtime Natural + Flood Booster
// ==========================================================
import fs from "fs";
import path from "path";
import express from "express";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dummyPath = path.join(__dirname, "../../data/dummy.json");
const outputPath = path.join(__dirname, "../../data/dataSensor.json");

const random = (min, max) => Math.random() * (max - min) + min;
const clamp  = (v, min, max) => Math.max(min, Math.min(max, v));

// ---------- State dasar ----------
const dummy = JSON.parse(fs.readFileSync(dummyPath, "utf8"));
const lastHeights = {};
const lastRain    = {};
const lastFlow    = {};
const lastBattery = {};
const trend       = {};
const floodDuration = {};

// 🔥 Booster banjir per-sensor (0..1), akan decay sendiri
const floodBoost = {};     // { [id]: number }
const BOOST_DECAY_PER_TICK = 0.12; // tiap 5 detik berkurang ~0.12 (±40–60 dtk reda)

function getWeatherFactor() {
  const h = new Date().getHours();
  if (h < 6)  return 0.4;
  if (h < 10) return 0.8;
  if (h < 15) return 1.4;
  if (h < 19) return 0.9;
  return 0.6;
}
function getStatus(h) {
  if (h < 100) return "Aman";
  if (h < 120) return "Siaga 1";
  if (h < 130) return "Siaga 2";
  return "Darurat";
}

// ---------- Generator ----------
function generateData() {
  const now = new Date().toISOString();
  const weather = getWeatherFactor();

  const sensors = dummy.map(s => {
    const id = s.sensor_id;
    const lat = Number(s.koordinat?.lat);
    const lon = Number(s.koordinat?.lon);
    if (!isFinite(lat) || !isFinite(lon)) return null;

    if (!(id in lastHeights)) lastHeights[id] = random(90, 110);
    if (!(id in lastRain))    lastRain[id]    = random(0, 10);
    if (!(id in lastFlow))    lastFlow[id]    = random(0.5, 1.2);
    if (!(id in lastBattery)) lastBattery[id] = random(90, 100);
    if (!(id in trend))       trend[id]       = Math.random() > 0.5 ? 1 : -1;
    if (!(id in floodDuration)) floodDuration[id] = 0;
    if (!(id in floodBoost))  floodBoost[id]  = 0;

    let rain   = lastRain[id];
    let height = lastHeights[id];
    let flow   = lastFlow[id];
    let batt   = lastBattery[id];
    const boost = clamp(floodBoost[id] || 0, 0, 1); // 0..1

    // ----- Curah hujan -----
    rain += random(-1.2, 1.5) * weather * trend[id];
    if (Math.random() < 0.1) trend[id] *= -1;
    // efek booster: dorong hujan ke 25–40 mm/jam proporsional severity
    if (boost > 0) {
      const targetRain = 25 + 15 * boost; // 25..40
      rain = rain * (1 - 0.5*boost) + targetRain * (0.5*boost);
    }
    rain = clamp(rain, 0, 40);

    // ----- Tinggi air -----
    const rainEffect = (rain - 10) / 10;
    if (rainEffect > 0) height += rainEffect * random(0.4, 1.2);
    else height -= random(0.4, 1.0);

    // booster juga menaikkan ketinggian secara langsung (lonjakan banjir)
    if (boost > 0) height += random(0.8, 2.2) * boost;

    // bila sangat tinggi, turunkan perlahan (anti-stuck)
    if (height >= 139) {
      floodDuration[id]++;
      height -= random(0.8, 1.5) * (1 + floodDuration[id] * 0.05);
    } else if (height <= 86) {
      // recovery bawah
      height += random(0.8, 1.6) + rain * 0.05;
      floodDuration[id] = 0;
    } else {
      floodDuration[id] = 0;
    }

    // noise kecil + clamp
    height += random(-0.3, 0.3);
    height = clamp(height, 85, 140);

    // ----- Kecepatan aliran -----
    let baseFlow = 0.4 + (height - 100) / 100 + rain / 50;
    // booster: percepat aliran
    baseFlow += 0.6 * boost;
    flow = Number(clamp(baseFlow * random(0.85, 1.15), 0.3, 3.0).toFixed(2));

    // ----- Baterai & Status -----
    const status = getStatus(height);
    batt -= random(0.01, 0.05);
    if (batt < 80) batt = random(90, 100);

    // simpan kembali
    lastHeights[id] = height;
    lastRain[id]    = rain;
    lastFlow[id]    = flow;
    lastBattery[id] = batt;

    // decay booster perlahan
    floodBoost[id] = clamp((floodBoost[id] || 0) - BOOST_DECAY_PER_TICK, 0, 1);

    return {
      id_sensor: id,
      timestamp: now,
      ketinggian_air: Number(height.toFixed(2)),
      curah_hujan: Number(rain.toFixed(2)),
      kecepatan_aliran: flow,
      status_baterai: Number(batt.toFixed(2)),
      status_sensor: status,
      koordinat_lat: lat,
      koordinat_lon: lon
    };
  }).filter(Boolean);

  fs.writeFileSync(outputPath + ".tmp", JSON.stringify(sensors, null, 2));
  fs.renameSync(outputPath + ".tmp", outputPath);
  console.log(`✅ Update @ ${now} — ${sensors.length} sensor`);
}

generateData();
setInterval(generateData, 5000);

// ---------- Server untuk reset & force flood ----------
const app = express();
const PORT = 4000;

app.use(express.json());
// CORS simpel biar bisa di-call dari frontend
app.use((req,res,next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

// reset normal
app.post("/reset-sensor", (req, res) => {
  try {
    for (const id in lastHeights) lastHeights[id] = random(90, 110);
    for (const id in lastRain)    lastRain[id]    = random(0, 10);
    for (const id in lastFlow)    lastFlow[id]    = random(0.5, 1.5);
    for (const id in lastBattery) lastBattery[id] = random(90, 100);
    for (const id in floodDuration) floodDuration[id] = 0;
    for (const id in floodBoost)  floodBoost[id]  = 0;
    generateData();
    console.log("🧹 RESET: semua sensor kembali normal.");
    res.json({ success: true });
  } catch (err) {
    console.error("❌ reset-sensor:", err);
    res.status(500).json({ success: false });
  }
});

// 💥 paksa kondisi banjir: body { sensors: [{id, severity}], globalSeverity? }
app.post("/force-flood", (req, res) => {
  try {
    const { sensors = [], globalSeverity = 0 } = req.body || {};
    if (Array.isArray(sensors) && sensors.length) {
      sensors.forEach(({ id, severity = 0.8 }) => {
        floodBoost[id] = clamp(Math.max(floodBoost[id] || 0, severity), 0, 1);
      });
      console.log(`🌊 FORCE: ${sensors.length} sensor diberi booster.`);
    } else if (globalSeverity > 0) {
      // Jika tidak ada daftar, booster semua sensor
      dummy.forEach(s => {
        const id = s.sensor_id;
        floodBoost[id] = clamp(Math.max(floodBoost[id] || 0, globalSeverity), 0, 1);
      });
      console.log(`🌊 FORCE GLOBAL: booster=${globalSeverity}`);
    } else {
      return res.status(400).json({ success: false, message: "Payload kosong" });
    }
    res.json({ success: true });
  } catch (err) {
    console.error("❌ force-flood:", err);
    res.status(500).json({ success: false });
  }
});

app.listen(PORT, () => console.log(`🚀 Generator @ http://localhost:${PORT}`));
