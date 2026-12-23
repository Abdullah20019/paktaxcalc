// Worked checks belong to one page each. Keep them separate from the HTML read
// back by the generator, so a rebuild never appends a second copy.
import {prose} from './opportunities.mjs'
const notes = {
 'salary-after-tax-calculator-pakistan':`#When the offer includes an annual performance payment
Imagine a letter promising Rs. 1,920,000 a year. The breakdown shows Rs. 150,000 each month and a possible Rs. 120,000 at year end. Using Rs. 160,000 as regular monthly pay overstates the cash available for rent and bills in eleven months of the year.
Start with guaranteed pay and a zero bonus. Save that monthly figure for your household budget. Next enter the award once in the bonus field and compare the annual take-home amounts. The difference tells you how much extra cash the award could provide. The month in which payroll collects the additional tax can change your actual deposit. Check the <a href="/blog/private-employee-salary-tax-pakistan.html">private employee salary guide</a> for other items on the offer.`,
 'promotion-salary-calculator-pakistan':`#When the promotion order arrives after payroll closes
Suppose your promotion takes effect in April and the payroll office first enters the new basic pay in June. If the approved basic rises by Rs. 6,000 each month, the unpaid basic difference for April and May is Rs. 12,000. June itself carries the revised monthly amount. Adding all three months to the revised June salary would count one month twice.
Draw three columns for the pay month, basic already drawn and revised basic due. Enter any partial month using the amount sanctioned by accounts. Reconcile changes in allowances and recoveries separately. Check the effective date against the order before accepting the first payslip as your future monthly salary.`,
 'tax-card-2026-27-pakistan':`#Reading a deduction certificate against the card
Take a certificate showing a gross payment of Rs. 80,000 and a deduction of Rs. 4,000. Dividing the deduction by the gross payment gives 5%. This is the observed rate on that transaction. Dividing by the Rs. 76,000 deposited in the bank would give a misleading answer.
Locate the section printed beside the payment and compare the recipient category and payment date with the official card. A percentage alone cannot identify the section. If the certificate combines several transactions, request the payment detail before drawing a conclusion about a single invoice. For interest credited by a bank, see the <a href="/blog/profit-on-debt-tax-guide-pakistan.html">profit on debt guide</a>.`,
 'blog/filer-check-pakistan':`#What if the bank and the ATL show different results?
Write down the transaction date and the date of your status check. A search performed on Friday tells you what the service shows on Friday. It may say little about the record used to process a payment on Monday. Keep the original debit advice and the timestamp of the official response.
Ask the bank which identifier and list date it used. For a business account, confirm whether the payment belongs to the individual or to a separately registered entity. If an adjustment is required, request the updated certificate before including that payment in your return. Use the <a href="/blog/income-tax-refund-pakistan-2026.html">refund guide</a> to check which documents to retain.`,
 'sales-tax-calculator-pakistan':`#How to check a partial return
Consider a tax-inclusive invoice for four identical items at Rs. 1,180 each. At the standard 18% example rate, each contains Rs. 1,000 of goods and Rs. 180 of tax. Returning one item leaves Rs. 3,540 on the invoice, including Rs. 540 of tax.
Check the supplier’s credit note for both the taxable value and the tax reversed. If a discount applied across the order, work from the discounted line value shown by the supplier. Dividing the entire invoice equally among products only works when the products share the same value and tax treatment. Reconcile delivery charges on their own line.`,
 'blog/ntn-registration-guide-pakistan':`#A registration exists but the old phone number is gone
First identify what you can still access. Check whether the email on your earlier FBR correspondence is current and whether you can receive a recovery message. Open IRIS directly and follow its account recovery instructions. A lost SIM does not create a second taxpayer identity.
If recovery fails, note the exact message and ask FBR which profile update route applies to your record. Keep the reference for the request. After access returns, review the contact information and download a fresh copy of your registration before using it for a bank or employer.`,
 'pension-calculator-pakistan':`#Why a first pension credit can be unusually large
A credit of Rs. 135,000 could include two missed months at Rs. 45,000 each along with the current month. Counting the whole deposit as the recurring pension would overstate the next payment by Rs. 90,000. Find the period covered by the credit on the pension statement.
Compare the monthly line with the sanctioned award. Keep any one-time commutation amount in its own column. If the record is a military award, use the <a href="/armed-forces-pension-calculator-pakistan.html">armed forces pension calculator</a> with the approved service figures. A federal civil service example cannot establish the entitlement on a different scheme.`,
 'vehicle-token-tax-calculator-pakistan':`#When the dealer quotes one price for two cars
Two Islamabad cars can have identical asking prices and different token charges. Consider two private cars with 1,500 cc engines. The first has an accepted invoice value of Rs. 3 million and the second Rs. 4 million. At 0.25% the annual charges are Rs. 7,500 and Rs. 10,000, even if both sellers ask for Rs. 3.2 million today.
Check which invoice the registration office holds. Ask the seller for the latest receipt so you can distinguish an unpaid period from the cost of the coming year. The <a href="/blog/vehicle-token-tax-guide-pakistan.html">ICT table and invoice examples</a> show where the engine threshold changes.`,
 'cash-withdrawal-tax-calculator-pakistan':`#Separating a cash withdrawal from an ATM reversal
A failed attempt can create a debit followed by an equal credit. Suppose a statement lists Rs. 30,000 twice, with a reversal for one entry. You received Rs. 30,000. Treating both debits as cash received would put Rs. 60,000 into the calculator and change the threshold result.
Match the reference numbers and keep the ATM slip. If the credit arrived the next day, ask the bank how it handled the original transaction for withholding. Compare any deduction against the bank’s own cash total for that date. A reversal of the principal may appear separately from a correction to the tax.`,
 'salary-slip-tax-calculator-pakistan':`#Matching a split payment to one payslip
A salary slip shows net pay of Rs. 96,500. Your statement shows a transfer of Rs. 76,500 at month end and a second payroll transfer of Rs. 20,000 a week earlier. Together they settle the stated net pay. Subtracting another Rs. 20,000 as a recovery would create an artificial shortfall.
Check the description of each transfer. A travel reimbursement or a separate loan can look like a salary instalment on a short bank statement. Ask payroll for the payment references if the descriptions are unclear. See <a href="/blog/tax-deduction-on-salary-pakistan-2026.html">how salary deductions are recorded</a> before adjusting the tax entry.`,
 'blog/pta-tax-guide-2026':`#Before paying a seller for registration
Ask the seller to show the identifying numbers on the handset itself. A box from an earlier purchase may have followed a replacement phone. Compare each number privately with the official status response. For a dual SIM device, record which result belongs to each slot.
If the seller says a payment is pending, ask for its reference and the date it was made. A bank debit shows that money moved. Only the device record can show whether the correct handset has been cleared. Agree who handles a mismatch before handing over the purchase price.`,
 'business-tax-calculator-pakistan':`#Separating owner transfers from business receipts
A business account receives Rs. 900,000 in customer payments and Rs. 150,000 from its owner to cover an equipment deposit. The bank shows Rs. 1,050,000 of credits. Starting from that total without classifying the deposit would overstate customer collections by Rs. 150,000.
Match customer receipts against the sales ledger and label each owner transfer with supporting records. Look separately for unpaid invoices, advance payments and customer returns. The accounting treatment can change which period includes a sale. Use the reconciled annual amount for the estimate and check the <a href="/blog/income-tax-guide-2026.html">income tax guide</a> for the distinction between income sources.`,
 'property-tax-calculator-pakistan':`#Reading the buyer and seller statements together
Suppose a sale agreement shows Rs. 8 million and the buyer has paid Rs. 500,000 in earnest money. The remaining payment to the seller is Rs. 7.5 million before other adjustments. Entering only that balance as the transaction value would leave out part of the agreed price.
Ask the transfer office for the basis used on each charge. Copy the official valuation, agreed price and amount already paid into separate fields on your worksheet. Identify the party named on each receipt. This keeps a deduction credited to the seller from being counted a second time in the buyer’s budget.`,
 'salary-increase-calculator-pakistan':`#How to compare the first revised slip with a normal month
Find the last payslip before revision and the first one with the new scale. Put recurring basic pay, relief and conveyance side by side. Place any back payment in a separate row with the months it covers. A one-time recovery can also hide a genuine increase.
For example, if the new deposit exceeds the old one by Rs. 18,000 and includes Rs. 12,000 in net arrears, the recurring difference is Rs. 6,000 assuming no other change. Check the next regular payment against that figure. The <a href="/blog/salary-tax-tips.html">salary tax checklist</a> can help explain a change in deductions.`,
 'blog/ntn-certificate-download-by-cnic':`#When the downloaded PDF opens blank
Check the file size in your downloads folder and confirm that the file is a PDF. A saved sign-in page usually opens as a web document. Return to IRIS, sign in again if the session expired and open the completed registration record.
Try the download control in the document viewer. Open the saved copy locally and check the first and last pages before sending it to the requesting institution. Avoid uploading the certificate to an online repair service. It can contain your address and other personal information.`,
 'blog/income-tax-on-allowances-pakistan':`#When the same expense appears twice
An employee receives a fixed travel allowance each month and a separate repayment for a client visit. The payroll description may say travel for both. Compare the monthly employment terms with the approved expense claim and the amount shown on the salary certificate.
If the repayment relates to a specific ticket, keep the ticket and approval together. Ask payroll how it classified each entry. A similar description alone cannot establish that the two payments receive identical tax treatment.`,
 'blog/how-employer-calculates-salary-tax-pakistan':`#Reconstructing the last three deductions
Assume payroll projects Rs. 72,000 of annual tax and the March payslip shows Rs. 51,000 withheld since July. The outstanding Rs. 21,000 would take three equal deductions of Rs. 7,000 in April, May and June if earnings stay unchanged.
If June also includes a bonus, repeat the projection with that payment included. Use the cumulative deduction through March only once. The <a href="/blog/salary-tax-calculator-pakistan-vs-manual-calculation.html">manual comparison</a> shows how to check the projected figure yourself.`,
 'blog/pta-tax-iphone-2026':`#Buying a replacement iPhone under warranty
A replacement handset can have different IMEIs even if the colour, storage and model are identical. Ask for the replacement paperwork linking the old serial number to the new handset. Check the identifiers shown in Settings on the device you will receive.
Keep both the original invoice and replacement document. If the status differs from what the seller promised, ask for clarification through the official channel before relying on an earlier payment receipt.`,
 'freelancer-tax-calculator-pakistan':`#Matching a platform payout to an invoice
A client pays USD 800. The platform retains USD 80 and sends USD 720 to the bank. The invoice, platform statement and remittance advice each show a different stage of the same payment.
Record all three amounts with the conversion date and currency. If you start from the USD 720 receipt, deducting the same USD 80 again understates the money received. Check which amount the applicable tax provision uses before treating a fee as deductible.`,
 'pension-restoration-calculator-pakistan':`#When the bank starts paying after the restoration date
If the order restores Rs. 8,000 monthly from January and the bank first includes it in March, January and February represent Rs. 16,000 in potential arrears for full months. March already includes the current amount.
Check whether a separate adjustment has been credited before raising a claim. Send the pension office a list of the missing months and the references from the corresponding pension statements.`,
 'blog/rental-income-tax-guide-pakistan':`#Reconciling a rent increase with the certificate
A tenant pays Rs. 90,000 monthly for six months and Rs. 110,000 monthly for the other six. Total rent for the year is Rs. 1,200,000. Multiplying the last receipt by twelve would overstate rent by Rs. 120,000.
Compare the lease amendment with the dates on the deduction certificates. If a separate maintenance payment appears in the transfer, identify its contractual basis before classifying it as rent.`,
 'blog/salary-tax-calculator-pakistan-vs-manual-calculation':`#A quick way to find a rounding difference
At Rs. 300,000 monthly the annual salary tax in the current example is Rs. 416,000. A rounded monthly amount of Rs. 34,667 multiplied by twelve gives Rs. 416,004. The extra four rupees appear only because of rounding.
Keep the annual figure intact until the last division. Compare two calculators using annual totals before investigating a difference in the selected slab.`,
 'blog/tax-deduction-on-salary-pakistan-2026':`#A smaller deduction after changing jobs
Suppose the old employer withheld Rs. 32,000 and the new employer projects a full-year bill of Rs. 50,000 after including earlier pay. That leaves Rs. 18,000 to collect. With six pay periods remaining, an even deduction is Rs. 3,000 each month.
Confirm that both the earnings and the prior withholding were entered. Recording just one of those figures can distort the remaining deductions.`,
 'blog/tax-exemptions-pakistan':`#What to keep for an exemption that ends midyear
Mark the first and last eligible pay periods on your salary record. If a payment continued after eligibility ended, split the total into the two periods and ask payroll which amounts it treated as taxable. Retain the written approval and the relevant legal provision together. A description copied from last year’s payslip cannot establish continued eligibility.`,
 'annual-increment-chart-2027-pakistan':`#Checking the final step in BPS-20
At stage 13 the basic is Rs. 227,610. The next Rs. 8,040 increment takes it to the scale maximum of Rs. 235,650. The chart has no ordinary stage 15. If a later payslip shows more, look for a separate personal pay entry, a promotion or a revised fixation order before extending the scale yourself.`,
 'zakat-calculator-pakistan':`#Gold held in several pieces
List the weight and purity of each item before applying a price. If a jeweller quotes a rate for 22 carat gold, use that rate for the matching pieces. A second conversion for purity would discount them twice. Ask for a separate metal weight where stones or a non-gold clasp contribute to the total on the scale.`,
 'bps-20-salary-pakistan':`#Checking an intermediate stage
At stage five the federal basic is Rs. 163,290. Subtracting the starting Rs. 123,090 leaves Rs. 40,200, equal to five increments of Rs. 8,040. When a transfer order carries a different amount, check the effective month on the last pay certificate and whether a separate personal pay line was included in the total.`,
 'bps-21-salary-pakistan':`#Working back from a basic salary of Rs. 190,200
The difference above the BPS-21 starting figure is Rs. 53,520. Dividing by the Rs. 8,920 increment places the employee at stage six. Eight ordinary increments remain before the ceiling. The time needed to reach it depends on actual eligibility for each increment.`,
 'federal-government-pension-calculator-pakistan':`#A pay correction covering four of the final months
An approved revision adds Rs. 3,000 to pensionable pay in four months of the 24-month period. That adds Rs. 12,000 to the total and Rs. 500 to the monthly average. Enter the revised average once. Adding the lump sum again in the month of payment would overstate pensionable earnings.`,
 'blog/private-employee-salary-tax-pakistan':`#An employer contribution inside the offer
A monthly package of Rs. 155,000 may include Rs. 5,000 paid directly into a retirement fund by the employer. Check whether the cash salary is Rs. 150,000 before deducting your own contribution. Ask for the taxable pay schedule separately. The cash split alone cannot determine the tax treatment of the fund.`,
 'blog/tax-on-75000-salary-pakistan':`#Eight paid months at this salary
Starting in November and receiving eight full payments of Rs. 75,000 gives exactly Rs. 600,000 through June. With no other taxable salary, that reaches the zero-rate ceiling. One extra month adds Rs. 75,000 above it, giving Rs. 750 for the year under the current salaried schedule. Include pay earned before November if you changed employers during the year.`,
 'blog/tax-credits-for-salaried-persons-pakistan':`#Separating a credit from tax already collected
Suppose annual tax is Rs. 25,000 before an approved credit of Rs. 2,000. The revised bill is Rs. 23,000. If payroll has collected Rs. 20,000, the balance is Rs. 3,000. Check whether payroll already allowed the credit before applying it in your own worksheet. The tax computation attached to the final payslip should help you trace the adjustment.`,
 'family-pension-calculator-pakistan':`#When two beneficiaries receive separate payments
An approved family award of Rs. 36,000 split equally produces Rs. 18,000 for each recipient. If the letter already lists the individual entitlement, splitting that smaller amount again halves the expected payment. Confirm the date of any change in beneficiaries against the latest sanction. If a payment changed halfway through a month, request the breakdown for that period from the paying office.`,
 'blog/tax-on-1-5-lakh-salary-pakistan':`#An unpaid month at Rs. 150,000
Eleven payments bring the annual salary to Rs. 1,650,000. The tax comes to Rs. 55,500, a reduction of Rs. 16,500 from the full-year example. The unpaid month therefore reduces annual cash after tax by Rs. 133,500 before other deductions. Check whether any allowance continued during leave.`,
 'blog/what-is-taxable-salary-pakistan':`#A benefit that never appears in your bank account
A payroll statement can include an assessed benefit alongside cash earnings. If cash pay is Rs. 120,000 and the employer assigns a taxable value of Rs. 8,000 to a benefit, the monthly tax basis becomes Rs. 128,000. Only the cash component funds your bank deposit.`,
 'blog/salary-tax-on-bonus-pakistan':`#Two awards in the same tax year
Start with Rs. 2,100,000 of regular salary. A first bonus of Rs. 100,000 fills the band ending at Rs. 2,200,000. Another Rs. 100,000 then falls entirely in the 20% band. Together the awards add Rs. 31,000 in tax, leaving Rs. 169,000 before other deductions.`,
 'blog/tax-on-50000-salary-pakistan':`#A small taxable allowance changes the answer
An extra Rs. 2,500 paid each month brings annual taxable salary to Rs. 630,000. Only Rs. 30,000 sits above the first threshold. At 1% that gives Rs. 300 annually, or Rs. 25 per month if divided evenly. Check whether the quoted salary already contains that allowance.`,
 'blog/salary-tax-monthly-vs-annual-pakistan':`#How to read a July reset
Compare the June closing balance with the certificate for the year that just ended. July begins a fresh cumulative figure. Subtracting June’s year-to-date withholding from July’s first entry creates a negative deduction even when both slips are correct. Compare the individual month columns across the boundary instead.`,
 'blog/tax-on-2-lakh-salary-pakistan':`#Why a Rs. 200,000 payment may include a refund of expenses
If the deposit includes Rs. 12,000 repaid for an approved purchase, find the separate salary credit on your slip. Entering the entire deposit as monthly gross could repeat a one-time expense repayment twelve times. Use the employer’s taxable earnings figure for this comparison.`,
 'telenor-load-tax-calculator-pakistan':`#When a retailer splits the recharge
Keep both transaction references for a Rs. 150 payment sent as Rs. 100 and Rs. 50. Compare the sum of the two credit messages with your opening and closing balances. Small rounding differences can arise when each transaction is calculated separately.`,
 'blog/zakat-guide-pakistan':`#Avoid counting money in transit twice
If you move Rs. 50,000 from a current account to a savings account on the valuation date, one statement may update first. Use the transfer reference to identify the same funds on both records and count the amount only once in your cash balance.`,
 'ufone-load-tax-calculator-pakistan':`#A renewal after a recharge
If your Ufone app shows a bundle renewal within seconds of the top-up, add the renewal debit back to the closing balance before measuring the credit received. Check the time on both messages so that yesterday’s subscription does not enter today’s calculation.`,
 'blog/cash-withdrawal-tax-guide-pakistan':`#Checking a cheque paid at the counter
Match the cash payment date on the statement with the teller receipt. A cheque written on Thursday and cashed on Monday belongs with the Monday cash records for this check. Keep the cheque number beside the withdrawal amount to avoid counting a duplicate entry.`,
 'jazz-load-tax-calculator-pakistan':`#Separating JazzCash payments and SIM balance
A JazzCash debit records what left the wallet. Check whether the description says mobile load or package purchase. A package can activate directly without increasing ordinary airtime. Compare the Jazz confirmation with the transaction description before calculating any apparent missing credit.`,
 'blog/salary-tax-tips':`#Save a copy before changing employers
Download the last payslip and year-to-date deduction report while your employee login still works. Compare both with the final settlement when it arrives. Ask for a revised salary certificate if a later bonus changes the taxable amount or the withholding total.`,
 'blog/vehicle-token-tax-guide-pakistan':`#Which table covers a taxi?
Section 2 of the Finance Act places motor cabs in Table 3. Public service vehicles use Table 4 and commercial or loading vehicles use Table 5. Check the registered category before applying any invoice percentage from Table 2, even if the same model is also sold for private use.`,
 'zong-load-tax-calculator-pakistan':`#When promotional data appears alongside airtime
A Zong recharge may show separate entries for base credit and promotional resources. Compare only the rupee balance with the result above. Check the expiry and permitted usage of the extra data before deciding how much additional credit to buy.`,
 'blog/salary-after-tax-pakistan':`#A midmonth advance
When monthly pay after deductions is Rs. 112,000 and payroll already sent Rs. 20,000 on the fifteenth, the remaining transfer is Rs. 92,000. Add the two bank credits together before comparing them with your monthly result. A separate recovery on the slip needs its own reconciliation.`,
 'mobile-load-tax-calculator-pakistan':`#Comparing two SIMs
Record the opening credit separately for each number. A different starting balance can explain why the same top-up activates a bundle on only one SIM. Use the <a href="/ufone-load-tax-calculator-pakistan.html">Ufone balance example</a> to check an automatic renewal that occurs immediately after payment.`,
 'blog/mobile-load-tax-guide-pakistan':`#Which receipt settles a dispute?
Save the retailer reference and the operator message together. A shop receipt can show the requested amount while the operator confirms what reached the number. Match the last digits privately and report a mismatch through the operator’s official support channel. If the recharge triggered an immediate bundle purchase, use the <a href="/ufone-load-tax-calculator-pakistan.html">Ufone renewal example</a> to reconcile the two transactions.`,
 'pension-increase-2026-pakistan':`#Check the month of the adjustment
For a monthly increase of Rs. 3,500, three unpaid full months add up to Rs. 10,500. A later credit may include both those arrears and the current increase. Match each month to the payment advice.`,
 'blog/atl-vs-non-atl-salaried-person-pakistan':`#Two deductions on payday
A salary credit and a later cash withdrawal are distinct transactions. Compare the <a href="/blog/tax-on-salary-pakistan-2026.html">salary tax calculation</a> with your payslip and reconcile any cash-related deduction against the bank statement separately.`,
 'blog/tax-on-salary-pakistan-2026':`#Comparing salary with other income
Check the salary certificate before adding bank returns or rental receipts. The <a href="/blog/income-tax-guide-2026.html">income tax guide</a> explains how different income sources affect the scope of a salary-only estimate.`,
 'agricultural-tax-calculator-pakistan':`#Joint ownership of land
When the land record covers a shared holding, separate the total acreage from your recorded share. Confirm the applicable assessment unit with the provincial revenue office before selecting an area.`,
 'blog/salary-arrears-tax-pakistan':`#Checking the period on an adjustment
An arrears entry for January through March covers three months. Compare each original slip with its revised amount. Flag any month already covered by a previous adjustment.`,
 'blog/tax-on-1-lakh-salary-pakistan':`#Checking the annual certificate
Twelve deductions of Rs. 500 should total Rs. 6,000. If the certificate differs, look first for a taxable bonus or a month of unpaid leave.`,
 'gratuity-calculator-pakistan':`#An interrupted employment record
If you left and later rejoined the same employer, check whether the first spell was settled separately before counting it in the present claim.`,
 'blog/freelancer-tax-guide-pakistan':`#Matching batch payments
Where one platform transfer covers several clients, attach its payout breakdown to the bank advice. Keep the invoice references beside their allocated amounts.`,
 'salary-slip-generator-pakistan':`#Before sharing a PDF
Check the month, employee name and net amount against the payroll record. Open the saved file to confirm that only the intended slip appears.`,
 'blog/government-employee-salary-tax-pakistan':`#When pay changes on transfer
Ask both accounts offices for their closing and opening tax balances to catch any missed withholding carried across departments.`,
 'blog/profit-on-debt-tax-guide-pakistan':`#Multiple deposit accounts
Match each certificate to its account and tax year. A consolidated bank certificate can include the same profit already listed on an individual statement.`,
 'reverse-salary-calculator-pakistan':`#Checking the negotiated amount
Round the proposed gross salary up to the employer’s pay increment and run that amount through the forward calculator to confirm the monthly deposit.`,
 about:`#Using the estimates
Browse the <a href="/calculators.html">calculator directory</a> or read the <a href="/blog/">tax guides</a>. The <a href="/disclaimer.html">disclaimer</a> explains the limits of each estimate. See the <a href="/terms-conditions.html">terms of use</a> before sharing material and the <a href="/privacy-policy.html">privacy policy</a> for how calculator inputs are handled.`,
 contact:`#Before sharing personal information
Use fictional amounts to demonstrate an issue. Review the <a href="/privacy-policy.html">privacy policy</a> before sending a message. For questions about reusing a page or relying on an estimate, see the <a href="/terms-conditions.html">terms of use</a> and <a href="/disclaimer.html">financial disclaimer</a>.`,
 disclaimer:`#Checking an estimate
Find the relevant tool in the <a href="/calculators.html">calculator directory</a> and compare its assumptions with the examples in the <a href="/blog/">guides</a>. If you spot an error, <a href="/contact.html">send a correction</a> with a link to the applicable official rule.`
}
export function reviewNotes(file){
 const text=notes[file.slice(0,-5)]
 return text?prose(text):''
}
