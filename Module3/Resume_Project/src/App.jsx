// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import './App.css'
import Contact from './Contact'
import Bio from './copmponent/Bio'
import Experience from './copmponent/Experience'
import Skils from './copmponent/Skils'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <div>
      <Bio/>
      <hr/>
      <Contact/>
      <hr/>
      <Experience/>
      <hr/>
      <Skils/>

    </div>
  )
}

export default App
