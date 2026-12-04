import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [number, setNumber] = useState(0)

  function generatenum(){
    const random = Math.floor((Math.random()*100));
    // console.log(random);
      setNumber(random);
  }

  return (
    <>
      <h2>Random Number</h2>
      <button onClick={generatenum}>Generate</button>
      {number}
    </>
  )
}

export default App
