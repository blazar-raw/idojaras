
const button = document.getElementById("keres");

button.addEventListener("click", getWeather);

const input = document.getElementById("varosInput");
const dropdown = document.getElementById("dropdown");

const modal = document.getElementById("ablak");
const modalContent = document.getElementById("modalContent");

console.log("listener ready");
input.addEventListener("input", async () => {
    const query = input.value;
    if(query.length < 2) {
        dropdown.innerHTML = "";
        return;
    }

    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${query}`
    );

    const data = await response.json();

    if(!data.results){
        dropdown.innerHTML = "";
        return;
    }

    dropdown.innerHTML = data.results
        .slice(0, 5)
        .map(city => {
            return `<div class="item">${city.name}</div>`;
        })
        .join("");
});

dropdown.addEventListener("click", (e) => {

    if(e.target.classList.contains("item")) {
        input.value = e.target.textContent;
        dropdown.innerHTML = "";
    }
});

async function getWeather() {

    document.addEventListener("click", (e) => {
        if(e.target.id === "vissza"){
            modal.classList.remove("nyitva");
        }
    });


    const city = document.getElementById("varosInput").value;

    const modal = document.getElementById("ablak");
    const modalContent = document.getElementById("modalContent");

    if (!city) return;

    const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
    const geoData = await geoResponse.json();

    if(!geoData.results || geoData.results.length === 0){
        modal.classList.add("nyitva");
        modalContent.innerHTML = `<h2>Sajnos nem találtuk meg a keresett várost</h2>`;
        return;
    }


    const latitude = geoData.results[0].latitude;
    const longitude = geoData.results[0].longitude;

    const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );

    const weatherData = await weatherResponse.json();

    const temperature = weatherData.current_weather.temperature;
    const windSpeed = weatherData.current_weather.windspeed;

    modal.classList.add("nyitva");

    modalContent.innerHTML = `
       
        <h2>${city}</h2>
        <img src="weather-app%20128.png" alt="ikon" style="width:80px; margin:10px 0;">
        <p>Hőmérséklet: <b>${temperature} °C</b></p>
        <p>Szél: <b>${windSpeed} km/h</b></p>
        
        <div class="modal-footer">
            <button id="vissza">Vissza</button>
        </div>
    `;

    console.log(weatherData);
}