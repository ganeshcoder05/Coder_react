// import React from 'react';
// import reactLogo from './assets/react.svg';
// import viteLogo from './vite.svg'
import "./App.css";
import ClassComponent from "./component/classComponent";
import FirstComponent from "./component/FirstComponent";

function App() {
  // const [count] = useState(0);

  return (
    <>
      <h1>This is a parent component</h1>
     <FirstComponent/>
     <ClassComponent/>
    </>
  );
}

export default App;