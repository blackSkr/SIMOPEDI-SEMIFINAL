<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>SIMOPEDI</title>


  <link rel="icon" type="image/png" href="{{ asset('images/image copy.png') }}">

  {{-- FONT & TAILWIND --}}
  <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">

  {{-- LEAFLET CORE --}}
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>

  <script src="https://unpkg.com/esri-leaflet@3.0.12/dist/esri-leaflet.js"></script>
  <script src="https://unpkg.com/esri-leaflet-geocoder@3.1.4/dist/esri-leaflet-geocoder.js"></script>
  <link rel="stylesheet" href="https://unpkg.com/esri-leaflet-geocoder@3.1.4/dist/esri-leaflet-geocoder.css"> 

  {{-- MARKER CLUSTER --}}
  <link rel="stylesheet" href="https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.css" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.Default.css" />
  <script src="https://unpkg.com/leaflet.markercluster@1.5.3/dist/leaflet.markercluster.js"></script>

  {{-- BOOTSTRAP ICONS & DAISYUI --}}
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.1/font/bootstrap-icons.min.css">
  <link href="https://cdn.jsdelivr.net/npm/daisyui@5" rel="stylesheet" type="text/css" />

  {{-- ALPINE.JS --}}
  <script defer src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js"></script>


  {{-- STYLE KHUSUS MARKER --}}
  <style>
    * { font-family: "Inter", sans-serif; }
    .flood-marker { position: relative; width: var(--size); height: var(--size); opacity: var(--opacity); }
    .flood-marker .dot { position: absolute; inset: 0; background: var(--color); border-radius: 50%; box-shadow: 0 0 10px var(--color); z-index: 2; }
    .flood-marker .pulse { position: absolute; inset: 0; border-radius: 50%; background: var(--color); opacity: .22; transform: scale(.85); animation: pulseAnim 2.4s infinite ease-out; z-index: 1; }
    .flood-marker .badge { position: absolute; top: -18px; left: 50%; transform: translateX(-50%); padding: 1px 6px; font-size: 11px; font-weight: 600; background: #fffffff2; color: #111827; border: 1px solid #e5e7eb; border-radius: 999px; box-shadow: 0 2px 6px rgba(0,0,0,.08); }
    @keyframes fadeIn {
  from { opacity: 0; transform: scale(0.98); }
  to { opacity: 1; transform: scale(1); }
}
.animate-fadeIn { animation: fadeIn 0.3s ease-in-out; }
  </style>
</head>

<body class="bg-gray-50 relative overflow-x-hidden">
  {{-- 🧭 NAVBAR --}}
  <x-navbar />

  {{-- 🌎 PAGE CONTENT --}}
  <main class="px-4 md:px-16 xl:px-20 py-5 relative">
    
    {{-- 🚨 ALERT BAR --}}
    {{-- <x-alert-bar /> --}}

    {{-- 🧮 PANEL STATUS KOTA --}}
    {{-- <x-panel-status /> --}}

    {{-- 🌤️ WEATHER WIDGET --}}
    {{-- <x-weather-widget /> --}}

    {{-- 📊 KONTEN UTAMA --}}
    {{ $slot }}

    {{-- 📍 MODAL INFO SENSOR --}}
    {{-- <x-sensor-info /> --}}

    {{-- 🧠 INSIGHT CARD --}}
    {{-- <x-insight-card /> --}}
  </main>

  {{-- ⚓ FOOTER --}}
  <x-footer />

  {{-- 📦 LIBRARY CORE --}}
  <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
  <script src="https://cdn.jsdelivr.net/npm/chart.js@3.3.2"></script>
  <script src="https://cdn.jsdelivr.net/npm/luxon@1.27.0"></script>
  <script src="https://cdn.jsdelivr.net/npm/chartjs-adapter-luxon@1.0.0"></script>
  <script src="https://cdn.jsdelivr.net/npm/chartjs-plugin-streaming@2.0.0"></script>

  {{-- 🧩 CUSTOM DASHBOARD CORE --}}
  <script src="{{ asset('assets/js/animations.js') }}"></script>
  <script src="{{ asset('assets/js/customMap.js') }}"></script>
  {{-- <script src="{{ asset('assets/js/checkLocationStatus.js') }}"></script> --}}
  <script src="{{ asset('assets/js/liveData.js') }}"></script>
  <script src="{{ asset('assets/js/simulateFlood.js') }}"></script>
  <script src="{{ asset('assets/js/resetFlood.js') }}"></script>
  <script src="{{ asset('assets/js/script.js') }}"></script>

  {{-- 🧠 SMART COMPONENT SCRIPTS --}}
  {{-- <script src="{{ asset('assets/js/component/smartStatus.js') }}"></script> --}}
  <script src="{{ asset('assets/js/component/smartWeather.js') }}"></script>
  {{-- <script src="{{ asset('assets/js/component/smartAlert.js') }}"></script> --}}
  {{-- <script src="{{ asset('assets/js/component/sensorInfo.js') }}"></script> --}}
  {{-- <script src="{{ asset('assets/js/component/smartInsight.js') }}"></script> --}}

  {{-- 🔧 SLOT KHUSUS HALAMAN --}}
  {{ $script ?? '' }}
</body>
</html>
