import './css/App.css'
import NavBar from './components/NavBar'
import WeatherCard from './components/WeatherCard';
import bg from "./assets/background.png";
import Home from './pages/Home';
import { useState } from 'react';

function App() {
  // const weatherNumber = 2;
  const [searchQuery, setSearchQuery] =useState("")
  const [searchedCity , setSearchedCity] = useState("")

  return (
    
    <div
      className="main-content"
      style={{ backgroundImage: `url(${bg})` }}
    >
    <NavBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} onSearch={setSearchedCity} />
    {/* {weatherNumber === 1 ? (
      <WeatherCard weather={{location: "New York", temp: "20°C", desc: "Clear"}}/>
    ) : (
      <WeatherCard weather={{location: "London", temp: "10°C", desc: "Cold"}}/>
    )} */}
      <Home searchedCity={searchedCity} />
    </div>
  );
}

export default App
