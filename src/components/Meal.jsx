import React, { useEffect, useState } from 'react';
import MealItem from './MealItem';
import RecipeIndex from './RecipeIndex';

function Meal() {
  const [meals, setMeals] = useState([]);
  const [url, setUrl] = useState("https://www.themealdb.com/api/json/v1/1/search.php?f=a");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setMeals(data.meals || []);
      });
  }, [url]);

  const searchRecipe = (evt) => {
    if (evt.key === "Enter") {
      setUrl(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`);
    }
  };

  return (
    <div className='w-full flex flex-col items-center justify-center h-screen bg-gray-100'>
      <div className='bg-white shadow-md rounded-lg p-6 max-w-md w-full'>
        <h1 className='text-2xl font-bold text-center text-gray-800'>Search food</h1>
        <h4 className='text-black p-0 m-0 w-full'>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. 
          Aperiam amet dignissimos excepturi exercitationem iste voluptate
           nobis et! Nostrum vero expedita exercitationem placeat esse accusantium,
            unde repellendus eaque, magnam iure sequi?
        </h4>
        <div className='mt-4'>
          <input 
            type='search' 
            placeholder='Search for a meal...' 
            onChange={e => setSearch(e.target.value)} 
            onKeyPress={searchRecipe}
            className='w-full h-10 p-2 text-black border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500' 
          />
        </div>
        
        <div className='m-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'> 
          <MealItem data={meals} />
        </div>
        <RecipeIndex alphaIndex={(alpha) => setUrl(`https://www.themealdb.com/api/json/v1/1/search.php?f=${alpha}`)} />
      </div>
    </div>
  );
}

export default Meal;