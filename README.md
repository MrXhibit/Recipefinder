# RecipeFinder

Find quick recipe ideas by ingredient using TheMealDB API.

## Features
- Search recipes by ingredient
- Recipe cards with image and name
- View details: ingredients and instructions in a modal
- Loading states, empty states, and basic error handling
- Responsive layout with Tailwind CSS
- Random Recipe button for inspiration

## Tech
- React (Vite)
- Tailwind CSS
- lucide-react icons

## Setup

```bash
npm install
npm run dev
```

Then open the URL shown in your terminal (typically http://localhost:5173).

## Deploy

The project is compatible with Vercel and Netlify out of the box.

- Vercel: import the repo and use framework preset "Vite".
- Netlify: select the repo, set build command `npm run build` and publish directory `dist`.

## API

- Search by ingredient:
  `https://www.themealdb.com/api/json/v1/1/filter.php?i={ingredient}`
- Lookup by ID:
  `https://www.themealdb.com/api/json/v1/1/lookup.php?i={mealId}`
- Random recipe:
  `https://www.themealdb.com/api/json/v1/1/random.php`


