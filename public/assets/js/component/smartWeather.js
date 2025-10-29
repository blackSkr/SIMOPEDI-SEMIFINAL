// URL API Open-Meteo terbaru
const WEATHER_API = `https://api.open-meteo.com/v1/forecast?latitude=-0.4917&longitude=117.1458&hourly=temperature_2m,relative_humidity_2m,rain,wind_speed_120m,cloud_cover,temperature_80m&current_timezone=auto`;

/**
 * Mencari indeks data per jam yang paling dekat dengan jam saat ini.
 */
function getCurrentHourIndex(timeArray) {
  const now = new Date();
  let closestIndex = 0;
  let minDiff = Infinity;
  for (let i = 0; i < timeArray.length; i++) {
    const diff = Math.abs(new Date(timeArray[i]) - now);
    if (diff < minDiff) {
      minDiff = diff;
      closestIndex = i;
    }
  }
  return closestIndex;
}

/**
 * Menentukan deskripsi dan ikon cuaca berdasarkan data aktual.
 */
function deriveWeatherInfo(temp, humidity, rain, wind, cloud) {
  if (rain > 10) return { desc: "Hujan lebat", icon: "bi-cloud-rain-heavy text-blue-700" };
  if (rain > 2) return { desc: "Hujan sedang", icon: "bi-cloud-rain text-blue-600" };
  if (rain > 0) return { desc: "Gerimis", icon: "bi-cloud-drizzle text-blue-400" };

  if (cloud > 80) return { desc: "Mendung", icon: "bi-cloud text-gray-600" };
  if (cloud > 50) return { desc: "Sebagian berawan", icon: "bi-cloud-sun text-gray-500" };
  if (cloud < 30 && humidity < 70) return { desc: "Cerah", icon: "bi-brightness-high text-yellow-500" };

  if (humidity > 90 && cloud > 60) return { desc: "Lembap & mendung", icon: "bi-cloud-fog text-gray-400" };
  return { desc: "Berawan", icon: "bi-cloud text-gray-500" };
}

async function updateWeather() {
  try {
    const res = await fetch(WEATHER_API);
    if (!res.ok) throw new Error(`API Error: ${res.status}`);
    const data = await res.json();

    const hourIndex = getCurrentHourIndex(data.hourly.time);
    if (hourIndex < 0) throw new Error("Tidak dapat menemukan data cuaca untuk jam saat ini.");

    // Ambil data dari API
    const temp = data.hourly.temperature_2m[hourIndex].toFixed(1);
    const humidity = data.hourly.relative_humidity_2m[hourIndex];
    const rain = data.hourly.rain[hourIndex];
    const windKmh = data.hourly.wind_speed_120m[hourIndex];
    const windMs = (windKmh * 1000 / 3600).toFixed(1);
    const cloud = data.hourly.cloud_cover[hourIndex];

    // Tentukan deskripsi dan ikon cuaca
    const { desc, icon } = deriveWeatherInfo(temp, humidity, rain, windMs, cloud);

    // --- Update DOM Desktop ---
    document.getElementById("weather-temp").textContent = `${temp} °C`;
    document.getElementById("weather-desc").textContent = desc;
    document.getElementById("weather-humidity").textContent = `${humidity}%`;
    document.getElementById("weather-wind").textContent = `${windMs} m/s`;
    // document.getElementById("weatherIcon").className = `bi ${icon} text-3xl`;
    

    // --- Update DOM Mobile (jika ada) ---
    if (document.getElementById("weather-temp-mobile")) {
      document.getElementById("weather-temp-mobile").textContent = `${temp} °C`;
      document.getElementById("weather-desc-mobile").textContent = desc;
      document.getElementById("weather-humidity-mobile").innerHTML = `<i class="bi bi-droplet text-blue-500"></i> ${humidity}%`;
      document.getElementById("weather-wind-mobile").innerHTML = `<i class="bi bi-wind text-green-500"></i> ${windMs} m/s`;
    //   document.getElementById("weatherIconMobile").className = `bi ${icon} text-2xl`;
      // Tambahan update DOM


    }

  } catch (err) {
    console.warn("Gagal ambil cuaca:", err);
    const fallback = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    fallback("weather-desc", "Data Error");
    fallback("weather-temp", "N/A");
    fallback("weather-humidity", "N/A");
    fallback("weather-wind", "N/A");
    // document.getElementById("weatherIcon").className = `bi bi-cloud-slash text-3xl text-red-500`;
  }
}

// Jalankan pertama kali & perbarui tiap 10 menit
updateWeather();
setInterval(updateWeather, 600000);
