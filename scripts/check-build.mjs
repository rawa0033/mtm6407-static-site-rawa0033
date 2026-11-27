import fs from 'node:fs'
import path from 'node:path'

const dist = path.resolve('docs/.vitepress/dist')
const base = process.env.SITE_BASE || '/'
const pages = ['index.html', 'work.html', 'photography.html', 'motion.html', 'about.html', 'process.html', 'contact.html']
const errors = []
for (const file of pages) {
  const full = path.join(dist, file)
  if (!fs.existsSync(full)) { errors.push(`Missing generated page: ${file}`); continue }
  const html = fs.readFileSync(full, 'utf8')
  if ((html.match(/<h1(?:\s|>)/g) || []).length !== 1) errors.push(`${file}: expected one h1`)
  if (!html.includes('aria-label="Main navigation"')) errors.push(`${file}: navigation is missing`)
  if (/lorem ipsum|coming soon|your name here/i.test(html)) errors.push(`${file}: placeholder content`)
  if (!html.includes('<main')) errors.push(`${file}: main content is missing`)
  for (const match of html.matchAll(/(?:href|src)="([^"#]+)(?:#[^"]*)?"/g)) {
    let url = match[1].replace(/&amp;/g, '&').split('?')[0]
    if (/^(?:https?:|mailto:|data:|tel:|javascript:)/.test(url)) continue
    if (url.startsWith('/')) {
      if (!url.startsWith(base)) { errors.push(`${file}: link ignores base ${url}`); continue }
      url = url.slice(base.length)
    }
    let target = path.join(dist, url || 'index.html')
    if (fs.existsSync(target) && fs.statSync(target).isDirectory()) target = path.join(target, 'index.html')
    if (!fs.existsSync(target)) errors.push(`${file}: missing target ${url}`)
  }
}
// Public-directory CSS URLs must be rewritten by Vite for a repository subpath.
for (const file of fs.readdirSync(path.join(dist, 'assets'))) {
  if (!file.endsWith('.css')) continue
  const css = fs.readFileSync(path.join(dist, 'assets', file), 'utf8')
  if (base !== '/' && /url\(["']?\/fonts\//.test(css)) errors.push(`${file}: font URL ignores deployment base`)
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1) }
console.log(`Verified ${pages.length} generated content pages, page headings, navigation, local links and assets (base ${base}).`)
