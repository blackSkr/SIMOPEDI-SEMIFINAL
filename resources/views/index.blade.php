<x-layout>
  <main class="bg-gray-100 py-5 px-3 sm:px-6 md:px-10 lg:px-16 xl:px-20" >
    
    {{-- 🌐 Floating Accessibility Button --}}
    <button id="accessibilityBtn"
      class="fixed bottom-5 right-5 z-50 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition duration-300 ease-in-out"
      title="Aksesibilitas">
      <i class="bi bi-universal-access text-xl"></i>
    </button>

<section
  class="relative bg-gradient-to-b from-blue-700 to-blue-900 text-white rounded-2xl shadow-md overflow-hidden mb-10"
  data-aos="fade-down">

  <!-- 🌆 Background -->
  <div class="absolute inset-0">
    <img src="{{ asset('images/banjir-1.png') }}" alt="Samarinda"
      class="w-full h-full object-cover brightness-50">
  </div>

  <!-- ✨ Konten -->
  <div
    class="relative z-10 flex flex-col justify-center items-center text-center h-[45vh] sm:h-[55vh] lg:h-[60vh] px-6 sm:px-10">

    <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-3">
      Selamat Datang di <span class="text-yellow-400">SIMOPEDI</span>
    </h1>

    <p class="text-blue-100 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
      Sistem Monitoring dan Peringatan Dini <br class="hidden sm:block" />Bencana Banjir Kota Samarinda.
    </p>
  </div>

  <!-- 🌊 Wave -->
  {{-- <svg class="absolute bottom-0 left-0 w-full" viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg">
    <path fill="#f9fafb" fill-opacity="1"
      d="M0,160L60,165.3C120,171,240,181,360,176C480,171,600,149,720,133.3C840,117,960,107,1080,122.7C1200,139,1320,181,1380,202.7L1440,224V320H0Z" />
  </svg> --}}
</section>






    {{-- ♿ Modal Aksesibilitas --}}
    <dialog id="accessibilityModal" class="modal">
      <div class="modal-box max-w-xl">
        <div class="flex justify-center mb-4">
          <img src="{{ asset('/images/logo.png') }}" alt="SIMOPEDI" class="w-1/3 sm:w-1/4">
        </div>

        <h3 class="font-bold text-lg mb-4 text-center">Fitur Aksesibilitas</h3>

        <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <button data-feature="low-saturation"
            class="access-btn flex flex-col items-center text-blue-500 bg-gray-100 hover:bg-blue-50 shadow-sm p-4 rounded-lg transition">
            <i class="bi bi-droplet-half text-2xl mb-2"></i>
            <p class="text-xs sm:text-sm font-semibold text-center">Saturasi Rendah</p>
          </button>

          <button data-feature="hide-images"
            class="access-btn flex flex-col items-center text-blue-500 bg-gray-100 hover:bg-blue-50 shadow-sm p-4 rounded-lg transition">
            <i class="bi bi-card-image text-2xl mb-2"></i>
            <p class="text-xs sm:text-sm font-semibold text-center">Sembunyikan Gambar</p>
          </button>

          <button data-feature="high-contrast"
            class="access-btn flex flex-col items-center text-blue-500 bg-gray-100 hover:bg-blue-50 shadow-sm p-4 rounded-lg transition">
            <i class="bi bi-brightness-high text-2xl mb-2"></i>
            <p class="text-xs sm:text-sm font-semibold text-center">Kontras Tinggi</p>
          </button>

          <button data-feature="large-text"
            class="access-btn flex flex-col items-center text-blue-500 bg-gray-100 hover:bg-blue-50 shadow-sm p-4 rounded-lg transition">
            <i class="bi bi-zoom-in text-2xl mb-2"></i>
            <p class="text-xs sm:text-sm font-semibold text-center">Perbesar Teks</p>
          </button>

          {{-- <button data-feature="dark-mode"
            class="access-btn flex flex-col items-center text-blue-500 bg-gray-100 hover:bg-blue-50 shadow-sm p-4 rounded-lg transition">
            <i class="bi bi-moon-stars text-2xl mb-2"></i>
            <p class="text-xs sm:text-sm font-semibold text-center">Mode Gelap</p>
          </button> --}}

          <button data-feature="reset"
            class="access-btn flex flex-col items-center text-blue-500 bg-gray-100 hover:bg-blue-50 shadow-sm p-4 rounded-lg transition">
            <i class="bi bi-arrow-counterclockwise text-2xl mb-2"></i>
            <p class="text-xs sm:text-sm font-semibold text-center">Reset Normal</p>
          </button>
        </div>

        <div class="modal-action mt-6">
          <form method="dialog">
            <button class="btn btn-primary">Tutup</button>
          </form>
        </div>
      </div>
    </dialog>

  

