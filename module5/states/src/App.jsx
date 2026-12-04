import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import React from 'react';

// class App extends React.Component{
//   constructor(){
//     super()
//     this.state = { count:0 }
//   }
//   Increment=()=>{
//     this.setState({count:this.state.count+1})
//     }
//   render(){
//     return(
//       <div>
//         <h1>Welcome to class based state Component</h1>
//         <p>Clicked {this.state.count} times</p>
//         <button onClick={this.Increment}>Click Me</button>      
//         </div>
//     )
//   }
// }

class App extends React.Component{
  constructor(){
    super();
    this.state = {
      test: "",
    };
  }

  handleChange= (e) => {
    this.setState({ text : e.target.value });
  }
  render() {
        const text =this.state.text;
        const charcount = text.length;

    return(
      <div>
        <h2>Character Count</h2>
        <textarea 
        rows= "5"
        cols= "20"
        placeholder="Type Your Post here..."
        value={text} 
        onChange={this.handleChange}>
        </textarea>
        <p> Character count:{charcount} </p>
      </div>
    );
  }
}

export default App;
