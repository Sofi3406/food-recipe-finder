import React from 'react';
import { useNavigate } from 'react-router-dom'; 

const MealItem = ({ data }) => {
  const navigate = useNavigate();

  return (
    <>  
      {data.length > 0 ? data.map(item => (
        <div 
          className='border p-2 cursor-pointer w-full' 
          key={item.idMeal} 
          onClick={() => navigate(`/${item.idMeal}`)}
        >
          <img className='w-full h-20  object-cover rounded' src={item.strMealThumb} alt={item.strMeal} />
          <h3 className='text-center text-black'>{item.strMeal}</h3>
        </div>
      )) : <p>No meals found</p>}
    </>
  );
}

export default MealItem;