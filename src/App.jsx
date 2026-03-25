import "./App.css";
import { useEffect, useState } from "react";
import video from "./food.mp4";
import MyRecipesComponents from "./MyRecipesComponent";

function App() {
  const MY_ID = "9c612d8f";
  const MY_KEY = "a2ddb148d5e97d2647b6811da0024056";
  const [mySearch, setMySearch] = useState("");
  const [myRecipies, setMyRecipies] = useState([]);
  const [wordSubmitted, setWordSubmitted] = useState("avocado");

  useEffect(() => {
    const getRecipe = async () => {
      const response = await fetch(
        `https://api.edamam.com/api/recipes/v2?type=public&q=${wordSubmitted}&app_id=${MY_ID}&app_key=${MY_KEY}`,
        {
          method: "GET",
          headers: {
            "Edamam-Account-User": "my-recipe-app",
          },
        },
      );
      const data = await response.json();
      setMyRecipies(data.hits);
    };
    getRecipe();
  }, [wordSubmitted]);

  const myRecipeSearch = (e) => {
    setMySearch(e.target.value);
  };
  const finalSearch = (e) => {
    e.preventDefault();
    setWordSubmitted(mySearch);
  };

  return (
    <div className="App">
      <div className="container">
        <video autoPlay muted loop>
          <source src={video} type="video/mp4" />
        </video>

        <h1>Find a Recipe</h1>
      </div>

      <div className="container">
        <form onSubmit={finalSearch}>
          <input
            className="search"
            onChange={myRecipeSearch}
            value={mySearch}
          />
        </form>
      </div>

      <div className="container">
        <button onClick={finalSearch}>
          <img
            src="https://img.icons8.com/fluency/48/000000/fry.png"
            alt="icon"
          />
        </button>
      </div>
      {myRecipies.map((element, index) => (
        <MyRecipesComponents
          key={index}
          label={element.recipe.label}
          image={element.recipe.image}
          calories={element.recipe.calories}
          ingredients={element.recipe.ingredientLines}
        />
      ))}
    </div>
  );
}

export default App;
