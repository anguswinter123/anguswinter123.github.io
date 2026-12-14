# angus-winter-portfolio

My personal site: projects, experience and contact details.

Live at **https://anguswinter123.github.io**

## Stack

- React 18 and Vite
- Vitest and Testing Library for tests
- ESLint
- GitHub Actions for CI/CD, deploying to GitHub Pages

## How it's deployed

Every push and pull request runs the pipeline in `.github/workflows/deploy.yml`:

1. Install dependencies with `npm ci`
2. Lint with ESLint
3. Run the tests
4. Build the site

If all of that passes on `main`, the built site is deployed to GitHub Pages automatically. A pull request that breaks the tests or the build can't reach the live site.

## Running it locally

```bash
npm install
npm run dev      # local dev server
npm test         # run the tests
npm run build    # production build in dist/
```

## Editing content

All the text on the site lives in `src/data.js`.
