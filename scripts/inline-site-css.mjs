import { readFile, writeFile } from 'node:fs/promises'
import { resolve, sep } from 'node:path'

// Initial CSS is embedded in the versioned HTML so a stale CDN asset response
// during rollout cannot leave the new React application visually unstyled.
const root=resolve('dist')
const index=resolve(root,'index.html')
let html=await readFile(index,'utf8')
const links=[...html.matchAll(/<link\b[^>]*\brel=["']stylesheet["'][^>]*\bhref=["'](\/assets\/[^"']+\.css)["'][^>]*>/g)]
if(links.length===0)throw new Error('No generated local stylesheet found')
for(const [link,href] of links){
  const file=resolve(root,'.'+href)
  if(!file.startsWith(root+sep))throw new Error('Unsafe stylesheet path')
  const css=await readFile(file,'utf8')
  if(/<\/style/i.test(css))throw new Error('Unexpected closing style tag in CSS')
  if(/url\(\s*["']?\.\.?\//i.test(css))throw new Error('Resolve relative CSS assets before inlining')
  html=html.replace(link,`<style data-tagsense-styles="${href}">${css}</style>`)
}
await writeFile(index,html)
console.log('Initial stylesheet embedded in the HTML.')
