import {link,table,prose,card,atl,dirbs} from './opportunities.mjs'
import {phoneOrder} from './pay-guides.mjs'

const iris='https://iris.fbr.gov.pk/'
const filing='https://www.fbr.gov.pk/categ/file-income-tax-return/51147/80860/'
const register='https://www.fbr.gov.pk/categ/register-income-tax/51147/30846/71150'
const customs='https://www.weboc.gov.pk/Shared/MobileDeviceDutyInformation.aspx'
const archive='https://download1.fbr.gov.pk/Docs/2022121151057381Rateofdutyonmobile.pdf'
const zakatAct='https://www.punjablaws.gov.pk/lawspdf/2696.pdf'
const zakatDept='https://zakat.punjab.gov.pk/'
const provincialTax='https://www.punjablaws.gov.pk/lawspdf/2506.pdf'
const gst='https://download1.fbr.gov.pk/Docs/20267171373418951SalesTaxAct1990updatedupto30.06.2026.pdf'
const hub='/blog/fbr-portal-guide-pakistan.html'
export const retired='fbr-iris-login-guide-2026.html'
const date='28 December 2026'
const metadata={
 'index':['Tax Calculator Pakistan 2026-27 | Salary Tax Calculator',null,
 'Calculate monthly income tax and take-home pay in Pakistan with FY 2026-27 FBR salary slabs. Compare tax years and see why Rs. 100,000 costs Rs. 500 per month.'],
 'fbr-portal-guide-pakistan':['FBR IRIS 2.0 Login 2026 | Registration, Password & Return','FBR IRIS 2.0 login and income tax returns',
 'Sign in to FBR IRIS 2.0, reset a lost password, register as a taxpayer and file your income tax return. Check your wealth statement and submission status.'],
 'verify-ntn-number-pakistan':['NTN Verification by CNIC | Online FBR Check 2026','NTN verification by CNIC',
 'Use online NTN verification by CNIC in FBR IRIS to check a registered name. Learn when to use the separate income tax ATL search or send an SMS to 9966.'],
 'ntn-certificate-download-by-cnic':['Download NTN Certificate by CNIC 2026 | FBR IRIS PDF','How to download your NTN certificate by CNIC',
 'Download your NTN certificate by CNIC from FBR IRIS. Find your completed registration, save the PDF, check the details and retrieve a lost copy in Pakistan.'],
 'ntn-registration-guide-pakistan':['NTN Registration Online 2026 | FBR IRIS Documents & Steps','Register for an NTN in Pakistan through IRIS'],
 'filer-check-pakistan':['Filer Status Check by CNIC 2026 | FBR ATL Online & SMS','FBR filer check by CNIC and SMS'],
 'pta-tax-calculator-pakistan':['PTA Tax Calculator Pakistan 2026 | DIRBS, CNIC & Passport','PTA tax calculator for Pakistan',
 'Check your phone’s duty through FBR, then use the PTA tax calculator to total your cost in rupees. Compare CNIC and passport routes and verify both IMEIs.'],
 'zakat-calculator-pakistan':['Zakat Calculator Pakistan 2026-27 | Gold & Silver Nisab','Zakat calculator and nisab for 2026-27',
 'Calculate zakat on gold, silver, savings and business assets in Pakistan. Check the 2026 bank nisab, value your metals and enter eligible debts using one date.'],
 'zakat-guide-pakistan':['Zakat Nisab 2026-27 Pakistan | Gold, Savings & Bank Rules','Zakat nisab in Pakistan for 2026-27',
 'Check Pakistan’s 2026 bank zakat threshold, gold and silver nisab rules, and how to value savings and business stock. Check bank deductions against zakat.'],
 'vehicle-token-tax-calculator-pakistan':['Islamabad Vehicle Token Tax Calculator 2026-27 | ICT'],
 'cash-withdrawal-tax-calculator-pakistan':['Cash Withdrawal Tax Calculator Pakistan 2026-27 | Rs. 50,000'],
 'salary-slip-generator-pakistan':['Online Salary Slip Generator Pakistan 2026-27 | PDF'],
 'federal-government-pension-calculator-pakistan':['Federal Pension Calculator Pakistan 2026 | Civil Service'],
 'family-pension-calculator-pakistan':['Family Pension Calculator Pakistan 2026 | Award Shares'],
 'pension-restoration-calculator-pakistan':['Pension Restoration Calculator Pakistan 2026 | Dates'],
 'promotion-salary-calculator-pakistan':['Promotion Salary Calculator Pakistan 2026 | BPS Fixation'],
 'sales-tax-calculator-pakistan':['GST Calculator Pakistan 2026-27 | Add or Remove Sales Tax'],
 'business-tax-calculator-pakistan':['Business Income Tax Calculator Pakistan 2026-27','Income tax on business profits in Pakistan'],
 'property-tax-calculator-pakistan':['Property Tax Calculator Pakistan 2026-27 | Buyer & Seller','Property tax calculator for buyers and sellers',
 'Estimate property transfer costs in Lahore, Karachi and Islamabad. Check federal buyer or seller withholding separately from local fees and annual property tax.'],
 'freelancer-tax-calculator-pakistan':['Freelancer Tax Calculator Pakistan 2026-27 | Local & Export'],
 'armed-forces-pension-calculator-pakistan':['Army Pension Calculator Pakistan 2026 | Armed Forces'],
 'agricultural-tax-calculator-pakistan':['Agricultural Income Tax Calculator | Punjab 2019 Schedule']
}
export function position(p){
 const entry=metadata[p.slug]
 if(entry&&p.url!=='/blog/'){
   const [title,heading,desc]=entry
   p.title=title
   if(heading)p.heading=heading
   if(desc)p.desc=desc
 }
 if(p.url==='/'){
   p.intro='This online tax calculator shows Rs. 500 monthly tax on Rs. 100,000 of salary. Enter your pay to see what you keep.'
   p.faq=[['How do I enter a midyear raise in the salary tax calculator?','Choose annual pay and enter total taxable salary for the year. Add the months at your old salary and the months at the new salary. Enter a taxable bonus only once.'],
   ['Is Tax Calculator Pakistan an official FBR tax calculator?','No. PakTaxCalc is independent. The salary estimate uses FBR’s published rates. Sign in to IRIS to file your return and check your official record.'],
   ['Which tax year should I select in the Pakistan tax calculator?','Use FY 2026-27 for pay from July 2026 to June 2027. For income earned from July 2025 to June 2026, select FY 2025-26.'],...p.faq.filter(([q])=>!/How do I calculate income tax on salary/.test(q))]
 }
 if(p.slug==='fbr-portal-guide-pakistan'){
   p.intro='Open iris.fbr.gov.pk to sign in. If you already have an NTN, check whether you need new login credentials or a password reset before starting another registration.'
   p.faq=[
    ['What is the official FBR IRIS login address?','Use https://iris.fbr.gov.pk/ for IRIS 2.0. Check the hostname before entering your registration number, password or verification code.'],
    ['Can I check ATL status without an IRIS password?','Yes. Use public verification for the income tax Active Taxpayer List. Individuals can also send ATL, one space and the 13-digit CNIC without dashes to 9966.'],
    ['How do I know my IRIS return was filed?','Look for both the return and the applicable wealth statement in Completed Task for the same tax year. A saved draft or a bank payment alone does not confirm submission.'],
    ['What if I lost access to the SIM linked to IRIS?','Use the official account recovery options. If you cannot receive the required codes, ask FBR about updating the registration details before trying another reset.']]
 }
 if(p.slug==='ntn-certificate-download-by-cnic')p.intro='Sign in to IRIS with your CNIC and password. Open your completed registration, check the name and choose Print, then Save as PDF. A public CNIC search cannot download your private certificate.'
 if(p.slug==='verify-ntn-number-pakistan')p.intro='For online NTN verification, open the taxpayer profile inquiry in IRIS. Select CNIC, enter your 13 digits and compare the registered name. Check ATL separately for filing status.'
 if(p.tool==='pta'){
   p.intro='Get the duty for your IMEI from FBR. Enter that assessment and your purchase price to see the total in rupees.'
   p.faq.push(['Can I check iPhone PTA tax from the model name alone?','No. Check the actual handset through WeBOC and confirm the amount on the payment request for your own registration category.'],
    ['Does dialing *8484# check whether a phone is approved?','FBR describes *8484# as a registration menu for international travellers using a local SIM. For device status use the official IMEI verification service.'])
 }
 if(p.tool==='zakat'){
  p.intro='Enter eligible assets, liabilities and the nisab for your valuation date. The 2026 bank threshold published by Punjab is Rs. 503,529.'
  p.faq.push(['Is the bank nisab for 2026 also the value of my gold today?','No. The published threshold belongs to a particular deduction year. Use the weight, purity and dated price of your own gold to value your holdings.'],
   ['Should I enter my full monthly salary for zakat?','Include eligible savings still held on your valuation date. Avoid adding wages already counted in your bank balance.'])
 }
 if(p.tool==='agri')p.heading='Agricultural income tax under Punjab’s 2019 schedules'
 if(p.tool==='agri')p.intro='Historical Punjab calculation only. The 2024 amendment removed the schedules used here. Use the applicable provincial assessment for current tax.'
}

