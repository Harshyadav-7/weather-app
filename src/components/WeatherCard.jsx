import React from "react";
import "../css/WeatherCard.css"
import { weatherIconMap } from "../utils/weathericons"
// import sun_icon from "../assets/sun.png"

function WeatherCard({ weather }) {

  const condition = weather.desc.toLowerCase();
  
  const isNight = weather.iconCode.includes("n");

  // const apiIcon = `https://openweathermap.org/img/wn/${weather.iconCode}@2x.png`;

  const matched = Object.entries(weatherIconMap).find(([key]) =>
    condition.includes(key)
  );

  const icon = matched
    ? isNight
      ? matched[1].night
      : matched[1].day
    : null;

  return (<div className="weather">
    <div className="weather-card">
      <img src={icon} alt={weather.desc}  />
      <div className="weather-info">
        <h2 >{weather.location}</h2>
        <p >{weather.temp}°C</p>
        <h3>{weather.desc}</h3>
      </div>
    </div>
  </div>
  )
}

export default WeatherCard;