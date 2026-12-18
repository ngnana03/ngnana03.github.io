const recipeDetails = document.querySelector("#recipeDetails");

//this gets the recipe id from the url itself
const params = new URLSearchParams(window.location.search);
const recipeId = Number(params.get("id"));

//load the recipe that the user selected
async function loadRecipe() {
  recipeDetails.textContent = "Loading recipe...";

  try {
    const response = await fetch("recipes.json");

    if (!response.ok) {
      throw new Error("Could not load recipe");
    }

    const recipes = await response.json();

    //finds the recipe that matches with the id
    const recipe = recipes.find(function (recipe) {
      return recipe.id === recipeId;
    });

    if (!recipe) {
      recipeDetails.textContent = "Recipe not found.";
      return;
    }

    //this displays all the recipe details
    recipeDetails.innerHTML = `
      <div class="recipe-top">
        <img src="${recipe.image}" alt="${recipe.name}">

        <div class="recipe-summary">
          <p class="recipe-category">${recipe.category}</p>
          <h2>${recipe.name}</h2>
          <p><strong>Cooking Time:</strong> ${recipe.time}</p>
          <p><strong>Servings:</strong> ${recipe.servings}</p>
          <button id="favoriteButton">♡ Save to Favorites</button>
        </div>
      </div>

      <div class="recipe-info">
        <div class="ingredients">
          <h3>Ingredients</h3>
          <ul>
            ${recipe.ingredients
              .map(function (ingredient) {
                return `<li>${ingredient}</li>`;
              })
              .join("")}
          </ul>
        </div>

        <div class="instructions">
          <h3>Instructions</h3>
          <ol>
            ${recipe.instructions
              .map(function (step) {
                return `<li>${step}</li>`;
              })
              .join("")}
          </ol>
        </div>
      </div>

      <a href="${recipe.source}" target="_blank" rel="noopener">
        View Original Recipe
      </a>
    `;

    //to get the favorites
    const favoriteButton = document.querySelector("#favoriteButton");
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    //double checking if the recipe is already saved or not
    if (favorites.includes(recipe.id)) {
      favoriteButton.textContent = "♥ Remove from Favorites";
    }

    //to add or remove it from the favorites
    favoriteButton.addEventListener("click", function () {
      if (favorites.includes(recipe.id)) {
        favorites = favorites.filter(function (id) {
          return id !== recipe.id;
        });

        favoriteButton.textContent = "♡ Save to Favorites";
      } else {
        favorites.push(recipe.id);
        favoriteButton.textContent = "♥ Remove from Favorites";
      }

      localStorage.setItem("favorites", JSON.stringify(favorites));
    });
  } catch (error) {
    recipeDetails.textContent = "Unable to load recipe. Please try again.";
    console.error(error);
  }
}

loadRecipe();