export function checkedSources(p,existing){
 const dated=(...items)=>'Checked '+date+' · '+items.join(' · ')
 if(p.slug==='fbr-portal-guide-pakistan')return dated(link(iris,'IRIS 2.0'),link(filing+'71159','Password recovery'),link(filing+'71160','Return and wealth statement'),link(register,'Registration requirements'))
 if(/^(ntn-|verify-ntn|filer-check)/.test(p.slug))return dated(link(iris+'#verifications','IRIS verification'),link(atl,'ATL and SMS instructions'),link(register,'FBR registration'))
 if(/zakat/.test(p.slug))return dated(link(zakatDept+'faq#z4','Punjab Zakat Department, 2026 nisab'),link(zakatAct,'Punjab Zakat and Ushr Act 2018, sections 2–4 and schedules'),link(zakatDept+'zakat-calculator','Provincial calculation worksheet'))
 if(/pta-|imei/.test(p.slug))return dated(link(dirbs,'FBR DIRBS guidance'),link(phoneOrder,'Customs General Order 01 of 2024'),link(customs,'WeBOC device duty'),link(archive,'Historical 2021–22 phone rates'))
 if(p.tool==='load'||p.slug.includes('mobile-load'))return dated(link(card,'FBR section 236'),link(provincialTax,'Punjab Sales Tax on Services Act, telecommunications'))
 if(p.tool==='gst'||p.slug.includes('sales-tax'))return dated(link(gst,'Sales Tax Act 1990, section 3'),link(iris,'FBR IRIS'))
 if(p.tool==='agri')return dated(link('https://www.punjablaws.gov.pk/lawspdf/398.pdf','Punjab Agricultural Income Tax Act 1997, section 3 and amendment notes'))
 if(p.cat==='Pensions'||p.cat==='Government pay'||p.tool==='vehicle'||p.slug.includes('vehicle-token'))return existing.includes('December 2026')?existing:dated(existing)
 if(p.tool||p.cat==='Salary'||p.slug.includes('salary')||p.slug.includes('tax-on-'))return existing.includes('December 2026')?existing:dated(link(card,'FBR tax year 2027 rate card'),existing)
 return existing
}


