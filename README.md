# Partner Development Series Workstyle Quiz

A lightweight, static workstyle quiz created for a Partner Development Series presentation.

## Files
- `index.html` — page structure
- `styles.css` — H-E-B-inspired red/white visual system, checkout terminal, responsive layout, and receipt animation
- `app.js` — quiz copy, balanced scoring, results, and interactions
- `favicon.svg` — site icon
- `.nojekyll` — tells GitHub Pages to serve the site as plain static files

## Run locally
Open `index.html` directly in a browser, or from this folder run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish with GitHub Pages
1. Create a public repository, for example `pds-quiz`.
2. Upload the contents of this folder to the repository root so `index.html` is at the top level.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.
6. The project site URL will use the form `https://<username>.github.io/<repository>/`.

## Scoring balance
Each answer gives 3 points to one primary work style and 1 point to a related secondary work style. Every question contains one primary answer for each of the five outcomes, and the secondary weights form a complete cycle across the five outcomes.

All 15,625 possible answer combinations (`5^6`) were enumerated during development. Under uniformly random answers, each result wins exactly 3,125 combinations (20%).
