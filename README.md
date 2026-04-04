# Pair Programming Prep Lab

Pair Programming Prep Lab is a lightweight interview-preparation app focused on JavaScript and TypeScript pair-programming rounds for product companies.

The current version is designed around the kinds of topics a 5 YOE SDE is expected to handle clearly in collaborative interviews: language fundamentals, async reasoning, TypeScript modeling, API design, browser patterns, data transformation, and practical coding exercises.

## What the app includes

- A curated concept library with interview-focused explanations
- Question cards that explain what interviewers are actually testing
- Practice cards with follow-up prompts for pair-programming style discussion
- Search and filter controls by study mode, category, and difficulty
- Skeleton loading for the initial view
- Lazy-loaded cards for smoother scrolling through large content sets
- Smooth card-entry animations
- A floating scroll toggle that jumps to the bottom and back to the top

## Current topic areas

- JavaScript Core
- Async JavaScript
- TypeScript
- Data Handling
- Browser Patterns
- ES6+ Patterns
- Engineering Quality
- Runtime & Tooling
- Algorithms for Product Rounds

## Project structure

- `index.js` - tiny Node server that serves the static app locally
- `index.html` - page structure and templates
- `styles.css` - visual design, responsive layout, skeletons, and motion
- `app.js` - filtering, loading states, lazy rendering, and scroll behavior
- `data.js` - curated interview prep content
- `Notes.md` - local scratch notes

## Running locally

Make sure Node.js is available, then run:

```bash
node index.js
```

Or:

```bash
npm start
```

Then open:

```text
http://localhost:3000
```

## Product intent

This project is not just a notes page. It is meant to evolve into a deliberate prep system that helps with:

- learning fundamentals deeply
- practicing explanation quality, not just final answers
- simulating pair-programming follow-up questions
- identifying weak areas quickly through focused browsing of concepts and exercises

## Next evolution ideas

- Add runnable code exercises with hidden solutions
- Add event-loop and output-prediction quizzes
- Add a progress tracker and “core-first” study roadmap
- Tailor content more tightly to resume-backed experience areas
