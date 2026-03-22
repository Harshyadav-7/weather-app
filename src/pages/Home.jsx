import WeatherCard from "../components/WeatherCard";
import "../css/Home.css";
import { getWeatherLocation, searchLocation } from "../services/api";
import { useState, useEffect } from "react";



function Home({ searchQuery, searchedCity }) {

    const [weather, setWeather] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        loadDelhi();
    }, []);


    useEffect(() => {
        if (searchedCity && searchedCity.trim() !== "") {
            loadSearchCity(searchedCity);
        }
    }, [searchedCity]);


    const loadDelhi = async () => {
        try {
            const data = await getWeatherLocation()
            setWeather(data)
        } catch (err) {
            console.log(err)
            setError("Failed to Load weather...")
        } finally {
            setLoading(false);
        }

    }



    const loadSearchCity = async (city) => {
        try {
            const data = await searchLocation(city);
            setWeather([data]);
        } catch {
            alert("cityn not found")
            setError("City not found")
        }
    };

    return (
        <div className="home">
            <div className="weather-grid">
                {weather.map(item => (
                    <WeatherCard weather={item} key={item.id} />
                ))}
            </div>
        </div>
    );

};


export default Home;