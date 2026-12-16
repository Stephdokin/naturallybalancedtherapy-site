# Blog migration plan: WordPress.com to naturallybalancedtherapy.ca/blog

The blog lives at https://naturallybalancedtherapy.wordpress.com/ (3 posts as of Dec 16, 2026). It moves into this repo as
much richer posts at `https://www.naturallybalancedtherapy.ca/blog/<slug>/`, and every old address redirects there
permanently (301).

| Old (WordPress.com) | New |
|---|---|
| /2026/06/09/why-you-cant-separate-breathing-from-core-function/ | /blog/why-you-cant-separate-breathing-from-core-function/ |
| /2024/01/31/just-breathe/ | /blog/just-breathe/ |
| /2024/01/14/whats-a-core/ | /blog/whats-a-core/ |

Keep every slug exactly the same. Then one redirect rule covers every post, now and later.

## Step 1. Bring the posts here (read only)
- Pull every post with WordPress.com's public API (`https://public-api.wordpress.com/rest/v1.1/sites/naturallybalancedtherapy.wordpress.com/posts`): title, date, slug, body, categories, tags and featured image. No login is needed.
- Download every image into `site/Images/blog/` (capital I). Give images readable file names.
- Also export from WordPress.com (Tools > Export) as a backup of the original posts.

## Step 2. Build the blog locally
- Plain HTML, matching the site: one page per post at `site/blog/<slug>/index.html`, built from one shared post template.
  A blog index page goes at `site/blog/index.html`. No build tool, so what's in `site/` is exactly what goes live.
- Before the first `site/blog` page goes live, remove the deploy guard in `.github/workflows/deploy.yml`.
  - That guard refuses to deploy if `site/blog` exists, and excludes `blog/**` from uploading.
  - It was added for an old self-hosted WordPress. `/blog` on her hosting returns 404, so nothing is there to protect.
- Preview at http://localhost:4300/blog/.

## Step 3. Make each post much better than the original
- **Who wrote it:** a byline linking to her bio on `/team`, with her credentials (DC, and so on). Add "Last reviewed" dates.
- **Structured data:** JSON-LD for each post: `BlogPosting`, with `author` (Person, credentials), `publisher`
  (the clinic, a MedicalBusiness with address and phone), `datePublished` and `dateModified`, and `image`. Add `FAQPage`
  when the post answers questions. Add `BreadcrumbList`.
- **Richer content:** what the reader should feel, notice or try; when to book; who at the clinic helps with this
  (link to the service pages, e.g. `/pelvic_health`, `/physiotherapy`). Add a short FAQ and a Jane booking button.
- **Basics:** a unique title and meta description, one H1, real alt text, Open Graph tags for sharing, and a
  canonical URL. Add each post to `sitemap.xml`. Keep the Google Tag Manager snippet.
- **Care with claims:** this is health content. Avoid promises of cures, and follow the advertising rules of her
  regulatory colleges (Alberta chiropractors and the other professions on the team). Melissa approves every post
  before it goes live.

## Step 4. Go live with the new posts
- Change the site's menu "Blog" link from the wordpress.com address to `/blog/`.
- Fix the `.htaccess` ".html to clean URL" rule at the same time: it needs a leading slash, `RewriteRule ^ /%1 [R=301,L]`.
- Push (publishes), then check each post live.

## Step 5. Redirect the old addresses permanently
1. **On WordPress.com:** buy the **Site Redirect** upgrade, a small yearly fee, and point it at `www.naturallybalancedtherapy.ca`.
   It sends every old address to the same path on her domain with a 301. Free plans can't redirect single posts, so
   this upgrade is the clean way to do it. Check the current price and wording in her WordPress.com account.
2. **On her site:** add to `site/.htaccess`, above the clean-URL rules:
   ```
   # Old WordPress.com post addresses (/YYYY/MM/DD/slug/) to the new blog
   RewriteRule ^\d{4}/\d{2}/\d{2}/([^/]+)/?$ /blog/$1/ [R=301,L]
   ```
   Each old address ends at `/blog/<slug>/` in two 301 hops.
3. **Test** every old address with `curl -I`: you should see 301, then 301, then 200 on the new page.
4. **Keep the Site Redirect** for at least a year, ideally longer, so Google and old links carry over.
5. **Search Console:** submit the new `sitemap.xml`. Use URL Inspection on each new post.

## Order for the first session with Melissa
1. Her GitHub account is a collaborator on the repo. Claude Pro is set up, with Claude Code in the desktop app.
2. Clone the repo to her computer, and start a session in that folder. It checks for GitHub updates by itself.
3. Do Steps 1 and 2 together on one post ("why you can't separate breathing from core function"). Then she does the others.
