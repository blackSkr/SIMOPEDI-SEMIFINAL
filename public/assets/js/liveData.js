// ==========================================================
// liveData.js — Versi Realtime Interaktif & Informatif
// ==========================================================
let chart;
let nilaiData = [];
let nilaiIndex = 0;

// -------------------- Warna Kelompok Sensor --------------------
function getSensorGroupColor(id_sensor) {
  if (id_sensor.includes("KRM")) return "#2563eb";   // Karang Asam
  if (id_sensor.includes("LJN")) return "#16a34a";   // Loa Janan
  if (id_sensor.includes("SIR")) return "#a855f7";   // Siradj
  if (id_sensor.includes("KOT")) return "#f97316";   // Kota
  if (id_sensor.includes("BLP")) return "#dc2626";   // Balikpapan
  if (id_sensor.includes("PLR")) return "#0ea5e9";   // Palaran
  if (id_sensor.includes("SEA")) return "#22c55e";   // Sejati
  if (id_sensor.includes("PRP")) return "#facc15";   // Perupuk
  if (id_sensor.includes("MHB")) return "#7c3aed";   // Mahakam
  if (id_sensor.includes("TNG")) return "#ef4444";   // Tanah Grogot
  if (id_sensor.includes("SMP")) return "#10b981";   // Sempaja
  if (id_sensor.includes("LPR")) return "#f59e0b";   // Lempake
  return "#6b7280";                                  // default abu
}

// -------------------- Status Ketinggian --------------------
function getStatus(ketinggian) {
  if (ketinggian < 100) return "Aman";
  if (ketinggian < 120) return "Siaga 1";
  if (ketinggian < 130) return "Siaga 2";
  return "Darurat";
}

const warnaStatus = {
  "Aman": "#22c55e",
  "Siaga 1": "#facc15",
  "Siaga 2": "#f97316",
  "Darurat": "#dc2626"
};

// -------------------- Dataset Chart --------------------
const dataChart = {
  datasets: [
    {
      label: "Ketinggian Air (cm)",
      borderColor: "#2563eb",
      backgroundColor: "rgba(37,99,235,0.1)",
      borderWidth: 2,
      tension: 0.3,
      fill: true,
      data: []
    },
    {
      label: "Curah Hujan (mm)",
      borderColor: "#ff6384",
      backgroundColor: "rgba(255,99,132,0.1)",
      borderWidth: 2,
      tension: 0.3,
      fill: true,
      yAxisID: "y1",
      data: []
    }
  ]
};

// -------------------- Konfigurasi Chart.js --------------------
const config = {
  type: "line",
  data: dataChart,
  options: {
    responsive: true,
    interaction: {
      mode: "nearest",
      axis: "x",
      intersect: false
    },
    animation: {
      duration: 600,
      easing: "easeOutQuart"
    },
    scales: {
      x: {
        type: "realtime",
        realtime: {
          duration: 60000, // tampilkan data 1 menit terakhir
          refresh: 3000,   // refresh tiap 3 detik
          delay: 1000,
          onRefresh: updateRealtime
        },
        title: { display: true, text: "Waktu (Realtime)" },
        grid: { color: "#e5e7eb" }
      },
      y: {
        title: { display: true, text: "Ketinggian Air (cm)" },
        grid: { color: "#f3f4f6" }
      },
      y1: {
        position: "right",
        title: { display: true, text: "Curah Hujan (mm)" },
        grid: { drawOnChartArea: false },
        min: 0,
        max: 40
      }
    },
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          boxWidth: 10,
          padding: 15
        }
      },
      title: {
        display: true,
        text: "📊 Pemantauan Realtime Sensor Ketinggian Air & Curah Hujan",
        color: "#111827",
        font: { size: 16, weight: "bold" }
      },
      tooltip: {
        backgroundColor: "rgba(0,0,0,0.7)",
        titleColor: "#fff",
        bodyColor: "#f3f4f6",
        borderColor: "#1f2937",
        borderWidth: 1
      }
    }
  }
};

