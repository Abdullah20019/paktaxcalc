import {retired} from './strengthen.mjs'
import {taxCard} from './pay-guides.mjs'
import {filename,paths} from './opportunities.mjs'
import assert from 'node:assert/strict'
import {existsSync,readFileSync,readdirSync} from 'node:fs'
import {Script} from 'node:vm'
import {load} from 'cheerio'
import {breakdown,estimate} from '../js/estimates.mjs'
import {tools} from './catalog.mjs'

if (process.argv.includes('--public')) process.chdir('public')
const root='https://paktaxcalc.com'
const articleLinks=new Map()
const paragraphs=new Map()
let calculators=0
const retiredURL='/blog/'+retired,hub='/blog/fbr-portal-guide-pakistan.html'
const config=JSON.parse(readFileSync(new URL('../vercel.json',import.meta.url)))
const redirects=config.redirects.filter(r=>r.source===retiredURL)
assert.deepEqual(redirects,[{source:retiredURL,destination:hub,statusCode:301}])
assert(!existsSync(retiredURL.slice(1))&&existsSync(hub.slice(1)))
assert(readFileSync(new URL('../css/dark-theme.css',import.meta.url),'utf8').includes('div.h-20{height:6.5rem!important}'))
const read=f=>readFileSync(f,'utf8')
const files=['','blog/','embed/'].flatMap(dir=>readdirSync(dir||'.').filter(n=>n.endsWith('.html')).map(n=>dir+n))
const visible=[],titles=new Set(),descs=new Set(),ids=new Map(),links=[],errors=[]
const check=(ok,msg)=>{if(!ok)errors.push(msg)}
const guides=files.filter(f=>f.startsWith('blog/')&&f!=='blog/index.html')
const footer=['about','contact','disclaimer','terms-conditions','privacy-policy']
const labels=new Map(),incoming=new Map(),questionsSeen=new Map()
const allowedTypes=new Set(['BreadcrumbList','Article','WebApplication','FAQPage'])
let tags=0,blocks=0,entities=0,minWords=Infinity
for(const f of files){
 const html=read(f),$=load(html),path='/'+f.replace(/(^|\/)index\.html$/,'$1')
 const test=(ok,what)=>check(ok,f+' '+what)
 test(!html.includes(retired),'retired IRIS link')
 for(const el of $('main .prose a[href],main .intro a[href]')){
   const dest=new URL(el.attribs.href,root+path)
   if(dest.origin!==root||dest.pathname===path)continue
   if(!articleLinks.has(dest.pathname))articleLinks.set(dest.pathname,new Set())
   articleLinks.get(dest.pathname).add(path)
 }
 const all=$('[id]').map((i,e)=>e.attribs.id).get()
 ids.set(path,new Set(all))
 test(all.length===ids.get(path).size,'duplicate IDs '+all.filter((k,i)=>all.indexOf(k)!==i))
 test($('h1').length===1&&$('title').length===1&&$('meta[name=description]').length===1,'headings or metadata')
 test(!html.includes('cdn.tailwindcss.com'),'development CDN')
 test(!/search intent|keyword deserves|fits consumer search|why searchers|same deadline keyword/i.test($('[data-content]').text()),'editorial placeholder')
 for(const s of $('script:not([src])')){
   const body=$(s).html()
   if(s.attribs.type?.includes('json'))JSON.parse(body)
   else if(s.attribs.type!=='module')new Script(body,{filename:f})
 }
 for(const a of $('[href],[src]')){
   const url=new URL(a.attribs.href||a.attribs.src,root+path)
   if(url.origin===root)links.push([f,url])
 }
 for(const el of $('main a[href]:not(.listing a,nav a)')){
   const dest=new URL(el.attribs.href,root+path)
   if(dest.origin!==root||dest.pathname===path)continue
   if(!incoming.has(dest.pathname))incoming.set(dest.pathname,new Set())
   incoming.get(dest.pathname).add(path)
 }
 for(const tag of ['h1','title']){
   const label=$(tag).text().trim().replace(/\s+/g,' ').toLowerCase()
   test(label&&!labels.has(label),'empty or duplicate '+tag+' '+(labels.get(label)||''))
   labels.set(label,f)
 }
 const noindex=$('meta[name=robots]').attr('content')?.includes('noindex')
 test($('head link[rel="icon"][type="image/svg+xml"]').attr('href')==='/images/paktaxcalc-mark.svg','missing vector favicon')
 test($('head link[rel="apple-touch-icon"]').attr('href')==='/apple-touch-icon.png','missing home screen icon')
 if(!f.startsWith('embed/')){
   for(const location of ['header','footer']){
     test($(location+' .brand[href="/"][aria-label="PakTaxCalc"] svg').length===1,'missing wordmark in '+location)
   }
 }
 if(!noindex)visible.push(path)
 if(f.startsWith('embed/')){
   test(noindex&&!html.includes('adsbygoogle'),'embed indexing or ad tag')
   continue
 }
 if(footer.includes(f.slice(0,-5)))test(noindex,'utility page indexing')
 const title=$('title').text(),desc=$('meta[name=description]').attr('content')
 test(title&&!titles.has(title),'duplicate or empty title '+title)
 test(desc&&!descs.has(desc),'duplicate or empty description '+desc)
 titles.add(title);descs.add(desc)
 test(title.length<=60&&title.toLowerCase()!==$('h1').text().toLowerCase(),'title length or H1 duplication')
 const schema=JSON.parse($('script[type="application/ld+json"]').text())
 const types=schema['@graph'].map(node=>node['@type'])
 blocks++
 entities+=types.length
 test(new Set(types).size===types.length&&types.every(t=>allowedTypes.has(t)),'unexpected or repeated schema type')
 const entity=t=>schema['@graph'].find(n=>n['@type']===t)
 test(schema['@context']==='https://schema.org','schema context')
 const crumbs=entity('BreadcrumbList')?.itemListElement
 test(crumbs?.length>=2&&crumbs.every((item,i)=>item.position===i+1&&item.name&&item.item.startsWith(root+'/')),'breadcrumb data')
 for(const item of crumbs||[]){
   test(item['@type']==='ListItem','breadcrumb type')
   links.push([f,new URL(item.item)])
 }
 const article=entity('Article'),app=entity('WebApplication')
 if(guides.includes(f)||path===taxCard)test(article?.url===root+path&&article.author?.name&&article.headline&&Date.parse(article.datePublished),'article data')
 if($('[data-tool]').length)test(app?.url===root+path&&app.name&&app.offers.price===0&&app.offers.priceCurrency==='PKR'&&app.operatingSystem,'calculator data')
 if(article)test(article.headline===$('h1').text()&&article.author['@type']==='Person'&&article.image===root+'/og-image.jpg'&&article.mainEntityOfPage===root+path,'article identity')
 if(app)test(app.name===$('h1').text()&&app.offers['@type']==='Offer'&&app.applicationCategory==='FinanceApplication','application schema')
 const questions=entity('FAQPage')?.mainEntity||[]
 if(entity('FAQPage'))test(questions.length>0,'empty FAQ')
 for(const q of questions){
   test(q.name?.trim()&&q.acceptedAnswer?.text?.trim()&&!questionsSeen.has(q.name),'empty or repeated FAQ '+q.name)
   questionsSeen.set(q.name,f)
 }
 const body=$('main').text().replace(/\s+/g,' ')
 for(const q of questions)test(q['@type']==='Question'&&q.acceptedAnswer?.['@type']==='Answer'&&body.includes(q.name)&&body.includes(q.acceptedAnswer.text),'FAQ does not match visible text '+q.name)
 if($('[data-tool]').length){
   calculators++
   test(questions.length>0&&title.includes('202')||questions.length>0&&title.includes('2019'),'calculator needs a dated title and FAQ')
 }
 for(const key of ['title','description','image']){
   const a=$('meta[property="og:'+key+'"]').attr('content')
   test(a&&a===$('meta[name="twitter:'+key+'"]').attr('content'),'social tags '+key)
 }
 if(['blog/salary-tax-calculator-pakistan-2026.html','blog/fbr-salary-tax-slabs-2025-26.html'].includes(f)){
   for(const heading of $('[data-content] h3')){
     const q=$(heading).text().trim().replace(/\s+/g,' ')
     if(q.endsWith('?'))test(questions.some(item=>item.name===q),'FAQ omitted '+q)
   }
 }
 if(path==='/'){
   for(const term of ['salary tax calculator pakistan 2026-27','tax calculator pakistan','fbr tax calculator','fbr salary tax calculator','online tax calculator','pakistan tax calculator']){
     test(body.toLowerCase().includes(term),'missing phrase '+term)
   }
   for(const slug of ['1','1-5','2','3','4','5'])test($('.prose a[href="/blog/tax-on-'+slug+'-lakh-salary-pakistan.html"]').length,'missing salary link '+slug)
 }
 if(!noindex){
   test(desc.length>=150&&desc.length<=160,'description length '+desc.length)
   if(path==='/'||path===taxCard||Object.values(paths).includes(path))test(questions.length>=2,'missing FAQ')
   if(path===taxCard||Object.values(paths).includes(path))test(read('llms.txt').includes(root+path),'missing llms entry')
   test(!$('table').toArray().some(el=>!$(el).parents('.scroll').length),'table without scroll container')
   const copy=$('main').clone()
   copy.find('nav,form,button,script,style,noscript,select,[hidden],details:not([open]),.related,.sources,.review,[data-tool],.actions,.filters').remove()
   for(const element of $('main p')){
     const paragraph=$(element).text().replace(/\s+/g,' ').trim()
     if(paragraph.split(' ').length<20)continue
     const previous=paragraphs.get(paragraph)
     test(!previous||previous===f,'paragraph repeated from '+previous+': '+paragraph.slice(0,70))
     paragraphs.set(paragraph,f)
   }
   copy.find('*').append(' ')
   const words=copy.text().trim().split(/\s+/).filter(word=>/[\p{L}\p{N}]/u.test(word)).length
   minWords=Math.min(minWords,words)
   test(words>=1500,'visible words '+words)
 }
 test($('main').length===1&&$('link[rel=canonical]').attr('href')===root+path,'canonical or main')
 test($('meta[property="og:url"]').attr('content')===root+path,'og:url')
 test($('script[type="application/ld+json"]').length===1,'schema')
 if(guides.includes(f))test($('time[datetime]').length===1&&html.includes('"datePublished":'),'publication date')
 test($('head script[src="https://www.googletagmanager.com/gtag/js?id=G-SQ6C7S157Q"]').length===1&&html.split("gtag('config','G-SQ6C7S157Q')").length===2,'GA4')
 const ads=$('head script[async][crossorigin="anonymous"][src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2426410046563968"]')
 test(ads.length===1&&html.split('adsbygoogle.js').length===2,'AdSense')
 tags+=ads.length
 for(const name of footer)test($('footer a[href="/'+name+'.html"]').length===1,'footer '+name)
 if(f==='blog/index.html')for(const guide of guides)test($('.listing a[href="/'+guide+'"]').length===1,'listing '+guide)
 if(f==='calculators.html')for(const k of Object.keys(tools))test($('.listing a[href="/'+(k==='index'?'':filename(k))+'"]').length===1,'tool '+k)
 if(f==='index.html')test(html.indexOf('data-tool="salary"')>0&&html.indexOf('data-tool="salary"')<html.indexOf('class="popular"'),'calculator order')
}
assert.equal(calculators,37)
for(const f of ['sitemap.xml','llms.txt','search-index.json']){
 assert(!read(f).includes(retired)&&read(f).includes(hub),f+' IRIS migration')
}
for(const slug of ['file-return-if-salaried-pakistan','file-tax-return-pakistan','income-tax-on-allowances-pakistan','income-tax-return-last-date-pakistan-2026','salary-after-tax-pakistan','tax-credits-for-salaried-persons-pakistan','wealth-statement-pakistan-2026','what-is-taxable-salary-pakistan']){
 check(articleLinks.get('/blog/'+slug+'.html')?.size>=5,slug+' needs five in-content links')
}
check(articleLinks.get(hub)?.size>=8,'IRIS needs eight in-content links')
for(const path of visible)check(incoming.get(path)?.size>=2,path+' needs contextual links from two distinct pages')
for(const [f,url] of links){
 const path=url.pathname.replace(/\/index\.html$/,'/')
 check(existsSync(path.slice(1)+(path.endsWith('/')?'index.html':'')),f+' broken '+path)
 if(url.hash&&ids.has(path))check(ids.get(path).has(decodeURIComponent(url.hash.slice(1))),f+' missing '+path+url.hash)
}
const xml=load(read('sitemap.xml'),{xml:true})
assert.deepEqual(xml('loc').map((i,e)=>xml(e).text()).get().sort(),visible.map(u=>root+u).sort())
assert.deepEqual(JSON.parse(read('search-index.json')).map(x=>x.url).sort(),visible.sort())
assert.equal(read('ads.txt').trim(),'google.com, pub-2426410046563968, DIRECT, f08c47fec0942fa0')
assert(read('robots.txt').includes('Sitemap: '+root+'/sitemap.xml'))

