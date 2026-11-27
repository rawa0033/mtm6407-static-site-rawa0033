# MTM6407 – Static Site

**Name:** Rishabh Rawat  
**Student number:** 41176777  
**Static site generator:** VitePress

This project is a portfolio of my design work, photography and motion graphics.

[View the website](https://rawa0033.github.io/mtm6407-static-site-rawa0033/)

## Pages

The site has seven pages: Home, Work, Photography, Motion, About, Process and Contact. The Work page includes my Razer branding project, and the Photography and Motion pages show work from my portfolio.

## Templates

There are two page templates in `docs/.vitepress/theme/`:

- [HomeLayout.vue](docs/.vitepress/theme/HomeLayout.vue) is used for the homepage, with an introduction, a photograph and selected projects.
- [PageLayout.vue](docs/.vitepress/theme/PageLayout.vue) is used for the other six pages, with a title, introduction and page content.

All pages share the same header and footer. On smaller screens, the navigation changes to a menu and the content stacks into fewer columns.

## Run locally

Use Node.js 22 or newer.

```sh
git clone https://github.com/rawa0033/mtm6407-static-site-rawa0033.git
cd mtm6407-static-site-rawa0033
npm ci
npm run dev
```

To build the site and check its local links:

```sh
npm run build
npm run check
```

The site is hosted on GitHub Pages. Changes pushed to `main` are built and published automatically.

## Credits

The photographs, branding project and animation are from [my existing portfolio](https://github.com/rawa0033/portfolio2). The Razer project is independent student work. The site uses the Inter font by Rasmus Andersson; its license is included in `docs/public/fonts/LICENSE.txt`.
