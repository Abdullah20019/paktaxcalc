import {money,breakdown} from '../js/estimates.mjs'
import {payments,scalePay,withholding} from '../js/payroll.mjs'

export const additions={
 'rental-income-tax':['rental','Rental income tax calculator for Pakistan','Estimate section 155 withholding on rent in Pakistan for 2026-27. Compare individual, AOP and company landlords, ATL status and net rent received each month.','Rental Income Tax Calculator Pakistan 2026-27 | Rent WHT'],
 'reverse-salary':['reverse','Reverse salary calculator for Pakistan','Calculate the gross salary needed for your target take-home pay in Pakistan. Include provident fund and fixed deductions with FY 2026-27 salary tax estimates.','Reverse Salary Calculator Pakistan 2026-27 | Net to Gross'],
 'job-offer-comparison':['offers','Compare two job offers in Pakistan','Compare two salaries in Pakistan after FY 2026-27 income tax, annual bonuses and monthly work costs. See the change in yearly cash and monthly take-home pay.','Job Offer Comparison Calculator Pakistan 2026-27'],
 'salary-increment':['increment','Private salary increment calculator','Calculate a private salary increment in Pakistan for 2026-27. See revised gross pay, extra income tax and the gain on each payslip after a midyear pay rise.','Salary Increment Calculator Pakistan 2026-27 | Private Pay'],
 'punjab-token-tax':['punjabToken','Punjab car token tax calculator','Estimate token tax for a car registered in Punjab from July 2026. Check invoice rates, the old minimum, small car transfers and how the ICT schedule differs.','Punjab Token Tax Calculator 2026-27 | Car Invoice Rates'],
 'salary-slip-generator':['payslip','Salary slip generator for Pakistan','Make a Pakistani salary slip with basic pay, allowances, tax and deductions. Choose a government or private format, preview net salary and print or save a PDF.','Salary Slip Generator Pakistan 2026-27 | Print or Save PDF'],
 'bps-salary':['bps','Federal BPS salary calculator','Calculate your federal BPS salary for 2026-27 by grade and stage. See basic pay, ad hoc relief, conveyance, estimated tax and take-home pay for grades 1 to 22.','BPS Salary Calculator Pakistan 2026-27 | Federal Grades'],
 gratuity:['gratuity','Gratuity calculator for Punjab employees','Estimate gratuity in Pakistan using Punjab’s 30-day wage rule. Check service years, partial months, provident fund coverage and examples for 5, 10 and 20 years.','Gratuity Calculator Pakistan 2026 | Punjab Wage Rules'],
 'leave-encashment':['leave','Leave encashment calculator for Pakistan','Estimate leave encashment from eligible monthly pay and approved days. Check federal LPR rules, the 365-day limit, tax treatment and worked retirement examples.','Leave Encashment Calculator Pakistan 2026 | Federal LPR'],
 'withholding-tax':['wht','Withholding tax calculator for Pakistan','Calculate withholding tax in Pakistan for FY 2026-27. Check ATL and non-ATL deductions for rent, salary, goods, services, contracts, dividends and bank profit.','Withholding Tax Calculator Pakistan 2026-27 | FBR Rates'],
 'punjab-pension':['punjab','Punjab pension calculator for civil servants','Average three July basic pay figures under Punjab pension rules. Enter your approved percentage to estimate gross pension, monthly income and commutation value.','Punjab Pension Calculator Pakistan 2026 | Three July Pays']
}
export const filename=k=>k==='index'?'index.html':k+(k==='salary-slip-generator'?'':'-calculator')+'-pakistan.html'
export const paths=Object.fromEntries(Object.entries(additions).map(([k,[t]])=>[t,'/'+filename(k)]))
export const card='https://download1.fbr.gov.pk/Docs/202681113864992WithholdingTaxRatesCard2027.pdf'
const law='https://download1.fbr.gov.pk/Docs/2026724177725705IncomeTaxOrdinanace2001.pdf'
export const dirbs='https://www.fbr.gov.pk/mobile-devices-regularization-dirbs/51149/131261'
const fd='https://www.finance.gov.pk/'
export const atl='https://www.fbr.gov.pk/categ/check-active-taxpayer-status/51147/30859/71169'
export const link=(u,t)=>'<a href="'+u+'">'+t+'</a>'
const act=link(law,'Income Tax Ordinance updated to 30 June 2026')
const fbr=link(card,'FBR withholding card for Tax Year 2027')
export const sources={
 rental:fbr+' · '+act,reverse:fbr+' · '+act,offers:fbr+' · '+act,increment:fbr+' · '+act,
 punjabToken:link('https://punjablaws.gov.pk/lawspdf/87.pdf','Punjab Motor Vehicles Taxation Act 1958, schedule item 4, amended 1 July 2026'),
 bps:link('https://finance.gov.pk/circulars/REVISION_OF_BASIC_PAY_SCALES_2026.pdf','Finance Division OM F.1(2)IMP/2026, 21 July 2026')+' · '+link('https://finance.gov.pk/circulars/REVISION_IN_THE_RATES_OF_CONVEYANCE_ALLOWANCE_BPS_1_22.pdf','Conveyance OM, 21 July 2026')+' · '+fbr,
 payslip:fbr+' · '+act,
 wht:fbr+' · '+act,
 leave:link(fd+'circulars/LPR_2012.pdf','Federal LPR amendments, 29 August 2012 and 18 February 2013')+' · '+link(fd+'publications/Revised_Leave_Rules_1980.pdf','Revised Leave Rules 1980')+' · '+act,
 gratuity:link('https://punjablaws.gov.pk/lawspdf/222.pdf','Punjab Standing Orders Ordinance 1968, sections 1 and 2 and Order 12')+' · '+act,
 punjab:link('https://finance.punjab.gov.pk/system/files/Pension%20clarification%20letter.pdf','Punjab Finance Department, 30 May 2025, questions vi and vii')+' · '+link('https://finance.punjab.gov.pk/details/notifications','Punjab Finance notifications')
}
export const table=(cols,rows)=>'<div class="scroll" tabindex="0"><table><thead><tr>'+cols.map(c=>'<th scope="col">'+c+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
export const prose=text=>text.trim().split('\n').filter(Boolean).map(line=>line.startsWith('<')?line:line.startsWith('#')?'<h2>'+line.slice(1)+'</h2>':'<p>'+line+'</p>').join('\n')
export const answers={
 rental:'Rs. 100,000 rent for twelve months gives Rs. 75,000 annual withholding for an individual landlord on the ATL. This estimates deductions at source.',
 reverse:'For Rs. 150,000 monthly take-home, ask for Rs. 156,742 gross before any fund or fixed deductions under FY 2026-27 slabs.',
 offers:'Moving from Rs. 150,000 to Rs. 180,000 adds Rs. 26,700 a month after tax if bonuses and work costs stay at zero.',
 increment:'A 10% increase on Rs. 150,000 adds Rs. 15,000 gross and Rs. 13,350 after tax each month in the full-year example.',
 punjabToken:'On a Rs. 4 million invoice, a 1,500 cc Punjab car gives Rs. 12,000 a year before any higher statutory minimum or rebate.',
 bps:'BPS-17 starts at Rs. 54,140 basic. With 7% relief and Rs. 7,500 conveyance, that gives Rs. 65,429.80 before tax and other allowances.',
 payslip:'Rs. 100,000 gross leaves Rs. 96,500 after Rs. 500 estimated tax and Rs. 3,000 provident fund. Your slip details stay in this browser.',
 wht:'On Rs. 100,000 bank profit, standard withholding is Rs. 20,000 on the ATL or Rs. 40,000 off it. Choose your payment type first.',
 leave:'At Rs. 90,000 eligible pay and a 30-day divisor, 90 approved days are worth Rs. 270,000 before any tax.',
 gratuity:'Five eligible years at Rs. 60,000 per 30 days give Rs. 300,000 before tax under Punjab Standing Order 12(6).',
 punjab:'July pay of Rs. 60,000, Rs. 66,000 and Rs. 72,000 averages Rs. 66,000. Enter your approved pension rate to calculate the monthly amount.'
}
export const faq={
 rental:[
 ['Is section 155 the final tax on rental income?','This calculation estimates what a prescribed payer deducts from rent. Final tax liability depends on the recipient and the applicable provisions. Reconcile the certificate against the return before treating a deduction as a final charge.'],
 ['Should I use monthly or annual rent here?','Enter one month of gross contractual rent and the number of paid months. The tool multiplies them once. Where monthly rents vary, use the average for the months covered or check the annual sum in the withholding calculator.'],
 ['What if the tenant paid no withholding?','Confirm whether the tenant was required to deduct and whether an exemption applies. Record the rent actually received and request a certificate for any sum the tenant claims to have deposited.']],
 reverse:[
 ['What is reverse salary calculation?','It starts with the amount you want in your account. The calculator finds the smallest whole-rupee gross salary that covers that deposit, estimated tax and the employee deductions entered above.'],
 ['Can I use this to negotiate an offer?','Yes. Compare the result with guaranteed taxable cash pay in the offer. Ask whether the quoted package includes an employer fund contribution, insurance or a bonus that is unavailable in a regular month.'],
 ['Why does the result sometimes exceed my target by a few paisa?','The requested salary is rounded up to a whole rupee. The take-home line uses tax and deductions before display rounding. A whole-rupee offer can therefore leave a small surplus.']],
 offers:[
 ['What does a negative difference mean?','Under your assumptions the offer leaves less annual cash after work costs. Compare the two annual take-home lines before costs to see whether tax, benefits paid in cash or commuting explains the gap.'],
 ['Should I include a joining bonus?','Include a taxable joining award once for a first-year comparison. Run a second comparison without it for a normal year. Check repayment terms if you might leave before completing the required service.'],
 ['Can I compare jobs with different start dates?','The tool compares two full-year packages at one tax schedule. For an actual change of employer, combine pay received from both employers in the same tax year and deduct tax already collected.']],
 increment:[
 ['How much is a 10% raise on Rs. 150,000?','The new monthly gross is Rs. 165,000. With twelve equal raised months, no extra bonus and the FY 2026-27 salary bands, the increase in take-home pay is Rs. 13,350 a month.'],
 ['Which month should I count first?','Count from the first month for which the higher amount is earned. A January change leaves six raised months through June. Arrears paid in a later month must be counted only once.'],
 ['What if the raise applies to basic pay only?','Multiply the basic component by the approved percentage, then divide that cash gain by current gross and multiply by 100. Enter the resulting effective percentage if all other allowances stay fixed.']],
 punjabToken:[
 ['Do these token rates apply in Islamabad?','The table covers Punjab registration. Islamabad Capital Territory has a separate schedule. Check the registering authority on the vehicle documents before comparing amounts.'],
 ['Does Punjab tax change at 1,300 cc?','The same 0.3% invoice calculation applies above 1,000 through 2,000 cc, subject to the prior minimum. A separate provision allows a three-year payment option for certain vehicles above 1,000 and up to 1,300 cc.'],
 ['Is the Rs. 20,000 charge payable on every sale?','For the small-car category, the schedule specifies a charge on registration and a rebate calculation for transfer within ten years. Confirm the original registration date and the financial years credited by Excise.']],
 payslip:[
 ['What is a salary slip?','It is a record of pay for one period. It identifies the employer and employee, lists earnings and deductions, and shows the net amount due. A bank statement can show the deposit but rarely explains the calculation.'],
 ['Can I use this PDF as legal proof of income?','A self-made draft cannot certify employment. Ask your employer to check the amounts and issue an authorised copy. A bank, landlord or visa office may also ask for recent bank statements and a signed employment letter.'],
 ['How do gross and net pay differ?','Gross pay adds the basic salary and earnings for the month. Net pay deducts employee contributions, income tax and other recoveries. Employer contributions paid directly into a fund belong on a separate record.'],
 ['Where does the generator save my details?','The calculation runs in your browser. PakTaxCalc does not upload or store your slip entries. Printing or saving a PDF creates a separate record under your control. Reset the form and close the tab on a shared computer.'],
 ['How can I get a duplicate slip?','Request the original period through your employer’s payroll office. Rebuilding a slip from memory can miss a correction, an unpaid day or a deduction that was later refunded.']
 ],
 bps:[
 ['Is stage zero the first increment?','Stage zero is the published minimum. Stage one adds one increment. If your pay order calls the minimum the first point, use the amount printed alongside it to identify the correct stage.'],
 ['Can I use this for provincial pay?','The figures come from the federal civil scales effective 1 July 2026. Match the employer on your appointment letter to the issuing authority. A provincial notification can set a different relief amount or effective date.'],
 ['Why is my actual salary higher?','House rent, medical allowance, disparity relief and department payments vary. Add the taxable amounts actually authorised on your slip. Do not enter the same conveyance amount in both the selector and other pay.'],
 ['What happens at the maximum?','The last stage is the published ceiling. No extra stage is projected. If a pay fixation order grants personal pay beyond the scale, keep it separate and check which allowances it affects.']
 ],
 gratuity:[
 ['Does six months count as another year?','The Punjab text says in excess of six months. Exactly six months adds nothing. If the service certificate records six months and additional eligible days, choose Yes for the extra days.'],
 ['Is gratuity always based on basic salary?','Order 12 uses wages. For a fixed-rated worker the relevant period is the last month of service. Ask for a written list of the admissible components before substituting the basic salary alone.'],
 ['Do I get twenty days if I have a provident fund?','There is no automatic twenty-day option in this Punjab provision. The qualifying fund exception can remove a covered period from statutory gratuity. A separate contractual benefit may still be due.'],
 ['Can I calculate service in another province here?','Only use this result for the stated Punjab case. Obtain the applicable provincial law and employment agreement before estimating a settlement elsewhere. Government commutation is a different calculation.']
 ],
 leave:[
 ['Can I encash all 365 days automatically?','No. The federal ceiling limits an eligible claim. The certified leave balance, the retirement arrangement and the sanction determine how many days you can use. A shorter balance cannot be increased to the ceiling.'],
 ['Is 180 days the current federal retirement limit?','The federal amendments replaced the earlier 180-day language in the specified rules. They do not establish a general right to cash out 180 days during service. Read the provision named in the approval.'],
 ['Does the estimate include every allowance?','For federal LPR, check the pensionable pay and allowances on the last pay certificate. A reimbursement or regular cash payment may appear on a salary slip without forming part of that base.'],
 ['How do I enter a private employer’s policy?','Select Other approved policy. Copy eligible pay, the approved balance and the divisor from the written terms. The federal retirement ceiling and government tax exemption cannot be assumed for private leave.']
 ],
 punjab:[
 ['Which three salary figures do I need?','Use the first of July figures that your accounts office accepts for the three relevant years. Include personal pay as specified in the Punjab clarification. A single final payslip cannot supply the complete history.'],
 ['Can I enter a federal 24-month average?','No. Federal pensionable emoluments and the Punjab July observations are different inputs. Use the federal calculator if your pension falls under the federal order.'],
 ['Why is there no preselected pension percentage?','A pay history establishes an average. It does not establish the sanctioned share. Service, retirement terms and applicable reductions can change the percentage. Use the rate approved for your case.'],
 ['Does the result include annual increases?','The calculation stops at the starting monthly pension after any exchange. Keep later increases, medical allowance and arrears on separate lines when comparing a bank payment to the original award.']
 ],
 wht:[
 ['Does non-ATL status double salary withholding?','The salary calculation uses the salaried bands under section 149. Rule 10 of the Tenth Schedule excludes that deduction from the general increase. The status selector therefore disappears for salary.'],
 ['Why is the rental input annual?','For an individual or association of persons, the section 155 bands use annual gross rent. Enter the relevant annual total once. If you enter only one instalment the result could wrongly fall in the nil band.'],
 ['Can I use the bank rate for a savings certificate?','Only use the deposit option for the bank or financial institution account described in section 151. Government securities, special savings products and sukuk can follow different provisions. Check the product statement.'],
 ['Will I receive all the withholding back?','A deduction does not guarantee a refund. Its treatment depends on the provision and the taxpayer. Retain the certificate and establish whether the amount is adjustable, minimum or final before preparing a return.']
 ]
}
export function guides(scales){
 const grades=Object.entries(scales)
 const examples=[50000,75000,100000,125000,150000,175000,200000,250000,300000,350000,400000,450000,500000]
 const flat=Object.entries(payments).filter(([,row])=>row.length===3)
 return {
 bps:prose(`
#How to find your pay point
Read the grade on your latest pay fixation order. A post advertised as BPS-17 tells you the scale. It does not say how far the person holding the post has moved through it. For that you need the running basic pay on the same scale.
Subtract the minimum from that figure and divide by the increment. Suppose the basic line reads Rs. 70,580 in BPS-17. The gap above Rs. 54,140 is Rs. 16,440. Divide by Rs. 4,110 to get four increments. Enter 4 even if you have worked for the department for longer.
A fractional answer is a reason to check your dates. A June 2026 slip may show a previous scale. A transfer order might show protected pay separately. Do not round the result to a convenient stage. Ask the dealing assistant for the pay fixation statement and compare its effective date to the month you want to estimate.
#Federal starting salaries by grade
Each row assumes stage zero, full standard conveyance, and no extra allowances or deductions. Open a grade for its pay history. The final column is a monthly estimate after salary tax. It will change when you add taxable allowances or turn off conveyance.
${table(['Federal grade','Basic pay','7% relief','Conveyance','Monthly gross','After tax'],grades.map(([g])=>{
 const v=scalePay(g,0,scales)
 return [link('/bps-'+g+'-salary-pakistan.html','BPS-'+g),...[v.basic,v.relief,v.travel,v.gross,v.gross-breakdown(v.gross*12,2027).total/12].map(money)]
}))}
#What changes at the next increment?
Open Basic pay by stage in the result to see every pay point in the selected grade. Compare the marked row with the next line. A normal within-grade move changes basic pay and the running relief. Standard conveyance stays in the same bracket. Payroll decides whether the increment is due on 1 December.
For example, stage four in BPS-17 gives relief of Rs. 4,940.60. Add Rs. 7,500 for monthly gross pay of Rs. 83,020.60. Moving one step raises basic to Rs. 74,690 and relief to Rs. 5,228.30. The difference before tax is Rs. 4,397.70. A promotion or a revision of the entire scale needs a separate calculation.
${table(['Scale','Final stage','Last increment','Maximum basic','Gross at maximum'],grades.map(([g,a])=>['BPS-'+g,a[3],money(a[5]),money(a[6]),money(scalePay(g,a[3],scales).gross)]))}
#Which allowances belong in the estimate?
Start with the basic and relief lines. The 21 July 2026 memorandum sets ad hoc relief at 7% of running basic pay for covered federal staff. The revised basic already reflects the scale revision. Carrying the discontinued 2022 and 2025 relief amounts over from the old slip would count them again.
Check the conveyance entry next. A BPS-15 employee with the ordinary entitlement uses Rs. 4,284. A BPS-16 employee uses Rs. 7,500. The increase between those two amounts is Rs. 3,216, but the new employee does not receive both. Exclude the standard amount if the office supplies transport instead and your pay section confirms it is inadmissible.
Add other taxable earnings from the same month. Suppose house rent and an eligible special allowance add Rs. 12,000 and Rs. 8,500 respectively. Enter Rs. 20,500. A non-taxable reimbursement can be added to your final cash reconciliation separately. Confirm its treatment before leaving it outside taxable gross.
#How to check a government employee’s income tax
At stage zero in BPS-17, annualising the illustrated gross gives Rs. 785,157.60. Only Rs. 185,157.60 exceeds the first threshold. At 1%, annual tax is about Rs. 1,851.58 and the monthly estimate is Rs. 154.30. Subtracting that amount leaves about Rs. 65,275.50 before fund contributions.
Now include the extra Rs. 20,500 every month. Annual gross rises by Rs. 246,000. In this example the whole addition still falls inside the 1% band. Monthly tax rises by Rs. 205. A Rs. 4,000 monthly fund deduction reduces the deposit again, without changing the gross salary used for this estimate.
If your basic changes in December, use five months at the earlier figure and seven at the later figure for a July to June year. Add taxable arrears once. Enter that annual total in the <a href="/">income tax calculator</a> and subtract tax already collected to see what payroll has left to recover.
#Comparing a posting with your present job
Write down the fixed components of each offer first. A higher grade can come with a lower cash allowance after a transfer. Compare the two annual salaries using the same number of paid months. Then compare the monthly deductions and the cost of any transport you now arrange privately.
Keep the revised scale, a promotion and a regular increment separate. Use the <a href="/bps-salary-pakistan-2026.html">BPS salary chart</a> to compare grade ranges, the <a href="/promotion-salary-calculator-pakistan.html">promotion tool</a> to inspect a new fixation and the <a href="/annual-increment-chart-2027-pakistan.html">increment chart</a> to look up one ordinary step.
`),
 payslip:prose(`
#Make a salary slip for one month
Choose the employer format and replace the sample name, designation and office. Use the spelling on the appointment letter. Enter the month in which the salary was earned. A December salary credited on 2 January is still a December slip if that is how the employer records the period.
Start with the actual basic earnings for that period. Copy the allowance lines one by one. Keep a separate note of anything combined under other earnings so the payroll officer can check it. An allowance included in a quoted gross package must be split out before you enter basic salary.
Select automatic tax for a simple twelve-month salary within July 2026 to June 2027. For a shorter job, irregular pay, exempt components or an earlier period, select the payroll amount and enter the actual income tax withheld. The draft then reproduces the deduction you supply.
Add the employee’s provident fund contribution and any other recoveries. Read the preview from top to bottom. Check the pay period, add the four allowance boxes to basic pay, then subtract the three deduction lines. Compare the final figure with the transfer advice before asking anyone to approve the slip.
#Worked salary slip for an accounts assistant
Ayesha has a monthly package of Rs. 100,000. Her employer splits it into basic pay and three allowances. For this example every earnings line is taxable. The employee contributes Rs. 3,000 to her fund and has no loan recovery this month.
${table(['Pay head','Amount','How to check it'],[
 ['Basic earnings','Rs. 75,000','Read the signed salary schedule. Exclude any separate housing component.'],
 ['House rent','Rs. 15,000','Confirm the cash amount allowed for this month of employment.'],
 ['Medical allowance','Rs. 5,000','Separate regular earnings from the repayment of a clinic bill.'],
 ['Conveyance','Rs. 5,000','Check whether transport was paid in cash or arranged by the office.'],
 ['Gross earnings','Rs. 100,000','Add the four amounts above once. This total is before personal deductions.'],
 ['Income tax','Rs. 500','Annual salary is Rs. 1,200,000. The upper Rs. 600,000 attracts 1%.'],
 ['Employee fund','Rs. 3,000','Match the contribution to the employee column on the fund statement.'],
 ['Bank transfer','Rs. 96,500','Subtract Rs. 3,500 from gross. The employer contribution stays outside this calculation.']
])}
#Compare common gross salaries
This table keeps the employee fund fixed at Rs. 3,000 so you can see how the tax line changes. The last column assumes another Rs. 5,000 comes off the slip to repay an advance. The advance changes the bank transfer, while the taxable salary stays the same.
${table(['Monthly gross','Annual taxable pay','Monthly income tax','After tax and fund','With advance recovery'],examples.map(m=>{
 const tax=breakdown(m*12,2027).total/12
 return [m,m*12,tax,m-tax-3000,m-tax-8000].map(money)
}))}
#Which salary slip format should I choose?
For a private company, use the company name that appears on the employment agreement. Record the employee share of the provident fund. If the company also matches that amount, do not deduct the match from take-home pay. You can ask HR for a separate statement showing both sides of the contribution.
For a government office, switch to the government template. It labels the basic pay, GP fund and drawing officer fields. Enter the department and use the designation line to include your BPS grade if needed. Read the running basic from the current month. The minimum of the grade can be much lower after several increments.
For an employee on contract with a public body, ask which payroll record applies. The name of a government department alone cannot establish a fund deduction. If no employee contribution is being recovered, enter zero and leave any employer-paid benefit off the deductions side.
#When the actual tax differs from the estimate
Suppose a worker receives Rs. 150,000 each month. Annual salary of Rs. 1,800,000 gives Rs. 6,000 on the second band and Rs. 66,000 on the next. That is Rs. 72,000 for the year or Rs. 6,000 per month. A taxable award of Rs. 100,000 adds another Rs. 11,000 of annual tax in this case.
If the company recovers the extra tax in one month, the slip could show Rs. 17,000. Enter the award once under other earnings and use manual tax for that slip. The automatic option would treat the large payment as recurring every month. That would give a misleading projection for a one-off award.
For a job change, compare the old salary certificate with the year-to-date figures recorded by the new payroll department. A deduction can include a correction for tax already paid or missed. Use the <a href="/salary-slip-tax-calculator-pakistan.html">salary slip tax checker</a> to reconcile an existing document before creating another copy.
#Partial months and unpaid absence
A new employee starts halfway through a month. HR confirms basic pay of Rs. 40,000 for the days worked and Rs. 8,000 in allowances. The full-month letter quotes twice those figures. Enter Rs. 40,000 and Rs. 8,000. If payroll has already reduced the earnings, entering the unpaid days as a deduction would reduce salary twice.
Some employers instead show the full earnings and a distinct absence recovery. Follow the approved format. Ask payroll which amount was treated as taxable and enter its actual withholding. Keep the attendance record alongside the slip if you need to explain why this month differs from the next one.
#Print a clean PDF
Select Print / Save as PDF beneath the preview. Choose the PDF destination in the browser or operating system. Check the paper size and use portrait orientation. Turn off browser headers and footers if the file shows the page address. Inspect the final page count before saving, especially with long office names.
Use a filename that distinguishes the month and revision without including a CNIC or bank number. Open the saved copy and check that the net amount and sign-off line are visible. A correction should be marked clearly in your records so the old and new amounts are never counted as two payments.
The generator needs no identity number, bank login or account details. Do not type them into the name fields. The page uses the site’s standard analytics and advertising scripts. The calculator itself processes the form locally. If you send a saved file to HR, use an approved channel and confirm the recipient.
#If the deposit still does not match
Check whether payroll paid a travel claim separately or split salary across two transfers. A deposit of Rs. 94,500 alongside a second salary transfer of Rs. 2,000 matches the sample net amount. A separate Rs. 2,000 reimbursement for a business trip would need its own explanation.
Ask for the payroll reference and the date of each transfer. Compare the balance on the loan statement to the recovery line. If the difference persists, send the period, disputed line and expected amount to the accounts team. A signed replacement should come from the employer.
`),
 gratuity:prose(`
#Check coverage before using a wage figure
This calculator covers a specific private employment case under the Punjab Industrial and Commercial Employment (Standing Orders) Ordinance, 1968. Start with the workplace, the nature of the job and the reason for leaving. A permanent appointment or a particular job title alone does not settle the question.
Section 1 generally refers to industrial or commercial establishments employing twenty or more workmen directly or through another person, including on a day in the preceding twelve months. It also covers classes the government specifies. Section 2 defines the terms. Check the actual duties and establishment against those definitions.
There is an important further proviso for industrial establishments. The gratuity clauses do not apply in the first instance where the industrial establishment employed no more than forty-nine persons on any day during the preceding twelve months. A government notification can extend the provisions. Ask for that notification if a smaller industrial unit says the rule applies.
Order 12(6) addresses resignation and termination for reasons other than misconduct. A disputed dismissal needs a finding on the facts. A death in service raises a different payment process under clauses (8) and (9). This worksheet estimates the value of eligible service once coverage has been settled. It cannot decide a labour dispute.
#How to calculate gratuity in Pakistan under the Punjab rule
Start with the amount representing thirty days of admissible wages. For fixed-rated work, use the wages admissible in the last month of service. For piece-rated work, the text refers to the highest pay drawn during the last twelve months. Collect the pay record for that period before choosing a figure.
Use the first box for the basic component and the second for the rest of the qualifying wage. If HR has already given you the complete thirty-day amount, put it in the first box and leave the second at zero. The calculator does not convert a daily rate or decide whether a particular payment is wages.
Count each completed eligible year. Add one unit when the remaining period exceeds six months. Multiply the number of units by thirty days of wages. Under this provision the six-month test also matters for service shorter than a year. Check the certified start and end dates before assuming a full year is the minimum.
#Five, ten and twenty years of service
For Rs. 50,000 basic plus Rs. 10,000 in additional admissible wages, one credited year is worth Rs. 60,000. Five years gives Rs. 300,000. Ten gives Rs. 600,000. Twenty gives Rs. 1,200,000. These gross figures assume the entire period qualifies and the same last wage basis applies to every credited year.
${table(['Thirty days of wages','5 years','10 years','15 years','20 years'],[25000,30000,40000,50000,60000,75000,80000,90000,100000,120000,150000,200000].map(w=>[1,5,10,15,20].map(n=>money(n*w))))}
#Where the extra month makes a difference
A service letter shows eight years and six months. With Rs. 75,000 as the approved wage, the result is Rs. 600,000. If the certified period includes an additional eligible day beyond the six months, the ninth unit takes the amount to Rs. 675,000. That one date can matter more than a small error in monthly pay.
${table(['Certified eligible period','Units','Gross at Rs. 75,000','Reason'],[
 ['Six months exactly',0,'Rs. 0','The period has reached six months but has not crossed it.'],
 ['Seven months',1,'Rs. 75,000','The remaining service is longer than six months.'],
 ['Two years and five months',2,'Rs. 150,000','Only the two completed years contribute to this estimate.'],
 ['Four years and six months',4,'Rs. 300,000','There is no extra amount for exactly half a year.'],
 ['Four years, six months and one day',5,'Rs. 375,000','The service certificate now shows a period beyond the cutoff.'],
 ['Nine years and eleven months',10,'Rs. 750,000','There is one additional unit regardless of the precise excess.']
])}
#What if there is a provident fund?
Read the first proviso to Order 12(6). Where the worker contributes and the employer contributes at least as much as the worker to the qualifying provident fund, statutory gratuity under this provision is excluded for the applicable fund period. Merely finding a deduction labelled PF on the last slip does not tell you when that arrangement began.
Request the fund rules, contribution history and employer match for each relevant period. Consider a ten-year employment record where payroll confirms four eligible years before a qualifying fund covered the remaining six. At Rs. 60,000 the gratuity calculation uses four years and gives Rs. 240,000. Reconcile the accumulated fund separately.
Another proviso deals with a qualifying approved pension fund through collective bargaining. It specifies contribution conditions for the employer and worker. Ask for the agreement and fund approval. If there are breaks or changes of scheme, use the service period certified by the employer. Rounding each short interval independently can inflate the result.
#Gratuity and income tax
Read Part I, clause 13 of the Second Schedule to the Income Tax Ordinance. Clause 13 describes retirement payments and payments to heirs on death. A right to gratuity on resignation under labour law does not by itself establish a retirement exemption. Identify which exemption applies before calculating the taxable balance. Treatment depends on the employment and approval route. A fund described as approved in an email should have documentary support from the relevant authority.
Sub-clause (ii) covers amounts receivable from a gratuity fund approved by the Commissioner under Part III of the Sixth Schedule. Sub-clause (iii) addresses another route for a scheme applicable to all employees and approved by the Board for that purpose. Its specified limit is Rs. 300,000. These are distinct provisions.
For an employee falling under the residual sub-clause (iv), the exemption is the smaller of half the amount and Rs. 75,000, subject to its exclusions. Check receipt in Pakistan, residence, director status and any earlier gratuity. Do not stack these limits or automatically use the highest one.
${table(['Gross under clause 13(iv)','Half the payment','Possible exemption','Balance before tax calculation'],[60000,100000,140000,150000,180000,300000,600000,1200000].map(a=>[a,a/2,Math.min(a/2,75000),a-Math.min(a/2,75000)].map(money)))}
For example, a residual payment of Rs. 300,000 leaves Rs. 225,000 after the possible Rs. 75,000 exemption. That balance is not the amount of tax due. Payroll must consider the employee’s full tax position. The calculator deliberately stops at gross gratuity.
#Reconcile the final settlement
Ask for separate lines for gratuity, unpaid salary, leave, notice pay, the provident fund and recoveries. If the employer quotes one combined figure, an otherwise correct gratuity can look too high. Match the last wage certificate and service dates first. Compare deductions with the written settlement and keep copies of fund statements.
If an employment agreement promises a more generous calculation, ask HR to show how it interacts with the statutory entitlement. Do not add both results without a written basis. For the leave component use the <a href="/leave-encashment-calculator-pakistan.html">leave encashment calculator</a> with the employer’s own divisor and sanctioned days.
`),
 leave:prose(`
#Start with your sanctioned leave
LPR means leave preparatory to retirement. A leave account records days. An encashment order identifies the days for which payment is authorised. The two figures may differ if leave was taken, the record changed or the applicable ceiling is lower than the available balance.
For a federal retirement case, obtain a certified leave account from the office maintaining the service book. Ask for the balance as of the relevant retirement date. Compare the opening credit, additions, leave already debited and any correction entries. Check whether the balance is already expressed in the units required by the sanction.
Suppose a record starts with 280 days. Another 32 days are credited and 42 are used. The closing balance is 270 days. If the competent authority approves payment for 240 days, enter 240. Ask how the remaining 30 days were treated. Do not enter the opening balance or assume the whole closing figure is payable.
#Which federal retirement rule applies?
The Finance Division notification dated 29 August 2012 amended rule 17 and rule 18-A of the Revised Leave Rules, 1980. The specified references to one hundred and eighty days changed to three hundred and sixty-five. The notification dated 18 February 2013 also amended rule 19 and addressed the pay basis.
Check whether your case concerns an option to work instead of taking leave, refused leave or a different retirement arrangement. Keep the written option and acceptance together. Ask the administration section to identify the applicable rule and the period actually served. A calculation made before approval is only a planning figure.
The federal option caps entry at 365 approved days. If your record shows 430, ask the office for the admissible amount. The calculator flags an excess instead of silently changing the entry. Do not select a different policy simply to get around the warning.
#Leave encashment formula for government employees
Add eligible monthly basic pay and the other approved monthly components. Divide by the payroll divisor to estimate one day. Multiply the unrounded daily amount by the approved days. Thirty days is an editable illustration here. Confirm the conversion method on the calculation sheet issued for your claim.
The federal notification refers to pay and allowances reckonable towards pension as shown in the last pay certificate. Start with that certificate. A final bank deposit may be smaller because of loan repayments or larger because of expense reimbursements. Neither change establishes the correct monthly base.
For example, basic pay is Rs. 84,000 and the office accepts Rs. 6,000 of additional pensionable pay. The monthly basis is Rs. 90,000. Divide by 30 to obtain Rs. 3,000. At 90 approved days the estimated value is Rs. 270,000. Leaving out the extra Rs. 6,000 would reduce that estimate by Rs. 18,000.
#Compare different approved balances
Each column below uses a 30-day example divisor. The final row spans more than twelve such units because 365 divided by 30 is slightly more than twelve. Rounding the number of months down before multiplying loses the value of five days.
${table(['Approved days','Rs. 45,000 pay','Rs. 60,000 pay','Rs. 90,000 pay','Rs. 120,000 pay'],[1,5,7,10,15,21,30,45,60,75,90,120,150,180,210,240,270,300,330,360,365].map(d=>[d,...[45000,60000,90000,120000].map(m=>money(m*d/30))]))}
#Check rounding on the sanction
At Rs. 80,000 a month, division by 30 produces a repeating daily amount. Multiplying the exact fraction by 120 gives Rs. 320,000. Rounding the daily amount to Rs. 2,667 first would give Rs. 320,040. The tool rounds for display after multiplying. Ask the office at what stage it rounds if the difference is small.
For a larger difference, work backwards. Divide the approved gross amount by the approved days. Multiply the result by the divisor used on the sheet. If Rs. 360,000 was sanctioned for 120 days on a 30-day basis, the implied monthly pay is Rs. 90,000. Compare that amount with the certificate.
#Before and after a pay correction
A corrected pay fixation can change the amount without changing the leave record. Suppose the department revises eligible monthly pay from Rs. 72,000 to Rs. 75,000. With a 30-day conversion, the difference is Rs. 100 for each approved day. A sanction covering 180 days changes by Rs. 18,000.
${table(['Approved period','At original pay','At revised pay','Potential difference'],[15,30,45,60,90,120,150,180,240,300,365].map(d=>[d+' days',money(2400*d),money(2500*d),money(100*d)]))}
Ask for a revised certificate and an amended sanction before treating the difference as receivable. If an earlier payment has already cleared, compare only the additional amount with the new credit. Adding the entire revised figure to the original payment would count most of the leave twice.
#Tax on leave encashment in Pakistan
Clause 19 of Part I of the Second Schedule to the Income Tax Ordinance covers encashment of leave preparatory to retirement of a member of the Armed Forces of Pakistan or an employee of the Federal Government or a Provincial Government. Keep the sanction showing the nature of the payment.
The description matters. A regular salary instalment, a private employer’s unused leave payout or an in-service cash settlement does not qualify merely because a payroll line contains the word leave. Request the provision applied to each part of the settlement and the amount included on the annual salary certificate.
#Private and provincial payroll
For another employer, choose the other policy option only after checking its own written conversion terms. A company might authorise 18 working days at Rs. 78,000 monthly pay with a divisor of 26. Under that hypothetical contract the daily rate would be Rs. 3,000 and the amount Rs. 54,000. A divisor of 30 would instead produce Rs. 46,800.
A provincial employee should obtain the province’s own service rules, amendments and effective dates. A federal ceiling does not establish provincial entitlement. If a rule uses a fixed daily amount, a different pay date or multiple rates across the period, ask for the official worksheet before using this monthly model.
#Prepare a payment query
List the retirement date, sanction number, approved days, eligible monthly components, divisor and the gross amount paid. Mark the first line where your calculation differs. Attach only the pages necessary for the accounts office to reproduce that line. Keep a dated copy of the correction request.
Use the <a href="/pension-calculator-pakistan.html">pension calculator</a> for recurring retirement income. Keep this leave payment separate from commutation and any gratuity. A one-time credit can cover several months of living costs without increasing the amount that will arrive next month.
`),
 wht:prose(`
#Choose the section before calculating WHT
A payment of Rs. 100,000 can be monthly salary, a consultant’s invoice, gross bank profit or commission on a sale. Each transaction has a different legal basis. Look for the withholding section on the advice issued by the payer. Read the contract and identify who received the money before selecting a row.
This calculator uses selected domestic cases from the FBR card updated to 30 June 2026. It assumes the payer has a duty to deduct, any relevant threshold has been met and the supplied amount is the correct base. It does not determine whether a particular person is a prescribed withholding agent.
Check the recipient’s <a href="/blog/filer-check-pakistan.html">Active Taxpayers List status</a> for the relevant transaction. Keep a dated record with the payment advice. An NTN certificate proves registration, while the rate can depend on the list. If a reduced rate certificate applies, follow its wording, period and remaining authorised amount.
#Withholding tax rates in Pakistan for 2026-27
For each flat-rate case, multiply the taxable payment by the percentage in the appropriate column. The last two columns show the deduction on Rs. 100,000. The section number identifies where to begin checking the classification.
${table(['Section and payment','ATL','Non-ATL','Tax on ATL','Tax off ATL'],flat.map(([, [name,a,b]])=>[name,a+'%',b+'%',money(1000*a),money(1000*b)]))}
#Salary and rent use different periods
For a regular salary under section 149, enter one month of taxable earnings. The calculator multiplies that figure by twelve, applies the FY 2026-27 marginal rates and divides the annual result by twelve. A salary of Rs. 200,000 gives Rs. 2,400,000 annually. Tax is Rs. 116,000 plus 20% of Rs. 200,000, or Rs. 13,000 per month.
If you joined midyear or got a bonus, use the <a href="/">salary tax calculator</a> for an annual projection. Payroll can adjust the remaining deductions for amounts already collected. Adding a one-time bonus to one recurring gross salary here would count it twelve times.
For rent paid to an individual or association of persons under section 155, use annual gross rent. The first Rs. 300,000 falls in the nil band. The next Rs. 300,000 attracts 5%. From Rs. 600,000 through Rs. 2 million, start with Rs. 15,000 and add 10% of the excess over Rs. 600,000. Above Rs. 2 million the base is Rs. 155,000 plus 25% of the excess.
The general increase in rule 1 of the Tenth Schedule raises the relevant deduction by 100% for a person outside the list. The exclusion previously covering section 155 was omitted in 2021. For company rent, choose the separate flat-rate entry and use the amount of that payment.
${table(['Monthly rent for 12 months','Annual input','Annual ATL tax','Annual non-ATL tax','Monthly ATL equivalent'],[20000,25000,30000,40000,50000,60000,75000,90000,100000,125000,150000,175000,200000,250000,300000].map(m=>{
 const tax=withholding('rent',m*12,true)
 return [m,12*m,tax,tax*2,tax/12].map(money)
}))}
#Goods, services and contracts under section 153
For ordinary supplies distinguish companies from other sellers. A company supplying Rs. 400,000 of ordinary qualifying goods on the ATL has a deduction of Rs. 20,000 at 5%. For an ordinary non-company supplier at 5.5%, the same payment yields Rs. 22,000. Special commodities and toll manufacturing require their own entries on the official card.
Services need a more detailed check. The card distinguishes specified IT services from independent professional work, including certain developers working independently. A software description on an invoice alone cannot resolve that distinction. Confirm the statutory definition and the nature of the engagement. Exports can fall under a separate regime.
The residual service option applies only after ruling out the named classes. For example, payments to electronic and print media for advertising have a specific entry. An advertising agent’s commission is a different payment again. Confirm who is billing whom and whether the amount represents media spend or remuneration for arranging it.
A contract for execution of work may qualify for section 153(1)(c). Do not route every signed agreement there. A sale of goods also involves a contract in ordinary language. The calculator separates company contracts and the other ordinary category. Sportspersons have a separate rate outside these options.
#Dividend, bank profit and commission examples
An ordinary distribution of Rs. 80,000 under the selected section 150 row gives Rs. 12,000 on the list and Rs. 24,000 outside it. Mutual funds, certain power producers and companies in special tax positions can have different rates. Read the dividend warrant before selecting ordinary dividend.
For a bank deposit, enter only the gross profit credited. A customer has Rs. 2 million on deposit and earns Rs. 30,000 in the period. The section 151 standard bank row gives Rs. 6,000 for an active taxpayer. Applying 20% to the account balance would incorrectly treat principal as income.
For general brokerage under section 233, enter the commission earned by the intermediary. On a Rs. 1 million sale with Rs. 50,000 qualifying commission, the ordinary ATL deduction is Rs. 6,000. Advertising agents and certain life insurance agents have separate treatment. The total proceeds of the sale are outside this example.
#Check what should reach the recipient
This second comparison holds the eligible gross payment at Rs. 250,000. Use the difference column to isolate the impact of status before checking any sales tax, retention or repayment. These are illustrations for qualifying transactions only.
${table(['Payment category','ATL net','Non-ATL net','Difference in cash'],flat.map(([, [name,a,b]])=>[name,money(2500*(100-a)),money(2500*(100-b)),money(2500*(b-a))]))}
#Reconcile a payment certificate
Start with the gross amount recognised by the payer. Subtract the income tax on the certificate. Compare the result with the payment advice and then the bank credit. Any unexplained difference should be checked against sales tax withheld, retention money, prior advances or a credit note. Keep those items separate from income tax.
Ask for a corrected certificate if the recipient identifier, tax year or section differs from the transaction. Save the invoice, evidence of status, deduction date and payment reference together. The <a href="/blog/withholding-tax-pakistan.html">withholding tax guide</a> explains how to trace deductions when preparing a return.
`),
 punjab:prose(`
#Check that the Punjab calculation applies
This worksheet is for a Punjab civil servant whose pension office applies the defined benefit rules described in the Finance Department clarification dated 30 May 2025. The letter answers questions about the amendments of 2 December 2024. Check the date of entitlement on the order and ask whether any later instruction changes your case.
The office processing a file may receive it months after the employee retires. That does not move the retirement date into a different set of rules. Question iii of the clarification addresses the date of entitlement. Retain the retirement notification together with any voluntary retirement approval and service verification.
A contributor to a defined contribution scheme needs a fund statement and the rules of that scheme. This calculator does not estimate investment returns or withdrawals from a pension account. Federal civil servants can use the <a href="/federal-government-pension-calculator-pakistan.html">federal pension worksheet</a> for the separate averaging method.
#How the three July observations work
Questions vi and vii address the average. Obtain the basic pay on the first day of July in each of the three applicable years. Include the personal pay specified by the clarification. Add the three amounts and divide by three. Each observation carries the same weight, regardless of the number of months between the last July and retirement.
The official example concerns a retirement on or after 2 December 2024 and before 1 July 2025. It uses 1 July 2022, 1 July 2023 and 1 July 2024. For another retirement date, have the accounts branch identify the three effective dates. This matters especially if the retirement or a revision takes effect on 1 July itself.
Suppose the first date shows basic pay of Rs. 58,000 and personal pay of Rs. 2,000. Enter Rs. 60,000. On the second date the corresponding amounts are Rs. 64,000 and Rs. 2,000. Enter Rs. 66,000. On the final date the figures are Rs. 70,000 and Rs. 2,000. Enter Rs. 72,000.
The sum is Rs. 198,000. Dividing by three gives Rs. 66,000. Using the last figure alone would overstate this average by Rs. 6,000. Taking a monthly average of every bank credit would also include deductions, arrears and allowances outside the July calculation.
#What belongs in the pay history?
${table(['Record','Treatment in this worksheet','What to request'],[
 ['Running basic pay','Enter the amount in force on the relevant first of July.','A dated pay fixation entry covering that day.'],
 ['Personal pay','Include it once with the applicable basic amount.','A separate order if the salary register combines the two figures.'],
 ['Notional increment','Leave it outside the three observations.','Confirmation that the certificate excludes any projected increment.'],
 ['Special pay','Exclude this component under question vii.','An itemised pay record if the total includes a special payment.'],
 ['Qualification pay','Do not add a qualification amount to the July basic.','A component breakdown for each affected year.'],
 ['Technical pay','Keep a technical pay entry separate from eligible basic.','The payroll code and the amount attached to that code.'],
 ['Senior post allowance','Exclude the allowance from the pension average.','A comparison with the basic line after taking the post.'],
 ['Arrears','Use the corrected underlying basic for the date if authorised.','The effective date on the revision order and revised register.'],
 ['Loan recovery','Ignore a personal repayment when copying the pay amount.','A loan statement if you also need to reconcile net salary.']
])}
#Why the calculator asks for the approved percentage
The pay average is only one part of the award. Qualifying service and the type of retirement affect the pension calculation. Ask for the percentage applicable to your verified service, including any approved adjustment that must be reflected in the starting amount. Enter that number in percentage points.
If the order gives a monthly gross award and an average but no percentage, divide the gross award by the average and multiply by 100 to check the implied rate. Keep the full precision available. This is a way to reproduce an existing order. It cannot establish an entitlement independently.
For example, suppose an order records Rs. 39,600 gross against the illustrative Rs. 66,000 average. The ratio is 0.6. Entering 60 reproduces that particular award. This arithmetic example establishes no standard service rate. If the sanctioned amount also includes a separate increase, remove that addition before working out the ratio.
#Compare three pay histories
The table shows how the same final basic can produce different averages. Each row is a sample pay history in rupees. The last column measures how much the final observation differs from the three-date average. It does not represent an unpaid balance.
${table(['Oldest July','Middle July','Latest July','Average pay','Final less average'],[[45000,45000,45000],[45000,48000,51000],[48000,48000,60000],[48000,54000,60000],[54000,54000,60000],[54000,63000,72000],[60000,66000,72000],[66000,72000,72000],[60000,75000,90000],[72000,78000,90000],[81000,84000,90000],[90000,100500,120000],[105000,111000,120000],[120000,135000,150000],[144000,150000,150000]].map(([a,b,c])=>[a,b,c,(a+b+c)/3,c-(a+b+c)/3].map(money)))}
A late promotion only changes an observation if the revised pay applies on the actual date used. An increase paid in October with retrospective effect from July may require the July figure to be corrected. An October promotion effective only from October cannot simply replace the earlier July entry.
#Checking a correction
Imagine the middle record was copied as Rs. 63,000 instead of Rs. 66,000. Correcting that single observation increases the average by Rs. 1,000. In the example award above, the monthly gross difference would be Rs. 600. A correction of Rs. 3,000 to every observation would instead lift the average by the full Rs. 3,000.
${table(['Change to one observation','Change to three-date average','If all three changed equally'],[300,600,900,1500,2400,3000,4500,6000,9000,12000,15000].map(d=>[money(d),money(d/3),money(d)]))}
#Commutation and the first payment
Start with zero exchanged to inspect gross pension. If an exchange has been sanctioned, enter the percentage and factor from the applicable Punjab documents. The worksheet subtracts the exchanged monthly portion and multiplies that portion by twelve and the supplied annual factor to estimate a lump sum. It does not look up age or approve an exchange limit.
For a check using amounts alone, a gross monthly award of Rs. 39,600 with Rs. 7,920 exchanged leaves Rs. 31,680 before later additions. The annual amount exchanged is Rs. 95,040. Multiply it only by the factor authorised for the case. A figure from an older federal table could produce a different lump sum.
Compare recurring pension with a normal full month. The first credit might include several earlier months, a medical allowance or a one-time adjustment. Put the date and amount of each payment on a separate line. Keep commutation and any <a href="/leave-encashment-calculator-pakistan.html">leave encashment</a> outside the monthly total.
#Questions to take to the pension office
Ask for a copy of the calculation sheet showing the relevant three dates, the service admitted, the starting rate and any early retirement reduction. Confirm whether that reduction has already been applied before entering the percentage. A second reduction would understate the monthly payment.
If the accounts office and service book differ, identify the precise observation in dispute. Attach the fixation order effective on that date and ask for the revised average in writing. Keep the original award until the corrected pension payment order is issued. For a survivor’s claim obtain a separate family pension decision.
`)
 }
}
