import {ledger} from './ledger.mjs'
import {estimate,number} from './estimates.mjs'
const box=document.querySelector('[data-tool]')
const tool=box.dataset.tool, form=box.querySelector('form'), fields=form.elements
const output=box.querySelector('.answer'), actions=box.querySelector('.actions')
const scales=JSON.parse(document.querySelector('#scales')?.textContent||'null')
const track=event=>window.gtag?.('event',event,{calculator:tool})
form.querySelector('[type=submit]').disabled=false
let timer,previous='monthly'
const read=v=>Number(v.replace(/,/g,''))
function render(){
 const x={}
 let invalid=false
 const labels={wht:{amount:(({salary:'Monthly taxable salary',rent:'Annual gross rent'})[fields.payment?.value]||'Gross payment')+' (Rs.)'},salary:{salary:fields.period?.value==='annual'?'Annual gross salary (Rs.)':'Monthly gross salary (Rs.)'},
 increase:{basic:fields.mode?.value==='private'?'Current monthly salary (Rs.)':'Basic pay on 30 June 2026 (Rs.)'},
 load:{amount:({load:'Recharge',balance:'Desired balance',usable:'Desired usable value'})[fields.mode?.value]+' (Rs.)'},
 agri:{amount:fields.mode?.value==='income'?'Annual net income (Rs.)':'Area in acres'},
 pension:{amount:({eobi:'Average insured monthly wage',service:'Pensionable pay on order',civil:'24-month average pensionable pay'})[fields.scheme?.value]+' (Rs.)'}}
 for(const wrap of form.querySelectorAll('.entry')){
  const input=wrap.querySelector('input,select'),name=input.name
  const [key,values]=wrap.dataset.when.split(':')
  const active=!key||(values==='positive'?x[key]>0:values.split(',').includes(String(x[key])))
  wrap.hidden=input.disabled=!active
  if(!active)continue
  if(labels[tool]?.[name])wrap.querySelector('label').textContent=labels[tool][name]
  const raw=input.value.trim()
  let error=''
  if(input.hasAttribute('data-label')){
    x[name]=raw
    if(name==='month'&&!/^\d{4}-(0[1-9]|1[0-2])$/.test(raw))error='Enter a month in YYYY-MM format.'
    if(name==='month'&&fields.method.value==='auto'&&(raw<'2026-07'||raw>'2027-06'))error='Outside FY 2026-27. Select the payroll amount for income tax.'
  }else if(input.type==='text'){
    const val=read(raw)
    if(!/^-?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/.test(raw)||!Number.isFinite(val))error='Enter a number, for example 1,000.'
    else if(val<Number(input.dataset.min)||val>Number(input.dataset.max||1e13))error='Enter a value from '+input.dataset.min+' to '+number(Number(input.dataset.max||1e13))+'.'
    x[name]=val
  }else x[name]=raw
  if(!raw)error='Enter a value to continue.'
  if(error)invalid=true
  wrap.querySelector('small').textContent=error&&(input.dataset.touched||raw)?error:''
  input.setAttribute('aria-invalid',String(!!wrap.querySelector('small').textContent))
 }
 actions.hidden=true
 clearTimeout(timer)
 if(invalid){output.textContent='Complete the fields to see your estimate.';return}
 let data
 try{data=estimate(tool,x,scales)}catch(e){if(!(e instanceof RangeError))throw e;output.textContent=e.message;return}
 output.innerHTML=ledger(data,x)
 actions.hidden=false
 if(form.dataset.used)timer=setTimeout(()=>track('calculation_complete'),850)
}
function update(e){
 const input=e.target
 form.dataset.used='yes'
 input.dataset.touched='yes'
 if(input.name==='period'&&previous!==input.value){
   const value=fields.salary.value
   if(value&&fields.salary.getAttribute('aria-invalid')==='false'&&Number.isFinite(read(value)))fields.salary.value=number(read(value)*(previous==='monthly'?12:1/12))
   previous=input.value
 }
 render()
}
form.addEventListener('input',update)
form.addEventListener('change',update)
form.addEventListener('focusout',e=>{
 const el=e.target
 if(!el.hasAttribute('data-label')&&el.type==='text'&&el.value&&el.getAttribute('aria-invalid')==='false'&&/^\d+(\.\d{1,2})?$/.test(el.value))el.value=number(Number(el.value))
})
form.addEventListener('click',e=>{
 const b=e.target.closest('[data-set]')
 if(!b)return
 const el=fields.salary||fields.amount
 el.value=number(+b.dataset.set*(fields.period?.value==='annual'?12:1))
 update({target:el})
})
form.addEventListener('reset',()=>{
 previous='monthly'
 for(const el of fields)delete el.dataset.touched
 delete form.dataset.used
 requestAnimationFrame(render)
})
form.addEventListener('submit',e=>{
 e.preventDefault()
 for(const el of fields)el.dataset.touched='yes'
 form.dataset.used='yes'
 render()
 const bad=form.querySelector('[aria-invalid=true]:enabled')
 if(bad){const details=bad.closest('details');if(details)details.open=true;bad.focus()}
 else output.scrollIntoView({block:'nearest'})
})
actions.addEventListener('click',async e=>{
 const b=e.target,action=b.dataset.action
 if(!action)return
 const text=document.querySelector('h1').textContent+'\n'+output.innerText+'\n'+location.origin+location.pathname
 track('result_'+action)
 if(action==='print')window.print()
 if(action==='share')window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank','noopener')
 if(action==='copy'){
   try{await navigator.clipboard.writeText(text);b.textContent='Copied'}catch{b.textContent='Select text to copy'}
   setTimeout(()=>b.textContent='Copy result',1800)
 }
})
render()
