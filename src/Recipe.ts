import { Nutrition, RecipeItem, Ingredient } from "./types.js";

export class Recipe {
    public id: string;
    public name: string;
    public items: RecipeItem[];

    constructor(name: string, id?: string) {
        this.id = id || Date.now().toString();
        this.name = name;
        this.items = [];
    }

    public addIngredient(ingredient: Ingredient, amountInGrams: number): void {
        const existing = this.items.find(item => item.ingredient.id === ingredient.id);
        if (existing) {
            existing.amountInGrams += amountInGrams;
        } else {
            this.items.push({ ingredient, amountInGrams });
        }
    }

    public removeIngredient(ingredientId: string): void {
        this.items = this.items.filter(item => item.ingredient.id !== ingredientId);
    }

    public calculateTotals(): Nutrition {
        const totals: Nutrition = { calories: 0, protein: 0, carbs: 0, fat: 0 };
        for (const item of this.items) {
            const factor = item.amountInGrams / 100;
            totals.calories += item.ingredient.nutritionPer100g.calories * factor;
            totals.protein += item.ingredient.nutritionPer100g.protein * factor;
            totals.carbs += item.ingredient.nutritionPer100g.carbs * factor;
            totals.fat += item.ingredient.nutritionPer100g.fat * factor;
        }
        return totals;
    }
}

export class VegetarianRecipe extends Recipe {
    constructor(name: string, id?: string) {
        super(name, id);
    }

    public override addIngredient(ingredient: Ingredient, amountInGrams: number): void {
        if (ingredient.category === "meat") {
            throw new Error(`Cannot add ${ingredient.name} to a Vegetarian Recipe.`);
        }
        super.addIngredient(ingredient, amountInGrams);
    }
}

export class HighProteinRecipe extends Recipe {
    constructor(name: string, id?: string) {
        super(name, id);
    }

    public getProteinRatio(): number {
        const totals = this.calculateTotals();
        const totalMacros = totals.protein + totals.carbs + totals.fat;
        if (totalMacros === 0) return 0;
        return totals.protein / totalMacros;
    }
}