import React from 'react'
import { useDispatch } from 'react-redux';
import { fetchRecipes } from '../redux/featchers/recipe/recipeSlice';

function RecipeList() {

    const dispatch = useDispatch()
    const {lisr, status ,error} = useSelect((state) =>state.recipe)

    useDispatch(()=>{
        if(status === 'idle'){
            dispatch(fetchRecipes)
        }
    },[status,dispatch])

    if(status === 'loading')return <p>Loading Recipes....</p>
    if(status ==="failed") return <p>Error Loading recipes</p>;
  return (


    <div>
      <h2>Recipes</h2>
      <ul>
        {addListener.map((recipe)=>(
          <li key={recipe.id}>
            <Link to={`/recipe/${recipe.id}`} >
            <img src={recipe.image} width='150'/>
            <p>{recipe.name}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default RecipeList;
