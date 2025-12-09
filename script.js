async function getWeather() {
    const city = document.getElementById('city').value;
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=demo`);
    const data = await res.json();
    document.getElementById('result').innerText =
        `Temperature: ${data.main.temp}`;
}