const scales=JSON.parse(read(new URL('./scales.json',import.meta.url)))
for(const [income,tax] of [[0,0],[600000,0],[1200000,6000],[1800000,72000],[2200000,116000],[2400000,156000],[3200000,316000],[4100000,541000],[5600000,976000],[7000000,1424000],[11000000,2824000]])assert.equal(breakdown(income,2027).total,tax)
assert.equal(breakdown(2400000,2026).total,162000)
assert.equal(breakdown(10000001,2026).rows.at(-1)[0],'Surcharge')
const example=(tool,x,want)=>{
 const {value}=estimate(tool,x,scales)
 if(typeof want==='number')assert(Math.abs(value-want)<1e-6,tool+' '+value+' vs '+want)
 else assert.equal(value,want)
}
example('salary',{salary:1800000,period:'annual',bonus:0,pf:10,eobi:407,year:2027},128593)
example('salary',{salary:100000,period:'monthly',bonus:120000,pf:0,eobi:0,year:2027},98400)
example('increase',{mode:'quick',grade:1,basic:13550},4762.6)
example('increase',{mode:'detail',grade:1,stage:0,other:0,removed:0,adjustment:0,deductions:0},4762.6)
example('increase',{mode:'private',basic:100000,kind:'percent',raise:10,bonus:0,deductions:0},8900)
example('promotion',{grade:1,next:2,basic:16500},16600)
example('pension',{amount:85000,scheme:'civil',years:30,rate:0},59500)
example('pension',{amount:80000,scheme:'service',award:60,rate:25,factor:10},36000)
example('pension',{amount:20000,scheme:'eobi',years:20,minimum:10000},10000)
example('restoration',{start:'2024-01-31',months:1,current:20000,amount:1000},'29 Feb 2024')
example('commutation',{amount:40000,rate:25,factor:12},30000)
example('family',{amount:60000,rate:50,share:50},15000)
example('load',{amount:115,mode:'load',usage:'19.5'},100)
example('load',{amount:100,mode:'balance',usage:'19.5'},115)
example('gst',{amount:118,mode:'remove',gst:'18'},100)
example('gst',{amount:100,mode:'add',gst:'custom',rate:0},100)
example('agri',{mode:'land',land:'barani',amount:40},6000)
example('agri',{mode:'land',land:'irrigated',amount:40},16000)
example('agri',{mode:'income',amount:4800000},300000)
example('pta',{method:'actual',amount:500,usd:280,assessed:25000},165000)
example('pta',{method:'passport',amount:300,usd:280},26480)
example('pta',{method:'cnic',amount:300,usd:280},28941)
example('zakat',{amount:800000,gold:0,silver:0,due:0,debt:0,nisab:503529},20000)
example('zakat',{amount:600000,gold:0,silver:0,due:0,debt:100000,nisab:503529},0)
assert.equal(estimate('load',{mode:'load',amount:100,usage:'19.5'},scales).rows[4][1].toFixed(2),'72.77')
example('cash',{amount:50000,status:'nonAtl'},0)
example('cash',{amount:100000,status:'nonAtl'},800)
example('cash',{amount:100000,status:'atl'},0)
assert.equal(breakdown(2400000,2025).total,230000)
assert.equal(breakdown(11000000,2025).total,3426500)
for(const [m,t] of [[50000,0],[60000,100],[70000,200],[80000,300],[100000,500],[120000,2700],[150000,6000],[180000,9300],[200000,13000],[250000,23000],[300000,34667],[400000,62000],[500000,92000]])assert.equal(Math.round(breakdown(m*12,2027).total/12),t)
for(const [grade,d] of Object.entries(scales)){
  assert.equal(d[3]*d[5]+d[4],d[6])
  assert.equal(estimate('bps',{grade,stage:d[3],travel:'yes',deductions:0,other:0},scales).rows[0][1],d[6])
  assert.throws(()=>estimate('bps',{grade,stage:d[3]+1},scales),RangeError)
}
for(const [amount,want] of [[300000,0],[600000,15000],[2000000,155000],[2160000,195000]]){
 for(const status of ['atl','nonAtl']){
   const due=want*(status==='atl'?1:2)
   example('rental',{amount,owner:'individual',status,months:1},due)
   example('wht',{amount,payment:'rent',status},due)
 }
}
for(const amount of [0,50000,99500,150000,750000,1000000]){
 for(const pf of [0,5,50]){
   const {value}=estimate('reverse',{amount,pf,deductions:1000})
   const net=g=>g*(1-pf/100)-1000-breakdown(g*12,2027).total/12
   assert(net(value)+1e-7>=amount&&net(value-1)<amount)
 }
}
example('increment',{amount:180000,months:6,rate:10,bonus:0},15000)
example('offers',{amount:150000,offer:180000,currentBonus:150000,offerBonus:0,currentCost:5000,offerCost:18000},30900)
example('gratuity',{basic:75000,other:0,years:4,months:6,extra:'no'},300000)
example('gratuity',{basic:75000,other:0,years:4,months:6,extra:'yes'},375000)
example('leave',{policy:'federal',basic:90000,other:0,days:365,divisor:30},1095000)
assert.throws(()=>estimate('leave',{policy:'federal',days:366}),RangeError)
// Finance Act 2026, section 2, ICT Table 2
example('vehicle',{cc:'small',amount:4000000},20000)
example('vehicle',{cc:'medium',amount:4000000},10000)
example('vehicle',{cc:'large',amount:4000000},14000)
example('punjabToken',{cc:'medium',amount:1000000,floor:4000},4000)
example('punjabToken',{cc:'large',amount:4000000,floor:0},16000)
example('punjab',{first:60000,second:66000,third:72000,award:60,rate:20,factor:10},31680)
example('payslip',{basic:75000,rent:15000,medical:5000,travel:5000,other:0,method:'auto',fund:3000,deductions:0},96500)
assert.throws(()=>estimate('slip',{amount:1,tax:2,pf:0,eobi:0,other:0}),RangeError)
console.log({pages:files.length,guides:guides.length,calculators,tags,blocks,entities,minWords,links:links.length,indexedURLs:visible.length,errors:errors.length})
if(errors.length)console.error(errors.slice(0,50))
assert.equal(errors.length,0)
