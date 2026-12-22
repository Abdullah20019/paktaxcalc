// Marginal rates in ascending order. Each limit applies only to income in its band.
export const bands = {
  2027: [[600000,0],[1200000,1],[2200000,11],[3200000,20],[4100000,25],[5600000,29],[7000000,32],[Infinity,35]],
  2026: [[600000,0],[1200000,1],[2200000,11],[3200000,23],[4100000,30],[Infinity,35]],
  business: [[600000,0],[1200000,15],[1600000,20],[3200000,30],[5600000,40],[Infinity,45]]
}
export function breakdown(income, year) {
  let floor=0, total=0
  const rows=[]
  for (const [limit,rate] of bands[year]) {
    if(income<=floor) break
    const share=Math.min(income,limit)-floor
    total+=share*rate/100
    rows.push([rate+'% on '+money(share),share*rate/100])
    floor=limit
  }
  if(income>10000000 && String(year)!=='2027'){
    const surcharge=total*(year==='business'?.1:.09)
    rows.push(['Surcharge',surcharge])
    total+=surcharge
  }
  return {total,rows}
}
export const number=n=>n.toLocaleString('en-US',{maximumFractionDigits:2})
export const money=n=>'Rs. '+number(n)
const pct=(a,b)=> (b?100*a/b:0).toFixed(2)+'%'
const result=(label,value,rows,note='',split=[])=>({label,value,rows,note,split})
function check(ok,message){if(!ok)throw new RangeError(message)}
function pay(x){
  const gross=x.period==='annual'?x.salary/12:x.salary
  const annual=(x.period==='annual'?x.salary:gross*12)+x.bonus
  const {total,rows}=breakdown(annual,x.year)
  const tax=total/12, deductions=x.eobi+gross*x.pf/100, net=gross-tax-deductions
  check(net>=0,'Tax and deductions exceed regular pay. Check the bonus and deductions.')
  return result('Monthly take-home pay',net,[
    ['Monthly gross',gross],['Income tax per month',tax],['Other deductions',deductions],
    ['Annual income with bonus',annual],['Annual income tax',total],['Effective tax rate',pct(total,annual)],
    ...(x.bonus?[['Extra tax from bonus',total-breakdown(annual-x.bonus,x.year).total]]:[]),
    ...rows.map(([label,v])=>['Band · '+label,v])],
    'Annual tax is spread over 12 months. Take-home excludes the one-off bonus.',[net,tax,deductions])
}
function increase(x,scales){
  if(x.mode==='private'){
    const next=x.basic+(x.kind==='percent'?x.basic*x.raise/100:x.raise)
    const oldTax=breakdown(x.basic*12+x.bonus,2027).total/12
    const tax=breakdown(next*12+x.bonus,2027).total/12
    check(x.deductions<=x.basic-oldTax,'Check deductions against current take-home pay.')
    return result('Monthly gain after tax',next-x.basic-tax+oldTax,[['New gross pay',next],['Current tax',oldTax],['New tax',tax],['Current net',x.basic-oldTax-x.deductions],['New net',next-tax-x.deductions],['Annual gain',(next-x.basic-tax+oldTax)*12]])
  }
  const [min,step,max,count,start,inc]=scales[x.grade]
  const quick=x.mode==='quick'
  const stage=quick?Math.round((x.basic-min)/step):x.stage
  const old=quick?x.basic:min+stage*step
  check(old>=min&&old<=max&&Number.isInteger(stage)&&stage<=count,'Use basic pay from '+money(min)+' to '+money(max)+' or a stage from 0 to '+count+'.')
  const revised=start+stage*inc
  const transport=x.grade<=4?1785:x.grade<=10?1932:x.grade<=15?2856:5000
  const difference=Math.round(transport*1.5)-transport
  const dra=x.dra==='yes'?x.base22*.15:0, relief=revised*.07
  const change=revised-old+relief+dra+difference
  const rows=[['Previous basic',old],['Revised basic',revised],['Basic pay increase',revised-old],['Relief (7%)',relief],['Conveyance increase',difference],['DRA',dra]]
  if(quick)return result('Monthly increase before offsets',change,rows,'BPS-'+x.grade+' · '+(old===min+step*stage?'Matched':'Nearest')+' stage '+stage+' ('+money(min+step*stage)+'). Use the detailed view for discontinued allowances and tax.')
  const extra=x.disability==='yes'
  const june=x.june||old+transport+x.removed+x.other+(extra?6000:0)
  const july=june+change-x.removed+x.adjustment+(extra?4000:0)
  const a=breakdown(june*12,2026).total/12,b=breakdown(july*12,2027).total/12
  check(x.deductions<=Math.min(june-a,july-b),'Check gross salary, adjustments and deductions.')
  return result('Monthly gain after tax',july-june-b+a,[...rows,['June gross',june],['July gross',july],['Gross change',july-june],['Change in gross pay',pct(july-june,june)],['June tax',a],['July tax',b],['June net',june-a-x.deductions],['July net',july-b-x.deductions],['Annualised gross change',12*(july-june)],['Increase retained',pct(july-june-b+a,july-june)]],'Each month is annualised using its own tax year.')
}
export function estimate(tool,x,scales){
  const a=x.amount, rate=x.rate/100
  switch(tool){
    case 'salary':return pay(x)
    case 'increase':return increase(x,scales)
    case 'promotion':{
      check(+x.next>+x.grade,'Select a higher destination grade.')
      const [, , ,count,start,step,max]=scales[x.next]
      const stage=x.method==='order'?x.stage:Math.max(0,Math.floor((x.basic-start)/step)+1)
      check(stage<=count&&Number.isInteger(stage),'This grade has no matching stage. Check the fixation order.')
      const pay=start+step*stage
      return result('Basic pay at this stage',pay,[['BPS-'+x.next+' stage',String(stage)],['Current basic',x.basic],['Monthly change',pay-x.basic],['New scale maximum',max]],'Stage comparison only. Add any special increment according to your fixation order.')
    }
    case 'slip':{
      const d=x.pf+x.other+x.eobi
      check(d+x.tax<=a,'Deductions exceed gross pay.')
      return result('Net pay',a-x.tax-d,[['Tax withheld',x.tax],['Other deductions',d],['Total deductions',d+x.tax],['Tax share of deductions',pct(x.tax,x.tax+d)]])
    }
    case 'load':{
      const r=(x.usage==='custom'?x.rate:Number(x.usage))/100
      const balance=x.mode==='load'?a/1.15:x.mode==='balance'?a:a*(1+r)
      const usable=balance/(1+r), paid=balance*1.15
      return result(x.mode==='load'?'Credited balance':'Recharge needed',x.mode==='load'?balance:paid,[['Recharge',paid],['Advance tax',paid-balance],['Balance credited',balance],['Tax on usage',balance-usable],['Usable service value',usable]],'The usage tax applies when you spend the credit. Bundles and fees can change the result.')
    }
    case 'gst':{
      const r=x.gst==='custom'?rate:Number(x.gst)/100
      const base=x.mode==='add'?a:a/(1+r)
      return result(x.mode==='add'?'Invoice total':'Price before tax',x.mode==='add'?base*(1+r):base,[['Base amount',base],['GST',base*r],['Including GST',base*(1+r)]])
    }
    case 'cash':{
      const tax=x.status==='nonAtl'&&a>50000?a*.008:0
      return result('Advance tax',tax,[['Daily cash withdrawals',a],['Amount subject to tax',tax?a:0],['Cash plus advance tax',a+tax]])
    }
    case 'vehicle':return result(x.cc==='small'?'Lifetime charge':'Annual charge',x.cc==='small'?20000:a*(x.cc==='medium'?.0025:.0035),[['Bracket',x.cc==='small'?'Up to 1,000 cc':x.cc==='medium'?'1,001 to 2,000 cc':'Above 2,000 cc']],'Islamabad only. Registration and separate withholding charges are excluded.')
    case 'business':case 'freelancer':{
      const exp=x.mode==='export'
      const base=exp?a:Math.max(0,a-x.expenses-(x.adjustments||0))
      const tax=exp?base*rate:breakdown(base,'business').total
      return result(exp?'Tax on receipts':'Annual income tax',tax,[['Taxable amount',base],['Monthly average',tax/12],['After tax',base-tax]],exp?'Use your bank’s applicable withholding rate for this export.':'Individual business income only. Credits and other sources of income are excluded.')
    }
    case 'property':{
      const fees=a*x.fees/100, tax=rate*a
      return result(x.mode==='buy'?'Estimated cost':'Net sale proceeds',a+(tax+fees)*(x.mode==='buy'?1:-1),[['Withholding',tax],['Other charges',fees],['Combined charges',tax+fees]],'Use the applicable rate for your transaction date, valuation and filing status. Capital gains are excluded.')
    }
    case 'zakat':{
      const assets=a+x.gold+x.silver+x.due,net=Math.max(0,assets-x.debt)
      return result('Estimated zakat',net>=x.nisab?net*.025:0,[['Assets',assets],['Net eligible wealth',net],['Nisab',x.nisab]],'Assumes the holding period and other conditions are met.')
    }
    case 'pta':{
      const value=a*x.usd, band=[30,100,200,350,500,Infinity].findIndex(v=>a<=v)
      const fixed=(x.method==='passport'?[430,3200,9580,12200,17800,27600]:[550,4323,11561,14661,23420,37007])[band]
      const tax=fixed+(band>2?value*.17:0)
      return result('Indicative duty',tax,[['Device value',value],['Fixed component',fixed],['Variable component',tax-fixed],['Estimated total',value+tax]],'Illustrative price bands only. Check the actual assessment in DIRBS before paying.')
    }
    case 'agri':{
      const tax=x.mode==='land'?a*(a<=12.5?0:a<=25?300:a<=50?450:600)*(x.land==='barani'?.5:1):a<=400000?0:a<=800000?(a-400000)*.05:a<=1200000?20000+(a-800000)*.1:60000+(a-1200000)*.15
      return result('Illustrative annual charge',tax,[['Method',x.mode==='land'?'Acreage':'Income']],'Example schedule only. Agricultural taxes vary by province and assessment year.')
    }
    case 'family':return result('Family pension share',a*rate*x.share/100,[['Pension basis',a],['Family award',a*rate],['Beneficiary share',x.share+'%']],'Use the eligible basis and share confirmed in the award. This does not establish eligibility.')
    case 'restoration':{
      const date=new Date(x.start+'T00:00:00Z')
      check(Number.isInteger(x.months)&&!isNaN(date)&&date.getUTCFullYear()<=2200,'Check the start date and number of months.')
      const day=date.getUTCDate()
      date.setUTCDate(1)
      date.setUTCMonth(date.getUTCMonth()+x.months)
      const last=new Date(Date.UTC(date.getUTCFullYear(),date.getUTCMonth()+1,0)).getUTCDate()
      date.setUTCDate(Math.min(day,last))
      return result('Estimated restoration date',date.toLocaleDateString('en-GB',{timeZone:'UTC',dateStyle:'medium'}),[['Restored amount per month',a],['Monthly pension afterwards',x.current+a]],'Uses the period from your order. Excludes any separate pension increases.')
    }
    case 'pension':case 'commutation':{
      if(x.scheme==='eobi')return result('Monthly pension estimate',Math.max(x.minimum,a*x.years/50),[['Formula amount',a*x.years/50],['Applicable minimum',x.minimum]],'For qualifying EOBI cases only. Confirm your insured wage and service record.')
      const gross=tool==='commutation'?a:x.scheme==='civil'?a*Math.min(30,x.years)*7/300:a*x.award/100
      const cut=gross*rate
      return result('Monthly pension after commutation',gross-cut,[['Gross monthly pension',gross],['Monthly portion exchanged',cut],['Commuted lump sum',cut*12*(x.factor||0)],['Annual pension',12*(gross-cut)],['Separate sanctioned gratuity',x.gratuity||0]],'Use the age factor on your applicable commutation table. Later increases are excluded.')
    }
    default:throw Error('Unknown calculator '+tool)
  }
}
