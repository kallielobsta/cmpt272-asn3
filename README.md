# CMPT 272 Assignment 3: Recipe Builder

## Features
- Pantry of 10 built-in ingredients with macros.
- Create standard, vegetarian, or high-protein recipes.
- Vegetarian recipes enforce a rule preventing the addition of meat.
- High-protein recipes expose a method to calculate the protein ratio.
- Async saving and loading using LocalStorage and Promises.
- Automatically updates nutrition totals as ingredients are added/removed.
- Built using strict TypeScript, HTML5, and Bootstrap CSS.

## Assumptions
- Nutrition values are calculated proportionally to 100g.
- Application requires an ES-module compatible browser to run the compiled `dist/main.js`.
- Run `npm run build` to compile the TypeScript to JavaScript.
- Serve via a local web server (e.g., VS Code Live Server or `npx serve`) due to ES modules being used in the browser directly.

## AI Usage
AI was used to assist in organizing the boilerplate structure, generating the initial pantry dataset, and scaffolding the UI using Bootstrap classes.