import {money,estimate,breakdown} from '../js/estimates.mjs'
import {prose,table} from './opportunities.mjs'

// Separate case studies for existing single-purpose calculators.
const rows=(heads,n,fn)=>table(heads,Array.from({length:n},(_,i)=>fn(i+1).map(x=>typeof x==='number'?money(x):x)))
const tax=n=>breakdown(n,'business').total
const annual=a=>breakdown(a*12,2027).total
const cash=a=>estimate('cash',{amount:a,status:'nonAtl'}).value
export function reference(p,scales){
 switch(p.tool){
 case 'cash':return prose(`
#How much should be available before using the ATM?
Decide how much cash you actually need. The bank may debit the advance tax in addition to that amount. If you require Rs. 80,000 and the ordinary non-ATL condition applies, the deduction is Rs. 640. Leave Rs. 80,640 available before considering ATM fees or other pending instructions.
Section 231AB applies the daily test to aggregate cash withdrawals. The FBR withholding card for Tax Year 2027 lists the 0.8% rate for the applicable person outside the Active Taxpayers List. Check the status used by the bank on the actual date of withdrawal.
${rows(['Cash requested','ATL tax','Non-ATL tax','Debit outside ATL','Balance from Rs. 500,000'],36,i=>{
 const a=i*10000,t=cash(a)
 return [a,0,t,a+t,500000-a-t]
})}
#What if the first transaction was below the threshold?
A customer collects Rs. 25,000 in the morning. The later withdrawal can push the total above the threshold even though neither transaction independently exceeds Rs. 50,000. Reconstruct the full day before deciding a tax entry is wrong.
${rows(['Morning cash','Later cash','Daily total','Full day tax','Total debit'],24,i=>{
 const a=i*2500,t=cash(25000+a)
 return [25000,a,25000+a,t,25000+a+t]
})}
#Read the statement in posting order
Mark every cash debit for the date and identify any reversal. Add the amounts actually withdrawn. A declined transaction and its reversal can appear separately in the transaction history. Ask the bank to check its record if a failed ATM attempt affects the aggregate.
Keep ATM charges, transfer fees and advance tax in separate columns. A merchant purchase and a bank transfer are different from withdrawing notes at the counter. Ask for the specific transaction code if a description is unclear. Do not apply the cash rate to every debit on the statement.
#How a small shortfall affects a planned cash payment
The following list starts with the funds available and works back to the largest whole rupee cash amount under this model. It is an account balance check, not an ATM dispensing limit. Machines may dispense only certain denominations and the bank can apply a separate daily limit.
${rows(['Available amount','Whole rupees of cash','Advance tax','Amount left'],24,i=>{
 const b=50000+5000*i,a=Math.floor(b/1.008),t=cash(a)
 return [b,a,t,b-a-t]
})}
#Requesting a correction
If the bank recorded a different filing status, get a dated <a href="/blog/filer-check-pakistan.html">ATL result</a>. Keep the relevant tax certificate and a record of the debit. Ask whether the certificate reflects a correction already posted. A second deduction on the same day may be the balance of the full day’s charge.
A bank statement tells you what was debited. The certificate identifies the tax deducted and the period. Retain both with the return for the relevant year. Read the <a href="/blog/cash-withdrawal-tax-guide-pakistan.html">cash withdrawal guide</a> for a worked two-payment example.`)
 case 'business':return prose(`
#From gross receipts to taxable business income
Start with an annual revenue total supported by invoices and your accounts. A bank credit may already be reduced by withholding. If a customer paid Rs. 95,000 after withholding Rs. 5,000 from a Rs. 100,000 sale, recording only the credit understates revenue. Keep the certificate separate.
Enter allowable expenses once. The adjustments box is for a separate deduction already established by your tax computation. An expense cannot appear in both boxes. The tool treats any negative result as zero for the current estimate. It does not compute loss carryforwards or determine whether a payment is deductible.
#Annual profit and the individual business bands
This table assumes an individual with ordinary taxable business income alone. It does not calculate a company return, minimum turnover tax or any special industry regime. The statutory rates are applied in slices. The effective percentage is the total tax divided by profit.
${rows(['Taxable profit','Annual income tax','Monthly reserve','Profit after tax','Effective rate'],36,i=>{
 const n=i*250000,t=tax(n)
 return [n,t,t/12,n-t,(100*t/n).toFixed(2)+'%']
})}
#Different costs on the same turnover
A trader sells Rs. 4 million of goods during the year. The business buys stock, pays rent and incurs delivery charges. The following cases show how the calculation changes as total admitted costs vary. Use the cost of sales figure from the accounts. Purchases left in closing stock need separate treatment.
${rows(['Turnover','Admitted costs','Taxable profit','Tax','Net after tax'],28,i=>{
 const c=i*125000,n=4000000-c,t=tax(n)
 return [4000000,c,n,t,n-t]
})}
A cost of Rs. 1 million leaves Rs. 3 million in this example. The first Rs. 600,000 falls in the nil band. The next Rs. 600,000 contributes Rs. 90,000. The following Rs. 400,000 contributes Rs. 80,000. The last Rs. 1.4 million adds Rs. 420,000. The total is Rs. 590,000.
#Revenue above the ordinary surcharge boundary
When the relevant taxable amount exceeds Rs. 10 million, this estimate applies the 10% surcharge to the calculated tax. A turnover above that threshold does not by itself establish the taxable amount. Check the net figure first.
${rows(['Annual profit','Tax before surcharge','Surcharge in estimate','Combined tax','Monthly equivalent'],18,i=>{
 const a=9000000+i*125000,t=tax(a),base=a>10000000?t/1.1:t
 return [a,base,t-base,t,t/12]
})}
#Compare the estimate with tax already paid
List advance payments and withholding certificates by date. Establish which amounts are creditable. A deduction recorded under a different regime may need separate treatment. The result here estimates tax before such adjustments. Subtracting a customer deduction as an expense and again as a credit would reduce the same amount twice.
For a mixed salary and business case, review the relative sources and applicable schedule with a tax adviser. Do not independently apply two nil bands. The <a href="/withholding-tax-calculator-pakistan.html">withholding calculator</a> can help explain the payment advice for a particular invoice.`)
 case 'freelancer':return prose(`
#Choose the income stream before entering receipts
Work for local clients and money sent from abroad can require different records. Start with a list of invoices showing the client, service, currency, amount earned, date settled and amount received. Match each entry with a payment advice before using an annual total.
Local business mode assumes ordinary income of an individual after allowed costs. Export mode is a receipt calculation. It asks for the percentage applicable to your payment. Confirm that percentage with the bank and check the legal conditions first. A client outside Pakistan alone does not establish a particular tax treatment.
#Local monthly billings and annual profit
These illustrations assume stable billing for twelve months and Rs. 20,000 monthly allowable costs. The annual expense is Rs. 240,000. Actual internet, software and equipment costs need evidence and may have a different deductible amount. The monthly reserve spreads the calculated tax evenly.
${rows(['Monthly billings','Annual receipts','Annual profit','Income tax','Monthly reserve','Monthly profit after tax'],30,i=>{
 const m=30000+i*15000,n=(m-20000)*12,t=tax(n)
 return [m,m*12,n,t,t/12,(n-t)/12]
})}
#Match a foreign invoice with a rupee credit
Suppose you invoice USD 1,000. A platform retains USD 50 and the payment advice shows USD 950 converted. With an illustrative exchange rate of Rs. 280, the converted transfer is Rs. 266,000. Keep the platform fee receipt. A separate deduction by the receiving bank must be identified from the advice.
The next table illustrates a 5% platform fee at that same example exchange rate. These are commercial fees, not statutory deductions. The last column is before bank charges and withholding. If a platform quotes a fixed fee, replace the percentage calculation with the actual statement.
${rows(['Invoice in USD','Fee in USD','Converted invoice','Converted fee','Transfer before bank charges'],25,i=>[String(i*100),String(i*5),28000*i,1400*i,26600*i])}
#How to read the bank percentage
Divide the tax amount by the eligible receipt shown by the bank and multiply by one hundred. Compare the resulting percentage with the certificate. The examples below use hypothetical percentages to illustrate the arithmetic. They do not assign a rate to an exporter or establish final liability.
${rows(['Receipt','At 0.25%','At 0.5%','At 1%','At 2%'],24,i=>{
 const a=25000*i
 return [a,a*.0025,a*.005,a*.01,a*.02]
})}
If the implied percentage differs, check whether the bank used another rupee value for conversion. A separate intermediary charge can make the difference between invoice and cash larger than the tax. Do not treat that entire difference as withholding.
#Prepare an annual reconciliation
Use separate totals for local invoices, qualifying export receipts and work paid through an employer. Keep the service agreement, client invoice and bank documentation together. A payment gateway report can be useful for matching transactions but may not state the tax section or the currency conversion used by the bank.
When comparing offers, check that a quoted contractor amount covers unpaid leave, equipment and any benefit you would fund privately. Use the <a href="/business-tax-calculator-pakistan.html">business calculator</a> for ordinary local profit. For a domestic payment deduction, compare the particular service classification with the <a href="/withholding-tax-calculator-pakistan.html">FBR rate card examples</a>.`)
 case 'gst':return prose(`
#Choose whether the quote includes sales tax
Read the price line and the words beside it. An exclusive quote of Rs. 10,000 at the example rate of 18% gives tax of Rs. 1,800 and an invoice of Rs. 11,800. An inclusive quote of Rs. 10,000 already contains the tax. Its base is approximately Rs. 8,474.58.
For an exclusive price multiply the base by the rate and add the result. For an inclusive price divide the total by one plus the decimal rate. The tax is the difference between the total and that base. Applying 18% directly to an inclusive price takes a percentage of the tax as well.
#Price list before tax
The following examples compare different assumed rates for the same exclusive amount. A column illustrates the effect of a percentage, not the legal classification of a product. Confirm the rate on the invoice date and the authority governing the supply. Provincial services may use a different regime.
${rows(['Base price','Total at 5%','Total at 10%','Tax at 18%','Total at 18%'],35,i=>{
 const a=i*1000
 return [a,1.05*a,1.1*a,.18*a,1.18*a]
})}
#Recover the base price from a receipt
A retailer quotes a final amount for a product. To compare it with an exclusive wholesale offer, remove the included tax first. In this example the retailer uses 18%. The last column shows the excess that would result from treating 18% of the final price as the tax amount.
${rows(['Receipt total','Actual base','Included tax','18% of final total','Overstatement'],28,i=>{
 const a=i*750,b=a/1.18
 return [a,b,a-b,a*.18,b-a*.82]
})}
#Check quantities and rounding
A supplier lists twelve items with the same unit price. Multiply unit price by quantity before calculating tax on the line total. Compare with the sum of individually rounded amounts if the invoice software works per item. A one-paisa difference per unit can become material on a large order.
${rows(['Quantity','Unit before tax','Line subtotal','Line tax at 18%','Invoice total'],20,i=>{
 const a=i*349.95
 return [String(i),349.95,a,a*.18,a*1.18]
})}
For a mixed basket separate the lines by applicable rate. A supply charged at zero and an exempt supply may have the same cash tax result but different reporting consequences. A calculator cannot determine entitlement to input tax. Keep the supplier details, invoice number and date for verification.
#Discounts, returns and corrections
Suppose a supplier reduces a taxable base of Rs. 20,000 by an accepted Rs. 2,000 before tax. The revised base is Rs. 18,000 and the illustrative 18% tax is Rs. 3,240. The resulting bill is Rs. 21,240. If the discount was offered on the final inclusive price instead, read the tax breakdown on the corrected invoice.
If goods are later returned, reconcile the credit note against the original line and rate. Do not treat an unrelated income tax withholding on the payment advice as a reduction in the taxable selling price. The <a href="/blog/sales-tax-pakistan-guide.html">sales tax guide</a> explains how to organise the supporting records.`)
 case 'property':return prose(`
#Build a purchase budget from the transaction papers
Start with the consideration shown in the agreement. Confirm the value used for each levy on the payment documents. The calculator uses one value for both withholding and other charges. Where two authorities use different values, calculate those amounts separately and combine the rupee totals.
The rate field accepts the rate established for your transaction. Confirm buyer or seller status, the effective date, the applicable section and any reduced rate document. The following percentages are sensitivity examples only. They are not a table of legal rates for any particular property or filing status.
#What a change in percentage costs
A single percentage point on Rs. 10 million is Rs. 100,000. Half a point is Rs. 50,000. Use the table to check the size of an estimate before agreeing to a payment. A broker may quote the percentage on the full property amount while another quotation uses only an ownership share.
${rows(['Property amount','0.25% charge','0.5% charge','1% charge','2% charge','3% charge'],32,i=>{
 const a=i*1000000
 return [a,a/400,a/200,a/100,a/50,a*.03]
})}
#Buyer and seller cash flows
A buyer adds withholding and charges to the agreed price. A seller subtracts amounts recovered from the sale proceeds. The following cases assume a combined hypothetical deduction of 2% for each side to illustrate direction. The actual two sides can have different rates and different bases.
${rows(['Agreement price','Assumed 2%','Buyer needs','Seller receives','Gap between totals'],24,i=>{
 const a=i*750000
 return [a,.02*a,a*1.02,a*.98,.04*a]
})}
Suppose you are buying for Rs. 8 million and already paid Rs. 800,000 as an advance. Under the example assumption the full cost is Rs. 8,160,000. After crediting the earlier payment, the remaining amount is Rs. 7,360,000. The advance reduces the cash left to arrange, without changing the stated purchase consideration.
#Check a deposit already paid
The next comparison assumes a deposit equal to 10% of the agreement and additional costs of 1.5% on that same amount. Do not enter the deposit as a fee. It forms part of the consideration already paid to the seller.
${rows(['Price','Deposit','Unpaid price','Assumed charges','Balance needed'],17,i=>{
 const a=i*1500000
 return [a,.1*a,.9*a,.015*a,.915*a]
})}
#When one percentage is insufficient
If the stamp calculation uses a different accepted value or the registry charges a fixed fee, keep those items on separate lines. A fixed Rs. 25,000 fee is still Rs. 25,000 when the price changes. Converting it into a percentage and reusing that percentage on another property can produce a misleading comparison.
For a sale, obtain a statement of any loan payoff and commission due. Neither is automatically included in the result. The amount after withholding also does not establish the capital gain. Acquisition cost, the acquisition date and the applicable disposal provisions require a separate review.
Use the <a href="/blog/capital-gains-tax-pakistan.html">capital gains guide</a> for disposal records. If you plan to rent the property, calculate rent deductions using the <a href="/rental-income-tax-calculator-pakistan.html">section 155 calculator</a>. Keep monthly rental income outside the one-time acquisition budget.`)
 case 'vehicle':return prose(`
#Confirm the car is registered in Islamabad
Look for the issuing authority on the registration card. The ordinary car table in Finance Act 2026 is specific to Islamabad Capital Territory. For a Punjab vehicle check the <a href="/punjab-token-tax-calculator-pakistan.html">Punjab token calculator</a>. Registration, transfer and separate federal advance taxes can appear on the same demand as the base motor vehicle charge.
The ICT schedule provides a lifetime amount of Rs. 20,000 for the category up to 1,000 cc. For a vehicle above that point, use the invoice value and the rate group that includes its documented engine size. The calculation assumes the ordinary motor vehicle category under Table 2. Check the document classification for cabs and commercial transport.
#Annual and monthly cost for 1,001 to 2,000 cc
Use 0.25% of the invoice value for the annual base. Dividing the invoice by four hundred gives the same amount. The second cost column converts that annual payment into a monthly reserve. The two-year and three-year figures are planning illustrations assuming the same rate continues.
${rows(['Invoice','One year','Monthly reserve','Two years','Three years'],33,i=>{
 const a=1250000+i*250000,t=a*.0025
 return [a,t,t/12,t*2,t*3]
})}
A 1,300 cc vehicle and a 1,500 cc vehicle with equal invoice values have the same annual percentage. A difference in their challans may reflect an earlier amount due or a different invoice. Ask the registration office for the basis it used before concluding the engine size explains the difference.
#Annual and monthly cost above 2,000 cc
Multiply by 0.0035 for the higher group. On an invoice of Rs. 7.5 million the annual charge is Rs. 26,250. Reserving Rs. 2,187.50 each month covers that amount over twelve months. The actual payment deadline is set by the authority.
${rows(['Invoice','Annual at 0.35%','Monthly reserve','Six months saved','Three-year budget'],33,i=>{
 const a=3000000+i*500000,t=a*.0035
 return [a,t,t/12,t/2,t*3]
})}
#Check the value behind an annual demand
If the bill provides a single annual base amount without the invoice value, divide the base by the relevant decimal rate. This yields the implied invoice. The check will fail if the amount includes another period, a penalty or a registration charge.
${rows(['Base charge alone','Implied invoice at 0.25%','Implied invoice at 0.35%'],15,i=>[1750*i,700000*i,500000*i])}
For a used purchase, compare the invoice accepted by the authority with the payment receipt supplied by the seller. The resale price cannot replace the original basis simply because it is more recent. Check the registration number, period paid through and any outstanding balance.
#Collect the right evidence
Keep a dated copy of the demand, the paid receipt and the registration details. If the engine has been replaced, verify which capacity appears in the official record. A vehicle close to 2,000 cc may move into a different group after a documented modification.
Read the <a href="/blog/vehicle-token-tax-guide-pakistan.html">ICT annual and lifetime guide</a> for a side-by-side comparison. Where the recorded charge differs from the estimate, ask for the base tax separately before comparing filing status or any additional recovery.`)
// More sector-specific examples
 case 'promotion':{
  const grades=Object.entries(scales).slice(0,-1)
  const comparisons=stage=>table(['From grade','Current basic','Next grade','First higher stage','New basic','Change'],grades.map(([g,a])=>{
   const basic=a[4]+stage*a[5],next=+g+1,d=scales[next]
   const target=Math.max(0,Math.floor((basic-d[4])/d[5])+1)
   if(target>d[3])return ['BPS-'+g,money(basic),'BPS-'+next,'Check order','Above ceiling','—']
   const value=d[4]+target*d[5]
   return ['BPS-'+g,money(basic),'BPS-'+next,target,money(value),money(value-basic)]
  }))
  return prose(`
#Use the pay fixation order
Read the effective date, previous grade, current running basic and destination scale. The comparison uses federal BPS 2026 pay points. It shows the first stage strictly above your current basic or the stage you supply from the order. It cannot establish the increment, protection or option sanctioned by the competent authority.
At BPS-16 stage ten, basic is Rs. 60,920. The BPS-17 minimum is Rs. 54,140. One increment takes it to Rs. 58,250, still below the old amount. Two increments reach Rs. 62,360. The first higher stage is therefore two and the difference in this simple comparison is Rs. 1,440.
#Promotion from the minimum
The first set starts everyone at the minimum of the old grade. Compare the destination minimum with this amount before adding any increment. Some employees enter the new grade at a different point because of previous service or a specific order.
${comparisons(0)}
#After five increments in the previous grade
An employee with five steps already earned may be above the minimum of the next scale. Counting five increments in both grades does not necessarily give the first higher point. Compare rupee amounts instead of assuming the old stage number transfers.
${comparisons(5)}
#After ten increments
All grades in this example have at least ten ordinary steps. The destination grade can have fewer available increments than the old grade. Where no ordinary point exceeds the current basic, ask for the fixation statement instead of extending the scale beyond its ceiling.
${comparisons(10)}
#Compare the minimum with an approved stage
For a move into BPS-17 the following table starts with the same old basic of Rs. 60,920. Each row shows the result if the written order specifies a particular new stage. A lower result is a prompt to verify the entry and check for protection.
${rows(['Approved BPS-17 stage','New basic','Change in basic','Change in 7% relief','Combined effect'],20,i=>{
 const n=54140+4110*i,d=n-60920
 return [String(i),n,d,.07*d,1.07*d]
})}
#Check the first revised payment
Separate the basic difference, relief change and revised allowances from any arrears. A transfer linked to promotion can remove a field allowance and introduce another payment. The first deposit may contain several earlier months of differences. Compare one normal full month before deciding how much income is available for regular spending.
If the effective date falls in the middle of a month, obtain the payroll calculation for that partial period. The tool compares full monthly basics only. Check the next increment date on the fixation statement and keep the promotion and joining dates separately.
Use the <a href="/bps-salary-calculator-pakistan.html">BPS salary calculator</a> to include conveyance and other pay. For the year of the move, use the annual <a href="/">income tax calculator</a> with actual earnings in both grades. Assigning the higher salary to all twelve months can overstate the expected deduction.`)
 }
 case 'restoration':return prose(`
#Read the date on the pension order
Identify when the commuted reduction actually began. The date a letter was printed, the date a bank credited the lump sum and the effective date can all differ. Use the effective starting date and the restoration period stated by the authority.
This calculator adds whole calendar months. When the destination month has fewer days it uses the final day of that month. A start on 31 January 2024 plus one month gives 29 February 2024. The same operation in 2025 gives 28 February. Confirm the payment cycle separately with your disbursing office.
#Convert an authorised period to months
Multiply whole years by twelve and add the remaining months. Ten years and six months gives 126 months. A commutation table factor is a decimal number of years purchased. Do not paste its digits as a calendar period. Ask which period was officially assigned to your case.
${table(['Period in years','Whole months','With three more months','With six more','With nine more'],Array.from({length:20},(_,i)=>[i+1,...[0,3,6,9].map(m=>(12*(i+1)+m)+' months')] ))}
#End of month examples
Each row starts on 31 January 2025 and adds the period directly to that date. The calculation does not repeatedly move forward a month from the previous result. Repeated addition would shift every later date after the first short month.
${table(['Months added','Calendar result','If the start was 31 March 2025'],Array.from({length:24},(_,i)=>[i+1,...['2025-01-31','2025-03-31'].map(start=>estimate('restoration',{start,months:i+1,current:0,amount:0}).value)]))}
#Check the recurring amount
Obtain the monthly amount approved for restoration. A lump sum paid at retirement is different from the monthly reduction it represented. Add only the recurring amount listed on the revised order. The examples below start at three different existing pension payments. Any separate increases or medical allowances are assumed to remain unchanged.
${rows(['Restoration','Existing Rs. 30,000','Existing Rs. 50,000','Existing Rs. 80,000','Extra over twelve months'],30,i=>[i*1000,30000+i*1000,50000+i*1000,80000+i*1000,12000*i])}
#Separate a delayed payment from normal pension
If a restoration of Rs. 8,000 was due for two earlier full months and the office credits both together with the current amount, the first additional payment can total Rs. 24,000. Of that sum Rs. 16,000 represents the older months. The continuing monthly addition is Rs. 8,000.
${rows(['Approved per month','Two months overdue','Three months overdue','Four months overdue','Six months overdue'],18,i=>[i*750,i*1500,i*2250,i*3000,i*4500])}
Compare each month due with the payment record. A partial starting month or a previous correction can reduce the arrears. The table assumes complete unpaid months only. It does not determine whether increases on an earlier portion are admissible.
#If the credited amount is different
Keep the original payment order, commutation record, revised authority and bank entries. Ask the accounts office for the exact period used, the date of restoration and the split between the current pension and accumulated amounts. If the original award was revised, use its latest authorised figures.
For an earlier lump sum, check the <a href="/pension-commutation-calculator-pakistan.html">commutation calculation</a>. For a separate increase following a budget announcement use the <a href="/pension-increase-2026-pakistan.html">baseline pension guide</a>. These events can happen in the same year and still require separate records.`)
 case 'family':return prose(`
#Use the sanctioned family pension
Read the award letter before selecting a recipient. Confirm the effective date, the basis approved for the family award, the percentage used by the authority and the individual allocation. Selecting spouse, child or another relative records the case you are checking. The selection does not grant eligibility.
If the letter already shows a total family award, enter that amount with 100% as the calculation basis and then the beneficiary’s documented share. This is a way to pass an existing total through the form without reducing it again. It does not establish a legal pension rate.
For example, an order states that the total monthly amount available for allocation is Rs. 60,000. A beneficiary allocated one half receives Rs. 30,000. A second beneficiary with the other half would bring the combined total back to Rs. 60,000. Use the actual allocation from the order in every case.
#Check a division of an existing award
The fractions below are arithmetic illustrations of how an already approved amount could be allocated. No column assigns a legal fraction to any relationship. For thirds, retain the unrounded amount until the final distribution.
${rows(['Total monthly award','One half','One third','One quarter','One fifth'],30,i=>[3000*i,1500*i,1000*i,750*i,600*i])}
#Identify the basis of a percentage
A percentage can apply to the original pension basis or to the family amount after a first calculation. Ask the issuing office which figure the percentage multiplies. If the order states only the final amount, use that amount and avoid guessing how it was derived.
The next comparison holds the approved family award at Rs. 50,000. Each percentage in the first column is a possible allocation input for checking arithmetic. The unallocated column helps reconcile the total against any further named shares.
${rows(['Example allocation','Monthly amount','Remaining for others','Three payments','Annual amount'],20,i=>[i*5+'%',2500*i,50000-2500*i,7500*i,30000*i])}
#First credit and earlier months
The first payment may include amounts due before the sanction reached the bank. Compare the entitlement date and the first full month separately. A beneficiary approved for Rs. 18,000 a month who receives Rs. 54,000 once might be seeing three full monthly instalments together.
${rows(['Beneficiary monthly amount','Two full months','Three full months','Four full months','Six full months'],24,i=>[2000*i,4000*i,6000*i,8000*i,12000*i])}
#When a beneficiary changes
Do not reassign another person’s share solely because a bank credit stops. Ask for a revised sanction stating the new payee, date and amount. Check whether the award is under federal or provincial rules and whether a new date of entitlement changes which instructions apply.
The federal clarification dated 22 January 2025 discusses application of the September 2024 decision to ordinary family pensions. Keep the original entitlement date available. A provincial pension can be subject to a different order. The Punjab Finance Department’s clarification addresses its own effective dates and family cases.
#Organise a query without sharing private documents
Prepare a short list of the monthly basis, family amount, personal share and dates actually paid. Compare the total of all known shares to the sanctioned amount. A difference of a few paisa can result from rounding a recurring fraction. A missing entire month is a different issue.
Keep identity documents and bank details for the pension authority. This form requires amounts and percentages only. For the federal baseline increase, check the <a href="/pension-increase-2026-pakistan.html">July 2026 examples</a> against the family pension record. A separate commutation or restoration query should begin with the applicable original award.`)
 case 'pension':if(p.slug.startsWith('armed'))return prose(`
#Begin with the service pension record
Choose the service option and copy the pensionable amount shown on the award. The pensionable basis can differ from the final cash salary. A balance credited in the last month of duty can include reimbursements, arrears or recoveries that do not belong in a pension comparison.
Use the approved percentage recorded for your service case. The form has no rank lookup and cannot infer entitlement from years served alone. Retirement category, service record and the authority named on the order matter. Ask the pension office for a component breakdown before using an amount that combines separate benefits.
If the order already states gross pension, enter that amount as the basis with 100% for a direct reconciliation. That setting simply preserves the amount entered. Do not apply a second service percentage to the gross figure.
#Check monthly cash after an exchange
The table starts from a sanctioned gross monthly pension, before any separate later increases. It subtracts fixed amounts to illustrate what remains. These columns do not establish a permitted percentage or recommend an exchange. Compare the monthly reduction on your own statement.
${rows(['Sanctioned gross','Less Rs. 5,000','Less Rs. 10,000','Less Rs. 15,000','Less Rs. 20,000'],32,i=>{
 const g=30000+i*5000
 return [g,g-5000,g-10000,g-15000,g-20000]
})}
#Read the lump sum calculation
Multiply the monthly reduction by twelve. The resulting annual amount is multiplied by the authorised factor. If the service record shows a reduction of Rs. 12,000, the annual amount is Rs. 144,000. The correct factor must come from the applicable table or award. A different pension scheme can use a different instruction.
${rows(['Amount given up monthly','Annual amount','Monthly retained from Rs. 80,000','Annual retained from Rs. 80,000'],24,i=>[1250*i,15000*i,80000-1250*i,960000-15000*i])}
Retain the original factor to its full precision. If a statement shows the amount exchanged and the approved lump sum, divide the lump sum by twelve times the monthly amount exchanged. Compare the result with the printed factor. An error in the age reference can change the final amount even when gross pension matches.
#Federal increase from July 2026
The Finance Division order dated 29 July 2026 includes retired Armed Forces personnel and Civil Armed Forces personnel in the 7% baseline increase. The baseline must be established under the applicable instructions. Medical payments, separate arrears and the entire amount credited to the bank cannot automatically be treated as the baseline.
${rows(['Confirmed baseline','Monthly increase','Three months of increase','Six months','Full year'],25,i=>{
 const a=25000+5000*i
 return [a,a*.07,a*.21,a*.42,a*.84]
})}
The last columns illustrate the value of the increase over complete eligible periods. They do not establish the number of months due. A retirement after July can have a shorter period. Check the effective date before adding arrears to a claim.
#Keep one-time benefits separate
A service gratuity recorded on the award is a separate amount. Enter it only if it was sanctioned. The field lets you display that payment alongside the commutation record. It does not increase the monthly pension. Record any leave payment independently from these two figures.
If the first bank credit is unusually large, request separate references for the original pension, arrears, commutation and other benefits. Compare a later complete ordinary month to the expected monthly amount. It is easier to find an error when the one-time credits have been identified first.
#Check the next event on the order
For an authorised reduction with an end date, use the <a href="/pension-restoration-calculator-pakistan.html">restoration date tool</a> with the period stated by your authority. A family pension requires its own sanction and should be checked using the <a href="/family-pension-calculator-pakistan.html">family allocation worksheet</a>. Keep service numbers and identity details off the form.`)
 return ''
 case 'zakat':return prose(`
#Choose a single date for every asset
Write down the date used for your assessment and collect balances for that same point in time. A bank statement from the start of a month and cash counted at its end can include the same transfer twice. Reconcile money moved between accounts before adding the balances.
The calculator uses a 2.5% illustration on the full eligible net amount once your entered nisab is met. Obtain the applicable threshold, holding period and treatment of debts from a trusted source for your circumstances. No live gold or silver rate is assumed. The examples below are conditional arithmetic rather than a determination of religious obligation.
#Cash, bank deposits and amounts due
Suppose you hold Rs. 40,000 in cash and Rs. 360,000 across two accounts. A customer owes Rs. 50,000 which you have established is collectible and eligible. If eligible debts total Rs. 30,000, the net is Rs. 420,000. Where the conditions and chosen threshold are satisfied, the illustrated amount is Rs. 10,500.
${rows(['Eligible assets','Less Rs. 20,000 debt','Amount if qualified','Less Rs. 50,000 debt','Amount if qualified'],32,i=>{
 const a=100000+50000*i
 return [a,a-20000,(a-20000)/40,a-50000,(a-50000)/40]
})}
#Value metal holdings before entering them
Use the weight of eligible metal and a price quoted for the same purity and unit. If your jeweller quotes a price per gram, convert the weight to grams first. Do not multiply a per gram quote by a quantity recorded in another unit. Separate stones or other non-metal components when establishing the actual eligible weight.
The following table uses hypothetical prices per gram for arithmetic only. Replace these figures with a dated quotation for your actual metal and purity. Enter the resulting rupee total once in the appropriate box.
${rows(['Grams','At Rs. 10,000 per gram','At Rs. 15,000','At Rs. 20,000','At Rs. 25,000'],25,i=>[String(2*i),20000*i,30000*i,40000*i,50000*i])}
If the quote already reflects your item’s purity, reducing the value again for purity would understate the holding. If you have several lots at different purities, value them separately and add only the eligible values. Avoid including the cash proceeds of an item sold before the assessment date alongside the same item.
#Plan how to set money aside
For someone whose conditions are satisfied, dividing the assessed amount across a savings plan can help with cash management. The following comparison simply allocates the calculated total across equal deposits. It does not establish a different due date or substitute for guidance about when a payment must be made.
${rows(['Eligible net above threshold','Total at 2.5%','Two equal amounts','Four equal amounts','Twelve equal amounts'],24,i=>[120000*i,3000*i,1500*i,750*i,250*i])}
#How to check an uncertain balance
Make one calculation with the disputed receivable excluded and another with it included. At Rs. 100,000 the difference in the calculated amount is Rs. 2,500 when both positions already meet the threshold. If including it changes whether you cross the threshold, the effect can be much larger.
Keep a short record of the amount, the reason for uncertainty and the advice you receive. For amounts deducted through a bank, keep the bank certificate separate from your own payment record. Confirm how those deductions should be treated in your circumstances. The <a href="/blog/zakat-guide-pakistan.html">valuation guide</a> gives further examples.`)
 case 'agri':return prose(`
#Start with the province and the assessment year
Agricultural income records can involve the land location, holding type, crop period and an assessment under provincial law. The historical comparison uses the 2019 schedules reproduced in the amendment notes to the Punjab Agricultural Income Tax Act. Those schedules were omitted in 2024. Do not use the result as a challan amount or a basis for filing.
Identify the district and province for each holding. Ask the revenue authority which assessment year applies and whether the relevant records refer to the person, the property or a share of income. Where several family members hold land together, confirm the share actually assessed to each person.
#Build a crop income statement
Record the quantity sold in the same unit used by the buyer, the price per unit and the date. Subtract documented business costs only once when building a planning estimate. Keep your gross receipts and expenses available separately because the assessment may apply its own definitions.
The following examples assume a sale price of Rs. 4,000 per unit and three different production costs per unit. These are hypothetical crop budgets. They are unrelated to government procurement prices or official allowable deductions.
${rows(['Units sold','Gross sale','Net at Rs. 1,500 cost','Net at Rs. 2,000 cost','Net at Rs. 2,500 cost'],30,i=>{
 const q=i*25
 return [String(q),4000*q,2500*q,2000*q,1500*q]
})}
For 250 units the gross proceeds are Rs. 1 million. If recorded costs total Rs. 500,000, the balance is Rs. 500,000. A commission already retained by the buyer should be reconciled to the sale receipt. Starting from a net bank transfer and subtracting the same commission again reduces the estimate twice.
#Convert acres into a planning budget
The next table holds the yield and sale price assumptions constant. Revenue is Rs. 120,000 per acre and recorded expenses are Rs. 75,000 per acre. The final column shows how a drop of Rs. 10,000 per acre in proceeds affects the estimated surplus.
${rows(['Acres','Gross receipts','Recorded costs','Surplus','After lower proceeds'],30,i=>[String(i),120000*i,75000*i,45000*i,35000*i])}
Two fields of the same size can have very different income. Irrigation costs, weather and crop choice matter to the accounts. A higher yield does not change the legal acreage. Keep land records separate from the income schedule so that a change in one does not overwrite evidence for the other.
#Check the share of a joint holding
If records confirm that net proceeds are allocated in stated fractions, multiply the total by the owner’s documented fraction. The following fractions illustrate a reconciliation only. They do not establish ownership or determine the provincial assessment.
${rows(['Net proceeds','One half','One third','One quarter','Two thirds'],24,i=>[120000*i,60000*i,40000*i,30000*i,80000*i])}
If the agreement shares gross produce but assigns expenses differently, a fraction of net proceeds may be incorrect. Prepare the sale and expense splits separately. Include the terms of any tenancy or crop sharing agreement with your supporting papers.
#Before comparing the calculator with an official notice
Record the exact method used on the notice and the amount to which the rate applies. Compare acreage, classification, owner details and the time period before comparing the tax amount. A notice covering several periods cannot be reconciled by running one year through an example schedule.
Keep farm receipts separate from a trading business that also buys produce from other growers. Processing, resale and unrelated activities may need different treatment. Ask the relevant authority to confirm how to allocate shared costs. If you cannot verify a rate against the applicable provincial legislation, leave the estimated tax out of your final accounts.`)
 default:return ''
 }
}