// -------------------- Update Data Realtime --------------------
async function updateRealtime(chart) {
  if (!chart?.data?.datasets || chart.data.datasets.length < 2) {
    console.warn("⚠️ Chart belum siap saat updateRealtime dipanggil.");
    return;
  }

  try {
    const res = await fetch("/data/dataSensor.json?cache=" + Date.now());
    if (!res.ok) throw new Error("Data sensor belum siap");

    nilaiData = await res.json();
    if (!Array.isArray(nilaiData) || nilaiData.length === 0) {
      console.warn("⚠️ Data sensor kosong atau tidak valid.");
      return;
    }

    const now = Date.now();
    const id = $("#dataSebaranSensor").text() || nilaiData[0].id_sensor;
    const sensor = nilaiData.find(d => d.id_sensor === id);
    if (!sensor) {
      console.warn("⚠️ Sensor dengan ID", id, "tidak ditemukan di dataSensor.json");
      return;
    }

    const tinggi = parseFloat(sensor.ketinggian_air);
    const hujan = parseFloat(sensor.curah_hujan);
    const status = getStatus(tinggi);

    console.log(`📡 Update sensor ${id} | Air: ${tinggi} | Hujan: ${hujan} | Status: ${status}`);

    // Update UI nilai realtime
    $("#dataTinggiAir").text(isFinite(tinggi) ? `${tinggi.toFixed(2)} cm` : "-");
    $("#dataCurahHujan").text(isFinite(hujan) ? `${hujan.toFixed(2)} mm/jam` : "-");

    // Update badge status
    const badge = $("#dataStatusKondisi");
    badge.text(status).css({
      "background-color": warnaStatus[status] + "33",
      "color": warnaStatus[status],
      "font-weight": "bold",
      "padding": "4px 10px",
      "border-radius": "8px",
      "transition": "all 0.3s ease"
    });

    // Warna dinamis sesuai kelompok sensor
    const warnaKelompok = getSensorGroupColor(id);
    chart.data.datasets[0].borderColor = warnaKelompok;
    chart.data.datasets[0].backgroundColor = `${warnaKelompok}40`;

    // Tambah data baru ke grafik
    if (isFinite(tinggi)) chart.data.datasets[0].data.push({ x: now, y: tinggi });
    if (isFinite(hujan)) chart.data.datasets[1].data.push({ x: now, y: hujan });

    chart.update("quiet");
  } catch (err) {
    console.warn("❌ Gagal memperbarui data sensor:", err.message);
  }
}

// -------------------- Inisialisasi Chart --------------------
async function initLiveChart() {
  try {
    const res = await fetch("/data/dataSensor.json");
    if (!res.ok) throw new Error("File dataSensor.json belum tersedia");

    const json = await res.json();
    nilaiData = json;

    const ctx = document.getElementById("myChart").getContext("2d");
    chart = new Chart(ctx, config);

    // Gunakan sensor pertama sebagai default
    const firstSensor = json[0];
    if (!firstSensor) return;

    $("#dataSebaranSensor").text(firstSensor.id_sensor);
    $("#dataTinggiAir").text(`${firstSensor.ketinggian_air.toFixed(2)} cm`);
    $("#dataCurahHujan").text(`${firstSensor.curah_hujan.toFixed(2)} mm/jam`);
    $("#dataStatusKondisi").text(getStatus(firstSensor.ketinggian_air));

    // Warna awal sesuai kelompok
    const color = getSensorGroupColor(firstSensor.id_sensor);
    chart.data.datasets[0].borderColor = color;
    chart.data.datasets[0].backgroundColor = `${color}40`;

    // Styling status kondisi awal
    $("#dataStatusKondisi").css({
      "background-color": warnaStatus[getStatus(firstSensor.ketinggian_air)] + "33",
      "color": warnaStatus[getStatus(firstSensor.ketinggian_air)],
      "font-weight": "bold",
      "padding": "4px 10px",
      "border-radius": "8px"
    });

    // Tambah delay kecil agar plugin streaming siap
    setTimeout(() => {
      console.log("Streaming chart aktif...");
      chart.update();
    }, 1500);

  } catch (err) {
    console.error("Gagal memuat data sensor:", err);
  }
}

// Panggil inisialisasi saat load
initLiveChart();
