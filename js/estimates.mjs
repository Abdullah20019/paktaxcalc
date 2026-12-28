import {requiredGross,scalePay,withholding,payments} from './payroll.mjs'
// Marginal rates in ascending order. Each limit applies only to income in its band.
export const bands = {
  2027: [[600000,0],[1200000,1],[2200000,11],[3200000,20],[4100000,25],[5600000,29],[7000000,32],[Infinity,35]],
  2026: [[600000,0],[1200000,1],[2200000,11],[3200000,23],[4100000,30],[Infinity,35]],
  2025: [[600000,0],[1200000,5],[2200000,15],[3200000,25],[4100000,30],[Infinity,35]],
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
    const surcharge=total*(String(year)==='2026'?.09:.1)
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
    ['Annual take-home incl. bonus',annual-total-deductions*12],['Marginal slab rate',bands[x.year].find(([limit])=>annual<=limit)[1]+'%'],
    ...(x.bonus?[['Extra tax from bonus',total-breakdown(annual-x.bonus,x.year).total]]:[]),
    ...rows.map(([label,v])=>['Band · '+label,v])],
    'Annual tax is spread over 12 months. Regular monthly take-home excludes the one-off bonus.',[net,tax,deductions])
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
    case 'rental':{
      check(Number.isInteger(x.months),'Use a whole number of paid months.')
      const gross=a*x.months
      const tax=withholding(x.owner==='company'?'companyRent':'rent',gross,x.status==='atl',breakdown)
      return result('Section 155 annual withholding',tax,[['Gross rent',gross],['Average per paid month',tax/x.months],['Total rent after deduction',gross-tax],['Net per paid month',a-tax/x.months],['Effective rate',pct(tax,gross)]],'Assumes a prescribed payer. Monthly amounts are averages. Final income tax may differ.')
    }
    case 'reverse':{
      const gross=requiredGross(a,x.deductions,x.pf,breakdown)
      const tax=breakdown(gross*12,2027).total/12, fund=gross*x.pf/100
      return result('Required monthly gross',gross,[['Annual gross',gross*12],['Monthly tax',tax],['Provident fund',fund],['Fixed deductions',x.deductions],['Monthly take-home',gross-tax-fund-x.deductions]],'Minimum whole-rupee gross under FY 2026-27 bands. No bonus or tax credits.')
    }
    case 'offers':{
      const current=12*a+x.currentBonus,offer=12*x.offer+x.offerBonus
      const oldTax=breakdown(current,2027).total,tax=breakdown(offer,2027).total
      const before=current-oldTax-12*x.currentCost,after=offer-tax-12*x.offerCost
      return result('Annual difference after costs',after-before,[['Current annual gross',current],['Offer annual gross',offer],['Current tax',oldTax],['Offer tax',tax],['Current annual take-home',current-oldTax],['Offer annual take-home',offer-tax],['Current after costs',before],['Offer after costs',after],['Monthly difference incl. bonus',(after-before)/12]],'Positive means more cash with the offer. Both packages use twelve months at FY 2026-27 rates.')
    }
    case 'increment':{
      check(Number.isInteger(x.months),'Use whole months from 1 to 12.')
      const rise=a*x.rate/100,base=12*a+x.bonus,extra=rise*x.months
      const tax=breakdown(base+extra,2027).total-breakdown(base,2027).total
      const next=a+rise
      return result('Gain per raised payslip',rise-tax/x.months,[['Monthly gross increase',rise],['Revised monthly gross',next],['Extra gross this year',extra],['Extra income tax',tax],['Extra take-home this year',extra-tax],['Full-year net monthly pay',next-breakdown(next*12+x.bonus,2027).total/12]],'Extra tax spread over the raised months. Bonus stays fixed. Excludes non-tax deductions.')
    }
    case 'punjabToken':{
      if(x.cc==='small'){
        const years=x.event==='register'?0:x.elapsed
        check(Number.isInteger(years),'Use whole financial years confirmed by Excise.')
        return result('Punjab lump sum',20000-2000*years,[['Base charge',20000],['Rebate',years*2000]],'Up to 1,000 cc at registration or transfer within ten years. Confirm credited years.')
      }
      const percent=x.cc==='medium'?.3:.4, charge=a*percent/100
      return result('Punjab annual token estimate',Math.max(charge,x.floor),[['Invoice value',a],['Applicable percentage',percent+'%'],['Invoice calculation',charge],['Prior annual rate entered',x.floor]],x.floor?'Uses the higher amount. Other fees excluded.':'Invoice component only. A higher former rate may apply. Confirm the minimum with Excise.')
    }
    case 'bps':{
      const {basic,relief,travel}=scalePay(x.grade,x.stage,scales)
      const transport=x.travel==='yes'?travel:0
      const gross=basic+relief+transport+x.other
      const tax=breakdown(gross*12,2027).total/12
      const net=gross-tax-x.deductions
      check(net>=0,'Deductions exceed pay after estimated tax.')
      const data=result('BPS-'+x.grade+' monthly take-home',net,[['Basic pay',basic],['ARA 2026 (7%)',relief],['Conveyance',transport],['Other taxable pay',x.other],['Gross salary',gross],['Estimated income tax',tax],['Other deductions',x.deductions]],'Federal rates. Assumes twelve equal taxable payments.',[net,tax,x.deductions])
      data.stages=Array.from({length:scales[x.grade][3]+1},(_,i)=>[i,scalePay(x.grade,i,scales).basic])
      return data
    }
    case 'payslip':{
      const govt=x.template==='public'
      const gross=x.basic+x.rent+x.medical+x.travel+x.other
      const tax=x.method==='auto'?Math.round(breakdown(gross*12,2027).total*100/12)/100:x.tax
      const cuts=tax+x.fund+x.deductions
      check(gross>=cuts,'Total deductions exceed gross earnings.')
      return result(govt?'Government pay slip · net pay':'Private salary slip · net pay',gross-cuts,[
        [govt?'Office':'Company',x.company],['Employee',x.employee],['Designation',x.role],['Pay month',x.month],
        [govt?'Basic pay (BPS)':'Basic salary',x.basic],['House rent',x.rent],['Medical',x.medical],['Conveyance',x.travel],['Other earnings',x.other],['Gross pay',gross],
        [x.method==='auto'?'Estimated income tax':'Income tax',tax],[govt?'GP fund':'Provident fund',x.fund],['Other deductions',x.deductions],['Total deductions',cuts],
        [govt?'Drawing officer':'Payroll sign-off','________________']
      ],'Draft for review. Only the employer can certify this slip.')
    }
    case 'wht':{
      const tax=withholding(x.payment,a,x.status==='atl',breakdown)
      const flat=payments[x.payment][x.status==='atl'?1:2]
      return result('Withholding tax',tax,[['Payment',payments[x.payment][0]],['Gross amount',a],['Rate',flat?flat+'%':'Progressive'],['Effective rate',pct(tax,a)],['After withholding',a-tax]],'FY 2026-27. Use the taxable base for this section. Check thresholds, exemptions and special categories first.')
    }
    case 'gratuity':{
      check(Number.isInteger(x.years)&&Number.isInteger(x.months),'Use whole years and months of eligible service.')
      const units=x.years+(x.months>6||x.months===6&&x.extra==='yes'?1:0)
      const wage=x.basic+x.other
      return result('Gross gratuity estimate',units*wage,[['Admissible 30-day wages',wage],['Years credited',String(units)],['Completed years',x.years*wage],['Additional period',(units-x.years)*wage]],'Punjab Standing Order 12(6). Use only covered service outside qualifying fund periods. Before tax.')
    }
    case 'leave':{
      check(Number.isInteger(x.days),'Enter whole approved leave days.')
      check(x.policy!=='federal'||x.days<=365,'Federal LPR cannot exceed 365 days here.')
      const base=x.basic+x.other
      return result('Gross leave encashment',base*x.days/x.divisor,[['Eligible monthly pay',base],['Daily estimate',base/x.divisor],['Approved days',String(x.days)],['Divisor',String(x.divisor)]],'Uses your payroll divisor. Confirm sanctioned days and any tax before relying on this estimate.')
    }
    case 'punjab':{
      const mean=(x.first+x.second+x.third)/3
      const gross=mean*x.award/100
      const cut=gross*rate
      return result('Monthly pension after exchange',gross-cut,[['Three July average',mean],['Approved pension rate',x.award+'%'],['Gross monthly pension',gross],['Monthly amount exchanged',cut],['One-time commutation',cut*12*(x.factor||0)]],'Punjab defined benefit cases only. Use the sanctioned rate, share and factor. Later increases excluded.')
    }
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
      if(x.method==='actual')return result('Cost including assessed duty',a*x.usd+x.assessed,[['Converted purchase',a*x.usd],['Official amount entered',x.assessed]],'Add shipping and card fees separately.')
      const value=a*x.usd, band=[30,100,200,350,500,Infinity].findIndex(v=>a<=v)
      const fixed=(x.method==='passport'?[430,3200,9580,12200,17800,27600]:[550,4323,11561,14661,23420,37007])[band]
      const tax=fixed+(band>2?value*.17:0)
      return result('Indicative duty',tax,[['Device value',value],['Fixed component',fixed],['Variable component',tax-fixed],['Estimated total',value+tax]],'Illustrative price bands only. Check the actual assessment in DIRBS before paying.')
    }
    case 'agri':{
      // Punjab Act I of 1997, former schedules as substituted in 2019 and omitted in 2024.
      const acres=x.land==='barani'?a/2:a
      const perAcre=acres<=12.5?0:acres<=25?300:acres<=50?400:500
      const incomeTax=a<=400000?0:a<=800000?1000:a<=1200000?2000:
        a<=2400000?(a-1200000)*.05:a<=4800000?60000+(a-2400000)*.1:300000+(a-4800000)*.15
      const land=x.mode==='land'
      return result('Historical Punjab charge',land?acres*perAcre:incomeTax,land?[['Equivalent acres',String(acres)],['Per acre',perAcre]]:[['Net income',a]],'2019 schedule, removed in 2024. Excludes mature orchards. Do not use for current filing.')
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
