# Assignment 3: TypeScript Recipe Builder (CMPT 272)

**Due:** Sun Mar 15, 2026 11:59pm
**Points:** 25

## Overview
In this assignment, you will build a small TypeScript application that lets a user create recipes from a pantry of ingredients and automatically calculates nutrition totals (calories, protein, carbs, fat). Users can add and remove ingredients from a recipe, adjust quantities, and see totals update immediately.

Your application must also support saving and loading recipes asynchronously using a Promise-based service.

We will be using the TypeScript language features (types, interfaces, classes, inheritance, and modules) and a clean program structure as discussed in the lecture.

## Learning Objectives
At the end of this assignment, you will be able to:
- Model structured data using TypeScript interfaces and type aliases
- Implement application logic with classes
- Use inheritance to share behaviour between related classes
- Apply union types and type narrowing for safe logic
- Use Promise to handle asynchronous save/load operations
- Organize a TypeScript project using modules (import / export)

## Language/Library Constraints
**Allowed:** HTML5, CSS3, Bootstrap, TypeScript (compiled to JavaScript for web)
**Not Allowed:** CSS frameworks (e.g., Tailwind) or preprocessors (e.g., SASS), Frontend JavaScript libraries or Frameworks (e.g., React, Vue, Angular)

## Site Requirements

### 1. Pantry (Ingredient Catalog)
Your application must include a built-in pantry list of at least 10 ingredients (and can be hardcoded). Each ingredient includes the following properties:
- id
- name
- nutrition per 100g (calories, protein, carbs, fat)
- category (e.g., protein, vegetable, grain, dairy, spice)

### 2. Recipe Builder
Users can:
- Create a new recipe (name required)
- Add an ingredient from the pantry to the recipe
- Set the amount (in grams) for each ingredient
- Remove an ingredient from the recipe
- See nutrition totals update whenever the recipe changes

**Nutrition totals must include:** Total calories, Total protein, Total carbs, Total fat.
Assume nutrition values are provided per 100g, and scale accordingly. (https://natureclaim.com/nutrition/)

### 3. Categories using Inheritance
Your design must include inheritance. As an example, you may create a base class `Recipe`. Then, create subclasses that extend `Recipe` for specific categories, such as `VegetarianRecipe`, `HighProteinRecipe`, `LowCarbRecipe`, etc.

The subclass must add at least one rule or behaviour (e.g. VegetarianRecipe cannot add meat). There must be extra attributes and methods in the subclasses.

### 4. Asynchronous Save/Load (Promise Requirement)
You must support saving and loading recipes through an asynchronous API (can use local storage).
Minimum required functions:
- `saveRecipe(recipe): Promise<void>`
- `loadRecipe(recipeId): Promise<Recipe>`
Must use async/await.

## TypeScript Requirements
A. Interfaces (Ingredient, Nutrition, RecipeItem)
B. Type Aliases (e.g. `type IngredientId = string;` or union `type Category = "meat" | "vegetable"...`)
C. Classes and Inheritance (Recipe, RecipeService, StorageService; at least one must extend)
D. Modules and Imports (organize into multiple files, e.g. src/ folder)
E. Promises (use Promise<T> and async/await)
F. Strict TypeScript (`"strict": true` and no implicit any)

## Deliverables
A ZIP file containing:
- All `.ts` source files
- `tsconfig.json`
- `package.json`
- `index.html` (if web-based)
- A short `README.md` (Features, Assumptions, AI usage)
*Do not include node_modules or compiled JS.*

## Rubric (25 marks)
- Functionality (10)
- TypeScript Modelling (3)
- OOP Design (4)
- Async / Promises (3)
- Code Organization (3)
- Effort and Creativity (2)