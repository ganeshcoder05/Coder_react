import React, { useState, useTransition } from 'react'
import {z} from 'zod';

const recipeSchema = z.object({
    name: z.string().min(1,'Recipe name is Reqiuired'),
    indegradients: z.string().min(10,"Add More indredients"),
    time: z.number().min(1,"cooking time must be more then 0")
});

function RecipeFrom(onAdd) {
    const[name,setName] =useState('');
    const[indegradients,setIndegredients] = useState('');
    const[time, setTime]= useState('');
    const[error,setError]= useState([]);
    const [ispending, startTransition] = useTransition();

    const handleSubmit= (e)=>{
        e.preventDefault();

        const result = recipeSchema.safeParse({
            name,
            indegradients,
            time: Number(time),
        });
        if(!result.success){
            const fieldError = {};

            result.error.issues.forEach((err)=>{
                fieldError[err.path[0]] = err.message;
            });
            setError(fieldError);
            return;
        }
        setError({});

        startTransition(()=>{
            onAdd({
                name,
                indegradients,
                time: Number(time),
            });
        });
    };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h2>Add a recipe</h2>
        <input 
        type="text" 
        value={name} 
        placeholder='Recipe Name' 
        onChange={(e)=>setName(e.target.value)} 
        />
        {error.name && <p style={{color: "red"}}>{error.name}</p>}
        <textarea 
        placeholder='Add indegradients' 
        value={indegradients}
        onChange={(e) => e.target.value}
        />
        <p>{indegradients.length} charecters</p>
        {error.indegradients && (
        <p style={{color: "red"}}>{error.indegradients}</p>
        )};
        <input 
        type="number" 
        placeholder='Cooking Time (mins)' 
        value={time} 
        onChange={(e)=>e.target.value} 
        />
        <button type="submit" disabled={ispending}>
            { ispending? "Adding..." : "Add Recipe" }
        </button>

      </form>
    </div>
  )
}

export default RecipeFrom;
