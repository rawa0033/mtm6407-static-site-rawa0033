import { defineConfig } from 'vitepress'

// GitHub Pages sets SITE_BASE in the deployment workflow. Netlify uses '/'.
const base = process.env.SITE_BASE || '/'

export default defineConfig({
  title: 'Rishabh Rawat',
  titleTemplate: ':title · Design & Motion',
  description: 'The design, motion graphics and photography portfolio of Rishabh Rawat, an Interactive Media Design student in Ottawa.',
  lang: 'en-CA',
  base,
  cleanUrls: false,
  appearance: false,
  head: [
    ['meta', { name: 'theme-color', content: '#f7f7f5' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Rishabh Rawat — Design & Motion' }]
  ],
  markdown: { anchor: { permalink: false } },
  vite: { server: { allowedHosts: true } }
})