<!-- 🧭 HEADER -->
{{-- <header class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
  <div>
    <h1 class="text-3xl font-bold text-gray-800 tracking-tight flex items-center gap-2">
      SIMOPEDI
    </h1>
    <p class="text-sm text-gray-500 mt-1">
      Sistem Informasi Monitoring & Peringatan Dini Banjir
    </p>
  </div>
  <div class="flex items-center gap-2 bg-blue-50 px-3 py-2 rounded-xl text-blue-700 text-sm mt-4 sm:mt-0 font-medium shadow-sm border border-blue-100">
    <i class="bi bi-clock"></i>
    <span id="current-time">--:--</span>
  </div>
</header> --}}

<!-- 🌦️ CUACA SAAT INI -->
<section class="bg-white rounded-2xl shadow-md border border-gray-100 p-6 transition-all duration-300 hover:shadow-lg hover:border-blue-100 "
  data-aos="fade-up"
>
  <!-- Waktu -->
  <div
    class="flex items-center gap-2 bg-blue-50 px-3 py-2 rounded-xl text-blue-700 text-sm font-medium shadow-sm border border-blue-100 w-fit mb-4 sm:mb-6"
  >
    <i class="bi bi-clock text-base"></i>
    <span id="current-time">--:--</span>
  </div>

  <!-- Header Cuaca -->
  <div
    class="flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left"
  >
    <!-- Kiri: Deskripsi -->
    <div class="flex-1">
      <h2
        class="text-2xl sm:text-3xl font-semibold text-gray-800 flex items-center justify-center sm:justify-start gap-2 mb-1"
      >
        {{-- <i class="bi bi-geo-alt text-blue-600 text-xl"></i> --}}
        Cuaca Kota Samarinda
      </h2>
      <p id="weather-desc" class="text-gray-500 text-sm sm:text-base">
        Memuat data...
      </p>
    </div>

    <!-- Kanan: Ikon Cuaca -->
    {{-- <div
      class="flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-blue-50 border border-blue-100 shadow-inner"
    >
      <i id="weatherIcon" class="bi text-4xl sm:text-5xl text-gray-400"></i>
    </div> --}}
  </div>

  <!-- Statistik Cuaca -->
  <div
    class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-6 text-sm text-gray-700"
  >
    <!-- Item Template -->
    <div
      class="flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-white rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
    >
      <i class="bi bi-thermometer-half text-blue-500 text-lg mb-1"></i>
      <p class="text-xs text-gray-500">Suhu</p>
      <p id="weather-temp" class="text-xl font-semibold text-gray-800">– °C</p>
    </div>

    <div
      class="flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-white rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
    >
      <i class="bi bi-droplet text-blue-500 text-lg mb-1"></i>
      <p class="text-xs text-gray-500">Kelembapan</p>
      <p id="weather-humidity" class="text-xl font-semibold text-gray-800">–%</p>
    </div>

    <div
      class="flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-white rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
    >
      <i class="bi bi-wind text-blue-500 text-lg mb-1"></i>
      <p class="text-xs text-gray-500">Angin</p>
      <p id="weather-wind" class="text-xl font-semibold text-gray-800">– m/s</p>
    </div>

    <div
      class="flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-white rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
    >
      <i class="bi bi-cloud-rain text-blue-500 text-lg mb-1"></i>
      <p class="text-xs text-gray-500">Curah Hujan</p>
      <p id="weather-rain" class="text-xl font-semibold text-gray-800">– mm</p>
    </div>

    <div
      class="flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-white rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
    >
      <i class="bi bi-cloud text-blue-500 text-lg mb-1"></i>
      <p class="text-xs text-gray-500">Tutupan Awan</p>
      <p id="weather-cloud" class="text-xl font-semibold text-gray-800">–%</p>
    </div>

    <div
      class="flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-white rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
    >
      <i class="bi bi-sun text-yellow-500 text-lg mb-1"></i>
      <p class="text-xs text-gray-500">Kondisi</p>
      <p id="weather-condition" class="text-xl font-semibold text-gray-800">–</p>
    </div>
  </div>
