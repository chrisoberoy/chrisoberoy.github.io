# Krishna Sharma — Portfolio

A dark, premium React + Vite developer portfolio with Framer Motion scroll reveals.

## 1. Run locally
Install Node.js (LTS), then in this folder:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## 2. Before publishing
1. Create a GitHub repository named `YOUR_GITHUB_USERNAME.github.io` (recommended for the simplest URL).
2. In `vite.config.js`, set `base: '/'` for that special repository.
3. For a normal repository named `portfolio`, set `base: '/portfolio/'`.
4. Update the GitHub and LinkedIn profile URLs in `src/main.jsx` to your real profile URLs. The resume only showed link labels, not their actual URLs.
5. Replace the initials-based hero portrait with your photograph when ready. The resume did not contain a usable personal headshot.
6. Confirm the resume PDF is the version you want public. It is currently copied to `public/resume.pdf`.

## 3. Publish with GitHub Pages
This project includes the `gh-pages` package. One simple route:

```bash
npm install
npm run build
```

Then deploy using GitHub Actions (recommended):
- Push this folder to your GitHub repository.
- In GitHub, open Settings → Pages.
- Under Build and deployment, select GitHub Actions.
- Add a workflow file at `.github/workflows/deploy.yml` with:

```yaml
name: Deploy Vite site to Pages
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

For a repository named `YOUR_GITHUB_USERNAME.github.io`, set `base: '/'` in `vite.config.js`.
For a regular repository, set the base to `'/REPOSITORY_NAME/'`.

## Content notes
Resume-derived information has been used for education, skills, projects, certifications and achievements. The GitHub, LinkedIn and Codolio URLs were not present as actual URLs in the resume, so generic profile links are placeholders and should be replaced. Project visuals are abstract CSS artwork placeholders; add actual app screenshots for a stronger portfolio.
