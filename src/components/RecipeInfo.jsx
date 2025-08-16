import React, { useState, useEffect } from 'react'; 
import { useParams } from 'react-router-dom';

function RecipeInfo() {
  const [item, setItem] = useState();
  const { MealId } = useParams();

  useEffect(() => {
    if (MealId) {
      fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${MealId}`)
        .then(res => res.json())
        .then(data => {
          if (data.meals) {
            setItem(data.meals[0]);
          }
        });
    }
  }, [MealId]);

  const vId = item ? item.strYoutube ? item.strYoutube.split("=").pop() : "" : ""; // Ensure vId is set correctly

  return (
    <>
      {!item ? "Loading..." : (
        <div className='w-full'>
          <img src={item.strMealThumb} alt={item.strMeal} />
          <div>
            <h1>{item.strMeal}</h1>
            <h2>{item.strArea} Food</h2>
            <h1>Category: {item.strCategory}</h1>
          </div>
          <div>
            <h2>Ingredients</h2>
            {Array.from({ length: 8 }).map((_, index) => (
              item[`strIngredient${index + 1}`] && (
                <h4 key={index}>{item[`strIngredient${index + 1}`]}: {item[`strMeasure${index + 1}`]}</h4>
              )
            ))}
          </div>
          <div>
            <h2>Instructions</h2>
            <h4>{item.strInstructions}</h4>
          </div>
          {vId && (
            <div>
              <iframe 
                src={`https://www.youtube.com/embed/${vId}`} 
                title="YouTube Video"
                allowFullScreen
              ></iframe>
            </div>
          )}
        </div>
      )}
    </>
  );
}

export default RecipeInfo;