# CLAUDE.md

Guidance for Claude Code when working in this repository. **Read "Project status" first.** It records where the project is and what's left to do.

## Project status (updated 2026-12-28)

This repo is the new website for **Deadman Hologram**, an independent comic series by the client. It replaces the client's old GoDaddy Website Builder site at deadmanhologram.com. The repo owner (Nick) is building it for the client.

**Current phase: client preview.** The site is live **only** at <https://nbpayne.github.io/deadmanhologram/> while waiting for client approval.

- **GitHub:** repo `nbpayne/deadmanhologram` (public). Pages builds from `main` at `/ (root)` with the classic `github-pages` Jekyll build. There's no Actions workflow. Every push to `main` redeploys. The `gh` CLI is installed and logged in as `nbpayne`.
- **Branches:** `site-rebuild` is the original feature branch and is the same as `main`. Work on `main` directly or on a new branch, as asked.
- **Preview config in `_config.yml`:** `baseurl: "/deadmanhologram"`, `url: "https://nbpayne.github.io"`, `noindex: true`. There is **no** `CNAME` file. It was removed on purpose so Pages doesn't redirect to the real domain yet.

### Already done
- Bootstrapped from `nbpayne/jekyll-starter`, then redesigned as a dark theme using the DH logo and the red from *The Descent* cover. The accent is red, not the cyan first planned.
- Pages: home, blog, the one migrated post, about, contact and 404.
- The post "Welcome to Deadman Hologram" (2026-08-19) was migrated from the GoDaddy blog with a light copyedit. The old URL `/f/welcome-to-deadman-hologram` redirects to it through `jekyll-redirect-from`.
- Contact form markup and JS for Formspree. It's switched off until a form ID is set.
- Preview hidden from search engines (`noindex`).

### Remaining tasks (in order)

1. **Formspree contact form.** The form ID `xjyrlbvl` is set in `formid:` and pushed, so `/contact/` shows the live form. **Done:** Nick sent a real test message on the preview on 2026-12-28 and it arrived.
2. **About page copy.** `about.md` holds placeholder text drawn from the blog post and is marked `TODO(owner)`. Replace it with the client's own bio when Nick supplies it. Don't invent biographical facts.
3. **Mailing list (Kit).** Replaces the GoDaddy mailing list. Kit's free Newsletter plan was chosen for its subscriber cap (10,000 per late-2026 reviews; check kit.com/pricing). `_includes/newsletter.html` renders on every post, on the home page (between the series list and the blog) and at `/newsletter/`, and the footer gets a Newsletter link. All of it is hidden if `kit_form_id:` in `_config.yml` is blank. Done: Nick created the Kit account and published the form; `kit_form_id: 10392193` is set and pushed. Kit's hosted share page for the form is <https://michael-moffatt.kit.com/9ad08eb4b9>. **Claude must not create accounts or enter credentials in Kit.** Still to do:
   - Done 2026-12-28: Nick tested a real sign-up on the preview and checked the Kit settings (double opt-in, redirect).
   - Export the GoDaddy subscriber list as CSV **before** cancelling anything at GoDaddy. Import it into Kit tagged `godaddy-import`.
4. **Client review.** Make any changes the client asks for and push to `main`, which updates the preview. Then wait for Nick to say the client has approved.
5. **Go live on deadmanhologram.com.** Do this **only after Nick explicitly confirms approval.** Steps 1–3 are done on the unpushed local branch `go-live` (2026-12-28). Merge it into `main` and push only on Nick's go-ahead: the preview URL stops working once it's live.
   1. In `_config.yml`:
      - set `baseurl: ""`
      - set `url: "https://deadmanhologram.com"`
      - **delete** the `noindex: true` line
      - remove the "Preview on GitHub Pages" comment block
   2. Create a `CNAME` file containing exactly `deadmanhologram.com`.
   3. Run `bundle exec jekyll build` and check there are no errors. Grep `_site` for leftover `/deadmanhologram/` paths and for `noindex`; both should be gone.
   4. Commit and push to `main`.
   5. Set the custom domain on Pages: `gh api -X PUT repos/nbpayne/deadmanhologram/pages -f cname=deadmanhologram.com`
   6. **DNS** (Nick does this, in GoDaddy). The registrar and DNS host are both GoDaddy (nameservers `ns73`/`ns74.domaincontrol.com`). Current records point at GoDaddy Website Builder: apex `A` 76.223.105.230 and 13.248.243.5, `www` → apex. Change them to:
      - Apex `A`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (remove the two old A records)
      - Apex `AAAA`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
      - `www`: `CNAME` → `nbpayne.github.io`
      - The domain may need disconnecting from the Website Builder site first. Nick should cancel the Builder plan only after the new site is live.
      - Optional but recommended: verify the domain in GitHub (**Settings → Pages → Verified domains**). It's a TXT record that prevents domain takeover.
   7. Check DNS with `dig +short deadmanhologram.com A` and `dig +short www.deadmanhologram.com`. Propagation can take hours.
   8. Once GitHub has issued the certificate (the API field `https_certificate.state` reads `approved`), turn on HTTPS: `gh api -X PUT repos/nbpayne/deadmanhologram/pages -F https_enforced=true`
   9. Check: `curl -sI https://deadmanhologram.com/` returns 200, and `http://` and `www` redirect to `https://deadmanhologram.com/`. All pages load, `/f/welcome-to-deadman-hologram/` redirects, and no page has the `robots` noindex meta.
   - **Email is Microsoft 365, bought through GoDaddy** (MX `deadmanhologram-com.mail.protection.outlook.com`, `autodiscover` CNAME, `NETORGFT…onmicrosoft.com` TXT). Leave MX, TXT and `autodiscover` records untouched, and never cancel the Microsoft 365 plan along with Website Builder. The SPF record (`include:secureserver.net … -all`) doesn't include `spf.protection.outlook.com`, so Nick should check it with GoDaddy.
   10. Optional: authenticate the sending domain in Kit (Settings → Email → domain authentication) by adding its DNS records in GoDaddy. Same rule as other DNS changes: only with Nick's go-ahead.
   11. Optional after launch: in `robots.txt`, the sitemap line already points at deadmanhologram.com. Submit the sitemap in Google Search Console if Nick wants.
6. Update this "Project status" section as tasks are completed.

### Rules for this project
- Never push DNS changes, cancel GoDaddy services, or go live without Nick's explicit go-ahead in the current session.
- Commits end with the attribution line the session specifies.
- The site is the client's brand: don't invent facts about the comics, release dates or the creator.

## Commands

**Install dependencies (first time):**
```sh
bundle install   # Jekyll and Ruby gems (github-pages)
yarn             # Gulp, Sass, ESLint, Bootstrap
```

`gulp` isn't installed globally, so run it through Yarn:

```sh
yarn gulp            # clean → css → lintJS → js → jekyll serve (livereload) → watch
yarn gulp css        # rebuild CSS only
yarn gulp lintJS     # lint __js/
yarn gulp js         # rebuild JS bundles
bundle exec jekyll build   # one-off build to _site/ (fails loudly on Liquid errors)
bundle exec jekyll serve   # serve at http://127.0.0.1:4000/deadmanhologram/ while baseurl is set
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
