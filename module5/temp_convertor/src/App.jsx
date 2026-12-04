import "./App.css";
import { useState } from "react";
function TemperatureConverter() {
    const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");

const handleCelsiusChange = (e) => {
    const value = e.target.value;
    setCelsius(value);
    if (value === "") {
      setFahrenheit("");
    } else {
      const celsiusNum = parseFloat(value);
      if (!isNaN(celsiusNum)) {
        const fahrenheitValue = (celsiusNum * 9) / 5 + 32;
        setFahrenheit(fahrenheitValue.toFixed(2));
      }
    }
  };
  const handleFahrenheitChange = (e) => {
    const value = e.target.value;
    setFahrenheit(value);
    if (value === "") {
      setCelsius("");
    } else {
      const fahrenheitNum = parseFloat(value);
      if (!isNaN(fahrenheitNum)) {
        const celsiusValue = ((fahrenheitNum - 32) * 5) / 9;
        setCelsius(celsiusValue.toFixed(2));
      }
    }
  };

  return (
    <div className="temperature-converter">
      <h1>Temperature Converter</h1>
      <div className="input-container">
        <div className="input-field">
          <label htmlFor="celsius">Celsius</label>
          <input
  type="number"
  id="celsius"
  value={celsius}
  onChange={handleCelsiusChange}
  placeholder="Enter temperature in Celsius"
/>
        </div>
        <div className="input-field">
          <label htmlFor="fahrenheit">Fahrenheit</label>
          <input

  type="number"
  id="fahrenheit"
  value={fahrenheit}
  onChange={handleFahrenheitChange}
  placeholder="Enter temperature in Fahrenheit"
/>
        </div>
      </div>
    </div>
  );
}

export default TemperatureConverter;
