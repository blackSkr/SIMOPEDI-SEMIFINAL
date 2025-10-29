// ==========================================================
// resetFlood.js — Terhubung penuh ke generator data realtime
// ==========================================================

document.addEventListener("DOMContentLoaded", () => {
  const btnReset = document.getElementById("btn-reset-flood");

  if (!btnReset) {
    console.warn("⚠️ Tombol Reset Kondisi tidak ditemukan.");
    return;
  }

  btnReset.addEventListener("click", async () => {
    try {
      console.log("🔄 Reset kondisi dijalankan...");

      // 1️⃣ Tutup semua popup aktif & bersihkan layer banjir
      if (typeof map !== "undefined") {
        map.closePopup();
      }
      if (typeof FLOOD_LAYER !== "undefined" && FLOOD_LAYER.clearLayers) {
        FLOOD_LAYER.clearLayers();
        console.log("🧹 Semua titik banjir dihapus dari peta.");
      }

      // 2️⃣ Reset tampilan status UI
      const badge = document.getElementById("dataStatusKondisi");
      const tinggi = document.getElementById("dataTinggiAir");
      const hujan = document.getElementById("dataCurahHujan");

      if (badge) {
        badge.textContent = "Aman";
        badge.style.backgroundColor = "#22c55e33";
        badge.style.color = "#22c55e";
      }
      if (tinggi) tinggi.textContent = "0.00 cm";
      if (hujan) hujan.textContent = "0.00 mm/jam";

      // 3️⃣ Stop simulasi manual (jika ada)
      if (window.__floodCancelFlag !== undefined) {
        window.__floodCancelFlag = true;
      }

      // 4️⃣ Kirim perintah reset ke backend generator
      console.log("📡 Mengirim perintah reset ke generator...");
      const res = await fetch("http://localhost:4000/reset-sensor", { method: "POST" });
      if (!res.ok) throw new Error("Gagal melakukan reset ke generator backend.");

      console.log("🧹 Backend berhasil direset, mengambil ulang data sensor...");
      await fetchLatestSensorData();

      // 5️⃣ Konfirmasi ke pengguna
      Swal.fire({
        icon: "success",
        title: "Kondisi Normal ✅",
        text: "Simulasi dihentikan dan data realtime kembali aktif.",
        confirmButtonText: "OK"
      });

    } catch (err) {
      console.error("❌ Gagal mereset kondisi:", err);
      Swal.fire({
        icon: "error",
        title: "Kesalahan",
        text: "Terjadi kesalahan saat mereset kondisi peta."
      });
    }
  });
});

// ==========================================================
// Fungsi: ambil ulang data sensor dari generator
// ==========================================================
async function fetchLatestSensorData() {
  try {
    const url = `${window.location.origin}/data/dataSensor.json?cache=${Date.now()}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Gagal memuat ulang data sensor.");

    const data = await res.json();
    if (!Array.isArray(data)) throw new Error("Format data sensor tidak valid.");

    console.log(`✅ Data sensor diperbarui (${data.length} titik).`);

    // Jalankan kembali pembaruan data ke dashboard
    if (typeof updateSensorData === "function") {
      updateSensorData();
      console.log("📡 updateSensorData() dijalankan ulang.");
    }
  } catch (err) {
    console.error("⚠️ Gagal mengambil data generator:", err);
  }
}
