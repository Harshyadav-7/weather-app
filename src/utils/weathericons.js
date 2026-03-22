import clear from "../assets/clear.png";
import clear_night from "../assets/clear_night.png"

import clear_cloudy from "../assets/clear_cloudy.png";
import cloudy_night from "../assets/cloudy_night.png";

import rain from "../assets/rain.png";
import rain_night from "../assets/rain_night.png";

import thunderstorm from "../assets/thunderstorm.png";
import thunderstorm_night from "../assets/thunderstorm_night.png";

import mist from "../assets/mist.png";
import mist_night from "../assets/mist_night.png";

export const weatherIconMap = {
    "clear sky": {
        day: clear,
        night: clear_night,
    },
    "few clouds":{
        day: clear_cloudy,
        night: cloudy_night,
    },
    "scattered clouds":{
        day: clear_cloudy,
        night: cloudy_night,
    },
    "overcast clouds" : {
        day: clear_cloudy,
        night: cloudy_night,
    },
    "broken clouds": {
        day: clear_cloudy,
        night: cloudy_night,
    },
    "rain": {
        day: rain,
        night: rain_night,
    },
    "light rain": {
        day: rain,
        night: rain_night,
    },
    "mist": {
        day: mist,
        night: mist_night,
    },
    "haze": {
        day: mist,
        night: mist_night,
    },
    "thunderstorm": {
        day: thunderstorm,
        night: thunderstorm_night
    },
}

export default weatherIconMap;