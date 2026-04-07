const apikey ='YOUR-API-KEY';
const weatherInfo=document.getElementaryById('weather-info');
const weatherInfo=document.getElementaryById('weather-info');
const cityName=document.getElementaryById('city-name');
const temperature=document.getElementaryById('temperature');
const weatherInfo=document.getElementaryById('weather-condition');
const humidity=document.getElementaryById('humidity');
const windspeed=document.getElementaryById('windspeed');
const locationInput=document.getElementaryById('locationInput');
const getWeatherButton=document.getElementaryById('getWeatherButton');
const getLocationButton=document.getElementaryById('getLocationButton');


async function 
fetchWeatherByCity(city) {
    const apiUr1 ='https://api.openweathermap.org/data/2.5/weather?=${city}&units=metric&appid=${apikey}';
    try {
        const response = await fetch(apiUr1);
        const data=await response.json();
        if(data.cod !== 200) {  
            alert("city not found!");
            return;
        }
        cityName.textContent ='Weather in ${data.name}, ${data.sys.country}';
        temperature.textContent='Temperature: ${data.main.temp}degree C';
        weatherCondition.textContent='Condition: ${data.weather[0].description}';
        humidity.textContent='Humidity: ${data.main.humidity}%';
        windspeed.textContent='Wind Speed: ${data.wind.speed}m/s';

    } catch(error) {
        alert("error fetching weather data!");
    }
}
getWeatherButton.addEventListener('click')
{
    const city=locationInput.value;
    if(city) {
        fetchWeatherByCity(city);
    } else {alert("please enter a city name.");
}
    };







