import { pantry } from "./pantry.js";
import { Recipe, VegetarianRecipe, HighProteinRecipe } from "./Recipe.js";
import { StorageService } from "./StorageService.js";

let currentRecipe: Recipe | null = null;

const pantrySelect = document.getElementById("pantry-select") as HTMLSelectElement;
const addBtn = document.getElementById("add-ingredient-btn") as HTMLButtonElement;
const amountInput = document.getElementById("amount-input") as HTMLInputElement;
const recipeItemsList = document.getElementById("recipe-items") as HTMLUListElement;
const totalsDiv = document.getElementById("totals") as HTMLDivElement;
const saveBtn = document.getElementById("save-recipe-btn") as HTMLButtonElement;
const recipeNameInput = document.getElementById("recipe-name") as HTMLInputElement;
const recipeTypeSelect = document.getElementById("recipe-type") as HTMLSelectElement;
const createBtn = document.getElementById("create-recipe-btn") as HTMLButtonElement;
const loadedRecipesDiv = document.getElementById("loaded-recipes") as HTMLDivElement;
const messageDiv = document.getElementById("message") as HTMLDivElement;

function showMessage(msg: string, isError = false) {
    messageDiv.textContent = msg;
    messageDiv.className = `alert ${isError ? 'alert-danger' : 'alert-success'}`;
    messageDiv.style.display = "block";
    setTimeout(() => { messageDiv.style.display = "none"; }, 3000);
}

function init() {
    pantry.forEach(ingredient => {
        const option = document.createElement("option");
        option.value = ingredient.id;
        option.textContent = `${ingredient.name} (${ingredient.category})`;
        pantrySelect.appendChild(option);
    });

    createBtn.addEventListener("click", () => {
        const name = recipeNameInput.value.trim();
        if (!name) {
            showMessage("Please enter a recipe name", true);
            return;
        }
        const type = recipeTypeSelect.value;
        if (type === "vegetarian") {
            currentRecipe = new VegetarianRecipe(name);
        } else if (type === "high-protein") {
            currentRecipe = new HighProteinRecipe(name);
        } else {
            currentRecipe = new Recipe(name);
        }
        showMessage(`Created new ${type} recipe: ${name}`);
        updateUI();
    });

    addBtn.addEventListener("click", () => {
        if (!currentRecipe) {
            showMessage("Please create a recipe first", true);
            return;
        }
        const ingredientId = pantrySelect.value;
        const amount = parseFloat(amountInput.value);
        if (isNaN(amount) || amount <= 0) {
            showMessage("Please enter a valid amount", true);
            return;
        }

        const ingredient = pantry.find(i => i.id === ingredientId);
        if (ingredient) {
            try {
                currentRecipe.addIngredient(ingredient, amount);
                updateUI();
            } catch (err: any) {
                showMessage(err.message, true);
            }
        }
    });

    saveBtn.addEventListener("click", async () => {
        if (!currentRecipe) return;
        saveBtn.disabled = true;
        saveBtn.textContent = "Saving...";
        try {
            await StorageService.saveRecipe(currentRecipe);
            showMessage("Recipe saved successfully!");
            await loadSavedRecipes();
        } catch (e) {
            showMessage("Failed to save recipe", true);
        } finally {
            saveBtn.disabled = false;
            saveBtn.textContent = "Save Recipe";
        }
    });

    loadSavedRecipes();
}

function updateUI() {
    if (!currentRecipe) return;
    
    // Update Items
    recipeItemsList.innerHTML = "";
    currentRecipe.items.forEach(item => {
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";
        li.textContent = `${item.ingredient.name} - ${item.amountInGrams}g`;
        
        const removeBtn = document.createElement("button");
        removeBtn.className = "btn btn-sm btn-danger";
        removeBtn.textContent = "Remove";
        removeBtn.onclick = () => {
            currentRecipe!.removeIngredient(item.ingredient.id);
            updateUI();
        };
        li.appendChild(removeBtn);
        recipeItemsList.appendChild(li);
    });

    // Update Totals
    const totals = currentRecipe.calculateTotals();
    totalsDiv.innerHTML = `
        <p><strong>Calories:</strong> ${totals.calories.toFixed(1)} kcal</p>
        <p><strong>Protein:</strong> ${totals.protein.toFixed(1)} g</p>
        <p><strong>Carbs:</strong> ${totals.carbs.toFixed(1)} g</p>
        <p><strong>Fat:</strong> ${totals.fat.toFixed(1)} g</p>
    `;

    if (currentRecipe instanceof HighProteinRecipe) {
        totalsDiv.innerHTML += `<p><strong>Protein Ratio:</strong> ${(currentRecipe.getProteinRatio() * 100).toFixed(1)}%</p>`;
    }
}

async function loadSavedRecipes() {
    loadedRecipesDiv.innerHTML = "Loading...";
    const recipes = await StorageService.loadAllRecipes();
    loadedRecipesDiv.innerHTML = "";
    
    if (recipes.length === 0) {
        loadedRecipesDiv.innerHTML = "<p>No saved recipes found.</p>";
        return;
    }

    const ul = document.createElement("ul");
    ul.className = "list-group";
    recipes.forEach(recipe => {
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";
        li.textContent = `${recipe.name} (${recipe.items.length} items)`;
        
        const loadBtn = document.createElement("button");
        loadBtn.className = "btn btn-sm btn-primary";
        loadBtn.textContent = "Load";
        loadBtn.onclick = async () => {
            currentRecipe = await StorageService.loadRecipe(recipe.id);
            recipeNameInput.value = currentRecipe.name;
            updateUI();
            showMessage(`Loaded recipe: ${currentRecipe.name}`);
        };
        li.appendChild(loadBtn);
        ul.appendChild(li);
    });
    loadedRecipesDiv.appendChild(ul);
}

document.addEventListener("DOMContentLoaded", init);