# Quiz App

Modern, responsive quiz experience built with Vite + React and styled with Tailwind CSS. It ships with 12 frontend-focused questions sourced from a local JSON file and showcases smooth navigation, real-time progress, and a detailed result breakdown.

## Features
- Fetches 12 demo questions from `src/data/questions.json` using `fetch` + `useEffect`
- Clean blue UI with rounded cards, Tailwind-styled controls, and mobile-first responsiveness
- Progress indicator, previous/next navigation, and highlight state for selected answers
- Result view with accuracy stats, answer review, and restart flow

## Tech Stack
- React 19 with Hooks (`useState`, `useEffect`, `useMemo`)
- Vite 7 for bundling and dev server
- Tailwind CSS 3 for utility-first styling

## Project Structure
```
src/
 ├─ components/
 │   ├─ ProgressBar.jsx
 │   └─ QuestionCard.jsx
 ├─ data/
 │   └─ questions.json
 ├─ pages/
 │   ├─ QuizPage.jsx
 │   └─ ResultPage.jsx
 ├─ App.jsx
 ├─ index.css
 └─ main.jsx
```

## Getting Started
1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Start the dev server**
   ```bash
   npm run dev
   ```
   Vite prints a local URL (default `http://localhost:5173`).
3. **Create a production build**
   ```bash
   npm run build
   ```
4. **Preview the production build**
   ```bash
   npm run preview
   ```

## Data Model
Each question entry needs a `question`, an `options` array, and the `correctAnswer`. Example:

```json
{
  "id": 1,
  "question": "What does CSS stand for?",
  "options": ["Computer Style Sheets", "Cascading Style Sheets", "Creative Styling System", "Colorful Style Syntax"],
  "correctAnswer": "Cascading Style Sheets"
}
```

## Customization Tips
- Update `src/data/questions.json` with your own question set.
- Tailor colors/spacing inside `tailwind.config.js` or override classes per component.
- Extend the result view to show charts, categories, or persistence as needed.

Enjoy the quiz!

