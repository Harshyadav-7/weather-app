const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = import.meta.env.VITE_API_URL || "https://api.openweathermap.org/data/2.5/" ;

export const getWeatherLocation = async () => {
    const response = await fetch(`${BASE_URL}/weather?q=Delhi&units=metric&appid=${API_KEY}`);
    const data = await response.json()
    return [{
        id: data.id,
        location: data.name,
        temp: data.main.temp,
        desc: data.weather[0].description,
        iconCode: data.weather[0].icon
    }]
}

export const searchLocation = async (city) => {
    const response = await fetch(`${BASE_URL}/weather?q=${city}&units=metric&appid=${API_KEY}`);
    const data = await response.json()
    return {
        id: data.id,
        location: data.name,
        temp: data.main.temp,
        desc: data.weather[0].description,
        iconCode: data.weather[0].icon
    }
}