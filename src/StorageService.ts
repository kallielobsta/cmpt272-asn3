import { Recipe, VegetarianRecipe, HighProteinRecipe } from "./Recipe.js";
import { pantry } from "./pantry.js";

export class StorageService {
    public static async saveRecipe(recipe: Recipe): Promise<void> {
        return new Promise((resolve) => {
            setTimeout(() => {
                const serialized = JSON.stringify({
                    id: recipe.id,
                    name: recipe.name,
                    type: recipe instanceof VegetarianRecipe ? "vegetarian" : 
                          recipe instanceof HighProteinRecipe ? "high-protein" : "standard",
                    items: recipe.items.map(item => ({ id: item.ingredient.id, amountInGrams: item.amountInGrams }))
                });
                localStorage.setItem(`recipe_${recipe.id}`, serialized);
                resolve();
            }, 300); // Simulate asynchronous delay
        });
    }

    public static async loadRecipe(recipeId: string): Promise<Recipe> {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const data = localStorage.getItem(`recipe_${recipeId}`);
                if (!data) {
                    reject(new Error("Recipe not found"));
                    return;
                }
                const parsed = JSON.parse(data);
                let recipe: Recipe;
                if (parsed.type === "vegetarian") {
                    recipe = new VegetarianRecipe(parsed.name, parsed.id);
                } else if (parsed.type === "high-protein") {
                    recipe = new HighProteinRecipe(parsed.name, parsed.id);
                } else {
                    recipe = new Recipe(parsed.name, parsed.id);
                }

                for (const item of parsed.items) {
                    const ingredient = pantry.find(i => i.id === item.id);
                    if (ingredient) {
                        recipe.addIngredient(ingredient, item.amountInGrams);
                    }
                }
                resolve(recipe);
            }, 300);
        });
    }

    public static async loadAllRecipes(): Promise<Recipe[]> {
        return new Promise((resolve) => {
            setTimeout(async () => {
                const recipes: Recipe[] = [];
                for (let i = 0; i < localStorage.length; i++) {
                    const key = localStorage.key(i);
                    if (key && key.startsWith("recipe_")) {
                        const id = key.replace("recipe_", "");
                        try {
                            const recipe = await this.loadRecipe(id);
                            recipes.push(recipe);
                        } catch (e) {
                            console.error(e);
                        }
                    }
                }
                resolve(recipes);
            }, 300);
        });
    }
}