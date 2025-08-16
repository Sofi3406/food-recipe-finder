import React from 'react';

function RecipeIndex({ alphaIndex }) {
  const alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  return (
    <div className='flex flex-wrap justify-center mt-4 w-full'>
      {alpha.map((item, index) => (
        <div
          className='mx-2 bg-gray-500 border m-2 p-1 cursor-pointer hover:bg-gray-700 transition duration-200'
          key={index}
          onClick={() => alphaIndex(item)}
        >  
          <h3 className='text-white'>{item}</h3>
        </div>
      ))}
    </div>
  );
}

export default RecipeIndex;