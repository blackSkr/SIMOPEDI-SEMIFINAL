async function checkAlertStatus() {
  const res = await fetch('/data/dataSensor.json');
  const sensors = await res.json();
  const danger = sensors.find(s => s.status_sensor === 'Darurat');
  const alertBar = document.getElementById('alertBar');
  const alertMsg = document.getElementById('alertMessage');

  if (danger) {
    alertMsg.textContent = `Status DARURAT di ${danger.id_sensor} — Ketinggian Air ${danger.ketinggian_air.toFixed(1)} cm!`;
    alertBar.classList.remove('hidden');
  } else {
    alertBar.classList.add('hidden');
  }
}
setInterval(checkAlertStatus, 7000);
checkAlertStatus();
