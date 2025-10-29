function openSensorInfo(sensor) {
  document.getElementById('sensorName').textContent = sensor.lokasi;
  document.getElementById('sensorDesc').textContent = `Sensor ID: ${sensor.sensor_id}`;
  document.getElementById('sensorData').innerHTML = `
    <p>Ketinggian Air: ${sensor.ketinggian_air?.toFixed(1)} cm</p>
    <p>Curah Hujan: ${sensor.curah_hujan?.toFixed(1)} mm</p>
    <p>Kecepatan Aliran: ${sensor.kecepatan_aliran?.toFixed(2)} m/s</p>
    <p>Baterai: ${sensor.status_baterai}%</p>
  `;
  document.getElementById('sensorInfoModal').showModal();
}
