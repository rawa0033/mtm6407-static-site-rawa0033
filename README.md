# Rishabh Rawat — Design & Motion

**Name:** Rishabh Rawat  
**Student number:** 41176777  
**Static site generator:** VitePress 1.6.4  
**Course:** MTM6407  
**GitHub username:** rawa0033  
**Repository name:** `mtm6407-static-site-rawa0033`

A personal portfolio about my interests in design, motion graphics, and photography. The site uses real content and original work from my existing portfolio, with a custom Vue theme and seven pages generated from Markdown by VitePress.

**Public website:** [Rishabh Rawat — Design & Motion](https://rawa0033.github.io/mtm6407-static-site-rawa0033/)

## Run locally

Use Node.js 22 or newer (Node.js 24 is used for deployment).

```sh
npm ci
npm run dev
```

Create and check the production output:

```sh
npm run build
npm run check
npm run preview
```

The generated static files are in `docs/.vitepress/dist/`. The source Markdown is in `docs/`. Each content page is generated as a separate HTML file; this is not a single-page hand-coded HTML submission.

## Pages

| Page | Source | Content |
| --- | --- | --- |
| Home | `docs/index.md` | Introduction and selected work |
| Work | `docs/work.md` | Razer branding study and Active Life Center prototype links |
| Photography | `docs/photography.md` | Seven original photographs with filters and a larger image viewer |
| Motion | `docs/motion.md` | Embedded original animation and background in editing |
| About | `docs/about.md` | Education, work experience, interests, and tools |
| Process | `docs/process.md` | Design approach, motion, structure, and review |
| Contact | `docs/contact.md` | Working email and professional profile links |

## Two distinct templates

The custom theme explicitly implements two different page templates:

1. **Home template** — `docs/.vitepress/theme/HomeLayout.vue`: large visual introduction, photograph, project grid, about excerpt, and creative practice strip. Selected by `layout: home` in `index.md`.
2. **Content template** — `docs/.vitepress/theme/PageLayout.vue`: editorial page heading, introductory summary, Markdown content area, optional wide layout, and a next-page link. Selected by `layout: page` on the six interior pages.

`Layout.vue` selects the template from Markdown frontmatter and adds the shared header and footer. The site-wide navigation and templates are generated together on every page.

## Responsive and accessible features

- Responsive grids and typography for phone, tablet, and desktop screens.
- Mobile menu with expanded state, Escape dismissal, and active-page indicators.
- Semantic landmarks, one primary heading per page, skip navigation, focus styles, and descriptive image alternatives.
- Native modal photo viewer with keyboard focus containment, Escape, previous/next controls, and focus restoration.
- User-controlled video playback and a written description of the animation.
- Reduced-motion support, local font and WebP images, lazy-loaded gallery images, and compressed MP4 video.
- Email links and copy-to-clipboard feedback, with an error message if the browser cannot copy.

## GitHub Pages deployment

The public repository is [rawa0033/mtm6407-static-site-rawa0033](https://github.com/rawa0033/mtm6407-static-site-rawa0033). GitHub Pages uses **GitHub Actions** as its publishing source.

Every push to `main` runs `.github/workflows/deploy.yml`, which installs dependencies, generates the static site, checks local links, and deploys the output. The workflow can also be run manually from the Actions tab.

To clone the project:

```sh
git clone https://github.com/rawa0033/mtm6407-static-site-rawa0033.git
cd mtm6407-static-site-rawa0033
```

The workflow sets `SITE_BASE=/mtm6407-static-site-rawa0033/`, so internal links, scripts, images, and fonts work under the repository URL. To verify this locally:

```sh
SITE_BASE=/mtm6407-static-site-rawa0033/ npm run build
SITE_BASE=/mtm6407-static-site-rawa0033/ npm run check
```

For Netlify, the included `netlify.toml` uses `npm run build`, publishes `docs/.vitepress/dist`, and sets the root base path. Netlify can be used instead of GitHub Pages; the source must still be pushed to the required public GitHub repository.

## Validation

- Production generation passed for both the root URL and the GitHub Pages repository base path.
- All seven generated pages passed checks for a main heading, shared navigation, local links, assets, and placeholder text.
- Browser review covered the desktop layout and narrow CSS viewports down to 340 pixels, with no horizontal page overflow.
- Photo filtering, viewer navigation, Escape and focus restoration, video playback, mobile menu controls, and copying the contact email were checked.
- Browser zoom was used for narrow-width checks; this was not a test on a physical phone.

## Credits and content

- Original photography, Razer student brand study, and logo animation: Rishabh Rawat, reused from [my existing portfolio repository](https://github.com/rawa0033/portfolio2).
- Razer work is an independent student concept, not official or commissioned work. Razer names and trademarks belong to their respective owners.
- Active Life Center prototype links come from the existing portfolio.
- Inter font: Rasmus Andersson, SIL Open Font License. License included in `docs/public/fonts/LICENSE.txt`.
- Built with [VitePress](https://vitepress.dev/), [Vue](https://vuejs.org/), and custom CSS; no CSS framework.
- Site implementation and copy preparation were assisted by AI. Review the source, verify personal details, and follow your course's disclosure rules before submission.

The README uses the student number from my previous MTM6407 assignment. The number is only in this README, not in the public portfolio pages.
