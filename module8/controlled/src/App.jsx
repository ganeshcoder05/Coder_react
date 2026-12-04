import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [name, setName] = useState(0);
  function handleSubmit(e) {
    e.preventDefault();
    alert(`From Submitted ${name}`);
  }

  return (
    <>
    <form onSubmit={handleSubmit}>
      <input type="text"
      value={name} 
      onChange={(e) => {
      setName(e.target.value)
 }} 
/>
<button type='submit'>Submit</button>
    </form>
    </>
  )
}

export default App