export const salaryStart=prose(`
#Salary Tax Calculator Pakistan 2026-27
Start with monthly taxable pay before deductions. For twelve equal payments of Rs. 150,000, annual taxable pay is Rs. 1,800,000. Subtract Rs. 1,200,000, apply 11% to the remaining Rs. 600,000 and add the Rs. 6,000 base tax. That gives Rs. 72,000 a year, or Rs. 6,000 per month.
`)
export const salaryHelp=prose(`
#How to check an FBR tax calculator result
Check the tax year on any FBR salary tax calculator before comparing results. Use the same annual taxable pay on both screens. On the <a href="${card}">FBR withholding card</a>, find section 149 and read the row containing your annual salary. The base amount already covers the lower bands. Only the excess takes the last rate.
At Rs. 300,000 a month, annual pay reaches Rs. 3.6 million. The first Rs. 3.2 million accounts for Rs. 316,000 of tax. Add Rs. 100,000 on the final Rs. 400,000. Dividing Rs. 416,000 by twelve gives Rs. 34,666.67. The table displays Rs. 34,667. Use the annual amount when you compare the result with your employer’s certificate.
For an earlier payslip, select FY 2025-26 in the calculator. The <a href="/blog/fbr-salary-tax-slabs-2025-26.html">2025-26 and 2026-27 income tax slabs</a> show where the rates changed. The <a href="https://download1.fbr.gov.pk/Docs/2026724177725705IncomeTaxOrdinanace2001.pdf">Income Tax Ordinance, section 4AB</a> excludes qualifying salaried taxpayers from the surcharge for FY 2026-27.
#From payslip to tax return
Use the <a href="${hub}">FBR IRIS login guide</a> if you need a password reset or go straight to <a href="${iris}">IRIS 2.0</a>. Check your registered name through <a href="/blog/verify-ntn-number-pakistan.html">NTN verification by CNIC</a>. For an active taxpayer result, use the <a href="/blog/filer-check-pakistan.html">FBR filer check</a>.
Planning a purchase with your take-home pay? Use the <a href="/pta-tax-calculator-pakistan.html">PTA tax calculator</a> to include the assessed phone duty. For savings held on your valuation date, the <a href="/zakat-calculator-pakistan.html">zakat calculator</a> works from eligible wealth.
`)

