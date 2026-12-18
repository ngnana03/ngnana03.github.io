//this allows us to get the information from the homepage
const recipeList = document.querySelector("#recipeList");
const searchInput = document.querySelector("#searchInput");
const filterButtons = document.querySelectorAll(".filters button");
const noResults = document.querySelector("#noResults");

//loads and displays the recipes from the json file
async function loadRecipes() {
  recipeList.textContent = "Loading recipes...";

  try {
    const response = await fetch("recipes.json");

    if (!response.ok) {
      throw new Error("Could not load recipes");
    }

    const recipes = await response.json();
    recipeList.textContent = "";

    //creates a card for each recipe
    recipes.forEach(function (recipe) {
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

    filterRecipes();
  } catch (error) {
    recipeList.textContent = "Unable to load recipes. Please try again.";
    console.error(error);
  }
}

loadRecipes();

let selectedCategory = "All";

//this filters the recipes based on search and the categories selected
function filterRecipes() {
  const search = searchInput.value.toLowerCase().trim();
  const recipeCards = document.querySelectorAll(".recipe-card");

  let visibleCount = 0;

  recipeCards.forEach(function (card) {
    const name = card.querySelector("h3").textContent.toLowerCase();
    const category = card.querySelector("p").textContent;

    if (
      name.includes(search) &&
      (selectedCategory === "All" || selectedCategory === category)
    ) {
      card.style.display = "block";
      visibleCount++;
    } else {
      card.style.display = "none";
    }
  });

  //if none are matched, shows a message
  noResults.hidden = visibleCount !== 0;
}

searchInput.addEventListener("input", filterRecipes);

//updates the button to active based on the selected one
filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    selectedCategory = button.textContent;

    filterButtons.forEach(function (btn) {
      btn.classList.remove("active");
      btn.setAttribute("aria-pressed", "false");
    });

    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    filterRecipes();
  });
});
