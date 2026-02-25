async function getweather() {

    let city = document.getElementById("city").value;

    let apiKey="b655a75d38b7a3bb913b6197923995ef";

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    let response = await fetch(url);
    let data = await response.json();
    console.log(data);

    document.getElementById("WeatherInfo").innerHTML = data.main.temp;
    document.getElementById("humidity").innerHTML =data.main.humidity;
    document.getElementById("location").innerHTML =data.name + ","+ data.sys.country;

    let temp = data.main.temp;
    let weather = data.weather[0].description;
    let humidity = data.main.humidity;

    
};