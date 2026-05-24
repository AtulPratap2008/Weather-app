
const API_URL = "https://api.openweathermap.org/data/2.5/weather";
const API_KEY = "65a3b31a37357e1408998aa05a545a77";

let getWeatherInfo = async (city) => {
  try {
    let response = await fetch(`
      ${API_URL}?q=${city}&appid=${API_KEY}&units=metric
    `);
    let jsonResponce = await response.json();
    if (!response.ok) {
      showError();
      return;
    }
    // You can handle the data as needed
    let weatherData = {
      temp: jsonResponce.main.temp,
    //   humidity: jsonResponce.main.humidity,
    //   temp_min: jsonResponce.main.temp_min,
    //   temp_max: jsonResponce.main.temp_max,
    //   feels_like: jsonResponce.main.feels_like,
      weather: jsonResponce.weather[0].description,
      city: jsonResponce.name,
    };
    console.log(weatherData);
    updateWeatherData(weatherData);
  } catch (err) {
    showError();
    throw err;
  }
};

// Function to update weather info in HTML
function updateWeatherData(data) {
  document.getElementById("city-name").innerText = data.city;
  document.getElementById(
    "temperature"
  ).innerText = `Temp: ${data.temp} °C (Feels like: ${data.feels_like} °C)`;
  document.getElementById(
    "description"
  ).innerText = `Weather: ${data.weather}`;

  document.getElementById("weather-info").classList.remove("hidden");
  document.getElementById("error-message").classList.add("hidden");
}

// Function to show error
function showError() {
  document.getElementById("weather-info").classList.add("hidden");
  document.getElementById("error-message").classList.remove("hidden");
}

// Event Listener for button
document.getElementById("get-weather-btn").addEventListener("click", () => {
  const city = document.getElementById("city-input").value;
  if (city) {
    getWeatherInfo(city);
  }
});