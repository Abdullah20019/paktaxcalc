import {money,estimate,breakdown} from '../js/estimates.mjs'
import {withholding} from '../js/payroll.mjs'
import {table,prose,link,card,paths} from './opportunities.mjs'
const schedule=(labels,count,values)=>table(labels,Array.from({length:count},(_,i)=>values(i+1).map(n=>typeof n==='number'?money(n):n)))
const annual=m=>breakdown(m*12,2027).total
const tax=m=>annual(m)/12
const months=['July','August','September','October','November','December','January','February','March','April','May','June']
export function additionalExample(slug){
 switch(slug){
 case 'atl-vs-non-atl-salaried-person-pakistan':
 return prose(`
#One employee, two types of deduction
An employee earns Rs. 150,000 monthly and receives gross profit on a bank deposit. The monthly salary tax estimate stays at Rs. 6,000 under either status. The ordinary bank deposit falls under section 151, where the FBR card shows 20% on the list and 40% off it. The difference comes from the bank payment.
${schedule(['Bank profit','Salary deduction','Bank deduction on ATL','Bank deduction off ATL','Difference'],15,i=>[2500*i,6000,500*i,1000*i,500*i])}
For a payslip query, separate the salary certificate from the bank certificate. The bank cannot correct a payroll entry. Check the recipient identifier, payment date and recorded status with the institution that actually made each deduction. See the ${link(paths.wht,'section-by-section WHT calculator')} for other payment types.`)
 case 'cash-withdrawal-tax-guide-pakistan':
 return prose(`
#What happens when a second withdrawal crosses the limit?
Suppose a customer outside the ATL withdraws Rs. 30,000 and later needs more cash from the same bank that day. Another Rs. 20,000 brings the total to exactly Rs. 50,000. Another Rs. 21,000 instead brings it to Rs. 51,000 and the ordinary section 231AB calculation gives Rs. 408.
${schedule(['First withdrawal','Second withdrawal','Combined daily cash','Estimated deduction','Total account debit'],17,i=>{
 const amount=40000+2500*i,t=estimate('cash',{amount,status:'nonAtl'}).value
 return [30000,amount-30000,amount,t,amount+t]
})}
The final column excludes ATM fees and other transactions. Check the posting date for a reversed withdrawal. If the account shows a deduction on cash that was later reversed, retain both references when asking the branch to reconcile the day.`)
 case 'how-employer-calculates-salary-tax-pakistan':
 return prose(`
#Payroll adjustment after a December award
Consider a monthly salary of Rs. 150,000 and a taxable award of Rs. 120,000 in December. The revised annual liability is Rs. 85,200. If the employer has already recovered Rs. 6,000 for each of the first five months, Rs. 55,200 remains. The following illustration distributes that amount equally across the remaining seven payments.
${schedule(['Month','Payroll earnings','Withholding','Cumulative tax'],12,i=>[months[i-1],i===6?270000:150000,i<=5?6000:55200/7,i<=5?6000*i:30000+(i-5)*55200/7])}
The final payroll adjustment can differ by a few paisa after rounding. Compare the cumulative June amount with your tax certificate. If the payroll office recovered all extra tax in December the intermediate figures will differ, but the total should reconcile under these assumptions.`)
 case 'income-tax-on-allowances-pakistan':
 return prose(`
#How a taxable allowance changes the final deposit
Take an employee on Rs. 175,000 monthly before a new taxable cash allowance. Annual pay starts at Rs. 2.1 million, leaving only Rs. 100,000 in the 11% band. At Rs. 10,000 extra each month, the annual addition is Rs. 120,000. The first Rs. 100,000 adds Rs. 11,000 tax and the last Rs. 20,000 adds Rs. 4,000.
${schedule(['Monthly allowance','Revised annual pay','Annual tax','Extra monthly tax','Monthly cash retained'],19,i=>{
 const a=i*2000,t=tax(175000+a)-tax(175000)
 return [a,12*(175000+a),annual(175000+a),t,a-t]
})}
For a reimbursed expense, first obtain the approved claim and the receipt. The table assumes every rupee is taxable. It cannot establish how a particular allowance should be classified. Ask payroll for the reason recorded against the payment code before using the table.`)
 case 'mobile-load-tax-guide-pakistan':
 return prose(`
#Read two amounts on the same recharge
An inclusive price of Rs. 115 corresponds to Rs. 100 account credit and Rs. 15 advance tax at the section 236 rate. A tax-exclusive quote of Rs. 115 would require a different payment. Keep a copy of the retailer’s message so you know which amount was quoted.
${schedule(['Cash paid','Credit added','Advance tax','Value before 19.5% usage tax','Usage component'],24,i=>{
 const {rows}=estimate('load',{mode:'load',amount:115*i,usage:'19.5'})
 return [0,2,1,4,3].map(k=>rows[k][1])
})}
The last two columns illustrate spending the entire balance at one assumed usage rate. A package sold at a final price may already include usage charges. The two columns are a way to explain the amount spent. They do not identify an additional deduction at the time of recharge.
For a partial balance, subtract available cash credit from the required activation price before estimating the next recharge. Bonus minutes, data rewards and unused text allowances cannot automatically be converted to cash credit.`)
 case 'private-employee-salary-tax-pakistan':
 return prose(`
#Read an offer with a guaranteed thirteenth payment
Suppose a company promises one additional month of salary each year. Compare the written guarantee with a discretionary award. For salary tax, add the taxable amount to the twelve regular payments once. A monthly figure multiplied by thirteen can cross a threshold even when the ordinary twelve-month package stays below it.
${schedule(['Monthly gross','Twelve salaries','With extra month','Extra tax','Extra payment retained'],26,i=>{
 const m=50000+i*10000,d=breakdown(13*m,2027).total-annual(m)
 return [m,12*m,13*m,d,m-d]
})}
At Rs. 150,000 a month, the extra month adds Rs. 16,500 of income tax and Rs. 133,500 of cash before employee contributions. If a competing employer guarantees another Rs. 10,000 per month instead, the gross increase across twelve months is Rs. 120,000. Only Rs. 106,800 remains after the additional tax in this case.
#When probation changes the monthly figure
Consider a written package with Rs. 120,000 during probation and Rs. 150,000 after confirmation. Compare the possible confirmation dates. A delay of one month reduces annual gross by Rs. 30,000. The tax saved is much smaller than the lost salary.
${schedule(['Probation months','Months after confirmation','Taxable salary','Annual tax','Net for the year'],12,i=>{
 const a=1800000-i*30000,t=breakdown(a,2027).total
 return [String(i),String(12-i),a,t,a-t]
})}
Ask which date triggers the fund contribution, insurance cover and bonus eligibility. A revised basic component can also change a contribution even where total gross pay stays fixed. Use the ${link(paths.offers,'job offer comparison tool')} to include different annual awards and recurring travel costs in your decision. Compare guaranteed pay first and request a written breakdown before accepting the offer.`)
 case 'profit-on-debt-tax-guide-pakistan':
 return prose(`
#Reading gross bank profit from a statement
On an ordinary bank or financial institution deposit covered by the section 151 account row, use the profit credited before tax. The ${link(card,'FBR card for Tax Year 2027')} shows 20% and 40% for the respective ATL statuses. A statement showing a Rs. 16,000 deposit after a Rs. 4,000 deduction represents Rs. 20,000 of gross profit.
${schedule(['Gross profit','ATL tax','ATL credit','Non-ATL tax','Non-ATL credit'],24,i=>{
 const a=i*2500,t=withholding('bank',a,true)
 return [a,t,a-t,2*t,a-2*t]
})}
#Monthly deposits and a yearly certificate
Assume one account pays the same gross amount each month. Multiply the monthly profit by the number of credits shown, then compare the bank certificate with the sum of posted deductions. This example assumes ATL status throughout. A change of status can produce a mixed total that does not equal one percentage of the full year.
${schedule(['Monthly profit','Annual gross','Tax withheld','Annual bank credits'],12,i=>[i*1000,i*12000,i*2400,i*9600])}
A reinvestment can add profit to the account balance without a separate transfer to your current account. Ask the bank for the profit advice before excluding it. A return of principal at maturity should be identified separately. For a qualifying different product, use the section and rate printed on its certificate.`)
 case 'salary-after-tax-pakistan':
 return prose(`
#Rebuild your annual bank deposits
An employee has a fixed monthly loan recovery of Rs. 6,000 and an employee fund contribution equal to 5% of gross. Only the salary tax uses the annual bands. The following comparison assumes the loan continues for twelve months. If the loan ends earlier, add back the recoveries avoided.
${schedule(['Salary','Monthly tax','Employee fund','After loan recovery','Annual deposits'],14,i=>{
 const m=50000+15000*i,n=m*.95-tax(m)-6000
 return [m,tax(m),m*.05,n,n*12]
})}
Compare the result with the payslip using the <a href="/salary-slip-tax-calculator-pakistan.html">deduction checker</a>. A month containing a bonus or an expense refund needs a separate calculation. Save the loan closure notice if payroll continues recovering an instalment after the final payment.`)
 case 'salary-arrears-tax-pakistan':
 return prose(`
#Count the missed increments once
A regular salary of Rs. 180,000 rises by Rs. 8,000. Payroll processes the correction in June. Each row below counts earlier months due before that June payment. June itself is already paid at the revised rate, so it contributes one additional increment to the annual change.
${schedule(['Earlier months due','Arrears','June gross incl. arrears','Revised annual pay','Extra annual tax'],11,i=>{
 const a=2160000+8000*(i+1)
 return [String(i),8000*i,188000+8000*i,a,breakdown(a,2027).total-111600]
})}
If the correction spans another tax year, get a period-by-period statement before applying this example. The comparison assumes all affected earnings belong to the same July through June period.`)
 case 'salary-tax-calculator-pakistan-vs-manual-calculation':
 return prose(`
#Test a spreadsheet on both sides of each boundary
Use annual taxable amounts here. Each line shows the result one hundred rupees below a boundary, at the boundary and one hundred rupees above it. A spreadsheet applying the new rate to the whole amount will produce a visible jump at one of these points.
${table(['Annual threshold','Tax at Rs. 100 below','At threshold','At Rs. 100 above','Tax on next Rs. 100'],[600000,1200000,2200000,3200000,4100000,5600000,7000000].map(a=>{
 const t=d=>breakdown(a+d,2027).total
 return [a,t(-100),t(0),t(100),t(100)-t(0)].map(money)
}))}
For a mismatch, check the first broken row. If the error remains constant in all higher rows, look for a wrong base tax. If the difference grows with salary, inspect the percentage, divisor and annualisation formula. Only round the displayed rupees after completing the calculation. Compare annual figures before testing how the twelve individual payroll deductions reconcile with the same total.`)
 case 'salary-tax-monthly-vs-annual-pakistan':
 return prose(`
#Why multiplying a rounded deduction by twelve can be misleading
At Rs. 300,000 monthly, annual salary tax is Rs. 416,000. A rounded Rs. 34,667 deducted twelve times adds up to Rs. 416,004. A payroll team that deducted this amount for eleven months would need Rs. 34,663 in June to reconcile the difference.
${schedule(['Monthly pay','Annual liability','Rounded monthly tax','June balancing amount'],10,i=>{
 const m=265000+i*5000,t=annual(m),r=Math.round(t/12)
 return [m,t,r,t-r*11]
})}
Look at the annual certificate before requesting a correction for a difference of only a few rupees between slips.`)
 case 'salary-tax-on-bonus-pakistan':
 return prose(`
#One bonus at several salary levels
For an award of Rs. 75,000, compare annual liability before and after the payment. Only the change belongs to the bonus. This comparison assumes the entire award is taxable and your regular pay stays fixed for twelve months.
${schedule(['Regular salary','Tax before bonus','Tax with bonus','Bonus left after tax'],10,i=>{
 const m=50000+i*25000,b=annual(m),a=breakdown(12*m+75000,2027).total
 return [m,b,a,75000-a+b]
})}`)
 case 'tax-credits-for-salaried-persons-pakistan':
 return prose(`
#Check what payroll has already allowed
Suppose the annual worksheet shows Rs. 72,000 before credits and the employer has already allowed Rs. 4,000. If the approved total is Rs. 6,000, the remaining adjustment is Rs. 2,000. Keep the worksheet with the supporting receipt so the same credit is not counted twice.`)
 case 'tax-deduction-on-salary-pakistan-2026':
 return prose(`
#Check the tax still to collect after a raise
For the first six months payroll withheld Rs. 6,000 monthly against a salary of Rs. 150,000. The total already paid is Rs. 36,000. Each row below changes the January salary while keeping the July through December earnings fixed.
${schedule(['January salary','Annual earnings','Annual tax','Left to collect','Monthly January to June'],16,i=>{
 const m=150000+i*5000,a=900000+m*6,t=breakdown(a,2027).total
 return [m,a,t,t-36000,(t-36000)/6]
})}
A January slip showing more tax than the new full-year monthly average can still be correct. Compare the amount collected so far with the revised annual total and confirm whether any bonus is included in the projection.`)
 case 'tax-exemptions-pakistan':
 return prose(`
#Check the effect of an approved exemption
If annual gross is Rs. 1,800,000 and payroll confirms Rs. 60,000 of it qualifies for exclusion, the revised taxable salary is Rs. 1,740,000. Annual salary tax falls from Rs. 72,000 to Rs. 65,400. Keep the authority for the exclusion with the payroll record. A Rs. 60,000 exemption in this example saves Rs. 6,600 in tax.`)
 case 'what-is-taxable-salary-pakistan':
 return prose(`
#Gross and taxable pay on a single certificate
Assume monthly gross is Rs. 160,000. The first column shows hypothetical amounts that payroll has already confirmed are excluded from taxable earnings. Employee fund deductions are outside this comparison. The cash after tax still includes the excluded amount when it is paid in cash.
${schedule(['Confirmed exclusion','Taxable pay','Taxable annual total','Salary tax per month','Cash after tax'],11,i=>{
 const m=160000-i*2000
 return [i*2000,m,m*12,tax(m),160000-tax(m)]
})}
An allowance label by itself cannot establish the exclusion. Check the provision and the amount actually accepted before changing the figure on your return.`)
 case 'zakat-guide-pakistan':
 return prose(`
#Reconcile cash moved between your own accounts
A transfer of Rs. 100,000 made on the valuation date may appear on one statement before it reaches the other account. Match the transaction references and include the money once. Do the same for funds held in a mobile wallet and a linked bank account.`)
 default:return ''
 }
}
