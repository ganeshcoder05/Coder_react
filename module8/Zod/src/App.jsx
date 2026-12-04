import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import heroImg from './assets/hero.png';
import './App.css';
import { email, z } from 'zod';


const schema = z.object({
  name: z.string().min(1,  "Name is required"),
  email: z.string().email("Invalid email format"),
  phone: z.string().regex(/^\d{10}$/, "Phone number has to be of 10 digits"),
});

function App() {
  const[name, setName] = useState("");
  const[email, setEmail] = useState("");
  const[phone, setPhone] = useState("");
  const[errors, setErrors] = useState({});
function handleclick(e){
  e.preventDefault();
  const result =  schema.safeParse({name, email, phone});
console.log(result);
if(result.success){
  alert('Form has been submitted successfully');
  console.log(result.data);
}
else{
  const fielderror ={}
   result.error.issue.forEach((err)=>{
    fielderror[err.path[0]] = err.message;
   });
   setErrors(fielderror);
}
}

  return (
    <>
    <form onSubmit={handleclick}>
      <input 
      type="text" 
      placeholder='name' 
      value={name} 
      onChange={(e) => setName(e.target.value)} 
      />
      {errors.name && <p style={{ color: 'red' }}>{errors.name}</p>}

      <input 
      type="text" 
      placeholder='email' 
      value={email} 
      onChange={(e) => setEmail(e.target.value)}
       />
       {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}
      <input 
      type="number" 
      placeholder='phone' 
      value={phone} 
      onChange={(e) => setPhone(e.target.value)}
       />
       {errors.phone && <p style={{ color: 'red' }}>{errors.phone}</p>}
       <button type='submit'>Submit</button>
    </form>
    </>
  );
};

export default App;
