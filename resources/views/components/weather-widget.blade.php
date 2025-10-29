<!-- 🌤️ Weather Widget -->
<!-- versi mobile: muncul di bawah header -->
<div id="weatherWidgetMobile"
    class="sm:hidden bg-white rounded-lg shadow p-4 mb-3 text-sm w-full">
  <div class="flex items-center gap-3">
    <i id="weatherIconMobile" class="bi bi-cloud text-blue-500 text-2xl"></i>
    <div class="flex-1">
      <div class="flex justify-between">
        <p class="font-bold text-gray-800">Samarinda</p>
        <span id="weather-temp-mobile" class="text-gray-700 font-semibold">-- °C</span>
      </div>
      <p id="weather-desc-mobile" class="text-xs text-gray-500 italic">Memuat...</p>
      <div class="flex gap-4 text-xs text-gray-600 mt-1">
        <span id="weather-humidity-mobile"><i class="bi bi-droplet text-blue-500"></i> --%</span>
        <span id="weather-wind-mobile"><i class="bi bi-wind text-green-500"></i> -- m/s</span>
      </div>
    </div>
  </div>
</div>

<!-- versi desktop: floating card di kanan atas -->
<div id="weatherWidgetDesktop"
    class="hidden sm:block absolute top-5 right-5 bg-white/90 backdrop-blur-md rounded-xl shadow-lg p-4 text-sm z-50 w-56">
  <div class="flex items-center gap-3">
    <i id="weatherIcon" class="bi bi-cloud-sun text-yellow-500 text-3xl"></i>
    <div>
      <p class="font-bold text-gray-800 text-base">Samarinda</p>
      <p id="weather-temp" class="text-gray-700 text-lg font-semibold">-- °C</p>
      <p id="weather-desc" class="text-xs text-gray-500 italic">Memuat...</p>
    </div>
  </div>
  <div class="flex justify-between items-center mt-3 text-xs text-gray-600">
    <div class="flex items-center gap-1">
      <i class="bi bi-droplet text-blue-500"></i>
      <span id="weather-humidity">--%</span>
    </div>
    <div class="flex items-center gap-1">
      <i class="bi bi-wind text-green-500"></i>
      <span id="weather-wind">-- m/s</span>
    </div>
  </div>
</div>
