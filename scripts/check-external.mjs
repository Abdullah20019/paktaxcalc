// Run separately from the offline build. Deduplicate links before contacting publishers.
import {readFileSync, readdirSync} from 'node:fs'
import {execFile} from 'node:child_process'
import {promisify} from 'node:util'
import {load} from 'cheerio'
const run=promisify(execFile)
const urls=new Map()
for(const folder of ['public','public/blog','public/embed']){
 for(const file of readdirSync(folder).filter(f=>f.endsWith('.html'))){
  const $=load(readFileSync(folder+'/'+file,'utf8'))
  for(const a of $('a[href^="http"]')){
   const u=new URL(a.attribs.href)
   if(u.hostname==='paktaxcalc.com')continue
   u.hash=''
   urls.set(u.href,(urls.get(u.href)||0)+1)
  }
 }
}
const queue=[...urls.keys()]
async function check(){
 while(queue.length){
  const url=queue.shift()
  let code
  try{
   const {stdout}=await run('curl',['--proto','=https','--location','--range','0-4095','--max-time','90','--silent','--retry','1','--output','/dev/null','--write-out','%{http_code}',url])
   code=stdout
  }catch(e){code='curl-'+e.code}
  console.log(code,urls.get(url),url)
  if(!code.startsWith('2'))process.exitCode=1
 }
}
await Promise.all(Array.from({length:4},check))
