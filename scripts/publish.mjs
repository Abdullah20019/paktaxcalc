import {loadCase} from './mobile-examples.mjs'
import {salaryCases,methodFor} from './pay-scenarios.mjs'
import {addition,checkedSources,position,readingLinks,retired,salaryStart,salaryHelp} from './strengthen.mjs'
import {reviewNotes} from './review-notes.mjs'
import {expanded,taxCard,annualTables,slabs,common} from './pay-guides.mjs'
import {filename,paths,sources,guides,dirbs,card} from './opportunities.mjs'
import {examples,vehicleGuide,optimise,supplement,cluster} from './search-content.mjs'
import {readFileSync as read,writeFileSync as write,readdirSync,mkdirSync,copyFileSync,existsSync} from 'node:fs'
import {load} from 'cheerio'
import {tools,notes} from './catalog.mjs'
import {leads,titles} from './editorial.mjs'
import {form} from './forms.mjs'
import {breakdown,money,number,bands,estimate} from '../js/estimates.mjs'
const domain='https://paktaxcalc.com'
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const tidy=s=>s.replace(/\s+/g,' ').trim()
const link=(url,title)=>'<a href="'+esc(url)+'">'+esc(title)+'</a>'
const salary='/salary-increase-calculator-pakistan.html',pension='/pension-calculator-pakistan.html',mobile='/mobile-load-tax-calculator-pakistan.html',bps='/bps-salary-pakistan-2026.html',chart='/annual-increment-chart-2027-pakistan.html'
const finance='https://finance.gov.pk/',fbr='https://www.fbr.gov.pk/'
const info={
'about':['About PakTaxCalc','How Abdullah Masood maintains PakTaxCalc, checks estimates and handles corrections.'],
'contact':['Contact PakTaxCalc','Report a calculation problem or suggest a correction to a Pakistan tax guide.'],
'privacy-policy':['Privacy policy','How PakTaxCalc handles calculator inputs, advertising cookies, analytics and contact messages.'],
'terms-conditions':['Terms and conditions','Terms for using PakTaxCalc calculators, sharing links and interpreting estimates.'],
'disclaimer':['Disclaimer','Understand the limits of our financial estimates and where to confirm an official assessment.'],
'calculators':['Calculators and pay charts','Find a calculator for salary, federal pay, pensions, business, purchases or mobile credit in Pakistan.'],
'blog/index':['Pakistan tax guides','Explore salary examples, NTN registration, IRIS filing instructions, sales tax and everyday financial questions.']
}
const scalesPath='scripts/scales.json'
if(!existsSync(scalesPath)){
 const match=read(salary.slice(1),'utf8').match(/const BPS_DATA = (\{[\s\S]*?\});/)
 const data=JSON.parse(match[1].replace(/(\d+):\[/g,'"$1":['))
 write(scalesPath,JSON.stringify(data,null,2)+'\n')
}
const scales=JSON.parse(read(scalesPath))
mkdirSync('fonts',{recursive:true})
for(const [pkg,font] of [['@fontsource-variable/plus-jakarta-sans','plus-jakarta-sans-latin-wght-normal'],['@fontsource/ibm-plex-mono','ibm-plex-mono-latin-500-normal']]){
 copyFileSync('node_modules/'+pkg+'/files/'+font+'.woff2','fonts/'+font+'.woff2')
 copyFileSync('node_modules/'+pkg+'/LICENSE','fonts/'+font+'.txt')
}
const newGuides=guides(scales)
function category(s){
 if(s.startsWith('leave-encashment'))return 'Government pay'
 if(s.startsWith('gratuity'))return 'Salary'

 if(/pension/.test(s))return 'Pensions'
 if(/salary-increment|job-offer/.test(s))return 'Salary'
 if(/bps|increment|promotion|government|salary-increase/.test(s))return 'Government pay'
 if(/-load-tax|pta|imei/.test(s))return 'Mobile'
 if(/salary|salaried|allowances|slip/.test(s))return 'Salary'
 if(/sales-tax|business|agri|freelance|gst/.test(s))return 'Business'
 if(/ntn|filer|fbr|return|wealth|refund|verif/.test(s))return 'Filing'
 return 'Personal finance'
}
const pages=[]
const salaryExamples=JSON.parse(read('scripts/salary-examples.json'))
// These older posts recorded their original publication dates only in JSON-LD.
const publishedInMay=new Set(['atl-vs-non-atl-salaried-person-pakistan','file-return-if-salaried-pakistan','how-employer-calculates-salary-tax-pakistan','income-tax-on-allowances-pakistan','salary-after-tax-pakistan','salary-arrears-tax-pakistan','salary-tax-monthly-vs-annual-pakistan','tax-credits-for-salaried-persons-pakistan'])
const files=['','blog/'].flatMap(d=>readdirSync(d||'.').filter(n=>n.endsWith('.html')).map(n=>d+n))
if(!files.includes(taxCard.slice(1)))files.push(taxCard.slice(1))
for(const key of Object.keys(tools)){
 const path=filename(key)
 if(!files.includes(path))files.push(path)
}
function cut(t){
 if(t.length<=160)return t
 const first=t.match(/^.{60,154}[.?](?= |$)/)?.[0]
 return first||t.slice(0,155).replace(/\s+\S*$/,'')+'…'
}
for(const file of files.sort()){
 const $=load(existsSync(file)?read(file,'utf8'):'')
 const path=file.slice(0,-5),slug=path.split('/').at(-1),url='/'+file.replace(/(^|\/)index\.html$/,'$1')
 const guide=path.startsWith('blog/')&&slug!=='index',cat=path==='index'?'Salary':category(slug)
 const key=file===filename('salary-slip-generator')?'salary-slip-generator':slug.replace(/-calculator-pakistan$/,'')
 const entry=guide||info[path]?null:tools[key]
 let title=titles[slug]||tidy($('head title').text()),heading=tidy($('h1').text()),desc=$('meta[name=description]').attr('content')
 let intro,tool=entry?.[0]
 const grade=slug.match(/^bps-(\d+)-/)?.[1]
 if(url===taxCard){
   heading='Pakistan tax card for FY 2026-27'
   title='Pakistan Tax Card 2026-27 | FBR Salary & Withholding Rates'
   desc='Print a Pakistan tax card for FY 2026-27. Compare salary slabs, monthly deductions, rent, cash withdrawal and selected ATL and non-ATL withholding tax rates.'
   intro='Rs. 100,000 monthly salary gives Rs. 500 monthly tax. Print the salary bands and selected withholding rates for July 2026 through June 2027.'
 }else if(guide){
   const amount=slug.match(/^tax-on-([\d-]+)(-lakh)?-salary-/)
   intro=leads[slug]
   if(amount){
    const m=Number(amount[1].replace('-','.'))*(amount[2]?100000:1),tax=breakdown(m*12,2027).total
    const label=amount[2]?number(m/100000)+' Lakh':number(m)
    heading='Tax on '+label+' salary in Pakistan'
    title='Tax on '+label+' Salary 2026-27 | Rs. '+number(Math.round(tax/12))+' a Month'
    intro='On '+money(m)+' a month for 12 months, annual income is '+money(m*12)+'. Estimated income tax is '+money(tax)+' a year, or '+money(tax/12)+' a month. That leaves '+money(m-tax/12)+' before other deductions.'
   }
   if(!intro)throw Error('Missing guide '+slug)
   if(titles[slug])heading=title.replace(' | ',' · ')
   if(slug==='salary-tax-calculator-pakistan-2026')tool='salary'
   desc=cut(intro)
 }else if(info[path]){
   ;[heading,desc]=info[path]
   title=heading+' | PakTaxCalc'
 }else if(entry){
   ;[,heading,desc]=entry
   title=entry[3]||heading.replace(/\b\w/g,c=>c.toUpperCase())+(/Pakistan/.test(heading)?'':' Pakistan')+' | PakTaxCalc'
 }else if(grade){
   const [,,,,min,inc,max]=scales[grade]
   heading='BPS-'+grade+' salary in Pakistan'
   title='BPS-'+grade+' Salary Pakistan 2026-27 | Rs. '+number(min)+' to '+number(max)
   desc='BPS-'+grade+' basic pay starts at '+money(min)+' and rises by '+money(inc)+' per stage. Check the federal pay scale, allowances and estimated tax.'
 }else if(url===chart){
   title='Annual Increment Chart 2027 Pakistan | BPS-1 to BPS-22'
   desc='Look up your federal grade to see the basic pay increment and estimated change in relief allowance. Download the full chart.'
 }else if(url===bps){
   title='BPS Salary Chart Pakistan 2026-27 | Grades 1 to 22'
   desc='Compare federal basic pay, stage increments and maximum pay for BPS-1 through BPS-22. Open your grade for detailed salary examples.'
 }
 const published=url===taxCard?'2026-12-23':$('meta[property="article:published_time"]').attr('content')||$('time').attr('datetime')||(publishedInMay.has(slug)?'2026-05-14':slug==='pta-tax-guide-2026'?'2026-02-17':undefined)
 const existing=$('.ptc-related a,.related a').map((i,e)=>new URL($(e).attr('href'),domain+url).pathname).get()
 pages.push({file,slug,url,guide,grade,tool,title,heading,desc,intro:intro||desc,published,existing,cat,$,noindex:['petrol-price-in-pakistan','about','contact','privacy-policy','terms-conditions','disclaimer'].includes(slug)})
}
pages.forEach(optimise)
pages.forEach(position)
const byURL=new Map(pages.map(p=>[p.url,p]))
const navItems=[['/','Salary tax'],[salary,'Pay increase'],[pension,'Pensions'],['/calculators.html','All tools'],['/blog/','Guides']]
const wordmark=read('images/paktaxcalc-logo.svg','utf8').trim().replace(/>\s+</g,'><')
const brand='<a href="/" class="brand" translate="no" aria-label="PakTaxCalc">'+wordmark+'</a>'
const icon=path=>'<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg>'
const header=p=>`<a class="skip" href="#main-content">Skip to content</a>
<header class="mast"><div class="wrap bar">${brand}<nav id="mobileMenu" aria-label="Main">${navItems.map(([url,t])=>'<a href="'+url+'" '+(p.url===url||p.guide&&url==='/blog/'?'aria-current="page"':'')+'>'+t+'</a>').join('')}</nav>
<div class="controls"><button id="ptcSearchBtn" aria-label="Search">${icon('<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>')}<span>Search</span><kbd>Ctrl K</kbd></button>
<button id="ptcThemeToggle" aria-label="Dark mode" aria-pressed="false">${icon('<path data-icon="moon" d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/><g data-icon="sun" class="hidden"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/></g>')}</button>
<button id="mobileMenuBtn" aria-label="Menu" aria-controls="mobileMenu" aria-expanded="false">${icon('<path d="M3 6h18M3 12h18M3 18h18"/>')}</button></div></div></header>`
const footer=`<footer><div class="wrap">${brand}<nav aria-label="Company">${['about','contact','privacy-policy','terms-conditions','disclaimer'].map(s=>link('/'+s+'.html',info[s][0])).join('')}</nav><small>Independent estimates for Pakistan. Check your records and the applicable official rules before filing.</small></div></footer>
<dialog id="ptcSearchModal" aria-label="Find tools and guides"><div class="row"><input type="search" id="ptcSearchInput" placeholder="Search calculators and guides…" aria-label="Search calculators and guides"><button id="ptcSearchClose">Close</button></div><div id="ptcSearchResults"></div></dialog>
<script defer src="/js/site.js"></script>`
const newURLs=['pension-commutation','family-pension','pension-restoration','promotion-salary'].map(n=>'/'+n+'-calculator-pakistan.html')
function listing(list){
 return '<div class="listing">'+list.map(p=>'<a data-topic="'+p.cat+'" href="'+p.url+'"><span>'+esc(p.heading)+'</span><small>'+esc(p.desc)+'</small><i aria-hidden="true">&#8599;</i></a>').join('')+'</div>'
}
function directory(p){
 const guides=p.url==='/blog/'
 const items=pages.filter(q=>!info[q.slug]&&q.url!=='/blog/'&&q.guide===guides)
 const order=[salary,paths.bps,paths.payslip,pension,mobile,chart,bps,taxCard,paths.reverse,paths.offers,paths.increment,paths.rental,paths.wht,paths.leave,paths.gratuity,paths.punjab,paths.punjabToken,...newURLs]
 items.sort((a,b)=>(order.includes(a.url)?order.indexOf(a.url):100)-(order.includes(b.url)?order.indexOf(b.url):100)||a.heading.localeCompare(b.heading,'en',{numeric:true}))
 return '<div class="filters"><input id="filter" type="search" aria-label="Filter by name" placeholder="Search by name…"><select aria-label="Choose topic" id="topic"><option value="">All topics</option>'+[...new Set(items.map(q=>q.cat))].sort().map(t=>'<option>'+t+'</option>').join('')+'</select></div><p role="status" id="count"></p>'+listing([...new Set(items)])
}
function references(p){
 let source=link(fbr+'Budget2026-27/FinanceAct.html','Finance Act 2026')+' · '+link(fbr+'withholding-tax-rate-card/174298/174301','FBR withholding cards')
 if(p.cat==='Pensions')source=link(finance+'circulars/circular_01012025_2.pdf','Federal pensionable pay')+' · '+link(finance+'circulars/circular_22012025.pdf','Family pension clarification')+' · '+link(finance+'publications/compenduim_of_pension_rules_2018.pdf','Pension rules and tables (2018)')
 if(p.cat==='Government pay')source=link(finance+'circulars/REVISION_OF_BASIC_PAY_SCALES_2026.pdf','Federal pay scales')+' · '+link(finance+'circulars/REVISION_IN_THE_RATES_OF_CONVEYANCE_ALLOWANCE_BPS_1_22.pdf','Conveyance')+' · '+link(finance+'circulars/GRANT_OF_DISPARITY_REDUCTION_ALLOWANCE_2026.pdf','DRA')
 if(p.cat==='Filing'||/sales-tax/.test(p.slug))source=link('https://iris.fbr.gov.pk/','FBR IRIS')+' · '+source
 if(/pta/.test(p.slug))source=link(dirbs,'FBR guidance on PTA DIRBS')
 if(/zakat|agricultural|petrol/.test(p.slug))source=link('/about.html','How estimates work')
 if(p.tool==='vehicle'||p.slug==='vehicle-token-tax-guide-pakistan')source='Checked 23 December 2026 · '+link('https://download1.fbr.gov.pk/Docs/20266291261044366FinanceAct2026.pdf','Finance Act 2026, section 2, ICT Table 2 (page 528)')
 if(['ntn-registration-guide-pakistan','verify-ntn-number-pakistan'].includes(p.slug))source='Checked 23 December 2026 · '+link('https://iris.fbr.gov.pk/#verifications','IRIS verifications')+' · '+link('https://www.fbr.gov.pk/categ/check-active-taxpayer-status/51147/30859/71169','FBR instructions for ATL status')
 if(p.tool==='load')source='Advance tax checked 23 December 2026 · '+link(card,'FBR section 236')+' · Usage rate is an example.'
 if(p.tool==='pta'||/pta-|imei/.test(p.slug))source='Registration procedure checked 23 December 2026 · '+source
 if(p.url===taxCard)source='Rates checked 23 December 2026 · '+link(card,'FBR withholding card')+' · '+source
 if(sources[p.tool])source='Sources checked 23 December 2026 · '+sources[p.tool]
 source=checkedSources(p,source)
 return '<div class="sources">'+source+'<p>Maintained by '+link('/about.html','Abdullah Masood')+' · '+link('/contact.html','Report a correction')+'</p></div>'
}
function related(p){
 const family=p.cat==='Pensions'?[pension,'/federal-government-pension-calculator-pakistan.html',...newURLs.slice(0,3),'/armed-forces-pension-calculator-pakistan.html']:p.cat==='Government pay'?[salary,bps,chart,newURLs[3]]:p.cat==='Filing'?['/blog/ntn-registration-guide-pakistan.html','/blog/ntn-certificate-download-by-cnic.html','/blog/verify-ntn-number-pakistan.html','/blog/filer-check-pakistan.html']:p.cat==='Salary'?['/','/salary-after-tax-calculator-pakistan.html','/blog/fbr-salary-tax-slabs-2025-26.html']:p.cat==='Mobile'?[p.slug.includes('pta')?'/pta-tax-calculator-pakistan.html':mobile]:[]
 const list=[...new Set([...cluster(p),...family,...p.existing.filter(u=>!info[u.slice(1,-5)]&&u!=='/blog/'),...pages.filter(q=>q.cat===p.cat&&q.guide!==p.guide&&!info[q.file.slice(0,-5)]).map(q=>q.url)])].map(u=>byURL.get(u)).filter(q=>q&&q!==p&&!q.noindex).slice(0,6)
 return '<section class="related"><h2>Related tools and guides</h2>'+list.map(q=>link(q.url,q.heading)).join('')+'</section>'

}
function clean(html){
 const $=load(html,null,false)
 $('script,style,button:not(form button),.ptc-related,.ptc-trust,.ptc-share,.not-prose,h1').remove()
 $('*').removeAttr('style class onclick oninput onchange')
 $('img').attr('loading','lazy')
 $('a').each((i,a)=>{
  if(!$(a).attr('href')||/^(?:share|copy|open calculator|back to blog|use our free)/i.test(tidy($(a).text())))$(a).remove()
 })
 $('table').each((i,e)=>$(e).wrap('<div class="scroll" tabindex="0"></div>'))
 $('p,h2,h3,h4,li,summary,a,span').each((i,e)=>{
   if(!tidy($(e).text())&&!$(e).children().length)$(e).remove()
 })
 return $.html().replace(/[\p{Extended_Pictographic}\uFE0F\u200D\u0080-\u009f]/gu,'').replace(/œ…|â€|ðŸ|”„|”' |\s+- -' /g,'').replace(/\s+—\s+/g,', ')
}
function article(p){
 const {$,slug}=p,body=$('article .prose').first()
 if(!body.length)throw Error('No article '+slug)
 const amount=slug.match(/^tax-on-([\d-]+)(-lakh)?-salary-/)
 if(amount){
   const m=Number(amount[1].replace('-','.'))*(amount[2]?1e5:1)
   const tax=breakdown(m*12,2027)
   const extra=breakdown(m*13,2027).total-tax.total
   const previous=breakdown(m*12,2026).total
   const raised=breakdown(m*12+30000,2027).total
   const difference=raised-tax.total
   const scenarios=(salaryExamples[m]||'')+'<h2>How a January raise changes your take-home pay</h2><p>Suppose you earn '+money(m)+' from July through December. In January, your monthly pay rises to '+money(m+5000)+'. You receive six higher payments, so the raise adds Rs. 30,000 to this tax year’s income. Using the new monthly figure for all 12 months would count another Rs. 30,000 you never earned.</p>'+
    '<p>Your revised annual tax is '+money(raised)+'. If payroll has already deducted '+money(tax.total/2)+' by December, the balance is '+money(raised-tax.total/2)+'. Spread over six payslips, that means '+money((raised-tax.total/2)/6)+' per month. You keep '+money(5000-difference/6)+' of each Rs. 5,000 raise before any change in employee contributions.</p>'+
    '<h2>Comparing the same salary across two tax years</h2><p>At '+money(m)+' each month with no raise or bonus, the FY 2025-26 calculation gives '+money(previous)+' in annual tax. '+(previous===tax.total?'Your tax stays the same in FY 2026-27. If your bank deposit changed in July, compare the deduction lines on both slips.':'That works out to '+money((previous-tax.total)/12)+' more tax each month than in FY 2026-27. Check that the payslips you compare cover a full month and the same taxable allowances.')+'</p>'+
    '<p>'+salaryCases[m][0]+' See '+link('/blog/how-employer-calculates-salary-tax-pakistan.html','how payroll adjusts withholding')+' when you change jobs.</p>'
   const notesByPay={
    50000:'At this salary the full year ends exactly at the first threshold. A provident fund deduction can still reduce the amount deposited. Ask payroll for the deduction code before treating it as income tax.',
    75000:'Only Rs. 300,000 of the annual total falls above the exempt band. If you joined in January with no earlier salary, six months of pay would total Rs. 450,000. Check the dates on your annual certificate.',
    100000:'Your annual total sits at a band boundary. A raise of Rs. 5,000 for the last six months adds Rs. 30,000 to taxable income. At 11% that adds Rs. 3,300 in tax across those months.',
    150000:'A package of Rs. 150,000 including employer contributions can leave a smaller taxable cash figure. Compare the offer with the gross pay line before counting a contribution as a deduction.',
    200000:'Compare this estimate with the prior year. On the same income, the FY 2025-26 calculation gives Rs. 162,000 in annual tax. The difference is Rs. 500 per month.',
    300000:'A full year at Rs. 300,000 places only the final Rs. 400,000 in the 25% band. Multiplying the entire salary by 25% would substantially overstate the deduction.',
    400000:'If your package includes quarterly commission, total the actual commissions once. Treating a particularly strong quarter as a regular monthly payment can inflate projected withholding.',
    500000:'At Rs. 6 million a year, the last Rs. 400,000 falls above the Rs. 5.6 million boundary. When comparing offers, run guaranteed pay first and add a performance award separately.'
   }
   return '<h2>Your annual tax by band</h2><p>These figures assume 12 equal taxable payments in FY 2026-27, with no additional benefits or credits.</p><div class="scroll" tabindex="0"><table><thead><tr><th>Annual portion</th><th>Tax</th></tr></thead><tbody>'+tax.rows.map(([k,v])=>'<tr><td>'+k+'</td><td>'+money(v)+'</td></tr>').join('')+'</tbody></table></div><h2>What to check on your payslip</h2><p>'+notesByPay[m]+'</p><h2>If you receive a full month’s bonus</h2><p>A taxable bonus of '+money(m)+' brings annual income to '+money(m*13)+'. The additional annual tax is '+money(extra)+', leaving '+money(m-extra)+' of the bonus. Payroll may spread that adjustment over several months.</p>'+scenarios+'<p>Try a different amount in the '+link('/','salary tax calculator')+' or check the actual deductions with the '+link('/salary-slip-tax-calculator-pakistan.html','payslip calculator')+'.</p>'
 }
 const first=body.children('h2').first()
 if(first.length)first.prevAll('p,div,section').filter((i,e)=>!$(e).find('table,ol').length).remove()
 const remove=/why (this|the|a|some|many|people|.*content needs)|sensible renewal|quick answer|related (guides|articles|topics|calculators)|important disclaimer|educational disclaimer|final (words|thought|takeaway)|bottom line|conclusion|high practical intent|who should read|why it matters|what makes this|share this|why .*matter[s]? so much/i
 body.children('h2').each((i,e)=>{
   const t=tidy($(e).text())
   if(remove.test(t)&&!$(e).nextUntil('h2').find('table').length||slug==='ntn-registration-guide-pakistan'&&/download ntn|typical.*timeline/i.test(t)){
    $(e).nextUntil('h2').remove()
    $(e).remove()
   }
 })
 body.children('div').each((i,e)=>{
   if(/related guides|open salary tax calculator|try our|use our free|ready to calculate|back to blog/i.test($(e).text()))$(e).remove()
 })
 body.find('p,li').each((i,e)=>{
   const t=tidy($(e).text())
   if(/people (search|typing)|search intent|this (article|guide) (is|will|explains|walks)|you are searching|most trusted|this keyword|this is why|that is why|the healthiest way|the best workflow|in this (article|guide)|this topic|the main takeaway/i.test(t)||slug.includes('vehicle-token')&&/\bATL\b|filer status/i.test(t))$(e).remove()
 })
 if(slug.includes('ntn-registration'))body.prepend('<p>Already registered? '+link('/blog/ntn-certificate-download-by-cnic.html','Download your existing NTN certificate from IRIS')+'.</p>')
 if(slug==='ntn-certificate-download-by-cnic')body.prepend('<p>'+link('https://iris.fbr.gov.pk/','Open FBR IRIS')+' and sign in. Look under registration for your completed record. Open the certificate, check your name and use the print option to save a PDF.</p>')
 return clean(body.html())
}
function articleContents(p){
 if(p.grade||p.url===chart){
   const body=p.$('[data-content]')
   if(p.grade)body.find('p').filter((i,e)=>/last drawn basic|the last basic is the anchor|On pension, finishing at/i.test(p.$(e).text())).remove()
   if(p.url===chart)body.find('p').each((i,e)=>{
     const el=p.$(e)
     if(el.text().includes('pension rests on last drawn'))el.html(el.html().replace('pension rests on last drawn basic pay, so increments earned before retirement raise the base','a covered federal pension uses the last 24 months of pensionable emoluments, so the effect depends on how many months included the increment'))
   })
 }
 if(p.slug==='pension-increase-2026-pakistan')p.$('[data-content] section').filter((i,e)=>/Pension increase basics|Pension increase worked examples/.test(e.attribs['aria-label'])).remove()
 if(p.url==='/')p.$('[data-content] h2').filter((i,e)=>p.$(e).text().startsWith('What Changed in FY')).parent().remove()
 if(p.url===taxCard)return expanded.taxCard
 if(expanded[p.tool])return expanded[p.tool]
 if(newGuides[p.tool])return newGuides[p.tool]
 if(p.slug==='vehicle-token-tax-guide-pakistan')return vehicleGuide()

 const $=p.$
 if(p.guide&&/^tax-on-[0-9]/.test(p.slug))return article(p)
 if(p.guide&&$('[data-content]').length){
   const body=$('[data-content]').first()
   body.find('h2').each((i,h)=>{
     if(/search intent|searchers|fits consumer search|^final word$|^use a salary tax calculator pakistan after|^income tax slabs 2026 \(illustrative\)|^why calm, simple|^how to use this topic properly/i.test(tidy($(h).text()))){
       $(h).nextUntil('h2').remove()
       $(h).remove()
     }
   })
   body.find('p').each((i,el)=>{
     const t=tidy($(el).text())
     if(/^The slab outline earlier/.test(t))$(el).text('Use the table for FY 2026-27 if your income qualifies for the salaried rates. Each rate applies only to the slice of annual salary inside that band.')
     if(/^Companies often search/.test(t))$(el).text('Companies and taxpayers with special tax years can have different filing dates. Check which category and accounting period the notice covers.')
     if(/^That is the key tax figure|^While this guide provides comprehensive|^This is also why the keyword/.test(t))$(el).remove()
   })
   if(p.slug==='mobile-load-tax-guide-pakistan'&&!body.find('#recharge-example').length){
     body.prepend('<h2 id="recharge-example">Where does a Rs. 100 recharge go?</h2><p>If the price includes 15% advance tax, divide Rs. 100 by 1.15. Your opening balance increases by Rs. 86.96. The other Rs. 13.04 is advance tax. Subtracting Rs. 15 would overstate the deduction because the recharge already includes tax.</p><p>If the service you buy includes 19.5% usage tax, divide the unrounded balance by 1.195. That leaves about Rs. 72.77 of service. The second charge comes when you use the credit. It does not explain a smaller opening balance on its own.</p><p>For a bundle requiring Rs. 250 of account credit, multiply by 1.15. You need Rs. 287.50 of recharge if you start at zero. If your operator offers a direct bundle purchase at a tax-inclusive price, use the quoted price instead. Check another amount in the '+link(mobile,'mobile load calculator')+'.</p>')
   }
 }
 if(p.tool==='load'){
   const rows=[50,100,200,500,1000].map(amount=>{
     const {rows}=estimate('load',{amount,mode:'load',usage:'19.5'})
     return '<tr>'+[0,1,2,4].map(i=>'<td>'+money(rows[i][1])+'</td>').join('')+'</tr>'
   })
   return '<h2>Prepaid recharge examples</h2><div class="scroll" tabindex="0"><table><thead><tr><th>Recharge</th><th>Advance tax</th><th>Balance credited</th><th>Service value</th></tr></thead><tbody>'+rows.join('')+'</tbody></table></div><p>'+loadCase(p).receipt+'</p>'
 }
 if($('[data-content]').length)return $('[data-content]').first().html()
   .replace(/Quick answer:\s*/gi,'')
   .replaceAll('The key point for searchers is simpler: section 155','Section 155')
   .replaceAll('FY2026-27 Salaried Slabs: The Actual Table','Salary tax slabs for FY 2026-27')
   .replaceAll('>when the government announces','>When the government announces')
   .replaceAll('the current retail prices shown on this page are','the historical retail prices were')
   .replaceAll('../index.html#property','/property-tax-calculator-pakistan.html')
   .replaceAll('../index.html#salary','/#calculators')
   .replaceAll('../index.html#zakat','/zakat-calculator-pakistan.html')
   .replace('A 1299cc versus 1300cc difference may sound small in conversation, but on the rate table it changes the amount.','A 1,299 cc car and a 1,300 cc car use the same percentage. At 2,001 cc the rate changes.')
 if(p.guide)return article(p)
 if(p.slug==='about')return '<h2>Who runs the site</h2><p>Abdullah Masood maintains PakTaxCalc, an independent collection of calculators and guides for people in Pakistan. PakTaxCalc has no affiliation with FBR or the Finance Division.</p><h2>Where the numbers come from</h2><p>The salary tools annualise taxable pay before applying the selected year’s bands. The pay charts use federal scales. Other calculators identify the inputs that depend on your assessment or payment order. An estimate cannot account for every credit or employment arrangement.</p><h2>Corrections</h2><p>'+link('/contact.html','Send the page address')+' with an example and a link to the relevant official notice. Please leave out identity numbers, account details and unredacted payslips.</p>'
 if(p.slug==='contact')return '<h2>Email the maintainer</h2><p>'+link('mailto:abdullahmasood20019@gmail.com','abdullahmasood20019@gmail.com')+' · '+link('https://wa.me/923325492944','WhatsApp')+'</p><p>Include the page address, tax year and a sample calculation. Leave out your CNIC, bank details and passwords.</p>'+clean($.html($('form').first())).replace(/Send Message/gi,'Open email app')+'<p>Submitting opens your email application so you can review the message before sending.</p>'
 if(info[p.slug]){
   const prose=$('.prose').first()
   return (p.slug==='privacy-policy'?'<h2>Using the tools</h2><p>Calculations run in your browser. We use Google Analytics to count tool use, searches, downloads and sharing actions. These events exclude your financial figures and search terms. The theme choice is stored on your device. If you choose WhatsApp, your summary is passed to WhatsApp. Review it before sending.</p>':'')+clean(prose.length?prose.html():$('body>div.container').html())
 }
 let extra=''
 if(p.url===salary)extra=clean($('main>section').slice(4,6).map((i,e)=>$.html(e)).get().join(''))
 if(p.url===bps||p.url===chart||p.grade||!p.tool||p.tool==='load')extra+=clean($('main>.ptc-section').filter((i,e)=>!/^Share/.test(tidy($(e).text()))).map((i,e)=>$.html(e)).get().join(''))
 if(p.url==='/')extra=clean($('main>section').eq(3).html()+$('main>section').eq(6).html())
 if(p.tool==='load'&&p.slug!=='mobile-load-tax')extra=clean($.html($('main table').first()))
 if(p.tool==='pension'&&p.slug.startsWith('armed'))extra='<h2>Use your service record</h2><p>Read the basis and percentage from your award. Qualifying service, rank and the reason for retirement can affect entitlement. If the order gives only a gross pension, use the '+link(newURLs[0],'commutation calculator')+' directly.</p>'
 if(p.tool==='pension'&&p.slug.startsWith('federal'))extra='<h2>When your pay changed</h2><p>List each amount and the months it applied. For eight months at Rs. 60,000 and sixteen at Rs. 75,000, the weighted average is Rs. 70,000. Confirm the applicable retirement rules with your accounts office, especially for incomplete service or unpaid leave.</p>'
 return extra
}
const incrementRows=Object.entries(scales).map(([g,d])=>[g,d[5],number(d[5]*1.07)])
write('increments.svg','<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1160" viewBox="0 0 800 1160"><rect width="800" height="1160" fill="#fff"/><g font-family="sans-serif" font-size="22" fill="#13362f"><text x="40" y="60" font-size="32">Federal annual increments · BPS 2026</text><text x="40" y="110">Grade</text><text x="240" y="110">Basic increment</text><text x="510" y="110">Including 7% relief</text>'+incrementRows.map(([g,v,t],i)=>'<g transform="translate(40 '+(160+i*44)+')"><text>BPS-'+g+'</text><text x="200">Rs. '+number(v)+'</text><text x="470">Rs. '+t+'</text></g>').join('')+'<text x="40" y="1140">PakTaxCalc · Eligible federal stages only</text></g></svg>')
function slabTable(){
 return '<h2>Income tax slabs in Pakistan for FY 2026-27</h2><p>Start with the current base tax and multiply only the amount above the lower limit by the current rate. The last column compares the older rate on that slice.</p>'+slabs()
}
function articleForFAQ(p){
 const $=p.$
 const headingFAQ=['fbr-salary-tax-slabs-2025-26','salary-tax-calculator-pakistan-2026','verify-ntn-number-pakistan','zakat-guide-pakistan','pta-check-imei-online-2026','pta-tax-iphone-2026','pta-tax-guide-2026']
 const pairs=headingFAQ.includes(p.slug)?$('[data-content] h3').toArray().flatMap(e=>{
   const q=tidy($(e).text()),a=tidy($(e).next('p').text())
   return q.endsWith('?')&&a&&!q.startsWith('Need PTA')?[[q,a]]:[]
 }):[]
 return pairs.concat($('[data-content] details').toArray().flatMap(e=>{
   const q=tidy($(e).children('summary').text()),a=tidy($(e).children('p').text())
   return q.endsWith('?')&&a?[[q,a]]:[]
 }))
}
function draw(p){
 const directoryPage=p.url==='/blog/'||p.slug==='calculators'
 const {url,guide,tool,heading,cat,slug}=p
 const crumbs=[['/','Home']]
 if(url!=='/'){
   if(guide)crumbs.push(['/blog/','Guides'])
   else if(!info[slug])crumbs.push(['/calculators.html','Calculators'])
   if(p.grade)crumbs.push([bps,'BPS scales'])
   crumbs.push([url,heading])
 }
 const canonical=domain+url
 if(url==='/')crumbs.push(['/#calculators','Salary tax calculator'])
 const graph=[{'@type':'BreadcrumbList',itemListElement:crumbs.map(([u,name],i)=>({'@type':'ListItem',position:i+1,name,item:domain+u}))}]
 const entity={name:heading,url:canonical,description:p.desc}
 if(guide||url===taxCard)graph.push({...entity,'@type':'Article',headline:heading,datePublished:p.published,author:{'@type':'Person',name:'Abdullah Masood',url:domain+'/about.html'},mainEntityOfPage:canonical,image:domain+'/og-image.jpg'})
 if(tool)graph.push({...entity,'@type':'WebApplication',applicationCategory:'FinanceApplication',operatingSystem:'Any',offers:{'@type':'Offer',price:0,priceCurrency:'PKR'}})
 const original=articleForFAQ(p)
 const questionsForSchema=[...original,...(p.faq||[])]
 if(questionsForSchema.length)graph.push({'@type':'FAQPage',mainEntity:questionsForSchema.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))})
 const questions=p.faq?'<section data-faq><h2>Questions and answers</h2>'+p.faq.map(([q,a])=>'<h3>'+esc(q)+'</h3><p>'+esc(a)+'</p>').join('')+'</section>':''
 const head=`<!doctype html>
<html lang="en-PK" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<meta name="robots" content="${p.noindex?'noindex':'index'}, follow">
<link rel="canonical" href="${canonical}">
<meta property="og:url" content="${canonical}">
<meta property="og:site_name" content="PakTaxCalc">
<meta property="og:type" content="${guide||url===taxCard?'article':'website'}">
<meta name="twitter:card" content="summary_large_image">
${['og','twitter'].map(prefix=>Object.entries({title:p.title,description:p.desc,image:domain+'/og-image.jpg'}).map(([k,v])=>'<meta '+(prefix==='og'?'property':'name')+'="'+prefix+':'+k+'" content="'+esc(v)+'">').join('\n')).join('\n')}
${p.published?'<meta property="article:published_time" content="'+esc(p.published)+'">':''}
<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/svg+xml" sizes="any" href="/images/paktaxcalc-mark.svg">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#fafaf8">
<script>try{if(localStorage.getItem('ptc-theme')==='dark')document.documentElement.dataset.theme='dark'}catch{}</script>
<link rel="preload" as="font" type="font/woff2" crossorigin href="/fonts/plus-jakarta-sans-latin-wght-normal.woff2">
<link rel="stylesheet" href="/css/tailwind.generated.css">
<link rel="stylesheet" href="/css/app.css">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')}</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-SQ6C7S157Q"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-SQ6C7S157Q')</script>
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2426410046563968" crossorigin="anonymous"></script>
</head>`
 const widget=tool?form(tool,slug.startsWith('armed')?'service':'civil',scales)+'\n'+(['increase','promotion','bps'].includes(tool)?'<script type="application/json" id="scales">'+JSON.stringify(scales)+'</script>':'')+'<script type="module" src="/js/workspace.mjs"></script>':''
 const lead=`<div class="intro"><h1>${esc(heading)}</h1>${guide?'<small>Abdullah Masood'+(p.published?' · <time datetime="'+p.published+'">'+p.published.slice(0,10)+'</time>':'')+'</small>':''}<p>${esc(p.intro)}</p></div>`
 const article=directoryPage?'':articleContents(p)
   .replace(/<a href="https:\/\/download1.fbr.gov.pk\/Docs\/20258181281745641WHT-RateCard.pdf"[^>]*>[^<]*<\/a>/g,link(card,'FBR withholding card for FY 2026-27'))
   .replace(/<a href="https:\/\/dirbs.pta.gov.pk\/?"[^>]*>[^<]*<\/a>/g,link(dirbs,'FBR mobile registration guidance'))
   .replace(/<a href="https:\/\/www.nadra.gov.pk"[^>]*>[^<]*<\/a>/g,'NADRA')
   .replace(/<a href="https:\/\/download1.fbr.gov.pk"[^>]*>[^<]*<\/a>/g,link(fbr,'FBR'))
 const explanation=tool==='load'?loadCase(p).method:methodFor(p,notes[tool])
 const method=explanation&&!guide?'<h2>'+explanation[0]+'</h2><p>'+explanation.slice(1).join('</p><p>')+'</p>':''
 const trust=url==='/'?'<small class="review">Updated for FY 2026-27 · Last reviewed 28 December 2026 · '+link(card,'FBR slabs')+' · Maintained by '+link('/about.html','Abdullah Masood')+' · '+link('/contact.html','Report a correction')+'</small>':''
 const print=url===taxCard?'<div class="actions"><button id="printCard">Print / Save tax card as PDF</button></div>':''
 const favorites=url==='/'?'<section class="popular"><h2>Frequently used calculators</h2>'+listing([salary,paths.bps,paths.payslip,pension,paths.reverse,paths.offers].map(u=>byURL.get(u)))+'</section>':''
 const chartControls=url===chart||url===bps?'<div class="filters"><input type="search" aria-label="Find BPS grade" id="findGrade" placeholder="Find a grade, e.g. 17…">'+link('/increments.svg','Download increment chart').replace('<a ','<a download ')+'</div>':''
 const home=url==='/'?salaryStart+'<p>FY 2026-27, rounded to whole rupees. Select a salary to see its full calculation.</p>'+common()+salaryHelp+'<p>Keep a '+link(taxCard,'printable tax card')+' or compare past schedules from FBR · '+annualTables+'.</p><h2>More pay and tax tools</h2><p>'+[paths.increment,paths.rental,paths.wht,paths.gratuity,paths.leave,paths.punjab,paths.punjabToken,mobile,chart].map(u=>link(u,byURL.get(u).heading)).join(' · ')+'</p>':''
 const anchor=({'Salary':'Salary tax calculator','Government pay':'Income tax calculator Pakistan','Filing':'Pakistan tax calculator'})[cat]||'Tax calculator'
 const copy=directoryPage?directory(p):`<div class="reading"><article><div class="prose">${chartControls}${home}${method}${addition(p)}${supplement(p,scales)}<div data-content>${article}</div>${examples(p,scales)}${reviewNotes(p.file)}${readingLinks(p)}${questions}</div>${info[slug]?'':references(p)}</article>${info[slug]?'':related(p)}</div>`
 return `${head}
<body>${header(p)}
<main id="main-content" class="wrap ${guide?'article-page':''}">
${url==='/'?'':'<nav class="crumb" aria-label="Breadcrumb">'+crumbs.slice(0,-1).map(([u,t])=>link(u,t)).join(' / ')+' / '+esc(heading)+'</nav>'}
${lead}
${trust}${print}
${url==='/'?'<details class="extras"><summary>View FBR salary tax slabs for 2026-27</summary><div class="prose">'+slabTable()+'</div></details>':''}
${widget}
${favorites}
${copy}
</main>${footer.replace('<nav aria-label="Company">','<nav aria-label="Company">'+link('/',anchor))}
</body></html>\n`
}
const rendered=pages.map(p=>[p.file,draw(p).replaceAll(retired,'fbr-portal-guide-pakistan.html').replace(/[ \t]+$/gm,'').replace(/\n{3,}/g,'\n\n')])
for(const [i,[file,html]] of rendered.entries()){
 const page=pages[i]
 page.changed=!existsSync(file)||read(file,'utf8')!==html
 write(file,html)
}
const visible=pages.filter(p=>!p.noindex)
const today=new Date().toISOString().slice(0,10)
const previous=load(read('sitemap.xml','utf8'),{xml:true})
const priorDates=new Map(previous('url').toArray().map(el=>[previous(el).find('loc').text(),previous(el).find('lastmod').text()]))
const llms=read('llms.txt','utf8').split('\n## Payroll and withholding')[0].trimEnd()
write('llms.txt',llms+'\n\n## Payroll and withholding\n'+[...Object.values(paths),taxCard].map(u=>'- ['+byURL.get(u).heading+']('+domain+u+')').join('\n')+'\n')
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+visible.map(p=>'  <url><loc>'+domain+p.url+'</loc><lastmod>'+(p.changed?today:priorDates.get(domain+p.url)||today)+'</lastmod></url>').join('\n')+'\n</urlset>\n')
write('search-index.json',JSON.stringify(visible.map(p=>({title:p.heading,url:p.url,cat:p.cat,desc:p.desc,kw:p.title,featured:['/',salary,mobile,pension,chart,...Object.values(paths),...newURLs].includes(p.url)})),null,2)+'\n')
console.log('Generated',pages.length,'pages and',visible.length,'sitemap entries')