const models=[
 ['iPhone 17 Pro Max','Confirm the exact model on the device. A quote for the Pro refers to a different handset.'],
 ['iPhone 16','Check the model name on the invoice before comparing it with a 16 Plus price.'],
 ['iPhone 15','Match the IMEI on the receipt with the device in Settings. Check the second identifier if shown.'],
 ['iPhone 13','If a repair involved a replacement handset, check the replacement identifiers.'],
 ['iPhone 12','For a used phone, confirm the status of each IMEI before adding a registration cost.']
]
export const deviceTable=table(['Phone','What to check before requesting duty'],models)
const extras={
 'pta-tax-calculator-pakistan':`
#PTA tax by iPhone model, CNIC and passport
${deviceTable}
The ${link(customs,'official customs duty enquiry')} asks for an IMEI. FBR’s linked ${link(archive,'CNIC and passport table')} dates from 2021–22. The two historical options in the calculator reproduce that schedule for comparison. Leave the selection on Official amount when checking a purchase today. There is no current model price list in that document.
#How to use DIRBS for a phone brought into Pakistan
Find every IMEI on the handset. Check registration status through the official device verification service, then look up duty on the actual device. International travellers who bring a phone in accompanied baggage can dial <strong>*8484#</strong> from a local SIM to open the registration menu described in ${link(phoneOrder,'Customs General Order 01 of 2024')}.
Use the passport route only when the traveller and entry details apply to the device. For a local application follow the identity requirements shown by DIRBS. Compare the assessed rupees with your payment slip before sending money. The ${link('/blog/pta-check-imei-online-2026.html','IMEI status guide')} covers a mismatch between SIM slots.`,
 'pta-check-imei-online-2026':`
#Which number goes where?
${table(['Task','Where to start','What to do with the result'],[
 ['Check handset status','Device Verification System','Check each IMEI separately, including an eSIM identifier.'],
 ['Register accompanied baggage','DIRBS or *8484# on a local SIM','Follow the traveller prompts with your own travel documents.'],
 ['Look up customs duty',link(customs,'WeBOC IMEI search'),'Use the assessed amount when comparing prices.']])}
Use the <a href="/pta-tax-calculator-pakistan.html">PTA tax calculator</a> for the purchase total. A status message alone cannot tell you what the buyer owes.`,
 'zakat-calculator-pakistan':`
#Zakat nisab 2026 in Pakistan
The ${link(zakatDept+'faq#z4','Punjab Zakat Department')} lists a nisab of <strong>Rs. 503,529</strong> for 1446–47 AH (2026). This figure belongs to the annual deduction notice. Check the new notice before using it for a 2027 bank deduction.
${table(['Punjab basis','Measure','Value to enter'],[
 ['Bank deduction, 2026 notice','Rs. 503,529','Use the threshold applicable to the account and deduction year.'],
 ['Gold only','87.48 g of gold','87.48 × the dated gold price per gram'],
 ['Silver or mixed eligible assets','612.32 g of silver','612.32 × the dated silver price per gram']])}
Section 2(r) of the ${link(zakatAct,'Punjab Zakat and Ushr Act')} specifies those weights. Recalculate the rupee equivalent on your valuation date using a quote for the same unit and purity. This page has no live metal feed. The bank figure stays tied to its notice even when gold or silver prices change.
#Gold zakat calculator and silver valuation
To calculate zakat on gold, weigh the jewellery and record the purity quoted by the jeweller. For one tola of eligible jewellery, a matching price per tola is already the value of that piece. For a price per gram, use the measured metal weight in grams. Exclude stones from that weight. Enter the result in Value of gold. Value silver separately using its own quote. At 2.5%, each qualifying Rs. 100,000 of metal value contributes Rs. 2,500 once the conditions are met.
#Zakat on savings, salary and business stock
When checking zakat on salary, count the savings you still hold on your valuation date. If a salary payment left Rs. 40,000 in a bank account whose closing balance is Rs. 240,000, enter Rs. 240,000 once. For trading stock, work out the eligible market value separately. Include that value with the eligible cash total in this form, and keep the inventory worksheet for your records. Enter collectible invoices separately and exclude customer payments already in the account.
For a mixed balance of Rs. 800,000 after eligible liabilities, the result is Rs. 20,000 when the holding period and applicable threshold are met. Check the <a href="/blog/zakat-guide-pakistan.html">zakat guide for bank deductions and fitrana</a> before combining receipts.`,
 'zakat-guide-pakistan':`
#Zakat deduction from a bank account in Punjab
The 2026 amount on the ${link(zakatDept+'faq#z4','department’s nisab notice')} is Rs. 503,529. Read the date on your bank’s circular before comparing a statement. Under the Punjab Act’s First Schedule, an eligible savings account above the notified amount is assessed at 2.5% of the opening balance on the valuation date. For Rs. 600,000 this gives Rs. 15,000. Applying the percentage only to the excess gives the wrong result.
Check the type of account. A current account can still matter for self-assessment even where the bank did not deduct zakat. Keep a copy of the deduction certificate with your other payments. Compare the owner, date and amount before deciding what remains due.
Section 3 of the ${link(zakatAct,'Punjab Zakat and Ushr Act 2018')} describes a prescribed declaration for people whose faith does not oblige them to pay in the manner laid down in the Act. For eligible cases it specifies at least thirty days before the valuation date. Ask the institution about the required form, attestation and evidence of receipt well before the deadline.
#Ramadan planning and fitrana
Record the date your own zakat becomes due. The first day of Ramadan is relevant to the provincial deduction calendar. Your personal holding period may finish on a different date. Use the <a href="/zakat-calculator-pakistan.html">2026-27 zakat calculator</a> to reconcile gold, business stock and savings for one day.
Fitrana is a separate obligation linked to Eid al-Fitr. Check the announcement for your locality and year, the chosen staple and the number of people covered. Multiply the applicable per-person amount by that count. Keep the receipt separate from your annual wealth calculation. A bank nisab figure cannot be used as a fitrana rate.`,
 'verify-ntn-number-pakistan':`
#Online NTN verification by CNIC and SMS
${table(['You need','Service','Result'],[
 ['Registered name',link(iris+'#verifications','IRIS taxpayer profile inquiry'),'Compare the identity against the registration document.'],
 ['Active filing status','Send ATL, a space and the CNIC without dashes to 9966','A status reply for that enquiry.'],
 ['A copy for a bank',link('/blog/ntn-certificate-download-by-cnic.html','Download the NTN certificate'),'A registration document from your account.']])}
For signed-in services, follow the <a href="${hub}">IRIS login and account recovery steps</a>. A missing ATL entry alone is no reason to register again.`,
 'ntn-registration-guide-pakistan':`
#FBR registration documents for an individual
${table(['Applicant','Prepare before starting IRIS'],[
 ['Salaried individual','Own CNIC-linked SIM, personal email and a bank account maintenance certificate in your own name.'],
 ['Individual with business premises','Also prepare evidence of tenancy or ownership and a paid utility bill for the premises no older than three months.'],
 ['Company or association of persons','Use the FBR checklist for the legal entity and its authorised representative.']])}
Use the ${link(register,'official registration checklist')} alongside the ${link(hub,'IRIS 2.0 registration steps')}. After enrolment, ${link('/blog/verify-ntn-number-pakistan.html','verify the NTN by CNIC')} and save the ${link('/blog/ntn-certificate-download-by-cnic.html','registration certificate')}. A ${link('/blog/filer-check-pakistan.html','filer status check')} answers a separate question about the active list.`,
 'ntn-certificate-download-by-cnic':`
#Where to find your NTN certificate
${table(['In IRIS','What to check'],[
 ['Sign in',link(hub,'Recover your IRIS password')+' if the registered account is inaccessible.'],
 ['Completed registration','Match your name and number to the approved record.'],
 ['Print or save','Choose PDF and reopen the saved file to check that the certificate is readable.']])}
If a bank needs confirmation instead of a copy, use ${link('/blog/verify-ntn-number-pakistan.html','NTN verification by CNIC')}. For proof of active filing, run the ${link('/blog/filer-check-pakistan.html','income tax ATL check')}.`,
 'filer-check-pakistan':`
#Active Taxpayer List or registration certificate?
Use the <a href="${hub}">FBR IRIS portal</a> to check a submitted return. For a name mismatch, try <a href="/blog/verify-ntn-number-pakistan.html">online NTN verification</a>. If a bank needs proof of registration, <a href="/blog/ntn-certificate-download-by-cnic.html">download the NTN certificate</a> from the registered account. Keep that PDF separate from today’s ATL result.`
}
export function addition(p){return extras[p.slug]?prose(extras[p.slug]):''}


