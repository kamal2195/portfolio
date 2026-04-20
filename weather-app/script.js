const apiKey = "99bc521583b0976b08b1b74107f518b5";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");

async function checkWeather(city) {
    if (!city) return;

    try {
        const response = await fetch(`${apiUrl}${city}&appid=${apiKey}&units=metric`);

        if (!response.ok) {
            console.log("Status Error:", response.status);
            alert("City not found");
            return;
        }

        const data = await response.json();
        

        // Update UI
        document.getElementById("condition").innerText =
            data.weather[0].main + " in " + data.name;

        document.getElementById("temp").innerText =
            Math.round(data.main.temp) + "°C";

        // Fix icon URL
        const iconCode = data.weather[0].icon;
        document.getElementById("weather-icon").src =
            `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    } catch (error) {
        console.error("Connection error:", error);
    }
}

searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});

// Load default city
checkWeather("London");
