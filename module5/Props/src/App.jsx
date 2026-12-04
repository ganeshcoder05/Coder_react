// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import './App.css'
import MyArray from './component/MyArray'
import MyComponent from './component/MyComponent'
function App() {
  // const [count, setCount] = useState(0)
  const arr = [1,2,3,4,5];
  const Names = ['Ganesh','Rahul','Vivek','Sagar','sourabh','Joginder'];
  function btn_Clicked(e){
    console.log(e);
    
    alert("button has been clicked")
  }

  return (
    <>
    {Names.map((elem=><ul><li>{elem}</li></ul>))}
    <MyComponent array = {arr}/>
    <MyArray caption = 'Click Me from My App.jsx'/>
    <button onClick={btn_Clicked}>click me</button>
    </>
  )
}

export default App
