import './App.css';
import Meal from './components/Meal';
import RecipeInfo from './components/RecipeInfo';
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className="w-full">
      <Routes>
        <Route path="/" element={<Meal />} />
        <Route path="/:MealId" element={<RecipeInfo />} />
      </Routes>
    </div>
  );
}

export default App;