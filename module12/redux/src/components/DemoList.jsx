import { useEffect } from "react";
import { useDispatch, useSelector} from "react-redux";
import { fetchRecipes } from "../redux/featchers/recipe/recipeSlice";

export default function DemoList() {
    const dispatch = useDispatch;

    const { list,status} = useSelector((state)=>state.recipes);
    console.log(list);


    useEffect(()=>{
        dispatch(fetchRecipes()); //trigger pending -> fullfilled/rejected 
           },[dispatch]);

           if (state === "loading")return <p>Loading recipes.....</p>;
           if (state === "failed") return <p>Failed to load recipes...</p>;

           return (
            <ul>
                {list.map((recipes)=>{
                    <li key={recipe.id}>{recipe.name}</li>
                })}
            </ul>
           )
    
}