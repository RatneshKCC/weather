const cities = [
  { name: "Delhi", lat: 28.61, lon: 77.23 },
  { name: "London", lat: 51.50, lon: -0.12 },
  { name: "Tokyo", lat: 35.68, lon: 139.69 }
];

const container = document.getElementById("weather-container");
const loader = document.getElementById("loader");

function getWeatherEmoji(code) {

  if (code === 0) return "☀️";
  if (code <= 3) return "⛅";
  if (code <= 48) return "☁️";
  if (code <= 67) return "🌧️";
  if (code <= 77) return "❄️";
  if (code <= 99) return "⛈️";

  return "🌍";
}

function fetchWeather(city) {

  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current_weather=true`;

  return fetch(url)
    .then(res => res.json())
    .then(data => {
      return {
        city: city.name,
        temp: data.current_weather.temperature,
        code: data.current_weather.weathercode
      };
    });
}

const promises = cities.map(city => fetchWeather(city));

Promise.all(promises)
  .then(results => {

    loader.style.display = "none";

    results.forEach(data => {

      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <h2>${data.city}</h2>
        <div class="emoji">${getWeatherEmoji(data.code)}</div>
        <div class="temp">${data.temp}°C</div>
      `;

      container.appendChild(card);
    });
  })
  .catch(error => {

    loader.innerText = "Error loading weather data!";
    console.error(error);

  });