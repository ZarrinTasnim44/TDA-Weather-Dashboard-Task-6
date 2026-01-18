const apiKey = "074f57f0a8787be806b4f9165782efed";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const currentWeather = document.getElementById("currentWeather");
const forecast = document.getElementById("forecast");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

// Load last searched city when page loads
loadCity();

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city !== "") {
        getWeather(city);
    }
});

async function getWeather(city) {
    try {
        loading.classList.remove("hidden");
        error.textContent = "";
        currentWeather.innerHTML = "";
        forecast.innerHTML = "";

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
        );

        if (!response.ok) {
            const errData = await response.json();
            throw new Error(errData.message || "Unable to fetch weather");
        }

        const data = await response.json();
        displayCurrentWeather(data);
        saveCity(city);
        getForecast(city);

    } catch (err) {
        error.textContent = err.message;
    } finally {
        loading.classList.add("hidden");
    }
}

function displayCurrentWeather(data) {
    currentWeather.innerHTML = `
        <h2>${data.name}</h2>
        <p>Temperature: ${data.main.temp} °C</p>
        <p>Humidity: ${data.main.humidity}%</p>
        <p>Weather: ${data.weather[0].description}</p>
    `;
}

async function getForecast(city) {
    const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`
    );

    const data = await response.json();
    forecast.innerHTML = "<h3>5-Day Forecast</h3>";

    for (let i = 0; i < data.list.length; i += 8) {
        const day = data.list[i];
        forecast.innerHTML += `
            <div class="forecast-item">
                <p>${day.dt_txt.split(" ")[0]}</p>
                <p>${day.main.temp} °C</p>
                <p>${day.weather[0].description}</p>
            </div>
        `;
    }
}

function saveCity(city) {
    localStorage.setItem("lastCity", city);
}

function loadCity() {
    const savedCity = localStorage.getItem("lastCity");
    if (savedCity) {
        cityInput.value = savedCity;
        getWeather(savedCity);
    }
}
