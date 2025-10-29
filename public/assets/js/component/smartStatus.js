async function updatePanelStatus() {
  try {
    const res = await fetch('/data/dataSensor.json');
    const sensors = await res.json();
    const total = sensors.length;
    const aman = sensors.filter(s => s.status_sensor === 'Aman').length;
    const siaga = sensors.filter(s => s.status_sensor.includes('Siaga')).length;
    const darurat = sensors.filter(s => s.status_sensor === 'Darurat').length;

    document.getElementById('totalSensor').textContent = total;
    document.getElementById('totalAman').textContent = aman;
    document.getElementById('totalSiaga').textContent = siaga;
    document.getElementById('totalDarurat').textContent = darurat;
  } catch (err) {
    console.warn('Gagal update panel status', err);
  }
}
setInterval(updatePanelStatus, 5000);
updatePanelStatus();
