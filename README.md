# Md Hapijul Rahaman — Personal Website

A premium personal-brand website: portfolio, professional profile, services, and blog.
Plain HTML/CSS/JS — no build tools, no frameworks. Any web host works.

## What's in this folder

```
index.html                  Home, About, Experience, Skills, Services,
                             Achievements, Resume, Testimonials, Contact
projects.html                Full project portfolio (grid + click-through detail)
blog.html                    Blog / article listing
blog-post-template.html      One full sample article — duplicate this file per new post
css/style.css                All styling (colours, fonts, layout, components)
js/main.js                   Navigation, animations, slider, modal, form handling
images/                      Photos live here (see "Adding your photos" below)
assets/Hapijul-Rahaman-CV.pdf   Placeholder CV — replace with your real one
robots.txt, sitemap.xml      SEO files
```

## 1. Preview it right now

Double-click `index.html` to open it in a browser — everything works locally,
no server required. (A few browsers restrict `file://` pages slightly; if
anything looks off, right-click the `site` folder → "Open with Live Server"
in VS Code, or run `python3 -m http.server` inside the folder and visit
`http://localhost:8000`.)

## 2. Replace the placeholder content

Every piece of sample content is marked one of two ways:

- **`[Bracketed text]`** — a specific fact only you know (years of experience,
  company names, dates, phone number). Find-and-replace these directly in
  the `.html` files using any text/code editor (VS Code, Notepad++, Sublime).
- **A full sentence with realistic-looking sample data** — these show you
  how the finished section will look. Swap the whole sentence/paragraph for
  your own.

Search each `.html` file for `[` to find every bracketed placeholder quickly.

**Two numbers need special attention** because they animate on load — in
`index.html`, search for `data-count`:
```html
<span data-count="12" data-suffix="+">0</span>   <!-- years of experience -->
<span data-count="45" data-suffix="+">0</span>   <!-- projects delivered -->
```
Just change the number in `data-count="..."` to your real figure.

## 3. Adding your photos

The site currently shows clean placeholder graphics because no real photos
exist yet. Every image tag already points to the exact filename it's
expecting — so to make a photo appear, you only need to **add a file with
that exact name** to the `images/` folder. No code editing required.

| Put this file at…                       | Replaces |
|------------------------------------------|----------|
| `images/profile.jpg`                     | Hero photo |
| `images/profile-small.jpg`               | Blog author photo |
| `images/testimonial-1.jpg` … `-4.jpg`     | Testimonial avatars |
| `images/projects/project-1-1.jpg` etc.    | Project card photos (see `projects.html`) |
| `images/blog-boq-mistakes.jpg` etc.       | Blog cover images (see `blog.html`) |

Use `.jpg` or change the extension in the matching `<img src="...">` tag to
match your file. Recommended sizes: portrait photo ~1000×1250px, project/blog
photos ~1200×900px, keep each under ~400KB (compress at squoosh.app) so the
site stays fast.

## 4. Adding a new project

Open `projects.html`, find any `<article class="project-card" ...>` block,
copy the whole block (from `<article` to `</article>`), paste it, and edit:
- The `data-title`, `data-role`, `data-location`, `data-client`, `data-type`,
  `data-value`, `data-floors`, `data-duration` attributes (these fill the
  pop-up detail view automatically).
- `data-responsibilities` and `data-achievements` — separate each bullet
  point with a `|` character.
- `data-category` — must be `residential`, `commercial`, or `infrastructure`
  to work with the filter buttons (or add a new category + matching filter
  button in the `.filter-bar`).
- The image filename inside the card.

## 5. Publishing a new blog post

1. Duplicate `blog-post-template.html`, rename it (e.g. `rate-analysis-101.html`).
2. Replace the title, meta description, category, date, and article body.
3. Open `blog.html`, copy one `<article class="blog-card">` block, and point
   its links at your new file instead of `blog-post-template.html`.
4. Add the new page's URL to `sitemap.xml`.

## 6. Connecting the contact form

The form validates input but — like any static HTML site — **cannot send
email by itself**. Pick one (all have free tiers, ~2 minutes to set up):

- **[Formspree](https://formspree.io)** — sign up, create a form, copy the
  endpoint it gives you, then in `index.html` change:
  `<form class="contact-form" id="contact-form" novalidate>`
  to:
  `<form class="contact-form" id="contact-form" novalidate action="https://formspree.io/f/yourFormId" method="POST">`
  and remove the `e.preventDefault()` line in the contact form section of
  `js/main.js` (or just follow Formspree's own snippet — either works).
- **[Web3Forms](https://web3forms.com)** or **Netlify Forms** (if you host
  on Netlify) work the same way with their own snippet.

## 7. Changing colours or fonts

Everything is controlled from one place: the `:root { ... }` block at the
top of `css/style.css`. Change a hex value there and it updates everywhere
automatically — nothing else in the file needs to change.

```css
--ink:        #10141C;   /* dark navy — text & dark sections   */
--blueprint:  #1E3E68;   /* technical blue — links & accents   */
--brass:      #AD7A32;   /* primary accent — buttons, highlights */
--paper:      #FAFAF8;   /* main background */
```

Fonts are loaded from Google Fonts in each page's `<head>` and referenced by
name in the same token block (`--font-display`, `--font-body`, `--font-mono`).

## 8. Before you publish — SEO checklist

- Replace `https://www.hapijulrahaman.com/` with your real domain in:
  every page's `<link rel="canonical">` and `<meta property="og:...">` tags,
  `sitemap.xml`, and `robots.txt`.
- Update the LinkedIn URL and email/phone placeholders (used in several
  places — search for `your.email@example.com`, `your-profile`, and
  `910000000000`).
- Add a real 1200×630px `images/social-share.jpg` (used when the site is
  shared on LinkedIn/WhatsApp/Facebook).
- Once live, submit `sitemap.xml` in Google Search Console.

## 9. Deploying

Any static host works, since there's no build step:
- **Netlify / Vercel** — drag the whole `site` folder onto their dashboard.
- **GitHub Pages** — push the folder to a repo, enable Pages in Settings.
- **Existing hosting (cPanel, etc.)** — upload everything via FTP into
  `public_html`.

## 10. Growing the site later

The structure is built to expand without a redesign:
- More services → duplicate a `.service-card` block in `index.html`.
- A consulting/freelance page → duplicate `projects.html`'s layout as a
  starting point.
- More certifications, testimonials, skills → duplicate the matching card
  block; the CSS grid reflows automatically.
