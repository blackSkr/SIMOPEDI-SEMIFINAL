// INIT MAP
let mapFull;
function initMap() {
  map = L.map("mapContainer").setView([-0.5021, 117.1536], 12);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '© OpenStreetMap | Samarinda Smart Disaster Dashboard',
  }).addTo(map);

  // Contoh marker dummy
  const sensors = [
    { id: "SEN-KRM-01", coords: [-0.4940, 117.1483] },
    { id: "SEN-KRM-02", coords: [-0.5001, 117.1600] },
    { id: "SEN-KRM-03", coords: [-0.5100, 117.1400] },
  ];
  sensors.forEach((s) => {
    L.marker(s.coords).addTo(map).bindPopup(`<b>${s.id}</b>`);
  });
}

// INIT CHART
let chartFull;
function initChart() {
  const ctx = document.getElementById("realtimeChart").getContext("2d");
  chart = new Chart(ctx, {
    type: "line",
    data: {
      labels: [],
      datasets: [
        {
          label: "Ketinggian Air (cm)",
          borderColor: "blue",
          data: [],
          yAxisID: "y",
        },
        {
          label: "Curah Hujan (mm)",
          borderColor: "red",
          data: [],
          yAxisID: "y1",
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: true, position: "top" },
      },
      scales: {
        y: { type: "linear", position: "left" },
        y1: { type: "linear", position: "right", grid: { drawOnChartArea: false } },
      },
    },
  });
}

// UPDATE DATA CHART
function updateChart(sensorId) {
  // Dummy realtime data
  const now = new Date(
  const newLabel = now.toLocaleTimeString();

  if (chart.data.labels.length > 15) {
    chart.data.labels.shift();
    chart.data.datasets.forEach((d) => d.data.shift());
  }

  chart.data.labels.push(newLabel);
  chart.data.datasets[0].data.push(Math.random() * 50 + 80); // tinggi air
  chart.data.datasets[1].data.push(Math.random() * 20); // curah hujan

  chart.update();
}

// EVENT: ketika modal dibuka
document.getElementById("btnMonitoring").addEventListener("click", () => {
  const modal = new bootstrap.Modal(document.getElementById("monitoringModal"));
  modal.show();

  setTimeout(() => {
    if (!map) {
      initMap();
    } else {
      map.invalidateSize();
    }
    if (!chart) {
      initChart();
    }
  }, 500);
});

// Pilih sensor → reset chart
document.getElementById("sensorSelect").addEventListener("change", (e) => {
  chart.data.labels = [];
  chart.data.datasets.forEach((d) => (d.data = []));
});

// Timer update data
setInterval(() => {
  if (chart) {
    const sensor = document.getElementById("sensorSelect").value;
    updateChart(sensor);
  }
}, 3000);
