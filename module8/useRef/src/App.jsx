import { useRef } from 'react';
import './App.css'
import Test from './component/test';


function App() {
const testref = useRef();
const btnclicked = () => {
  console.log(testref.current);
};

  return (
    <>
      <Test ref={testref}/>
      <button ref={testref} onClick={btnclicked}>
        Console
        </button>

    </>
  )
}

export default App
