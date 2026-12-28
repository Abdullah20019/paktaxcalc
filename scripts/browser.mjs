import {taxCard} from './pay-guides.mjs'
import {paths} from './opportunities.mjs'
import {chromium} from 'playwright'
import {createServer} from 'node:http'
import {readFileSync,readdirSync,mkdirSync} from 'node:fs'
import {resolve,extname,sep} from 'node:path'
import assert from 'node:assert/strict'
const before=process.argv.includes('--before'),dir='output/playwright/'
mkdirSync(dir,{recursive:true})
const server=createServer((req,res)=>{
  let p=resolve('.'+new URL(req.url,'http://localhost').pathname.replace(/\/$/,'/index.html'))
  try {
    if(!p.startsWith(process.cwd()+sep))throw Error()
    const data=readFileSync(p)
    res.setHeader('Content-Type',({'.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.png':'image/png','.json':'application/json','.woff2':'font/woff2'})[extname(p)]||'text/html;charset=utf-8')
    res.end(data)
  }catch{res.writeHead(404).end()}
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const origin='http://127.0.0.1:'+server.address().port
const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{channel:'chrome'}),headless:true})
try{
const page=await browser.newPage()
await page.route('**/*',r=>r.request().url().startsWith(origin)?r.continue():r.abort())
const errors=[]
page.on('pageerror',e=>errors.push([page.url(),e.message]))
const samples=['index.html','salary-increase-calculator-pakistan.html','blog/ntn-registration-guide-pakistan.html','blog/index.html','pension-calculator-pakistan.html','calculators.html','about.html','bps-17-salary-pakistan.html','embed/salary-tax-calculator.html',...Object.values(paths).map(u=>u.slice(1)),taxCard.slice(1)]
const files=['','blog/','embed/'].flatMap(d=>readdirSync(d||'.').filter(n=>n.endsWith('.html')).map(n=>d+n))
const comparison=new Map([['index.html','homepage'],['pta-tax-calculator-pakistan.html','pta'],['zakat-calculator-pakistan.html','zakat'],['pension-calculator-pakistan.html','pension']])
for(const file of before?comparison.keys():files){
  await page.goto(origin+'/'+file)
  const sample=samples.indexOf(file)
  for(const width of before?[390,1280]:sample>=0||comparison.has(file)?[360,390,768,1024,1280,1440]:[360,390,1440]){
    await page.setViewportSize({width,height:900})
    await page.evaluate(()=>document.fonts.ready)
    if(comparison.has(file)&&[390,1280].includes(width)){
      const prefix=dir+comparison.get(file)+'-'+width+(before?'-before':'-after')
      await page.screenshot({path:prefix+'.png'})
      await page.screenshot({path:prefix+'-full.png',fullPage:true})
    }
    if(!before&&sample>=0&&[390,1280,1440].includes(width))await page.screenshot({path:dir+(before?'before':'after')+'-'+sample+'-'+width+'.png'})
    if(!before&&await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)) errors.push([file,width,'overflow'])
  }
  if(before)continue
  if(file===taxCard.slice(1))await page.pdf({path:dir+'tax-card.pdf',format:'A4',margin:{top:'12mm',bottom:'12mm',left:'12mm',right:'12mm'}})
  if(sample===8){
    await page.fill('#salary','200,000')
    assert.equal(await page.textContent('#monthly'),'Rs. 13,000')
    await page.fill('#salary','-1')
    assert.equal(await page.textContent('#monthly'),'-')
  }
  if(await page.locator('[data-tool]').count()){
    for(const el of await page.locator('.entry input:visible').all()){
      if(!await el.inputValue())await el.fill(await el.getAttribute('type')==='date'?'2024-01-31':'10')
    }
    const valid=async()=>{
      if(!await page.locator('.ledger:visible').count()||/NaN|Infinity|undefined/.test(await page.innerText('.answer')))errors.push([file,await page.innerText('.answer')])
    }
    await valid()
    if(sample>=9){
      const tool=await page.locator('[data-tool]').getAttribute('data-tool')
      const value=()=>page.textContent('.ledger strong')
      const expected={rental:'Rs. 75,000',offers:'Rs. 320,400',increment:'Rs. 13,350',reverse:'Rs. 156,742',punjabToken:'Rs. 12,000'}
      if(expected[tool])assert.equal(await value(),expected[tool])
      if(tool==='punjabToken'){
        await page.selectOption('#field-cc','small')
        await page.selectOption('#field-event','transfer')
        await page.fill('#field-elapsed','4')
        assert.equal(await value(),'Rs. 12,000')
        await page.selectOption('#field-cc','medium')
      }
      if(tool==='payslip'){
        await page.pdf({path:dir+'sample-slip.pdf',format:'A4'})
        assert.equal(await value(),'Rs. 96,500')
        await page.fill('#field-employee','<b>Test</b>')
        assert((await page.innerText('.ledger')).includes('<b>Test</b>'))
        await page.selectOption('#field-template','public')
        await page.selectOption('#field-method','manual')
        await page.fill('#field-tax','1500')
        assert.equal(await value(),'Rs. 95,500')
        await page.pdf({path:dir+'slip.pdf',format:'A4'})
      }
      if(tool==='bps'){
        await page.selectOption('#field-grade','17')
        await page.fill('#field-stage','4')
        assert.equal(await value(),'Rs. 82,690.39')
        await page.fill('#field-stage','21')
        assert.equal(await page.locator('.ledger').count(),0)
      }
      if(tool==='wht'){
        await page.selectOption('#field-payment','bank')
        await page.selectOption('#field-status','nonAtl')
        assert.equal(await value(),'Rs. 40,000')
      }
      if(tool==='gratuity'){
        await page.fill('#field-months','6')
        await page.selectOption('#field-extra','yes')
        assert.equal(await value(),'Rs. 360,000')
      }
      if(tool==='punjab')assert.equal(await value(),'Rs. 6,600')
      if(tool==='leave')assert.equal(await value(),'Rs. 270,000')
    }
    if(sample===0){
      await page.selectOption('#field-year','2025')
      assert.equal(await page.textContent('.ledger strong'),'Rs. 97,500')
      await page.selectOption('#field-year','2027')
      await page.selectOption('#field-period','annual')
      assert.equal(await page.inputValue('#field-salary'),'1,200,000')
      await page.click('[data-set="200000"]')
      assert.equal(await page.textContent('.ledger strong'),'Rs. 187,000')
    }
    if(sample===1){
      for(const mode of ['detail','private']){
        await page.selectOption('#field-mode',mode)
        await valid()
      }
    }
    if(sample===4){
      await page.selectOption('#field-scheme','service')
      await page.fill('#field-award','60')
      await page.fill('#field-rate','25')
      await page.fill('#field-factor','10')
      assert.equal(await page.textContent('.ledger strong'),'Rs. 38,250')
    }
    const first=page.locator('[data-tool] input:not([data-label]):visible').first()
    if(await first.count()&&await first.getAttribute('type')!=='date'){
      await first.fill('abc')
      if(await page.locator('.ledger:visible').count())errors.push([file,'stale result'])
      await page.locator('[type=reset]').first().click()
    }
  }
  if(sample>=0&&sample!==8){
    await page.setViewportSize({width:390,height:844})
    await page.click('#mobileMenuBtn')
    assert(await page.locator('#mobileMenu').isVisible())
    await page.keyboard.press('Escape')
    assert(!await page.locator('#mobileMenu').isVisible())
    await page.locator('#ptcThemeToggle').click()
    assert.equal(await page.locator('html').getAttribute('data-theme'),'dark')
    await page.locator('#ptcThemeToggle').click()
    await page.keyboard.press('Control+k')
    await page.locator('#ptcSearchInput').fill('pension')
    await page.locator('#ptcSearchResults a').first().waitFor({timeout:3000})
    await page.keyboard.press('Escape')
  }
}
console.log('Browser findings',errors.length,errors.slice(0,30))
assert(!errors.length)
}finally{await browser.close();server.close()}
