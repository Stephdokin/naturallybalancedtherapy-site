# Naturally Balanced Therapy website

Static HTML site for naturallybalancedtherapy.ca, hosted on GoDaddy cPanel.

## How we work (Stephen and Melissa, each with their own Claude)
1. **Start of every session:** a hook (`.claude/sync.sh`) checks this copy against GitHub and updates it if it's behind and has no local work. Read its message and tell the person in one line. If it says it didn't update because of local work, ask before combining.
2. **Edit locally** in `site/`. Show changes with the preview (`.claude/launch.json`, "website", http://localhost:4300). Clean URLs like `/team` work there as on the live site.
3. **Publish only when the person says so** (e.g. "push it", "ship it", "publish"): check `git fetch` first, commit with a plain message, push to `main`. Pushing publishes to naturallybalancedtherapy.ca within a minute. Then check the changed page on the live site.
4. Never push work the person hasn't seen and approved.

## How it ships
- Everything in `site/` is the live `public_html`.
- Every push to `main` deploys only the changed files over FTPS via `.github/workflows/deploy.yml` (changes outside `site/` upload nothing).

## Rules
- The blog lives at https://naturallybalancedtherapy.wordpress.com/ for now (the site's Blog link). Never create `site/blog/`. The deploy refuses to run if `site/blog` exists and excludes `blog/**` from upload and delete.
- Never put passwords or FTP details in files. They live in GitHub Actions secrets: `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`.
- Deleting a file from `site/` deletes it from the live server on the next deploy.
- Images live under `site/Images/` (capital I, links are case sensitive on the server).
- Booking links go to Jane App; keep Google Tag Manager snippets intact on every page.
- Known bug, fix when asked: in `site/.htaccess` the ".html to clean URL" rule needs a leading slash (`RewriteRule ^ /%1 [R=301,L]`); without it old `/page.html` links redirect to the server's folder path.
