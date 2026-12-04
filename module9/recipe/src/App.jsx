import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import RecipeFrom from './components/RecipeFrom'
import RecipeList from './components/RecipeList'

function App() {
  const [recipes, setRecipes] = useState([]);

  const addRecipe = (recipe) =>{
    setRecipes((prev)=>[...prev,recipe])
  }
  const removeRecipe = (index) =>{
    //logic
    setRecipes((prev)=>prev.filter((_,i)=>i!==index));
  };
  return (
    <>
      <h2>Recipe App 🥗</h2>
      <RecipeFrom onAdd={addRecipe} />
      <RecipeList recipes = {recipes} onRemove={removeRecipe} />
    
    </>
  )
}

export default App
