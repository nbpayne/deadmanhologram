# CLAUDE.md

Guidance for Claude Code when working in this repository. **Read "Project status" first.** It records where the project is and what's left to do.

## Project status (updated 2026-12-28)

This repo is the new website for **Deadman Hologram**, an independent comic series by the client. It replaces the client's old GoDaddy Website Builder site at deadmanhologram.com. The repo owner (Nick) is building it for the client.

**Current phase: live.** The client approved the site and it went live at <https://deadmanhologram.com/> on 2026-12-28. The old preview URL <https://nbpayne.github.io/deadmanhologram/> now redirects there.

- **GitHub:** repo `nbpayne/deadmanhologram` (public). Pages builds from `main` at `/ (root)` with the classic `github-pages` Jekyll build. There's no Actions workflow. Every push to `main` redeploys. The `gh` CLI is installed and logged in as `nbpayne`.
- **Branches:** `main` is live. `staging` is CloudCannon's editing branch (see CMS below). `site-rebuild` is the old original feature branch and is no longer used.
- **Live config:** `_config.yml` has `baseurl: ""` and `url: "https://deadmanhologram.com"`, with no `noindex`. The `CNAME` file holds `deadmanhologram.com`. Pages has the custom domain set, a certificate issued (covers apex and `www`, auto-renews) and HTTPS enforced.
- **CMS:** CloudCannon site `deadmanhologram` syncs with the **`staging`** branch, and its publish branch is `main`. Editors save to `staging` (preview at wealthy-wolf.cloudvent.net); the live site only changes when someone clicks **Publish** in CloudCannon, which merges `staging` into `main`. When committing code directly to `main`, merge `main` back into `staging` afterwards so the two don't drift. Collections are defined in `cloudcannon.config.yml`; uploads go to `img/uploads/`. The Gemfile deliberately doesn't use the `github-pages` gem: it forces safe mode in production builds, which blocks CloudCannon's `cloudcannon-jekyll` plugin and leaves the editor sidebar empty. GitHub Pages ignores the Gemfile, so keep its pins matching the GitHub Pages versions.
- **DNS (GoDaddy, Nick's account):** apex `A`/`AAAA` point at GitHub Pages; `www` is a `CNAME` to `nbpayne.github.io`. Email is **Microsoft 365 via GoDaddy**: never touch the MX, TXT or `autodiscover` records.

### Already done
- Bootstrapped from `nbpayne/jekyll-starter`, then redesigned as a dark theme using the DH logo and the red from *The Descent* cover. The accent is red, not the cyan first planned.
- Pages: home, blog, the one migrated post, about, contact and 404.
- The post "Welcome to Deadman Hologram" (2026-08-19) was migrated from the GoDaddy blog with a light copyedit. The old URL `/f/welcome-to-deadman-hologram` redirects to it through `jekyll-redirect-from`.
- Formspree contact form (ID `xjyrlbvl`) and Kit newsletter sign-up (form `10392193`), both tested end to end by Nick.
- Went live on deadmanhologram.com (2026-12-28): config switched, DNS changed by Nick, HTTPS enforced, live checks passed.

### Remaining tasks
1. **About page copy.** `about.md` holds placeholder text drawn from the blog post and is marked `TODO(owner)`. Replace it with the client's own bio when Nick supplies it. Don't invent biographical facts.
2. **Move the GoDaddy mailing list.** Nick exports the old list as CSV and imports it into Kit, tagged `godaddy-import`. Kit's hosted share page for the form is <https://michael-moffatt.kit.com/9ad08eb4b9>. **Claude must not create accounts or enter credentials in Kit.**
3. **Cancel GoDaddy Website Builder (Nick, only after steps above).** Cancel only the Websites + Marketing plan. **Keep the domain registration and the Microsoft 365 plan.**
4. **Optional:**
   - Fix SPF: the TXT record `v=spf1 include:spf.em.secureserver.net include:secureserver.net -all` doesn't include `spf.protection.outlook.com`, so mail sent through Microsoft 365 may fail SPF. Check with GoDaddy before editing.
   - Authenticate the sending domain in Kit (DNS records in GoDaddy; fix SPF at the same time).
   - Verify the domain in GitHub (**Settings → Pages → Verified domains**, a TXT record) to prevent domain takeover.
   - Submit `https://deadmanhologram.com/sitemap.xml` in Google Search Console.
5. Update this "Project status" section as tasks are completed.

### Rules for this project
- Never make DNS changes or cancel GoDaddy services without Nick's explicit go-ahead in the current session. Every push to `main` now updates the live site.
- Commits end with the attribution line the session specifies.
- The site is the client's brand: don't invent facts about the comics, release dates or the creator.

## Commands

**Install dependencies (first time):**
```sh
bundle install   # Jekyll 3.10 and plugins, pinned to match GitHub Pages
yarn             # Gulp, Sass, ESLint, Bootstrap
```

`gulp` isn't installed globally, so run it through Yarn:

```sh
yarn gulp            # clean → css → lintJS → js → jekyll serve (livereload) → watch
yarn gulp css        # rebuild CSS only
yarn gulp lintJS     # lint __js/
yarn gulp js         # rebuild JS bundles
bundle exec jekyll build   # one-off build to _site/ (fails loudly on Liquid errors)
bundle exec jekyll serve   # serve at http://127.0.0.1:4000/
```

`yarn gulp` and `yarn gulp build` start a long-running `jekyll serve`, so run them in the background. To build only the assets, run `clean`, `css`, `lintJS` and `js` one after another.

**GitHub Pages does not run Gulp.** After changing `__sass/` or `__js/`, rebuild and **commit the generated `css/` and `js/` files**.

## Build pipeline

1. **`clean`**: deletes `css/**/*` and `js/**/*`
2. **`css`**: compiles `__sass/*.scss` (not `_partials`) to `css/`, as unminified plus `.min.css`
3. **`lintJS`**: runs ESLint on `__js/**/*.js` (flat config in `eslint.config.js`: 2-space indent, single quotes, semicolons, `===`, curly braces, trailing commas, `space-before-function-paren: never`, so write `async(e) =>`)
4. **`js`**: `jquery` → `js/vendor.min.js` (built but **not loaded**: the site doesn't use jQuery), `bootstrap` → `js/bootstrap.min.js`, `__js/**/*.js` → `js/app.min.js`

| Write here | Gets built to |
|---|---|
| `__sass/` | `css/` |
| `__js/` | `js/app.min.js` |

Never edit `css/` or `js/` directly.

## Site structure

- `_config.yml`: site settings, plus the `gumroad_url`, `instagram_username`, `formid`, `kit_form_id` and `noindex` keys. Restart Jekyll after editing it.
- `_layouts/`:
  - `default` (shell)
  - `home` (hero, The Descent feature, series list, latest posts; content and the `series` list come from `index.md` front matter)
  - `page` (title plus an optional `kicker`)
  - `post`
- `_includes/`:
  - `head.html`: SEO, Google Fonts (Archivo Black, Inter, IBM Plex Mono), noindex
  - `header.html`: nav items in a Liquid list at the top
  - `footer.html`
  - `foot.html`: scripts
  - `post-list.html`: `posts=`, optional `limit=`
  - `newsletter.html`: Kit sign-up block, optional `heading=` / `text=`. Renders nothing while `site.kit_form_id` is blank
- `__sass/_variables.scss`: palette and fonts. `__sass/vendor/bootstrap.scss`: Bootstrap variable overrides and the component imports. `__sass/main.scss`: all site styles.
- `__js/main.js`: fetch submit for every `form[data-ajax-form]` (Formspree contact and Kit newsletter). Optional `data-success` / `data-invalid` attributes set the messages. Also shows the `/newsletter/?subscribed=1` notice.
- `_posts/`: posts. They only need a `title`; the layout defaults to `post`. Permalink is `/blog/:year/:month/:title/`.
- `img/`: `logo.jpg/.webp` (DH logo, hero and social image), `the-descent-cover.jpg/.webp`, `mark.jpg` (nav), and the favicons. Images were optimised with `sips` and `cwebp`, both available on this Mac.
- Always use `relative_url` / `absolute_url` for internal links so the `baseurl` switch keeps working.
