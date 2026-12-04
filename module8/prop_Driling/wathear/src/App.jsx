import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [city, setCity] = useState(0);
  const [weather,setWeather] = useState({ 
    temprature : " ",
  windSpeed : ""
})
  

  
  const API = '82adc07de6d181fbcf9424fdaf4df7e0';
  'https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}';

  return (
    <>
    <form onSubmit={getWeather} ></form>
     <h1>weather forcast</h1>
     <input 
     type="text" 
     placeholder='Enter your city'
      onChange={(e) =>setCity(e.target.value)}/>
      <button>Get weather</button>
    </>
  )
}

export default App
