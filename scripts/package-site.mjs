import {rmSync,copyFileSync, mkdirSync, readdirSync} from 'node:fs'
import {dirname, join} from 'node:path'

// Keep build tooling, reports and dependencies out of Vercel's static root.
// A previous build may still contain the retired article behind the redirect.
rmSync('public/blog/fbr-iris-login-guide-2026.html',{force:true})
const files = [
  'ads.txt', 'robots.txt', 'llms.txt', 'sitemap.xml', 'search-index.json',
  'site.webmanifest', 'increments.svg', 'og-image.jpg', 'favicon.ico',
  'favicon-16x16.png', 'favicon-32x32.png', 'apple-touch-icon.png',
  'android-chrome-192x192.png', 'android-chrome-512x512.png',
  'css/app.css', 'css/tailwind.generated.css'
]
for (const [folder, pattern] of [
  ['.', /\.html$/], ['blog', /\.html$/], ['embed', /\.html$/],
  ['js', /\.m?js$/], ['fonts', /\.(woff2|txt)$/], ['images', /\.(png|jpg|webp|svg)$/]
]) {
  for (const name of readdirSync(folder)) {
    if (pattern.test(name)) files.push(join(folder, name))
  }
}
for (const file of files) {
  const target = join('public', file)
  mkdirSync(dirname(target), {recursive: true})
  copyFileSync(file, target)
}
console.log('Packaged', files.length, 'files in public/')
