# Naturally Balanced Therapy website

Static HTML site for naturallybalancedtherapy.ca, hosted on GoDaddy cPanel.

## How we work (Stephen and Melissa, each with their own Claude)
1. **Start of every session:** a hook (`.claude/sync.sh`) checks this copy against GitHub and updates it if it's behind and has no local work. Read its message and tell the person in one line. If it says it didn't update because of local work, ask before combining.
2. **Edit locally** in `site/`. Show changes with the preview (`.claude/launch.json`, "website", http://localhost:4300). Clean URLs like `/team` and `/team/melissa-reinke` work there as on the live site (`site/serve.json` handles the team pages locally; it is never uploaded).
3. **Publish only when the person says so** (e.g. "push it", "ship it", "publish"): check `git fetch` first, commit with a plain message, push to `main`. Pushing publishes to naturallybalancedtherapy.ca within a minute. Then check the changed page on the live site.
4. Never push work the person hasn't seen and approved.
5. To undo a bad publish: `git revert` the commit and push. That restores the previous files on the live site.

## How it ships
- Everything in `site/` is the live `public_html` (except `serve.json`).
- Every push to `main` deploys only the changed files over FTPS via `.github/workflows/deploy.yml` (changes outside `site/` upload nothing).
- `templates/` holds page templates. It is outside `site/`, so it never goes live.

## Rules
- Never put passwords or FTP details in files. They live in GitHub Actions secrets: `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`.
- Deleting a file from `site/` deletes it from the live server on the next deploy.
- Images live under `site/Images/` (capital I, links are case sensitive on the server).
- Booking links go to Jane App; keep Google Tag Manager snippets intact on every page.
- Pages in sub-folders (`/team/...`, `/blog/...`) must use absolute paths: `/Styles/NBStyles.css`, `/Images/...`.
- `site/.htaccess` controls clean URLs and redirects. Test any change to it carefully: a mistake can take the whole site down.
- When a page is added or removed, update `site/sitemap.xml` and `site/llms.txt` too.

## Menu
- Home · About (Our Team, the practitioners, FAQ, Gallery) · Women's Health (the life-stage pages) · Treatments (one page per treatment) · Referrals · Learn (the blog) · Contact.
- The menu is copied into every page: change it everywhere at once.

## Team pages
- `/team` is `site/team.html`. Each person's page is `site/team-profiles/<first-last>.html` and shows at `/team/<first-last>` (lowercase, hyphens between words, e.g. `/team/sherry-lynn-hart`) (a rule in `.htaccess` does this; don't create a `site/team/` folder, it would break `/team`).
- Each profile has: photo, role, credentials (a comment marks where they go), the first paragraph from the team card, education, website and social links, booking, areas of focus (links to service pages) and their story.
- Add a credential, school or link only when the person or the clinic has confirmed it. Keep the team card on `/team` and the profile page in step (name, role, photo, first paragraph).
- Each profile has Person structured data (JSON-LD) in its `<head>`: keep `alumniOf` (schools) and `sameAs` (website and socials) in step with what the page shows.
- Profiles end with Previous / All of Our Team / Next buttons, in the same order as the cards on `/team` (wrapping around from last to first).
- The About menu on every page lists the practitioners under Our Team (`class="dropdown-person"`; Fern, the office manager, is not in the menu).
- New team member: copy an existing profile, change everything, add their card to `team.html` (Read more links to `/team/<name>`), add them to the About menu on every page, fix the Previous/Next buttons on their neighbours' pages, and add the page to `sitemap.xml` and `llms.txt`.

## Adding a blog post
The blog lives in `site/blog/` (`/blog/` is the list of posts, newest first). The menu calls it **Learn** (its own menu item); the page title and breadcrumbs say Learn too, while the address stays `/blog/`. Posts are plain HTML, no build tool.
1. Pick a short slug from the title (lowercase words joined by hyphens). The post goes at `site/blog/<slug>/index.html` and shows at `/blog/<slug>/`.
2. Copy `templates/blog-post.html` there and replace every `{{...}}`. Put the post's images in `site/Images/blog/<slug>/` with readable file names and real alt text.
3. **Author:** a team member's byline links to their page (`/team/<name>`) and uses their photo (`/Images/Staff_<Name>.webp`), with a booking link for them. A guest who isn't on the team: link to their own website (or no link), and put their photo in `site/Images/blog/authors/`.
4. **Dates:** Published and Last reviewed, in both the visible text and the JSON-LD (`YYYY-MM-DD`).
5. **Content:** a clear H1 (the title), H2 sections, links to the clinic's own service pages where they help. If the post answers questions, add an FAQ section and an `FAQPage` JSON-LD block.
6. **Health claims:** no promises of cures, no testimonials, nothing that breaks the advertising rules of the author's regulatory college. Keep the "general education, not medical advice" note. Melissa approves every post before it's published.
7. Add a card to `site/blog/index.html` (top of the list), an `<item>` to `site/blog/feed.xml` (top), and the URL to `site/sitemap.xml`.
8. Preview at http://localhost:4300/blog/<slug>/ and get approval before publishing.
