import {bands,breakdown,money,estimate} from '../js/estimates.mjs'
import {payments,withholding,requiredGross} from '../js/payroll.mjs'
import {link,table,prose,paths,card} from './opportunities.mjs'

const sequence=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
const salaries=[40000,50000,60000,70000,75000,80000,90000,100000,110000,120000,125000,140000,150000,160000,175000,180000,190000,200000,225000,250000,275000,300000,325000,350000,375000,400000,450000,500000,550000,600000,650000,700000,750000,800000,900000,1000000]
const gross=(n,d=0,pf=0)=>requiredGross(n,d,pf,breakdown)
const tax=(m,y=2027)=>breakdown(m*12,y).total/12
const rent=(n,atl=true)=>withholding('rent',n,atl)
const annualRent=m=>rent(m*12)
export const taxCard='/tax-card-2026-27-pakistan.html'
export const phoneOrder='https://download1.fbr.gov.pk/Docs/20243221135610629CGO-01-2024.pdf'
export const annualTables=link('https://download1.fbr.gov.pk/Docs/2025881983148210Income-Tax-Ordinance,-2001-Amended-upto-31.07.2025.pdf','FY 2025-26')+' · '+link('https://download1.fbr.gov.pk/Docs/2024751675120641IncomeTaxOrdinance,2001-amended-upto30.06.2024.pdf','FY 2024-25')
export function slabs(){
 let floor=0
 return table(['Annual salary above','Up to','FY 2026-27 base tax','2026-27 rate','2025-26 rate'],bands[2027].map(([ceiling,rate])=>{
  const previous=bands[2026].find(([limit])=>limit>floor)[1]
  const row=[money(floor),isFinite(ceiling)?money(ceiling):'No limit',money(breakdown(floor,2027).total),rate+'%',previous+'%']
  floor=ceiling
  return row
 }))
}
export function common(){
 const posts={50000:'50000',75000:'75000',100000:'1-lakh',150000:'1-5-lakh',200000:'2-lakh',300000:'3-lakh',400000:'4-lakh',500000:'5-lakh'}
 return table(['Monthly gross','Monthly tax','Annual income tax','Monthly after tax'],[50000,60000,70000,75000,80000,100000,120000,150000,180000,200000,250000,300000,400000,500000].map(m=>{
  const t=tax(m)
  return [posts[m]?link('/blog/tax-on-'+posts[m]+'-salary-pakistan.html',money(m)):money(m),money(Math.round(t)),money(t*12),money(Math.round(m-t))]
 }))
}
export const expanded={
 reverse:prose(`
#Turn a monthly budget into a gross salary
Start with what you need in the bank on an ordinary payday. Include rent, utilities, food, school fees, transport and the cash you want left for savings. Exclude payroll deductions from this first sum. Those go in the form separately so the calculator can add them back once.
Suppose housing costs Rs. 55,000, food and utilities cost Rs. 40,000 and commuting takes Rs. 15,000. You also need Rs. 25,000 for family expenses and Rs. 15,000 in savings. The total is Rs. 150,000. Enter that as the target even if the company describes the package as a cost to company figure.
With no other deductions the tool finds Rs. 156,742 gross. The annual taxable salary is Rs. 1,880,904. Tax is Rs. 6,000 plus 11% of the amount over Rs. 1.2 million. Divide that annual liability by twelve and you get Rs. 6,741.62 a month. The remainder is Rs. 150,000.38. One rupee less in gross pay falls short.
#Gross salary needed for common net amounts
The first column is your bank target. The second is the minimum whole-rupee salary for a full year of equal monthly payments. The remaining columns show how much of that salary goes to tax and what the annual offer would need to say. No fund or fixed deduction is included in this table.
${table(['Target net','Monthly gross needed','Monthly tax','Projected deposit','Annual gross offer'],salaries.map(n=>{
 const g=gross(n),t=tax(g)
 return [n,g,t,g-t,g*12].map(money)
}))}
#Why adding a percentage gives a different answer
Income tax applies to gross salary, so increasing the offer to cover tax also changes tax itself. At a target of Rs. 100,000, adding Rs. 500 gives an offer of Rs. 100,500. That produces monthly tax of Rs. 555. The deposit is only Rs. 99,945 because the extra pay falls above a slab boundary.
To avoid that shortfall, the calculator checks a proposed gross salary against the full annual bands. It takes off estimated income tax, the fund percentage and the fixed amount. If the result is short, it raises the trial salary. It keeps the smallest whole rupee amount that meets the requested deposit.
#Account for provident fund and fixed recoveries
A contribution of 5% of gross salary grows with the offer. A monthly staff loan payment of Rs. 4,000 stays fixed. Enter the percentage in the fund box and the loan only in the other deductions box. If the company calculates contributions from a separate basic amount, use the known cash contribution as a fixed deduction and leave the percentage at zero.
Compare these packages with identical take-home targets. The last column combines both deductions. The extra gross required to compensate for the loan can exceed Rs. 4,000 because the higher salary can also attract tax and fund deductions.
${table(['Bank target','5% fund only','10% fund only','Rs. 4,000 fixed only','5% and Rs. 4,000'],salaries.slice(2,30).map(n=>[n,gross(n,0,5),gross(n,0,10),gross(n,4000),gross(n,4000,5)].map(money)))}
#Negotiate a cash figure
Ask HR for the monthly taxable amount guaranteed in writing. Separate medical insurance paid directly by the company, discretionary bonus and the employer’s own retirement contribution. A package can exceed your gross target while the amount actually entering monthly payroll is lower.
Use the <a href="/job-offer-comparison-calculator-pakistan.html">job offer comparison</a> when one company pays a large annual award and another pays more each month. A loan instalment due every month cannot wait for an uncertain bonus. Check the ordinary month first and compare the annual outcome separately.
For a midyear change, request a tax certificate from the previous employer. Payroll may spread an adjustment over the remaining pay periods. Run the annual amount in the <a href="/">salary tax calculator</a> to see how much of the difference comes from the timing of withholding.
#Test the final offer
If the proposed gross salary is just below the target, ask for the actual deduction schedule rather than relying on an average. A contribution that starts after probation can reduce the deposit later. A travel reimbursement paid only after receipts are submitted may be unavailable in an ordinary month.
When negotiating a rounded salary, round the gross upwards and recalculate. A target of Rs. 150,000 with no other deductions can be met by a Rs. 157,000 offer. Its monthly tax is Rs. 6,770, leaving Rs. 150,230. Use that Rs. 230 difference as a small margin for rounding, not as a substitute for checking fixed charges.`),
 offers:prose(`
#Compare guaranteed pay first
Copy the monthly taxable cash amount from each offer. If you are already employed, use the regular earnings on a recent full payslip. Separate any reimbursements or one-off arrears. Both sides of the comparison should include the same types of cash income for the same twelve-month period.
The first run should use zero bonus and zero work costs. This answers a narrow question. How much does changing salary alone add after income tax? Moving from Rs. 150,000 to Rs. 180,000 raises annual gross from Rs. 1.8 million to Rs. 2.16 million. Tax rises from Rs. 72,000 to Rs. 111,600. The employee keeps Rs. 320,400 of the Rs. 360,000 increase.
Putting Rs. 320,400 into twelve equal portions gives Rs. 26,700 a month. With that number in hand you can decide whether a longer commute, a different insurance plan or the loss of a regular bonus outweighs the higher starting salary.
#How much of a higher offer reaches the bank?
This comparison uses Rs. 150,000 as the current monthly gross. The table includes offers below that amount because someone moving to remote work or a shorter week may accept a cash reduction. Negative differences indicate less pay after tax.
${table(['Offer per month','Annual offer','Annual tax','After tax per month','Monthly difference','Annual difference'],sequence(30,i=>{
 const m=100000+10000*i,t=tax(m),d=m-t-144000
 return [m,12*m,t*12,m-t,d,12*d].map(money)
}))}
#Add the bonus only once
Assume your current employer pays a guaranteed Rs. 150,000 annually. The new company promises no guaranteed bonus. Enter Rs. 150,000 on the current side. Annual taxable pay rises to Rs. 1.95 million. The extra tax on that payment is Rs. 16,500, so staying is now worth another Rs. 133,500 a year.
The proposed job still wins on cash, but its advantage falls from Rs. 320,400 to Rs. 186,900. That is Rs. 15,575 per month when spread across the year. Your ordinary monthly deposit might tell a different story because the current employer pays the bonus in one instalment.
Ask whether a bonus is tied to company performance, individual targets or simply remaining employed on the payment date. Compare a guaranteed case, a realistic award and a zero award. Do not enter a percentage in the annual bonus field. Convert it to rupees on the correct salary base first.
#Compare the cost of going to work
Suppose the old commute costs Rs. 5,000 a month. The new job requires Rs. 15,000 in fuel and Rs. 3,000 for parking. Enter Rs. 5,000 and Rs. 18,000 as the two monthly costs. The additional expense is Rs. 156,000 a year. With the old bonus included, only Rs. 30,900 of the annual advantage remains.
The following scenarios keep those salaries and the original guaranteed bonus. The first column is the additional cost relative to the old job. It could include meals, childcare or a longer trip. The last column shows how much monthly cash remains after averaging the annual award.
${table(['Extra cost per month','Extra annual cost','Annual advantage','Average monthly gain'],sequence(25,i=>[i*1000,i*12000,186900-i*12000,15575-i*1000].map(money)))}
#What would make the jobs financially equal?
If additional monthly costs exceed Rs. 15,575 in this scenario, staying pays more over a normal year. One way to negotiate is to ask for a transport allowance. Confirm whether the allowance is taxable. An extra Rs. 5,000 of taxable salary will leave less than Rs. 5,000 after payroll withholding.
For another useful comparison, calculate the annual award the new company would need to match the old package. The table below holds the offered salary at Rs. 180,000. It shows how much of an extra annual award remains after salary tax. The first Rs. 40,000 fits below the next threshold.
${table(['New taxable bonus','Tax on bonus','Bonus retained','Average per month'],sequence(16,i=>{
 const b=(i+1)*20000,t=breakdown(2160000+b,2027).total-111600
 return [b,t,b-t,(b-t)/12].map(money)
}))}
#Decide using the right period
A relocation payment might cover the security deposit and moving costs but disappear next year. Record those amounts in a separate first-year budget. Value medical cover using the benefit you expect to use. Avoid turning the insurer’s maximum coverage into an annual cash payment.
When the two results are close, compare weekly hours and days on site. A higher annual salary with an extra working day may leave less income per hour. Ask both employers for the written work schedule and review probation conditions, leave and notice obligations before giving up the current job.
Use the <a href="/reverse-salary-calculator-pakistan.html">reverse salary tool</a> to convert your minimum monthly deposit into a gross counteroffer. For an internal raise starting partway through the year, use the <a href="/salary-increment-calculator-pakistan.html">private increment calculator</a> with the actual effective month.`),
 increment:prose(`
#Calculate an increment on private salary
Use the monthly gross before your raise. Multiply that figure by the approved percentage and divide by 100. Add the difference to the original pay to obtain the revised salary. At Rs. 150,000, a 10% revision adds Rs. 15,000 and brings monthly gross to Rs. 165,000.
A private salary letter may quote a percentage of basic pay instead. Suppose Rs. 90,000 of your Rs. 150,000 gross is basic. A 10% basic increment adds Rs. 9,000 if the allowances stay fixed. Divide that Rs. 9,000 by Rs. 150,000 and multiply by 100. Enter 6% to represent this change in gross pay.
Government employees working from a pay scale should use the <a href="/salary-increase-calculator-pakistan.html">federal pay revision calculator</a> or the <a href="/annual-increment-chart-2027-pakistan.html">annual increment chart</a>. A fixed stage amount and a percentage raise produce different answers.
#How much of a 10% raise do you keep?
The examples assume the new salary applies to all twelve months of FY 2026-27. There is no bonus. Each line compares tax before and after the increase. The monthly gain is the gross increment less the extra income tax, with no change in fund contributions or other deductions.
${table(['Current gross','Revised pay','Gross increase','Monthly tax increase','Take-home gain','Annual net gain'],salaries.map(m=>{
 const d=tax(1.1*m)-tax(m),gain=m*.1-d
 return [m,m*1.1,m*.1,d,gain,gain*12].map(money)
}))}
#Count the months from the effective date
The fiscal year starts in July. A July increase lasts twelve months in that year. A January increase affects six. A June increase changes only one salary before the tax year closes. If HR tells you in March that the raise took effect in January, include January and February as well.
Consider an employee on Rs. 180,000 who receives 10%. The original annual salary is Rs. 2,160,000. There is room for Rs. 40,000 more before the 20% salary band begins. The number of months at the higher rate changes how much of the increase crosses that boundary.
${table(['Raise starts','Paid months','Additional gross','Extra tax for year','Gain per raised salary'],['July','August','September','October','November','December','January','February','March','April','May','June'].map((name,i)=>{
 const months=12-i,extra=18000*months,t=breakdown(2160000+extra,2027).total-111600
 return [name,months,...[extra,t,(extra-t)/months].map(money)]
}))}
At a January start the extra gross is Rs. 108,000. The first Rs. 40,000 attracts Rs. 4,400. The remaining Rs. 68,000 attracts Rs. 13,600. The total extra tax of Rs. 18,000 works out to Rs. 3,000 per raised month. The regular monthly gain is Rs. 15,000 if payroll spreads recovery evenly.
#Compare several percentages on the same salary
Use this table when negotiating a raise on Rs. 150,000. A manager might offer a percentage while you are thinking about a cash amount. The final column shows how much of the increased gross remains after annual salary tax divided across a full year.
${table(['Raise','Gross increment','New gross','Revised monthly tax','Net monthly gain'],sequence(25,i=>{
 const m=150000+1500*(i+1)
 return [(i+1)+'%',...[m-150000,m,tax(m),m-tax(m)-144000].map(money)]
}))}
#Include an annual bonus
Keep the bonus unchanged on both sides when measuring only the raise. A Rs. 100,000 award can already use some of the remaining room in a tax band. The same monthly raise can then attract more tax. The calculator includes your bonus once in each annual projection.
If the bonus itself changes because it equals one month of basic pay, compare both packages in the <a href="/job-offer-comparison-calculator-pakistan.html">offer comparison calculator</a>. Enter the old annual bonus on one side and the revised figure on the other. Avoid adding the annual award to monthly gross.
#What if payroll pays the arrears together?
A Rs. 12,000 increase effective in January and first paid in March can generate Rs. 24,000 of arrears. The March gross payment would include the normal revised salary and those two missed increases. The annual calculation already includes January and February if you selected six raised months.
Use the payroll statement to check how the extra tax was distributed. The March deduction may be larger because the employer recovered earlier tax as well. April could then return to a lower regular amount. Reconcile the total through June before deciding that a single high deduction is wrong.
#Check the change in deductions
An employee contribution of 5% of gross would increase by Rs. 750 on a Rs. 15,000 raise. In the opening example that would reduce the monthly bank gain from Rs. 13,350 to Rs. 12,600. A fixed loan recovery continuing at the same amount would have no effect on the difference.
For a target deposit after these changes, try the <a href="/reverse-salary-calculator-pakistan.html">net-to-gross calculator</a>. Keep the signed increment letter with the first revised payslip. Together they show the percentage, effective date and actual amount paid.`),
 rental:prose(`
#Start with the rent due under the agreement
Enter the monthly rent before the tenant subtracts tax. A landlord who receives Rs. 93,750 in the bank may still have agreed gross rent of Rs. 100,000. If the payer deducted Rs. 6,250, entering the deposit as the rental amount would reduce the calculation twice.
This worksheet estimates deductions under section 155 of the Income Tax Ordinance. First confirm that the person making the payment has a duty to withhold. A tenant’s identity, the nature of the arrangement and any applicable certificate can change the position. The tool assumes the whole amount supplied is within the relevant provision.
Choose the legal owner receiving the rent. A company paying rent to an individual does not make the landlord a company. Select Individual or AOP for the recipient in that example. AOP means association of persons. Check <a href="/blog/filer-check-pakistan.html">ATL status by CNIC or NTN</a> for the recipient at the time of deduction.
#Section 155 rates for an individual or AOP
${table(['Annual gross rent','ATL calculation','Outside the ATL'],[
 ['Up to Rs. 300,000','No deduction in this band','Zero remains zero.'],
 ['Above Rs. 300,000 to Rs. 600,000','5% of the excess over Rs. 300,000','10% of the same excess.'],
 ['Above Rs. 600,000 to Rs. 2 million','Rs. 15,000 plus 10% of the excess over Rs. 600,000','Rs. 30,000 plus 20% of that excess.'],
 ['Above Rs. 2 million','Rs. 155,000 plus 25% of the excess over Rs. 2 million','Rs. 310,000 plus 50% of that excess.']
])}
The outside-list calculation applies the general hundred percent increase in rule 1 of the Tenth Schedule to the ordinary deduction. Check for a valid exemption or other special treatment before using this result. The table shows the rate on the excess, so applying the top percentage to the entire payment would overstate the deduction.
#Monthly rent from Rs. 15,000 to Rs. 300,000
Each row assumes the same rent for twelve months. The final two columns are average monthly receipts after withholding alone. The actual timing can differ when rent is paid quarterly or in advance.
${table(['Monthly rent','Annual rent','ATL tax for year','Non-ATL tax for year','ATL net monthly','Non-ATL net monthly'],[15000,20000,25000,30000,35000,40000,45000,50000,55000,60000,65000,70000,75000,80000,85000,90000,95000,100000,110000,120000,125000,130000,140000,150000,160000,165000,170000,175000,180000,190000,200000,225000,250000,275000,300000].map(m=>{
 const t=annualRent(m)
 return [m,12*m,t,t*2,m-t/12,m-t/6].map(money)
}))}
#Worked example for a shop
A tenant pays Rs. 180,000 each month for a shop. Twelve payments total Rs. 2,160,000. The part above Rs. 2 million is Rs. 160,000. Multiplying that part by 25% gives Rs. 40,000. Add the base of Rs. 155,000 for annual withholding of Rs. 195,000 on the ATL.
That amount is Rs. 16,250 per month on average. The monthly receipt would be Rs. 163,750. Outside the list the annual deduction in this ordinary example becomes Rs. 390,000. The two results differ by Rs. 195,000 for the year. Ask for a dated status check before accepting a change in the amount deducted.
#A lease starting partway through the year
A lease beginning in January at Rs. 100,000 a month produces six monthly amounts through June. Assuming those are the only relevant payments under the arrangement, the total is Rs. 600,000. The first Rs. 300,000 falls in the nil band and the remainder produces Rs. 15,000 withholding on the ATL.
${table(['Paid months','Gross at Rs. 100,000','Individual ATL deduction','Average withheld','Total received'],sequence(12,i=>{
 const n=i+1,a=n*100000,t=rent(a)
 return [n,...[a,t,t/n,a-t].map(money)]
}))}
Where rent increases during the year, add the two periods first. Six payments of Rs. 90,000 and six of Rs. 110,000 total Rs. 1.2 million. Use the average Rs. 100,000 for twelve months. Retain the original schedule to match individual bank credits. An advance covering another tax year needs separate review.
#Company landlords
For the ordinary company case the rate card shows 15% on the list and 30% outside it. The graduated bands above are for individuals and associations. Compare the difference using the same annual gross amount below. These figures assume no special treatment for the recipient.
${table(['Monthly rent','Annual gross','Company ATL tax','Company non-ATL tax','Company ATL monthly receipt'],sequence(18,i=>{
 const m=(i+1)*25000
 return [m,m*12,m*12*.15,m*12*.30,m*.85].map(money)
}))}
#What to keep with the rent statement
Record the property, rental period, gross amount, tax deducted and payment reference. Keep the lease amendment for any rent increase. A refundable security deposit, a utility repayment and advance rent can appear in a single transfer. Ask how each item was classified before treating all three as rental income.
For co-owned property, obtain the ownership and allocation records. Do not divide rent solely by the number of bank accounts receiving payments. For several properties, keep a separate schedule for each payer and reconcile the total with the annual return. Section 155 withholding alone does not settle the final income calculation.
Read the <a href="/blog/rental-income-tax-guide-pakistan.html">rental income guide</a> for recordkeeping. For a single payment already expressed as annual rent, cross-check it with the <a href="/withholding-tax-calculator-pakistan.html">withholding calculator</a>. Use the property transaction tool separately if you plan to sell.`),
 punjabToken:prose(`
#Punjab registration or Islamabad registration?
Look at the issuing authority on the registration card. A driver living in Rawalpindi may own an Islamabad registered car. The road it travels on does not determine the tax schedule. This page uses the Punjab Motor Vehicles Taxation Act 1958, schedule item 4, including the amendments effective 1 July 2026.
For Islamabad Capital Territory use the <a href="/vehicle-token-tax-calculator-pakistan.html">ICT vehicle token calculator</a>. A quote for a similar car in Islamabad can differ even when engine size, purchase date and invoice value match. Check registration first before questioning the rate.
This estimate covers the ordinary cars in the stated category. Other schedule entries cover different kinds of vehicles. Obtain a classification for a cab, commercial transport vehicle, motorcycle or electric vehicle. Do not enter an invented engine capacity to force a match.
#How to choose the right bracket
${table(['Engine on documents','Punjab calculation','Additional check'],[
 ['Up to 1,000 cc','Rs. 20,000 on registration','Review the transfer provision for a change of ownership within ten years.'],
 ['1,001 through 2,000 cc','0.3% of the invoice value annually','Check whether the former annual amount sets a higher minimum.'],
 ['Above 2,000 cc','0.4% of the invoice value annually','The former rate safeguard also applies to this band.']
])}
Use the recorded capacity in cubic centimetres. A model sold as a two-litre car can have a listed capacity slightly below 2,000. The higher percentage starts above 2,000. A badge on the boot cannot establish the exact figure used by the registration office.
Enter the official invoice amount used for the vehicle. A dealer’s current retail listing and the sale price of a used car may both differ from it. If the car was imported or the invoice is missing, request the accepted value from the authority before comparing the estimate to a challan.
#Annual token by invoice value
For a car with a Rs. 4 million invoice, multiply by 0.003 for the middle group. That gives Rs. 12,000. For the larger group multiply by 0.004 to get Rs. 16,000. The Rs. 4,000 difference is before any former-rate minimum or applicable rebate.
${table(['Invoice value','1,001–2,000 cc','Above 2,000 cc','Difference per year','Monthly reserve at 0.3%'],sequence(36,i=>{
 const a=(i+1)*500000
 return [a,a*.003,a*.004,a*.001,a*.003/12].map(money)
}))}
#Why the percentage can understate your bill
The final sentence of item 4 retains the earlier charge where the new annual result is lower. The prior annual charge field lets you check this safeguard. Obtain the applicable amount from Excise. A bank receipt containing arrears and a transfer fee cannot be used as the former base tax.
Suppose the accepted invoice is Rs. 1 million and the car is 1,500 cc. The percentage gives Rs. 3,000. If the office confirms a former annual amount of Rs. 4,000 for that particular record, the higher amount wins. The Rs. 4,000 here is an example input only. Leaving that box at zero shows just the invoice calculation.
${table(['Invoice at 0.3%','Invoice component','If prior amount is Rs. 4,000','If prior amount is Rs. 6,000'],sequence(12,i=>{
 const a=500000+i*250000,t=a*.003
 return [a,t,Math.max(t,4000),Math.max(t,6000)].map(money)
}))}
#Transfer of a car up to 1,000 cc
The schedule sets a Rs. 20,000 amount on registration. On transfer within ten years of registration it specifies a charge of Rs. 20,000 with a rebate of 10% for each financial year. Ten percent of the starting amount is Rs. 2,000. Use the credited financial years on the official calculation.
A car first registered late in a financial year may have a different count from the number of birthdays of the registration date. Ask the authority how it counts the first period. For a transfer outside the ten-year window, do not select the within-ten-years option.
${table(['Financial years credited','Rebate','Remaining transfer amount'],sequence(10,i=>[i,money(i*2000),money(20000-i*2000)]))}
#Annual payment timing
Section 3 provides a 10% rebate for annual tax paid in a lump sum on or before 31 August of the financial year. Check eligibility, the applicable deadline and any later notification on the official demand. This is a separate provision from the small-car transfer rebate. The calculator shows the amount before the annual rebate.
${table(['Confirmed annual base','Possible 10% rebate','After eligible payment rebate'],sequence(15,i=>{
 const a=(i+1)*2000
 return [a,a/10,a*.9].map(money)
}))}
For example, a confirmed base of Rs. 12,000 would fall to Rs. 10,800 if that annual concession applies. A late payment cannot be budgeted on the assumption that an earlier concession still applies. Confirm any penalty and outstanding years on the demand.
#Check a used car before transferring ownership
Ask for the receipt covering the latest paid period and match the number, make and capacity with the documents. Check the earlier balance separately. If the quoted total includes a transfer fee, federal tax and a late charge, ask for a breakdown before comparing it with this base amount.
A discrepancy of Rs. 1,000 on an invoice of Rs. 1 million can be the difference between the two percentages. A much larger discrepancy can come from using a market estimate in place of the registered invoice or from including older dues. Ask for the period covered and the accepted value first.
For an owner budgeting monthly, divide the confirmed annual amount by twelve. Keep that reserve separate from insurance and maintenance. Read the <a href="/blog/vehicle-token-tax-guide-pakistan.html">Islamabad schedule</a> only if you are comparing vehicles registered under different authorities.`),
 taxCard:prose(`
#Salary tax slabs for FY 2026-27
Find annual taxable salary in the first two columns. Take the base tax at the lower limit and add the current percentage of the excess. The final column is a comparison rate for the same slice in the prior year. Use the prior year’s own base when checking an older payslip.
${slabs()}
At Rs. 2.4 million the calculation is Rs. 116,000 plus 20% of Rs. 200,000. The annual total of Rs. 156,000 means Rs. 13,000 for each equal month. Section 4AB removes the salaried surcharge for this schedule. The salary bands should not be applied to ordinary business profit.
#Common monthly salary deductions
${common()}
#Withholding on selected domestic payments
The next table follows the ${link(card,'FBR withholding rate card updated to 30 June 2026')}. Select the section first. Then check the recipient’s status on the Active Taxpayers List. The last column gives the deduction on a Rs. 100,000 qualifying payment to an active taxpayer. Special categories and reduced rate certificates can change the result.
${table(['Category and section','ATL','Non-ATL','ATL on Rs. 100,000'],Object.values(payments).filter(a=>a.length===3).map(([name,a,b])=>[name,a+'%',b+'%',money(1000*a)]))}
For goods, check company status and rule out specific commodities or toll manufacturing. For services, distinguish qualifying IT work from independent professional services. A firm providing technology support and an independent professional can require different classifications. Ask the payer to identify the provision on the deduction certificate.
An ordinary bank deposit uses the gross profit for the period. Leave the principal out. For a dividend, read the distribution notice and confirm that the ordinary rate applies. A mutual fund distribution, an exempt company or a special purpose vehicle may have its own row on the complete card.
Use the <a href="/withholding-tax-calculator-pakistan.html">withholding calculator</a> for a payment of another size. It also provides a net amount after the selected deduction. A payment may be subject to other recoveries on the invoice, so the bank transfer can be smaller.
#Rent paid to an individual or AOP
Section 155 uses graduated amounts for this category. The table shows gross rent for twelve equal months. The first Rs. 300,000 of annual rent falls in the nil band. The next Rs. 300,000 attracts 5% on the ATL. From Rs. 600,000 to Rs. 2 million add 10% of the excess to Rs. 15,000. Above Rs. 2 million add 25% of the excess to Rs. 155,000.
${table(['Monthly gross rent','Annual amount','Annual ATL tax','Annual non-ATL tax'],[20000,25000,30000,40000,50000,60000,75000,80000,90000,100000,120000,150000,175000,200000,250000,300000].map(m=>[m,m*12,annualRent(m),2*annualRent(m)].map(money)))}
For a company landlord, refer to the flat-rate row in the payment table. For a lease lasting only part of the year, use the <a href="/rental-income-tax-calculator-pakistan.html">rental calculator</a>. It lets you enter the paid months without assuming the tenant paid a full year.
#Cash withdrawals and mobile credit
Under section 231AB the ordinary example for a person outside the ATL uses 0.8% when the relevant daily total exceeds Rs. 50,000. The deduction applies to the full qualifying amount. The threshold is not a free slice above which only the balance attracts tax.
${table(['Daily withdrawal','ATL deduction','Non-ATL deduction','Cash plus non-ATL tax'],[25000,50000,50001,55000,60000,75000,100000,125000,150000,175000,200000,250000,300000,400000,500000,1000000].map(n=>{
 const t=estimate('cash',{amount:n,status:'nonAtl'}).value
 return [n,0,t,n+t].map(money)
}))}
Section 236 covers advance tax on the relevant mobile credit. For a tax-inclusive recharge at 15%, divide the amount paid by 1.15 to find opening credit. A Rs. 115 payment gives Rs. 100 before service charges. The operator’s usage tax and bundle price are separate. Use the <a href="/mobile-load-tax-calculator-pakistan.html">mobile calculator</a> to test a specific bundle.
#Record the basis for a deduction
Keep a dated status result, the agreement or invoice, the amount subject to deduction, the legal section, and the certificate supplied by the payer. A percentage by itself cannot explain whether the tax is adjustable or how the receipt should be reported.
An invoice of Rs. 200,000 with an ordinary company goods rate of 5% on the ATL gives Rs. 10,000 withheld and Rs. 190,000 after that deduction. If the payer transferred Rs. 185,000, trace the other Rs. 5,000 separately. A retention against future performance may be paid later. It should not be recorded as extra tax without evidence.
For a salary certificate covering two employers, add the two amounts of taxable earnings. Use the <a href="/">income tax calculator</a> on the combined annual figure. Compare the resulting tax with all salary deductions already made. Applying the annual exemption separately to each job can understate the remaining amount.
#Print and use the right version
Use the print button above to save the tables for July 2026 through June 2027. Check the tax year again when referring to an old copy. The official rate card and the underlying statute remain the references for unusual transactions. If the wording of a row does not fit the payment, obtain the full provision before deducting anything.`)
}
