async function fetchInsight() {
  try {
    const res = await fetch('http://n8n.arjunagroup.org/webhook-test/insight-simopedi');
    const data = await res.json();
    document.getElementById('insightText').textContent = data.message || 'Tidak ada insight terbaru.';
  } catch {
    document.getElementById('insightText').textContent = 'Gagal memuat insight.';
  }
}
setInterval(fetchInsight, 60000);
fetchInsight();
