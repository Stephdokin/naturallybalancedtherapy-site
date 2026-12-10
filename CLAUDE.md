# Naturally Balanced Therapy website

Static HTML site for naturallybalancedtherapy.ca, hosted on GoDaddy cPanel.

## How it ships
- Everything in `site/` is the live `public_html` (minus the blog).
- Every push or merge to `main` deploys changed files over FTPS via `.github/workflows/deploy.yml`.
- Work on a branch and open a PR for anything non-trivial; merging is publishing.

## Rules
- Never create `site/blog/`. The live `/blog` is a separate WordPress install. The deploy refuses to run if `site/blog` exists and excludes `blog/**` from upload and delete.
- Never put passwords or FTP details in files. They live in GitHub Actions secrets: `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`.
- Deleting a file from `site/` deletes it from the live server on the next deploy.
- Images live under `site/Images/` (capital I, links are case sensitive on the server).
- Booking links go to Jane App; keep Google Tag Manager snippets intact on every page.
