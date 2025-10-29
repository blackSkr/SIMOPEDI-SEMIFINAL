// ==========================================================
// accessibility.js — Fitur Aksesibilitas Disabilitas SIMOPEDI
// ==========================================================

document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("accessibilityModal");
  const openBtn = document.getElementById("accessibilityBtn");
  const featureButtons = document.querySelectorAll(".access-btn");

  // --- Buka Modal
  openBtn.addEventListener("click", () => {
    modal.showModal();
  });

  // --- Fitur Aksesibilitas
  featureButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const feature = btn.dataset.feature;
      handleFeature(feature);
    });
  });

  // --- State
  let isLowSaturation = false;
  let isHideImages = false;
  let isHighContrast = false;
  let isLargeText = false;

  // --- Fungsi utama fitur
  function handleFeature(feature) {
    switch (feature) {
      case "low-saturation":
        toggleLowSaturation();
        break;
      case "hide-images":
        toggleHideImages();
        break;
      case "high-contrast":
        toggleHighContrast();
        break;
      case "text-speech":
        speakContent();
        break;
      case "large-text":
        toggleLargeText();
        break;
      case "reset":
        resetAccessibility();
        break;
    }
  }

  // 1️⃣ Saturasi Rendah
  function toggleLowSaturation() {
    isLowSaturation = !isLowSaturation;
    document.body.style.filter = isLowSaturation ? "saturate(40%)" : "none";
    showToast(isLowSaturation ? "Mode saturasi rendah aktif" : "Saturasi normal");
  }

  // 2️⃣ Sembunyikan Gambar
  function toggleHideImages() {
    isHideImages = !isHideImages;
    document.querySelectorAll("img").forEach((img) => {
      img.style.display = isHideImages ? "none" : "block";
    });
    showToast(isHideImages ? "Semua gambar disembunyikan" : "Gambar ditampilkan");
  }

  // 3️⃣ Kontras Tinggi
  function toggleHighContrast() {
    isHighContrast = !isHighContrast;
    document.body.classList.toggle("high-contrast");
    if (isHighContrast) {
      const style = document.createElement("style");
      style.id = "highContrastStyle";
      style.innerHTML = `
        body, main, div, p, span, h1, h2, h3, h4, h5, h6 {
          background-color: black !important;
          color: yellow !important;
        }
        button, .btn, .bg-white, .rounded-lg {
          background-color: #222 !important;
          color: #fff !important;
          border: 1px solid yellow !important;
        }`;
      document.head.appendChild(style);
    } else {
      document.getElementById("highContrastStyle")?.remove();
    }
    showToast(isHighContrast ? "Mode kontras tinggi aktif" : "Kontras normal");
  }

  // 4️⃣ Text-to-Speech
//   function speakContent() {
//     if (!window.speechSynthesis) {
//       alert("Browser tidak mendukung fitur text-to-speech!");
//       return;
//     }
//     const text = document.querySelector("main").innerText;
//     const utterance = new SpeechSynthesisUtterance(text);
//     utterance.lang = "id-ID";
//     utterance.rate = 1;
//     speechSynthesis.speak(utterance);
//     showToast("Membacakan konten halaman...");
//   }

  // 5️⃣ Perbesar Ukuran Teks
  function toggleLargeText() {
    isLargeText = !isLargeText;
    document.body.style.fontSize = isLargeText ? "1.25rem" : "1rem";
    showToast(isLargeText ? "Teks diperbesar" : "Ukuran teks normal");
  }

  // 6️⃣ Reset
  function resetAccessibility() {
    document.body.style.filter = "none";
    document.body.style.fontSize = "1rem";
    document.querySelectorAll("img").forEach((img) => (img.style.display = "block"));
    document.getElementById("highContrastStyle")?.remove();
    isLowSaturation = isHideImages = isHighContrast = isLargeText = false;
    showToast("Tampilan dikembalikan ke normal");
  }

  // 🔔 Notifikasi ringan
  function showToast(message) {
    const toast = document.createElement("div");
    toast.className =
      "fixed bottom-8 right-8 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg animate-fadeIn z-[9999]";
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  }
});
