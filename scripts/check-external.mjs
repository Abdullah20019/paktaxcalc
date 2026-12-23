// Network verification stays separate from the reproducible, offline site build.
import {readFileSync, readdirSync} from 'node:fs'
import {execFile} from 'node:child_process'
import {promisify} from 'node:util'
import {load} from 'cheerio'
const run=promisify(execFile)
const urls=new Map()
const origin='https://paktaxcalc.com'
for(const folder of ['public','public/blog','public/embed']){
 for(const file of readdirSync(folder).filter(f=>f.endsWith('.html'))){
  const $=load(readFileSync(folder+'/'+file,'utf8'))
  for(const el of $('[href]')){
   const u=new URL(el.attribs.href,origin)
   if(u.origin===origin||['mailto:','tel:'].includes(u.protocol))continue
   if(u.protocol!=='https:')throw Error(file+' unexpected external protocol '+u.protocol)
   u.hash=''
   urls.set(u.href,(urls.get(u.href)||0)+1)
  }
 }
}
const queue=[...urls.keys()]
async function check(){
 while(queue.length){
  const url=queue.shift()
  try{
   // Read a sample of each response, including the start of redirected PDFs.
   const {stdout}=await run('curl',['--proto','=https','--location','--range','0-65535','--max-time','90','--silent','--show-error','--retry','1','--write-out','\n%{http_code} %{url_effective}',url],{maxBuffer:12*1024*1024})
   const end=stdout.lastIndexOf('\n')
   const [code,final]=stdout.slice(end+1).split(' ')
   const sample=stdout.slice(0,end).trim()
   const pdf=sample.startsWith('%PDF-')
   const title=pdf?'PDF':load(sample)('title').first().text().replace(/\s+/g,' ').trim()
   if(!/^20[06]$/.test(code)||!sample||(/\.pdf$/i.test(new URL(url).pathname)&&!pdf)||/page not found|access denied|^404\b|server error|site unavailable|just a moment|request rejected/i.test(title)){
    throw Error([code,title,final].join(' '))
   }
   console.log(code,urls.get(url),url,title)
  }catch(e){
   console.error('Failed',url,e.message)
   process.exitCode=1
  }
 }
}
await Promise.all(Array.from({length:4},check))
