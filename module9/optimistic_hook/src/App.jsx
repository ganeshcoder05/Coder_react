import { useOptimistic, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css';


async function sendToServer(comment){
  await new Promise((res)=>setTimeout(res,2000)) //fake delay
  console.log("Saved to server", comment);
}

function App() {
  const [comments, setComments] = useState([]);

  const [optimisticsComments, addOtimisticsComments] = useOptimistic(
    comments,(currentState,newComment)=> [...currentState,newComment]
  );

  async function handleSubmit (formData) {
    const comment = formData.get("comment");
    addOtimisticsComments(comment) // optimistic update
    setComments((prev)=>[...prev.comment])
    await sendToServer(comment)


  }

  return (
    <>
      <form action="handleSubmit">
        <input type="text" 
        name='comment' 
        placeholder='required' />
        <button type='submit'>Post Comment</button>

        <ul>
          {optimisticsComments.map((c,i)=>{
            <li key={i}> {c} </li>
          })}
        </ul>
      </form>
    </>
  )
}

export default App;
