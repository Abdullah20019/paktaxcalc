import {payments} from '../js/payroll.mjs'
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
  reverse:[amount('Target monthly take-home (Rs.)',150000),pf,field('deductions','Other monthly deductions (Rs.)',0)],
  offers:[amount('Current monthly gross (Rs.)',150000),field('currentBonus','Current annual bonus (Rs.)',0),field('currentCost','Current monthly work costs (Rs.)',0),
    field('offer','Offered monthly gross (Rs.)',180000),field('offerBonus','Offered annual bonus (Rs.)',0),field('offerCost','New monthly work costs (Rs.)',0)],
  increment:[amount('Current monthly gross (Rs.)',150000),field('rate','Salary increment (%)',10,'',1000),field('months','Raised months through June',12,'',12,1),bonus],
  rental:[select('owner','Landlord',[['individual','Individual or AOP'],['company','Company']]),{...status,choices:[...status.choices].reverse()},amount('Monthly gross rent (Rs.)',100000),field('months','Paid months in tax year',12,'',12,1)],
  punjabToken:[select('cc','Engine capacity',[['medium','1,001 to 2,000 cc'],['large','Above 2,000 cc'],['small','Up to 1,000 cc']]),
    amount('Invoice value (Rs.)',4000000,'cc:medium,large'),field('floor','Former annual charge if known (Rs.)',0,'cc:medium,large'),
    select('event','Event',[['register','Registration'],['transfer','Transfer within ten years']],'cc:small'),field('elapsed','Credited financial years',0,'event:transfer',9)],
  bps:[{...grade,selected:17},stage,select('travel','Standard conveyance',[['yes','Include'],['no','Exclude']]),field('other','Other monthly taxable pay (Rs.)',0),field('deductions','Deductions excluding tax (Rs.)',0)],
  payslip:[select('template','Pay slip format',[['private','Private employer'],['public','Government office']]),
    {...field('employee','Employee name','Ayesha Khan'),text:true},
    {...field('role','Designation','Accounts assistant'),text:true},
    {...field('company','Company or department','Example office'),text:true},
    {...field('month','Salary month','2026-12'),text:true},
    field('basic','Basic pay (Rs.)',75000),field('rent','House rent (Rs.)',15000),field('medical','Medical allowance (Rs.)',5000),field('travel','Conveyance (Rs.)',5000),field('other','Other earnings (Rs.)',0),
    select('method','Income tax',[['auto','Estimate for FY 2026-27'],['manual','Use payroll amount']]),
    field('tax','Tax withheld (Rs.)',0,'method:manual'),field('fund','Provident fund (Rs.)',3000),field('deductions','Other deductions (Rs.)',0)],
  wht:[select('payment','Payment type and section',Object.entries(payments).map(([id,[name]])=>[id,name])),
    {...status,choices:[...status.choices].reverse(),when:'payment:'+Object.keys(payments).slice(1).join(',')},amount('Monthly taxable salary (Rs.)',100000)],
  gratuity:[field('basic','Last basic pay or wage basis (Rs.)',60000),field('other','Other admissible wages (Rs.)',0),
    field('years','Completed eligible years',5,'',80),field('months','Remaining full months',0,'',11),
    select('extra','Days beyond six full months?',[['no','No'],['yes','Yes']],'months:6')],
  leave:[select('policy','Leave arrangement',[['federal','Federal retirement (LPR)'],['other','Other approved policy']]),
    field('basic','Eligible monthly basic pay (Rs.)',90000),field('other','Other eligible monthly pay (Rs.)',0),field('days','Approved leave days',90,'',10000),
    field('divisor','Payroll days per month (example: 30)',30,'',31,1)],
  punjab:[field('first','Oldest 1 July pay (Rs.)',60000),field('second','Middle 1 July pay (Rs.)',66000),field('third','Latest 1 July pay (Rs.)',72000),
    field('award','Approved pension percentage (%)','','',100,0.01),...factors],
  salary:[select('year','Tax year',[[2027,'FY 2026-27'],[2026,'FY 2025-26'],[2025,'FY 2024-25']]),select('period','Pay period',[['monthly','Monthly'],['annual','Annual']]),field('salary','Gross salary (Rs.)',100000),bonus,eobi,pf],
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
  pta:[select('method','Duty basis',[['actual','Official amount'],['cnic','CNIC (legacy example)'],['passport','Passport (legacy example)']]),{...amount('Device value (USD)'),min:1},field('usd','Rupees per US dollar','','','',1),field('assessed','Duty on assessment (Rs.)','','method:actual')],
  agri:[select('mode','Example method',[['land','Land area'],['income','Net income']]),amount('Area in acres'),select('land','Land type',[['irrigated','Irrigated'],['barani','Barani']],'mode:land')],
  pension:[select('scheme','Pension scheme',[['civil','Federal civil'],['service','Armed forces'],['eobi','EOBI']]),amount('Average pensionable pay over 24 months (Rs.)',85000),field('years','Qualifying service (years)',30,'scheme:civil,eobi',60,1),field('award','Sanctioned pension rate (%)','','scheme:service',100,0.01),field('minimum','Applicable monthly minimum','','scheme:eobi'),...factors.map(f=>({...f,when:f.when||'scheme:civil,service'})),field('gratuity','Separate gratuity from order (Rs.)',0,'scheme:civil,service')],
  commutation:[amount('Gross monthly pension'),...factors],
  family:[select('recipient','Eligible recipient',[['spouse','Spouse'],['child','Child'],['other','Other eligible relative']]),amount('Applicable monthly pension basis'),rate('Family rate from order (%)'),field('share','Beneficiary share (%)',100,'',100)],
  restoration:[field('start','Effective date on order'),field('months','Approved period (months)','','',1200,1),amount('Monthly portion to restore'),field('current','Current pension after reduction',0)]
}
function control(f,tool,scheme,active){
 const id='field-'+f.key
 const props='id="'+id+'" name="'+f.key+'" autocomplete="off"'
 const input=f.choices?'<select '+props+'>'+f.choices.map(([k,t])=>'<option value="'+k+'" '+((f.key==='scheme'&&k===scheme||k===f.selected)?'selected':'')+'>'+t+'</option>').join('')+'</select>':
 '<input '+props+' '+(f.text?'data-label type="'+(f.key==='month'?'month':'text')+'" maxlength="60"':f.key==='start'?'type="date"':'inputmode="decimal" type="text" data-min="'+f.min+'" data-max="'+f.max+'"')+' value="'+f.value.toLocaleString('en-US')+'" required>'
 const presets=f.key==='salary'?[50,75,100,150,200,300,500]:tool==='load'&&f.key==='amount'?[100,200,500,1000]:[]
 return '<div class="entry '+(f.key==='salary'?'major':'')+'" data-when="'+(f.when||'')+'" '+(active?'':'hidden')+'><label for="'+id+'">'+f.label+'</label>'+input+(presets.length?'<div class="presets">'+presets.map(v=>'<button type="button" data-set="'+(f.key==='salary'?v*1000:v)+'">'+v+(f.key==='salary'?'k':'')+'</button>').join('')+'</div>':'')+'<small role="alert"></small></div>'
}
export function form(tool,scheme,scales){
 const x={}
 const inputs=fields[tool].map(f=>{
   const [key,values]=f.when?.split(':')||[]
   const active=!key||(values==='positive'?x[key]>0:values.split(',').includes(String(x[key])))
   if(active)x[f.key]=f.key==='scheme'?scheme:f.choices?String(f.selected??f.choices[0][0]):f.value
   return control(f,tool,scheme,active)
 })
 const initial=Object.values(x).includes('')?'':ledger(estimate(tool,x,scales),x)
 const details=tool==='salary'?'<details class="extras"><summary>Bonus and payroll deductions</summary>'+inputs.splice(3).join('')+'<p>EOBI and provident fund contributions reduce monthly pay. Only the bonus changes taxable income here.</p></details>':''
 const buttons=tool==='payslip'?'<button data-action="print">Print / Save as PDF</button>':'<button data-action="copy">Copy result</button><button data-action="print">Print</button><button data-action="share">WhatsApp</button>'
 return '<section class="workspace" id="calculators" data-tool="'+tool+'"><noscript>Enable JavaScript to update these example figures.</noscript><form novalidate id="calculator-'+tool+'"><div class="row"><h2>Your details</h2><button type="reset">Reset</button></div><div class="fields">'+inputs.join('')+details+'</div><button class="primary" type="submit" disabled>Calculate <span aria-hidden="true">&#8594;</span></button><small>Replace any example figures with your own. Calculations run in your browser.</small></form><aside aria-label="Calculation result"><div role="status" class="answer">'+(initial||'Enter your details to see the estimate.')+'</div><div class="actions" '+(initial?'':'hidden')+'>'+buttons+'</div></aside></section>'
}
