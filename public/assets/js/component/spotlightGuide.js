// spotlightGuide.js — Versi Transparan & Dinamis
document.addEventListener("DOMContentLoaded", () => {
  const steps = [
    {
      element: "#map",
      title: "🗺️ Peta Aktivitas Sensor",
      description:
        "Menampilkan lokasi sensor banjir di Samarinda secara realtime. Klik marker untuk melihat detail kondisi sensor."
    },
    {
      element: "#dataTinggiAir",
      title: "🌊 Ketinggian Air",
      description:
        "Menunjukkan tinggi air dari sensor aktif saat ini (dalam cm). Data diperbarui secara realtime."
    },
    {
      element: "#dataCurahHujan",
      title: "☔ Curah Hujan",
      description:
        "Menampilkan intensitas curah hujan (mm/jam) dari area sensor."
    },
    {
      element: "#dataStatusKondisi",
      title: "🚨 Status Kondisi",
      description:
        "Menunjukkan status lingkungan: Aman, Siaga 1, Siaga 2, atau Darurat."
    },
    {
      element: "#myChart",
      title: "📈 Grafik Realtime",
      description:
        "Grafik ini menampilkan perubahan ketinggian air dan curah hujan setiap 3 detik."
    },
    {
      element: "#accessibilityBtn",
      title: "♿ Fitur Aksesibilitas",
      description:
        "Klik tombol biru kanan bawah untuk mode gelap, teks besar, atau kontras tinggi."
    }
  ];

  let current = 0;

  // ---------- Membuat overlay transparan ----------
  function createOverlay() {
    const overlay = document.createElement("div");
    overlay.id = "spotlight-overlay";
    overlay.className =
      "fixed inset-0 z-[9999] transition-all duration-500";
    overlay.innerHTML = `
      <div id="spotlight-hole" class="absolute inset-0 pointer-events-none"></div>
      <div id="spotlight-tooltip" 
           class="absolute bg-white shadow-2xl rounded-xl p-4 w-72 max-w-[90vw]
                  transition-all duration-300 border border-gray-100">
        <h2 class="font-bold text-blue-600 text-sm mb-1"></h2>
        <p class="text-gray-700 text-xs leading-relaxed"></p>
        <div class="flex justify-between items-center mt-3 text-xs">
          <span id="spotlight-step" class="text-gray-400"></span>
          <div class="flex gap-2">
            <button id="spotlight-prev" class="px-2 py-1 bg-gray-200 rounded-md">←</button>
            <button id="spotlight-next" class="px-3 py-1 bg-blue-600 text-white rounded-md">→</button>
          </div>
        </div>
        <button id="spotlight-skip" 
          class="absolute -top-3 -right-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full shadow">×</button>
      </div>
    `;
    document.body.appendChild(overlay);
  }

  // ---------- Menampilkan langkah ----------
  function showStep(index) {
    const step = steps[index];
    const el = document.querySelector(step.element);
    if (!el) return;

    const overlay = document.getElementById("spotlight-overlay");
    const tooltip = overlay.querySelector("#spotlight-tooltip");
    const hole = overlay.querySelector("#spotlight-hole");

    // ambil posisi elemen
    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // efek lubang transparan
    hole.style.clipPath = `circle(${Math.max(rect.width, rect.height) / 1.8}px at ${centerX}px ${centerY}px)`;

    // isi teks tooltip
    tooltip.querySelector("h2").textContent = step.title;
    tooltip.querySelector("p").textContent = step.description;
    tooltip.querySelector("#spotlight-step").textContent = `Langkah ${index + 1} dari ${steps.length}`;

    // tentukan posisi tooltip agar tidak menutupi elemen
    const tooltipRect = tooltip.getBoundingClientRect();
    let top = centerY + rect.height / 2 + 20;
    let left = centerX - tooltipRect.width / 2;

    // jika tooltip keluar layar bawah
    if (top + tooltipRect.height > window.innerHeight - 20)
      top = centerY - rect.height / 2 - tooltipRect.height - 20;

    // jika tooltip keluar kiri / kanan
    if (left < 10) left = 10;
    if (left + tooltipRect.width > window.innerWidth - 10)
      left = window.innerWidth - tooltipRect.width - 10;

    tooltip.style.top = `${top}px`;
    tooltip.style.left = `${left}px`;

    // highlight elemen target
    el.classList.add("ring-4", "ring-blue-400", "rounded-lg", "transition");

    // tombol navigasi
    const prev = tooltip.querySelector("#spotlight-prev");
    const next = tooltip.querySelector("#spotlight-next");
    const skip = tooltip.querySelector("#spotlight-skip");

    prev.disabled = index === 0;
    prev.classList.toggle("opacity-50", index === 0);
    next.textContent = index < steps.length - 1 ? "→" : "Selesai";

    prev.onclick = () => {
      el.classList.remove("ring-4", "ring-blue-400");
      if (current > 0) current--;
      showStep(current);
    };

    next.onclick = () => {
      el.classList.remove("ring-4", "ring-blue-400");
      if (current < steps.length - 1) {
        current++;
        showStep(current);
      } else {
        closeSpotlight();
      }
    };

    skip.onclick = closeSpotlight;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  // ---------- Tutup ----------
  function closeSpotlight() {
    const overlay = document.getElementById("spotlight-overlay");
    if (overlay) overlay.remove();
    document.querySelectorAll(".ring-4").forEach(e => e.classList.remove("ring-4", "ring-blue-400"));
  }

  // ---------- Mulai ----------
  function startSpotlight() {
    if (document.getElementById("spotlight-overlay")) return;
    current = 0;
    createOverlay();
    setTimeout(() => showStep(current), 300);
  }

  // Jalankan sekali saat pertama kali
  if (!localStorage.getItem("spotlightShown")) {
    setTimeout(() => {
      startSpotlight();
      localStorage.setItem("spotlightShown", "true");
    }, 1500);
  }

  // Shortcut manual (Alt + T)
  window.addEventListener("keydown", e => {
    if (e.altKey && e.key.toLowerCase() === "t") startSpotlight();
  });
});
