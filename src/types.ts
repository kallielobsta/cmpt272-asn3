export type IngredientId = string;
export type Category = "meat" | "vegetable" | "grain" | "dairy" | "spice" | "fruit";

export interface Nutrition {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
}

export interface Ingredient {
    id: IngredientId;
    name: string;
    nutritionPer100g: Nutrition;
    category: Category;
}

export interface RecipeItem {
    ingredient: Ingredient;
    amountInGrams: number;
}