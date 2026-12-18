const recipeList = document.querySelector("#recipeList");

//here we just load and display the cards
async function loadFavorites() {
  recipeList.textContent = "Loading favorites...";

  try {
    //get the data from the json
    const response = await fetch("recipes.json");

    if (!response.ok) {
      throw new Error("Could not load favorites");
    }

    const recipes = await response.json();
    recipeList.textContent = "";

    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    //this is filtering to only get the favorites
    const favoriteRecipes = recipes.filter(function (recipe) {
      return favorites.includes(recipe.id);
    });

    if (favoriteRecipes.length === 0) {
      recipeList.textContent = "You haven't saved any recipes yet!";
    }

    //create and display the cards for each one that is saved
    favoriteRecipes.forEach(function (recipe) {
      const card = document.createElement("a");
      card.classList.add("recipe-card");
      card.href = `recipe.html?id=${recipe.id}`;

      card.innerHTML = `
        <img src="${recipe.image}" alt="${recipe.name}">
        <h3>${recipe.name}</h3>
        <p>${recipe.category}</p>
      `;

      recipeList.appendChild(card);
    });
  } catch (error) {
    //if the recipes fail to load, display an error message
    recipeList.textContent = "Unable to load favorites. Please try again.";
    console.error(error);
  }
}

loadFavorites();
