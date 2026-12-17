# deadmanhologram.com

The website for **Deadman Hologram**, an independent comic series with soundscapes. It's a Jekyll site bootstrapped from [nbpayne/jekyll-starter](https://github.com/nbpayne/jekyll-starter) and hosted on GitHub Pages.

## Development

```sh
bundle install   # Ruby gems (Jekyll via github-pages)
yarn             # Gulp, Sass, Bootstrap
yarn gulp        # build CSS/JS, serve at http://127.0.0.1:4000 with livereload
```

Edit styles in `__sass/` and scripts in `__js/`. Don't edit `css/` or `js/`: Gulp regenerates them. GitHub Pages doesn't run Gulp, so **commit the built `css/` and `js/` files**.

- Palette and fonts: `__sass/_variables.scss`. Bootstrap theme overrides: `__sass/vendor/bootstrap.scss`.
- Site styles: `__sass/main.scss`.
- Links (Gumroad, Instagram) and the Formspree form ID: `_config.yml`.

## Content

| What | Where |
|---|---|
| Home page copy and series list | `index.md` (front matter + body) |
| Blog posts | `_posts/YYYY-MM-DD-slug.md` |
| About | `about.md` |
| Contact | `contact.html` |
| Images | `img/` |

A new post only needs a `title` in its front matter. The layout is applied automatically, and posts are served at `/blog/YYYY/MM/slug/`.

The original post from the old GoDaddy site redirects from its old URL (`/f/welcome-to-deadman-hologram`) using `jekyll-redirect-from`.

## Contact form (Formspree)

1. Sign up at <https://formspree.io> with the address that should receive messages, and create a new form.
2. Copy the form ID (the part after `https://formspree.io/f/`) into `formid:` in `_config.yml`.
3. Until then, the contact page shows a "not set up yet" notice instead of the form.

The form posts with `fetch` and shows inline success and error messages. Without JavaScript it falls back to a normal POST. It includes a `_gotcha` honeypot field for spam.

## Deploying to GitHub Pages

> For the up-to-date project status and the full step-by-step go-live checklist (including verification), see **[CLAUDE.md](CLAUDE.md#project-status-updated-2026-12-17)**.

**Current state: client preview** at <https://nbpayne.github.io/deadmanhologram/> (`baseurl: "/deadmanhologram"`, no `CNAME`). Pages deploys from the `main` branch, `/ (root)`.

### Going live on deadmanhologram.com

1. In `_config.yml`, set `baseurl: ""` and `url: "https://deadmanhologram.com"`, and delete the `noindex: true` line (the preview is hidden from search engines).
2. Add a `CNAME` file containing `deadmanhologram.com` (or set the custom domain under **Settings → Pages**, which commits one).
3. Change the DNS at the registrar (currently GoDaddy):
   - Apex `A` records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Apex `AAAA` records: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `www` CNAME to `nbpayne.github.io`
   - Remove the GoDaddy Website Builder records.
4. Once the certificate is issued, tick **Enforce HTTPS**.
