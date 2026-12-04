import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css';
import Red from './components/Red'
import MessageBox from './components/MessageBox';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* hoc */}
    {/* <Red color='blue'>
      <p>This is a para</p>
    </Red>
    <Red>
      <button>Click Me</button>
    </Red>
    <Red>
      <h2>Heading</h2>
      <h3>Another Component</h3>
    </Red> */}
    {/* rendor function */}
    <h1>Render Function Example</h1>
    <MessageBox>
      {(isHappy)=>(
        <p>{isHappy? '😩I am Happy today':"😘 Not good Day"}</p>
      )};
    </MessageBox>
    </>
  );
};

export default App
