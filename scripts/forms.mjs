import {estimate} from '../js/estimates.mjs'
import {ledger} from '../js/ledger.mjs'
const field=(key,label,value='',when='',max='',min=0)=>({key,label,value,when,max,min})
const select=(key,label,choices,when='')=>({key,label,choices,when})
const amount=(label='Amount (Rs.)',v='',when='')=>field('amount',label,v,when)
const rate=(label,v='',when='')=>field('rate',label,v,when,100)
const grades=Array.from({length:22},(_,i)=>[i+1,'BPS-'+(i+1)])
const grade=select('grade','Current grade',grades)
const stage=field('stage','Stage above minimum',0,'',30)
const bonus=field('bonus','Annual taxable bonus or arrears (Rs.)',0)
const pf=field('pf','Provident fund (%)',0,'',50)
const eobi=field('eobi','Monthly EOBI (Rs.)',0)
const status=select('status','Active Taxpayers List (ATL)',[['nonAtl','Not on ATL'],['atl','On ATL']])
const factors=[rate('Portion commuted (%)',0),field('factor','Age factor from your commutation table','','rate:positive','',.0001)]
const fields={
  salary:[select('year','Tax year',[[2027,'FY 2026-27'],[2026,'FY 2025-26']]),select('period','Pay period',[['monthly','Monthly'],['annual','Annual']]),field('salary','Gross salary (Rs.)',100000),bonus,eobi,pf],
  increase:[select('mode','Calculation',[['quick','Federal pay revision'],['detail','Federal detailed comparison'],['private','Private salary raise']]),
    {...grade,when:'mode:quick,detail'},field('basic','Basic pay on 30 June 2026 (Rs.)',13550,'mode:quick,private','',1),
    {...stage,when:'mode:detail'},field('june','June gross pay (0 to estimate)',0,'mode:detail'),
    field('other','Unchanged allowances if estimating June',0,'mode:detail'),
    field('removed','Discontinued allowances',0,'mode:detail'),field('adjustment','Other July adjustment (+ or -)',0,'mode:detail','',-1e9),
    select('disability','Special conveyance increase',[['no','Exclude'],['yes','Include']],'mode:detail'),
    select('dra','Disparity Reduction Allowance (DRA)',[['no','Exclude'],['yes','Eligible']],'mode:quick,detail'),
    field('base22','Basic pay on 30 June 2022 (Rs.)','','dra:yes','',1),
    select('kind','Raise type',[['percent','Percent'],['fixed','Rupees']],'mode:private'),field('raise','Increase',10,'mode:private'),
    {...bonus,when:'mode:private'},field('deductions','Recurring monthly deductions',0,'mode:private,detail')],
  promotion:[grade,field('basic','Current basic pay',30000,'','',1),select('next','Promoted grade',grades.slice(1)),select('method','Compare against',[['nearest','First stage above current pay'],['order','Stage in fixation order']]),{...stage,when:'method:order'}],
  slip:[amount('Gross salary',100000),field('tax','Tax withheld',500),field('pf','Provident fund (Rs.)',0),eobi,field('other','Other deductions',0)],
  load:[select('mode','I know my',[['load','Recharge amount'],['balance','Desired balance'],['usable','Desired usable value']]),amount('Recharge (Rs.)',100),select('usage','Usage tax',[['19.5','19.5%'],['custom','Other rate']]),rate('Usage rate (%)',0,'usage:custom')],
  gst:[select('mode','Invoice calculation',[['add','Add GST'],['remove','Remove GST']]),amount('Invoice amount (Rs.)',1000),select('gst','GST rate',[[18,'18%'],[10,'10%'],[5,'5%'],[0,'0%'],['custom','Other rate']]),rate('Custom GST (%)',0,'gst:custom')],
  cash:[amount('Total withdrawn today (Rs.)',100000),status],
  vehicle:[select('cc','Engine capacity',[['small','Up to 1,000 cc'],['medium','1,001 to 2,000 cc'],['large','Above 2,000 cc']]),amount('Invoice value (Rs.)','','cc:medium,large')],
  business:[amount('Annual revenue (Rs.)'),field('expenses','Allowable expenses',0),field('adjustments','Other deductible adjustments',0)],
  freelancer:[select('mode','Income type',[['local','Local business income'],['export','IT export receipts']]),amount('Annual receipts (Rs.)'),field('expenses','Allowable expenses',0,'mode:local'),rate('Applicable bank rate (%)','','mode:export')],
  property:[select('mode','Transaction',[['buy','Buying'],['sell','Selling']]),amount('Transaction value (Rs.)'),rate('Applicable withholding rate (%)'),field('fees','Other charges (%)',0,'',100)],
  zakat:[amount('Cash and bank balances',0),field('gold','Value of gold',0),field('silver','Value of silver',0),field('due','Collectible receivables',0),field('debt','Eligible liabilities',0),field('nisab','Current nisab (Rs.)','','','',1)],
  pta:[select('method','Registration document',[['cnic','CNIC'],['passport','Passport']]),{...amount('Device value (USD)'),min:1},field('usd','Rupees per US dollar','','','',1)],
  agri:[select('mode','Example method',[['land','Land area'],['income','Net income']]),amount('Area in acres'),select('land','Land type',[['irrigated','Irrigated'],['barani','Barani']],'mode:land')],
  pension:[select('scheme','Pension scheme',[['civil','Federal civil'],['service','Armed forces'],['eobi','EOBI']]),amount('Average pensionable pay over 24 months (Rs.)',85000),field('years','Qualifying service (years)',30,'scheme:civil,eobi',60,1),field('award','Sanctioned pension rate (%)','','scheme:service',100,0.01),field('minimum','Applicable monthly minimum','','scheme:eobi'),...factors.map(f=>({...f,when:f.when||'scheme:civil,service'})),field('gratuity','Separate gratuity from order (Rs.)',0,'scheme:civil,service')],
  commutation:[amount('Gross monthly pension'),...factors],
  family:[select('recipient','Eligible recipient',[['spouse','Spouse'],['child','Child'],['other','Other eligible relative']]),amount('Applicable monthly pension basis'),rate('Family rate from order (%)'),field('share','Beneficiary share (%)',100,'',100)],
  restoration:[field('start','Effective date on order'),field('months','Approved period (months)','','',1200,1),amount('Monthly portion to restore'),field('current','Current pension after reduction',0)]
}
function control(f,tool,scheme,active){
 const id='field-'+f.key
 const props='id="'+id+'" name="'+f.key+'" autocomplete="off"'
 const input=f.choices?'<select '+props+'>'+f.choices.map(([k,t])=>'<option value="'+k+'" '+(f.key==='scheme'&&k===scheme?'selected':'')+'>'+t+'</option>').join('')+'</select>':
 '<input '+props+' '+(f.key==='start'?'type="date"':'inputmode="decimal" type="text" data-min="'+f.min+'" data-max="'+f.max+'"')+' value="'+f.value.toLocaleString('en-US')+'" required>'
 const presets=f.key==='salary'?[50,75,100,150,200,300,500]:tool==='load'&&f.key==='amount'?[100,200,500,1000]:[]
 return '<div class="entry '+(f.key==='salary'?'major':'')+'" data-when="'+(f.when||'')+'" '+(active?'':'hidden')+'><label for="'+id+'">'+f.label+'</label>'+input+(presets.length?'<div class="presets">'+presets.map(v=>'<button type="button" data-set="'+(f.key==='salary'?v*1000:v)+'">'+v+(f.key==='salary'?'k':'')+'</button>').join('')+'</div>':'')+'<small role="alert"></small></div>'
}
export function form(tool,scheme,scales){
 const x={}
 const inputs=fields[tool].map(f=>{
   const [key,values]=f.when?.split(':')||[]
   const active=!key||(values==='positive'?x[key]>0:values.split(',').includes(String(x[key])))
   if(active)x[f.key]=f.key==='scheme'?scheme:f.choices?String(f.choices[0][0]):f.value
   return control(f,tool,scheme,active)
 })
 const initial=Object.values(x).includes('')?'':ledger(estimate(tool,x,scales),x)
 const details=tool==='salary'?'<details class="extras"><summary>Bonus and payroll deductions</summary>'+inputs.splice(3).join('')+'<p>EOBI and provident fund contributions reduce monthly pay. Only the bonus changes taxable income here.</p></details>':''
 return '<section class="workspace" id="calculators" data-tool="'+tool+'"><noscript>Enable JavaScript to update these example figures.</noscript><form novalidate id="calculator-'+tool+'"><div class="row"><h2>Your details</h2><button type="reset">Reset</button></div><div class="fields">'+inputs.join('')+details+'</div><button class="primary" type="submit" disabled>Calculate <span aria-hidden="true">&#8594;</span></button><small>Replace any example figures with your own. Calculations run in your browser.</small></form><aside aria-label="Calculation result"><div role="status" class="answer">'+(initial||'Enter your details to see the estimate.')+'</div><div class="actions" '+(initial?'':'hidden')+'><button data-action="copy">Copy result</button><button data-action="print">Print</button><button data-action="share">WhatsApp</button></div></aside></section>'
}
