function getWeather() {
    const city = document.getElementById("city").value.trim();
    const result = document.getElementById("result");

    if (!city) {
        result.innerText = "Please enter a city name";
        return;
    }

    const apiKey = "96c580b5b398fdb252fab1877f74453f";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.cod != 200) {
                result.innerText = "City not found";
                return;
            }

            result.innerHTML = `
                <h3>${data.name}</h3>
                <p>Temperature: ${data.main.temp} °C</p>
                <p>Weather: ${data.weather[0].description}</p>
            `;
        })
        .catch(() => {
            result.innerText = "Error fetching data";
        });
}
