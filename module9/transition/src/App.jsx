import { useState, useTransition } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'


const names = [...Array(10000)].map((_,i)=>`Person ${i + 1}`);//Created an array for store 10000 person names

function App() {
  const [input, setInput] = useState('');
  const [filteredlist,setFilterList] = useState(names);
  const [isPending,startTransition] = useTransition();
  function handleChange(e){
    e.preventDefault();
    const value = e.target.value
    setInput(value);
    startTransition(()=>{
      const filtered = names.filter((name)=>
      name.toLocaleLowerCase().includes(value) //Person
    );
      setFilterList(filtered);
    })
  }

  return (
    <>
      <h2>Search Names</h2>
      <input 
      type="text" 
      onChange={handleChange} 
      value={input} 
      placeholder='search...' 
      />
      {isPending && <p style={{ color:"orange" }}> Filtering List......</p>}
      <ul>
        {filteredlist.slice(0,1000).map((name,idx)=>(
          <li key={idx}>{name}</li>
        ))};
      </ul>
    </>
  )
}

export default App;
