import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import heroImg from './assets/hero.png';
import './App.css';
import { email, z } from 'zod';

 const schema = z.object({
  username: z.string().min(1,'there is Required'),
  email: z.string().email('Invalid email format'),
  password: z.string().min(6,'Minimum 6 characters required'),
  confirmPassword: z.string(),
 })
 .refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

function App() {
  
const[username,setUsername]=useState('');
const[email,setEmail]=useState('');
const[password,setPassword]=useState('');
const[confirmPassword,setConfirmPassword]=useState('');
const[errors,setErrors]=useState([]); // array of error messages

 const handleSubmit=(e)=>{
  e.preventDefault();
const result = schema.safeParse({
  username,
  email,
  password,
  confirmPassword
});

console.log(result);
setError([]);
if (result.success) {
  alert('signup successful');
  console.log("user has been registered",result.data);
} else{
  const allerrors = result.error.issues.map((err) => err.message);
  setErrors(allerrors);
}

return (
  <>
  <form onSubmit={handleSubmit}>
    <input 
    type="text"
    placeholder="Username" 
    value={username} 
    onChange={(e) => setUsername(e.target.value)} 
    />
    <input 
    type="email" 
    name="email" 
    placeholder="Email" 
    value={email} 
    onChange={(e) => setEmail(e.target.value)} />
    <input 
    type="password" 
    name="password" 
    placeholder="Password" 
    value={password} 
    onChange={(e) => setPassword(e.target.value)} />
    <input 
    type="password" 
    name="confirmPassword" 
    placeholder="Confirm Password" 
    value={confirmPassword} 
    onChange={(e) => setConfirmPassword(e.target.value)} 
    />
    <button type="submit">Sign Up</button>
    
    {errors.length > 0 && (
      <div style={{color: "red"}}>
        <ul>
          {errors.map((msg, index) => (
            <li key={index}>{msg}</li>
          ))}
        </ul>
      </div>
    )}
  </form>
  </>
)};
};

export default App;