</section>




    {{-- 🗺️ MAP SECTION --}}
    <div class="bg-gradient-to-br from-white to-gray-50 shadow-md rounded-xl p-5 mb-6 border border-gray-100 mt-6">

      <!-- 🔹 Header -->
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3 ">
        <div class="flex items-center gap-2">
          <div class="h-8 w-8 bg-blue-100 text-blue-600 flex items-center justify-center rounded-lg">
            <i class="bi bi-map"></i>
          </div>
          <h2 class="text-lg font-bold text-gray-800 tracking-tight">Peta Aktivitas Sensor</h2>
        </div>

        <!-- 🔘 Tombol Aksi -->
        <div class="flex flex-wrap gap-2">
          <button id="btn-simulate-flood"
            class="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white py-1.5 px-3 rounded-md shadow-sm flex items-center gap-1 text-sm transition-all duration-200">
            <i class="bi bi-cloud-drizzle"></i> Simulasi
          </button>

          <button id="btn-reset-flood"
            class="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-1.5 px-3 rounded-md shadow-sm flex items-center gap-1 text-sm transition-all duration-200">
            <i class="bi bi-arrow-repeat"></i> Reset
          </button>

          <button id="my-location" title="Cek Lokasi Saya"
            class="bg-gray-100 hover:bg-gray-200 text-gray-700 py-1.5 px-2 rounded-md shadow-sm flex items-center justify-center transition-all duration-200">
            <i class="bi bi-geo-alt"></i>
          </button>

          <button id="fullscreen-map" title="Layar Penuh"
            class="bg-gray-100 hover:bg-gray-200 text-gray-700 py-1.5 px-2 rounded-md shadow-sm flex items-center justify-center transition-all duration-200">
            <i class="bi bi-fullscreen"></i>
          </button>
        </div>
      </div>

      <!-- 🗺️ Map -->
      <div id="map"
        class="w-full h-[360px] sm:h-[420px] lg:h-[500px] rounded-xl overflow-hidden border border-gray-200 relative">
        <!-- Optional overlay loading (kalau mau dinamis) -->
        <div id="map-loading"
          class="absolute inset-0 bg-white/70 backdrop-blur-sm flex items-center justify-center text-gray-600 text-sm hidden">
          <i class="bi bi-arrow-repeat animate-spin text-lg mr-2"></i> Memuat data peta...
        </div>
      </div>

      <!-- 📘 Info Box di bawah map -->
      <div
        class="mt-5 bg-blue-50/80 border border-blue-100 rounded-lg p-4 flex flex-col sm:flex-row sm:items-start gap-3 text-sm text-gray-700 leading-relaxed">
        <div class="flex-shrink-0">
          <div class="h-8 w-8 bg-blue-100 flex items-center justify-center rounded-full">
            <i class="bi bi-info-circle-fill text-blue-600 text-base"></i>
          </div>
        </div>
        <p class="flex-1">
          Peta ini menampilkan <span class="font-semibold text-blue-700">aktivitas sensor dan area terdampak secara
            real-time</span>. Sensor ditempatkan di titik strategis Kota Samarinda yang rawan banjir untuk mendukung
          pemantauan cepat dan akurat. Tekan <i class="bi bi-geo-alt text-gray-600"></i> untuk mendeteksi lokasi Anda atau 
          <i class="bi bi-fullscreen text-gray-600"></i> untuk memperluas tampilan peta.
        </p>
      </div>
    </div>



    <!-- 🔘 Tombol Info Status -->
    <div class="flex items-center justify-end mb-3">
      <button id="infoStatusBtn"
        class="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-medium transition">
        <i class="bi bi-info-circle"></i> Arti Status
      </button>
    </div>

    <!-- 🧠 Modal Penjelasan Status -->
    <dialog id="statusInfoModal" class="modal">
      <div class="modal-box max-w-md p-6 rounded-xl">
        <h3 class="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
          <i class="bi bi-activity text-blue-600"></i> Arti Level Status Sensor
        </h3>

        <div class="space-y-3">
          <div class="flex items-start gap-3 p-3 bg-green-50 rounded-lg border-l-4 border-green-500">
            <i class="bi bi-check-circle-fill text-green-600 text-xl"></i>
            <div>
              <p class="font-semibold text-green-700">Aman</p>
              <p class="text-gray-600 text-sm leading-snug">
                Kondisi normal dan aman banget nih, ketinggian air masih dalam batas wajar dan tidak berpotensi banjir.
              </p>
            </div>
          </div>

          <div class="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
            <i class="bi bi-exclamation-triangle-fill text-yellow-500 text-xl"></i>
            <div>
              <p class="font-semibold text-yellow-700">Waspada</p>
              <p class="text-gray-600 text-sm leading-snug">
                Hati-hati yaa, Ketinggian air meningkat signifikan, dapat berpotensi menyebabkan banjir dan longsor.
              </p>
            </div>
          </div>

          <div class="flex items-start gap-3 p-3 bg-red-50 rounded-lg border-l-4 border-red-500">
            <i class="bi bi-exclamation-octagon-fill text-red-600 text-xl"></i>
            <div>
              <p class="font-semibold text-red-700">Bahaya</p>
              <p class="text-gray-600 text-sm leading-snug">
                DARURAT !!!! Air melampaui ambang aman. Risiko banjir tinggi — segera lakukan tindakan darurat.
              </p>
            </div>
          </div>
        </div>

        <div class="modal-action mt-6">
          <form method="dialog">
            <button class="btn btn-primary bg-blue-600 hover:bg-blue-700 text-white">Tutup</button>
          </form>
        </div>
      </div>
    </dialog>


    {{-- 📊 INFORMASI SENSOR --}}
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">

      <!-- Tinggi Air -->
      <div class="bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 rounded-2xl p-4 flex justify-between items-center">
        <div>
          <p class="font-medium text-gray-700">Tinggi Air</p>
          <p class="text-gray-600 text-sm mt-1 flex items-center gap-1">
            <span id="dataTinggiAir" class="font-semibold text-gray-800 text-base">--</span> cm
          </p>
        </div>
        <div class="bg-blue-50 p-3 rounded-full">
          <i class="bi bi-water text-blue-600 text-xl"></i>
        </div>
      </div>

      <!-- Curah Hujan -->
      <div class="bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 rounded-2xl p-4 flex justify-between items-center">
        <div>
          <p class="font-medium text-gray-700">Curah Hujan</p>
          <p class="text-gray-600 text-sm mt-1 flex items-center gap-1">
            <span id="dataCurahHujan" class="font-semibold text-gray-800 text-base">--</span> mm
          </p>
        </div>
        <div class="bg-orange-50 p-3 rounded-full">
          <i class="bi bi-cloud-rain text-orange-600 text-xl"></i>
        </div>
      </div>

      <!-- Status -->
      <div class="bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 rounded-2xl p-4 flex justify-between items-center">
        <div>
          <p class="font-medium text-gray-700">Status</p>
          <p id="dataStatusKondisi" class="font-semibold text-green-600 text-sm mt-1">Aman</p>
        </div>
        <div class="bg-green-50 p-3 rounded-full">
          <i class="bi bi-circle-fill text-green-600 text-xl"></i>
        </div>
      </div>

    </div>


    {{-- 📈 CHART --}}
    <div class="bg-white rounded-lg shadow-lg mb-5 overflow-hidden">
      <div class="p-4 border-b">
        <p class="font-bold text-gray-700">Diagram Data Sensor</p>
        <h4 id="changeSensorTitle" class="text-sm text-gray-500">S001</h4>
      </div>
      <div class="p-4 sm:p-6">
        <canvas id="myChart"></canvas>
      </div>
    </div>

    {{-- 🤝 PARTNER SECTION --}}
    {{-- 🤝 PARTNER SECTION --}}
    <section class="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-lg mb-10 overflow-hidden">
      <div class="text-center py-10 px-6 border-b border-blue-200">
        <h2 class="text-3xl font-extrabold text-gray-800 flex items-center justify-center gap-3">
        Mitra & Kolaborasi Strategis
        </h2>
        <p class="mt-3 text-gray-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Kami bekerja sama dengan berbagai lembaga untuk menghadirkan solusi <span class="font-semibold">mitigasi bencana berbasis Website dan Internet of Things</span> 
          dan sistem peringatan dini yang terintegrasi dan terpercaya.
        </p>
      </div>

      <!-- Carousel Wrapper -->
      <div class="relative">
        <div id="partnerCarousel" class="flex gap-6 overflow-x-auto snap-x snap-mandatory px-6 sm:px-10 py-10 scroll-smooth">
          
          <!-- Card Item -->
          <div class="snap-center min-w-[220px] sm:min-w-[250px] bg-white rounded-xl shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 p-5 text-center">
            <div class="flex justify-center">
              <img src="{{ asset('/images/disdamkar.png') }}" alt="Disdamkar" class="w-20 h-20 object-contain mb-3">
            </div>
            <h3 class="font-semibold text-gray-800 text-lg">Disdamkar</h3>
            <p class="text-gray-500 text-sm mt-1 leading-snug">
              Penanganan darurat lapangan dan koordinasi evakuasi saat kejadian bencana.
            </p>
          </div>

          <div class="snap-center min-w-[220px] sm:min-w-[250px] bg-white rounded-xl shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 p-5 text-center">
            <div class="flex justify-center">
              <img src="{{ asset('/images/bmkg.png') }}" alt="BMKG" class="w-20 h-20 object-contain mb-3">
            </div>
            <h3 class="font-semibold text-gray-800 text-lg">BMKG</h3>
            <p class="text-gray-500 text-sm mt-1 leading-snug">
              Penyedia data cuaca, hujan, dan potensi banjir untuk sistem peringatan dini.
            </p>
          </div>

          <div class="snap-center min-w-[220px] sm:min-w-[250px] bg-white rounded-xl shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 p-5 text-center">
            <div class="flex justify-center">
              <img src="{{ asset('/images/bpbd.png') }}" alt="BPBD" class="w-20 h-20 object-contain mb-3">
            </div>
            <h3 class="font-semibold text-gray-800 text-lg">BPBD</h3>
            <p class="text-gray-500 text-sm mt-1 leading-snug">
              Pengawasan dan koordinasi kebijakan daerah dalam kesiapsiagaan dan respon bencana.
            </p>
          </div>

          <div class="snap-center min-w-[220px] sm:min-w-[250px] bg-white rounded-xl shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 p-5 text-center">
            <div class="flex justify-center">
              <img src="{{ asset('/images/kominfo.png') }}" alt="Kominfo" class="w-20 h-20 object-contain mb-3">
            </div>
            <h3 class="font-semibold text-gray-800 text-lg">Kominfo</h3>
            <p class="text-gray-500 text-sm mt-1 leading-snug">
              Mendukung penyebaran informasi publik dan infrastruktur komunikasi nasional.
            </p>
          </div>

          <div class="snap-center min-w-[220px] sm:min-w-[250px] bg-white rounded-xl shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 p-5 text-center">
            <div class="flex justify-center">
              <img src="{{ asset('/images/polnes-logo.png') }}" alt="POLNES" class="w-20 h-20 object-contain mb-3">
            </div>
            <h3 class="font-semibold text-gray-800 text-lg">POLNES</h3>
            <p class="text-gray-500 text-sm mt-1 leading-snug">
              Pengembangan teknologi, riset, dan inovasi sistem digital untuk mitigasi bencana.
            </p>
          </div>
        </div>

        <!-- Carousel Navigation -->
        <div class="absolute inset-y-0 left-0 flex items-center">
          <button id="prevBtn" class="p-2 rounded-full bg-white shadow hover:bg-blue-50">
            <i class="bi bi-chevron-left text-gray-700"></i>
          </button>
        </div>
        <div class="absolute inset-y-0 right-0 flex items-center">
          <button id="nextBtn" class="p-2 rounded-full bg-white shadow hover:bg-blue-50">
            <i class="bi bi-chevron-right text-gray-700"></i>
          </button>
        </div>
      </div>

      <div class="px-6 sm:px-10 pb-8 text-center">
        <p class="text-gray-600 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto">
          Melalui sinergi lintas lembaga, kami membangun sistem yang tidak hanya <span class="font-semibold">memantau kondisi secara real-time</span>,
          tetapi juga mempercepat proses <span class="font-semibold">respon dan koordinasi di lapangan</span> demi keselamatan masyarakat.
        </p>
      </div>
    </section>





      <div class="p-6 sm:p-10 text-sm sm:text-base text-gray-700 leading-relaxed">
        Dalam rangka mendukung upaya penanggulangan dan mitigasi risiko bencana,
        kami menjalin kerja sama dengan Dinas Pemadam Kebakaran, BMKG, BPBD, Kominfo,
        dan Pemerintah Daerah untuk menghadirkan sistem deteksi dan peringatan dini
        berbasis IoT yang terintegrasi dengan peta kota Samarinda.
      </div>
    </div>
  </main>

  {{-- 🎧 Script Section --}}
  <x-slot:script>
    <script>
      // JS interaksi tombol
      const infoStatusBtn = document.getElementById('infoStatusBtn');
      const statusInfoModal = document.getElementById('statusInfoModal');

      infoStatusBtn.addEventListener('click', () => {
        statusInfoModal.showModal();
      });
    </script>
        <!-- Carousel JS -->
    <script>
      const carousel = document.getElementById('partnerCarousel');
      document.getElementById('nextBtn').addEventListener('click', () => {
        carousel.scrollBy({ left: 260, behavior: 'smooth' });
      });
      document.getElementById('prevBtn').addEventListener('click', () => {
        carousel.scrollBy({ left: -260, behavior: 'smooth' });
      });
    </script>

    <script src="{{ asset('assets/js/accessibility.js') }}"></script>
    <script src="{{ asset('assets/js/component/spotlightGuide.js') }}"></script>
    <script type="module">
      import { spotlight } from 'https://cdn.jsdelivr.net/gh/cttricks/spotlight.js/dist/spotlight.min.js';
      const Spotlight = await spotlight();
      Spotlight.start();
    </script>
  </x-slot:script>
</x-layout>
