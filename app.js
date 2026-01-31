const API_KEY = "b9f4a44f01324ba4a0635758261901";

const ui = {
    form: document.getElementById("searchForm"),
    input: document.getElementById("cityInput"),
    loader: document.getElementById("loading"),
    error: document.getElementById("error"),
    errorMsg: document.getElementById("errorMsg"),
    dash: document.getElementById("dashboard"),
    city: document.getElementById("cityName"),
    time: document.getElementById("localTime"),
    temp: document.getElementById("tempValue"),
    desc: document.getElementById("conditionText"),
    icon: document.getElementById("mainIcon"),
    feels: document.getElementById("feelsLike"),
    hum: document.getElementById("humidity"),
    wind: document.getElementById("wind"),
    vis: document.getElementById("vis"),
    uv: document.getElementById("uv"),
    forecast: document.getElementById("forecastContainer")
};

async function fetchWeather(city) {
    ui.loader.classList.remove("hidden");
    ui.error.classList.add("hidden");
    ui.dash.classList.add("hidden");

    try {
        const res = await fetch(
            `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=3`
        );
        const data = await res.json();
        if (data.error) throw new Error(data.error.message);
        updateUI(data);
    } catch (e) {
        ui.errorMsg.textContent = e.message;
        ui.error.classList.remove("hidden");
    } finally {
        ui.loader.classList.add("hidden");
    }
}

function updateUI(data) {
    const { location, current, forecast } = data;

    ui.city.textContent = location.region
        ? `${location.name}, ${location.region}`
        : location.name;

    ui.time.textContent = location.country + " • " + location.localtime;
    ui.temp.textContent = Math.round(current.temp_c);
    ui.desc.textContent = current.condition.text;
    ui.icon.src = current.condition.icon;
    ui.feels.textContent = Math.round(current.feelslike_c);
    ui.hum.textContent = current.humidity + "%";
    ui.wind.textContent = current.wind_kph + " km/h";
    ui.vis.textContent = current.vis_km + " km";
    ui.uv.textContent = current.uv;

    ui.forecast.innerHTML = "";
    forecast.forecastday.forEach(day => {
        const d = new Date(day.date).toLocaleDateString("en-US", { weekday: "long" });
        ui.forecast.innerHTML += `
            <div class="flex justify-between items-center">
                <span class="font-bold">${d}</span>
                <img src="${day.day.condition.icon}" class="w-10">
                <span class="font-bold">
                    ${Math.round(day.day.maxtemp_c)}° /
                    ${Math.round(day.day.mintemp_c)}°
                </span>
            </div>
        `;
    });

    ui.dash.classList.remove("hidden");
    lucide.createIcons();
}

ui.form.onsubmit = e => {
    e.preventDefault();
    if (ui.input.value.trim()) fetchWeather(ui.input.value.trim());
};

window.onload = () => {
    lucide.createIcons();
    fetchWeather("London");
};