const destinations={
 portal:hub, filing:'/blog/file-return-if-salaried-pakistan.html',deadline:'/blog/income-tax-return-last-date-pakistan-2026.html',wealth:'/blog/wealth-statement-pakistan-2026.html',
 allowance:'/blog/income-tax-on-allowances-pakistan.html', taxable:'/blog/what-is-taxable-salary-pakistan.html',net:'/blog/salary-after-tax-pakistan.html', credit:'/blog/tax-credits-for-salaried-persons-pakistan.html',
 filer:'/blog/filer-check-pakistan.html',salary:'/',increase:'/pension-increase-2026-pakistan.html',scales:'/bps-salary-pakistan-2026.html',
 ...Object.fromEntries(['pension','family-pension','punjab-pension','federal-government-pension','armed-forces-pension','pension-commutation','pension-restoration','salary-increase','salary-slip-tax','salary-increment','reverse-salary','bps-salary','salary-after-tax','job-offer-comparison','mobile-load-tax','jazz-load-tax','zong-load-tax','ufone-load-tax','telenor-load-tax','pta-tax','vehicle-token-tax','punjab-token-tax','withholding-tax','rental-income-tax','business-tax','freelancer-tax','sales-tax','cash-withdrawal-tax','property-tax','gratuity','leave-encashment','promotion-salary','zakat','agricultural-tax'].map(k=>[k,'/'+k+'-calculator-pakistan.html'])),
 slip:'/salary-slip-generator-pakistan.html',ict:'/blog/vehicle-token-tax-guide-pakistan.html',taxcard:'/tax-card-2026-27-pakistan.html',loadguide:'/blog/mobile-load-tax-guide-pakistan.html'
}
// The labels sit in the sentence where a reader needs the next calculation.
const next={
 'index':'Check [taxable salary|taxable] before including an [allowance|allowance]. For a difference between gross and net, compare the [salary after tax example|net] with your bank deposit. When preparing your return, review [eligible salary tax credits|credit] and the [filing checklist for employees|filing].',
 'salary-tax-calculator-pakistan-2026':'Reconcile the [taxable part of your pay|taxable] and [tax on allowances|allowance] before entering the annual total. Use [IRIS 2.0|portal] to review your employer’s withholding, then check [when the return is due|deadline].',
 'how-employer-calculates-salary-tax-pakistan':'Ask whether payroll included the same [salary allowances|allowance] and [tax credits|credit] you used. Compare the final payslip with a [net salary example|net] before opening your [FBR account|portal].',
 'salary-after-tax-calculator-pakistan':'Work back from a target using [reverse salary|reverse-salary]. If an allowance is missing from the deposit, check the [taxable salary rules|taxable], [allowance breakdown|allowance] and [after-tax salary guide|net] against the payroll certificate.',
 'salary-slip-tax-calculator-pakistan':'For a discrepancy in the transfer, read the [salary after tax guide|net]. To make a printable record from approved amounts, open the [salary slip generator|slip].',
 'salary-slip-generator-pakistan':'Before printing, compare [payslip deductions|salary-slip-tax] with your records and check how payroll treated [cash allowances|allowance].',
 'salary-increase-calculator-pakistan':'Find the revised stage in the [federal BPS chart|scales], calculate [net BPS pay|bps-salary] and identify any [taxable allowances|allowance]. A change to the post itself may require the [promotion stage comparison|promotion-salary].',
 'bps-salary-calculator-pakistan':'Compare the [pay revision|salary-increase] with your fixation order. Separate [taxable pay|taxable] from other credits before checking [salary after tax|salary-after-tax].',
 'promotion-salary-calculator-pakistan':'Carry the approved stage into the [BPS salary calculator|bps-salary] to estimate the monthly deposit after promotion.',
 'job-offer-comparison-calculator-pakistan':'If staying would mean a raise, compare the [salary increment|salary-increment] with the new offer. Use [net to gross pay|reverse-salary] to set your counteroffer.',
 'reverse-salary-calculator-pakistan':'Use the [job offer comparison|job-offer-comparison] for benefits paid annually and check the [monthly tax deduction|salary] separately.',
 'salary-increment-calculator-pakistan':'Compare a competing [job offer|job-offer-comparison] with the revised annual cash amount. Use the [take-home pay calculator|salary-after-tax] for a full year at the new rate.',
 'government-employee-salary-tax-pakistan':'Use the [BPS calculator|bps-salary] for grade pay and the [allowance guide|allowance] for additions. Keep the annual salary certificate ready when you [file through IRIS|portal].',
 'private-employee-salary-tax-pakistan':'Review [which earnings are taxable|taxable] and any [eligible credits|credit] before you [file a salaried return|filing] through the [IRIS portal|portal].',
 'tax-on-salary-pakistan-2026':'Compare the final [take-home amount|net] with your certificate. Keep the [salary return checklist|filing] beside the [IRIS filing guide|portal] when entering the totals.',
 'income-tax-guide-2026':'Use the [filing deadline guide|deadline] to identify the relevant year. Reconcile your [wealth statement|wealth] before submitting a [salaried return|filing].',
 'file-return-if-salaried-pakistan':'Confirm the [filing deadline|deadline], review [employee credits|credit] and reconcile the [wealth statement|wealth] before signing in to [FBR IRIS|portal].',
 'file-tax-return-pakistan':'Confirm the reporting period using the [return due date guide|deadline]. For an employee, gather the [salaried filing records|filing] and compare your opening and closing [wealth balances|wealth].',
 'income-tax-refund-pakistan-2026':'Trace the overpayment to [tax credits|credit] or deductions on your return. Check the original [return date|deadline] before comparing periods.',
 'how-to-become-filer-in-pakistan':'Start with [IRIS registration and login|portal]. Check [when to file|deadline] and gather your [wealth statement figures|wealth] before opening a new declaration.',
 'filer-check-pakistan':'If your record is missing, check the [return filing date|deadline] and the [salaried return requirements|filing] before starting another submission.',
 'income-tax-return-last-date-pakistan-2026':'Have your [wealth statement|wealth] ready and use the [IRIS submission check|portal] to distinguish a saved draft from a filed return.',
 'wealth-statement-pakistan-2026':'Match closing cash to [salary received after tax|net]. Review both completed forms in [IRIS|portal] before the [applicable filing deadline|deadline].',
 'tax-credits-for-salaried-persons-pakistan':'Start from [taxable salary|taxable] and apply each approved adjustment once. Check the [return filing steps|filing] if the certificate does not show the credit.',
 'income-tax-on-allowances-pakistan':'Check the [taxable salary definition|taxable] first. Then reconcile the [take-home payment|net] and any [credits processed by payroll|credit].',
 'pension-calculator-pakistan':'Choose the [federal pension calculation|federal-government-pension] for a covered civil case, the [Punjab pension basis|punjab-pension] for a provincial award or the [army pension estimate|armed-forces-pension] for a service order. Check the [commuted amount|pension-commutation], [restoration date|pension-restoration] and any [later increase|increase] separately. For a survivor, start with the [family award|family-pension].',
 'punjab-pension-calculator-pakistan':'Compare the three July figures with the service book before entering the approved share. Use the [commutation worksheet|pension-commutation] for a sanctioned gross amount and the [restoration calendar|pension-restoration] for the return date. A [federal pension|federal-government-pension] uses a different pay record.',
 'armed-forces-pension-calculator-pakistan':'Use your pension payment order to check the [commutation amount|pension-commutation] and [restoration date|pension-restoration]. For dependants, enter the sanctioned percentage in the [family pension tool|family-pension].',
 'federal-government-pension-calculator-pakistan':'After averaging pensionable pay, compare [monthly and commuted amounts|pension-commutation] and check any [baseline increase|increase]. For a provincial award, read the [Punjab calculation|punjab-pension] first.',
 'family-pension-calculator-pakistan':'Find the original basis on the [civil pension award|pension] or [service pension record|armed-forces-pension]. Check whether an [increase|increase] has already been included in the sanctioned amount.',
 'pension-commutation-calculator-pakistan':'Obtain the gross amount from the [federal|federal-government-pension] or [Punjab pension|punjab-pension] order. Carry the approved period into the [restoration calculator|pension-restoration].',
 'pension-restoration-calculator-pakistan':'Compare the original [commutation entry|pension-commutation] with the monthly amount returning to the [pension payment|pension]. Check later [pension increases|increase] on their own dates.',
 'pension-increase-2026-pakistan':'Read the baseline from your [federal pension record|federal-government-pension] and check [restoration|pension-restoration] separately. A [family pension award|family-pension] can have a different basis.',
 'leave-encashment-calculator-pakistan':'Keep approved leave days separate from the service period used for [federal pension|federal-government-pension] or [gratuity|gratuity].',
 'gratuity-calculator-pakistan':'On a final settlement, compare the service award with any [leave encashment|leave-encashment] and [last payslip deductions|salary-slip-tax].',
 'mobile-load-tax-calculator-pakistan':'Compare the same recharge using the operator examples for [Jazz|jazz-load-tax], [Zong|zong-load-tax], [Telenor|telenor-load-tax] and [Ufone|ufone-load-tax]. For an imported handset, check [PTA registration costs|pta-tax] separately.',
 'jazz-load-tax-calculator-pakistan':'Compare the credited balance with [Zong load|zong-load-tax] using the same amount. For a different usage tax, enter the actual percentage in the [mobile load calculator|mobile-load-tax].',
 'zong-load-tax-calculator-pakistan':'If you also use [Jazz|jazz-load-tax] or [Ufone|ufone-load-tax], compare the required balance for each bundle. Check [how recharge tax works|loadguide] before comparing the remaining airtime.',
 'telenor-load-tax-calculator-pakistan':'Use the [mobile balance calculator|mobile-load-tax] to reverse a required amount. Compare a second SIM with the [Ufone example|ufone-load-tax] before loading both numbers.',
 'ufone-load-tax-calculator-pakistan':'A direct bundle purchase may differ from the [ordinary recharge calculation|mobile-load-tax]. For a payment split between numbers, check the [Telenor example|telenor-load-tax].',
 'mobile-load-tax-guide-pakistan':'If the SIM has credit but an imported phone cannot connect, follow the [PTA device checks|pta-tax]. For the credit itself, compare [Jazz|jazz-load-tax] and [mobile load deductions|mobile-load-tax].',
 'vehicle-token-tax-calculator-pakistan':'For Islamabad Excise, match the registered class to the [ICT token tax table|ict]. A car registered across the provincial boundary uses the [Punjab token schedule|punjab-token-tax].',
 'punjab-token-tax-calculator-pakistan':'A vehicle registered with Islamabad Excise follows the [ICT charge table|ict]. Use the [Islamabad vehicle calculator|vehicle-token-tax] for that registration instead.',
 'vehicle-token-tax-guide-pakistan':'For an Islamabad Excise entry, compare the invoice with the [ICT vehicle calculator|vehicle-token-tax]. If the registration card names Punjab, use the [Punjab token tax calculator|punjab-token-tax] before comparing the challan.',
 'property-tax-calculator-pakistan':'In Lahore, Karachi or Islamabad, separate the local transfer office’s charges from [FBR withholding|withholding-tax]. Check [ATL status|filer] for each party. If the property is let, compare [rent withholding|rental-income-tax] separately.',
 'freelancer-tax-calculator-pakistan':'Compare local profits with the [business income calculation|business-tax]. Trace the deduction on each remittance to its section on the [tax card|taxcard].',
 'business-tax-calculator-pakistan':'Separate [invoice sales tax|sales-tax] from business profit. Match certificates for [withholding on payments|withholding-tax] with the ledger before calculating outstanding tax.',
 'rental-income-tax-calculator-pakistan':'Check the landlord’s [ATL entry|filer] before reconciling [section 155 withholding|withholding-tax]. Charges on a purchase or disposal belong in the [property transfer calculation|property-tax].',
 'withholding-tax-calculator-pakistan':'For annual rent with several monthly payments, compare the [rent schedule|rental-income-tax] with the [tax card|taxcard]. For a bank debit, use the [daily withdrawal threshold|cash-withdrawal-tax].',
 'cash-withdrawal-tax-calculator-pakistan':'Check your [active taxpayer status|filer] on the relevant date. Separate [other withholding|withholding-tax] from the cash entries before adding the daily total.',
 'sales-tax-calculator-pakistan':'Keep [income tax withheld by the buyer|withholding-tax] separate from the invoice tax when calculating [business income|business-tax].',
 'agricultural-tax-calculator-pakistan':'Separate farm receipts from [trading profits|business-tax] when compiling the [annual wealth statement|wealth].'
}
export function readingLinks(p){
 const text=next[p.slug]??''
 if(!text||p.url==='/blog/')return ''
 return '<p>'+text.replace(/\[([^|\]]+)\|([^\]]+)\]/g,(_,label,id)=>{
   if(!destinations[id])throw Error('Unknown link '+id)
   return link(destinations[id],label)
 })+'</p>'
}
