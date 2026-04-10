import { useState } from 'react'

import React from 'react'
import './App.css'

function WeatherApi() {
    const [weather,setWeather] = useState(null);
    const [city , setCity] = useState('');
    
    const fetchWeather = async () => {
         try {
             const res  = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=2d6f74acbcd1189b33efc9db73ab739f`)
             const data = await res.json()
             setWeather(data)
             console.log(data)
             } 
             catch (error) {
             console.error("Error fetching weather:", error)
            }
        }
    
  return (
    <div className='main-div'>
      <h1 className='heading'>Weather App</h1>
      <input type='text' placeholder='search weather' value={city}
        onChange={(e) => setCity(e.target.value)} className='input-1'/>
      <button onClick={fetchWeather} className='button-1'>search</button>
      {weather && weather.main && (
      <div className='result'>
          <p>📍 City        : {weather.name}</p>
          <p>🌡️ Temperature : {weather.main.temp}°F</p>
      </div>
      )}
    </div>
  )
}

export default WeatherApi