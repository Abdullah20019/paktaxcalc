import {salaryCases,gradeExample,awardNotes,fundNotes} from './pay-scenarios.mjs'
import {calculatorQuestions,summaries} from './page-notes.mjs'
import {reference} from './reference.mjs'
import {additionalExample} from './guide-examples.mjs'
import {phone,recharge,loadCase} from './mobile-examples.mjs'
import {taxCard,phoneOrder} from './pay-guides.mjs'
import {paths,answers,faq,dirbs,atl,card,link,prose,table} from './opportunities.mjs'
import {breakdown,money,estimate} from '../js/estimates.mjs'
import {scalePay} from '../js/payroll.mjs'

const edits={
 'pta-check-imei-online-2026':['PTA DIRBS IMEI Check Pakistan 2026 | Status & Registration','Check mobile IMEI status in Pakistan with PTA DIRBS. Find each SIM identifier, follow the registration steps and confirm the official payment reference safely.'],
 'ntn-registration-guide-pakistan':['NTN Registration Pakistan 2026 | FBR IRIS Guide','Register for an NTN through FBR IRIS in Pakistan. Check your CNIC record, prepare documents, recover access and download an existing registration certificate.'],
 'rental-income-tax-guide-pakistan':['Rental Income Tax Pakistan 2026-27 | Section 155 Guide','Check rent records in Pakistan under section 155. Match gross rent to deposits, read withholding certificates and organise receipts before filing a return.'],
 'salary-slip-tax-calculator-pakistan':['Salary Slip Tax Calculator Pakistan 2026-27 | Check Pay','Reconcile a salary slip in Pakistan. Enter actual tax, provident fund, EOBI and other deductions to compare monthly take-home salary with your bank transfer.'],
 'pension-commutation-calculator-pakistan':['Pension Commutation Calculator Pakistan 2026 | Factors','Check pension commutation in Pakistan. Use the factor for age next birthday to compare the lump sum with the reduction in monthly pension under your award.'],
 'annual-increment-chart-2027-pakistan':['Annual Increment Chart 2027 Pakistan | BPS-1 to BPS-22','Find the projected federal annual increment for BPS-1 to BPS-22 in December 2027. Compare revised basic pay and relief over seven months and download the chart.'],
 'bps-salary-pakistan-2026':['BPS Salary Chart Pakistan 2026-27 | Grades 1 to 22','Compare federal BPS salary scales for grades 1 to 22. Check minimum basic pay, stage increments, ceiling and grade examples under the July 2026 pay revision.'],
 'pension-increase-2026-pakistan':['Federal Pension Increase 2026 Pakistan | 7% of Baseline','Check the federal pension increase from July 2026. Calculate 7% of an approved baseline, compare one to six months of arrears and read the federal order.'],
 'salary-increase-calculator-pakistan':['Salary Increase Calculator Pakistan 2026-27 | BPS Pay','Estimate your salary increase under federal BPS 2026. Compare basic pay, revised conveyance, relief and tax, or check what a pay rise adds to net salary.'],
 index:['Tax Calculator Pakistan 2026-27 | Income Tax & Salary Tax','Rs 100,000 salary means Rs 500 tax per month. Calculate income tax on salary in Pakistan with FY 2026-27 FBR slabs, compare years and see your take-home pay.'],
 'filer-check-pakistan':['Filer Check by CNIC 2026 | FBR ATL Status & SMS 9966','Check filer status by CNIC in Pakistan. See the exact SMS format for 9966, verify your income tax ATL entry online and download the official FBR list by date.'],
 'ntn-certificate-download-by-cnic':['NTN Certificate Download by CNIC 2026 | FBR IRIS','Find your NTN certificate in FBR IRIS, save the registration record as a PDF, replace a lost copy and verify your details separately from active filer status.'],
 'tax-on-1-lakh-salary-pakistan':['Tax on 1 Lakh Salary in Pakistan 2026-27 | Rs 500/month','On Rs. 100,000 monthly pay, estimated tax is Rs. 500 per month or Rs. 6,000 per year. See the FY 2026-27 calculation, bonus examples and take-home salary.'],
 'fbr-salary-tax-slabs-2025-26':['Income Tax Slabs Pakistan 2026-27 vs 2025-26 | FBR','Compare FBR salary tax slabs in Pakistan for 2026-27 and 2025-26. See annual thresholds, base tax, marginal rates and monthly savings at common salary levels.'],
 'government-employee-salary-tax-pakistan':['Salary Tax for Government Employees Pakistan 2026-27','Calculate income tax on government salary in Pakistan. Follow a BPS example from basic pay and taxable allowances to annual salary, tax and monthly deductions.'],
 'salary-after-tax-calculator-pakistan':['Net Salary Calculator Pakistan 2026-27 | After Tax','Estimate your monthly salary after income tax in Pakistan for FY 2026-27. Include annual bonuses, employee provident fund and EOBI to compare take-home pay.'],
 'pension-calculator-pakistan':['Pension Calculator Pakistan 2026 | Federal & EOBI','Estimate monthly pension in Pakistan from service and pensionable pay. Check federal averaging, commutation, family pension and the July 2026 baseline increase.'],
 'federal-government-pension-calculator-pakistan':['Federal Government Pension Calculator Pakistan 2026','Calculate pension using 24 months of pensionable emoluments. See a weighted pay example, the 7% baseline increase and how commutation affects monthly pay.'],
 'pta-tax-calculator-pakistan':['PTA Tax Calculator Pakistan 2026 | Estimate in Rs','Estimate mobile import charges in rupees for CNIC or passport. Check the device value, compare the illustrative bands and confirm the exact duty through DIRBS.'],
 'vehicle-token-tax-guide-pakistan':['Islamabad Token Tax 2026 | Rs 20,000 or Annual ICT Tax','Check Islamabad vehicle token tax under Finance Act 2026. See the lifetime charge up to 1,000 cc and annual invoice calculations above 1,000 cc with examples.']
}
const qa={
 'filer-check-pakistan':[
 ['How do I check filer status by CNIC without logging in?','For an individual, send ATL followed by a space and the 13 CNIC digits without dashes to 9966. Use your own messaging app. This page does not request your identity number.'],
 ['Can a business use the same SMS?','For a company or association of persons, FBR specifies ATL, a space and the seven-digit NTN. An owner’s personal status cannot establish the status of a separate company.'],
 ['Which ATL should I download?','Choose the FBR income tax list and record the publication date. A sales tax registration search answers a different question. Recheck the current result before a payment that depends on status.']],
 'ntn-certificate-download-by-cnic':[
 ['How do I get a duplicate NTN certificate?','Sign back into your own IRIS account and reopen the completed registration record. Save a fresh PDF using the print option. Losing the file does not require a second registration.'],
 ['Can I download a certificate with only a CNIC?','A CNIC identifies an individual taxpayer. It does not grant access to private documents. Recover your IRIS credentials through FBR if you cannot authenticate.'],
 ['How do I verify a certificate received from someone else?','Use FBR taxpayer verification to compare the registered name and identifier. Obtain a corrected document from the holder if those details differ. Check ATL separately for withholding.']],
 'fbr-salary-tax-slabs-2025-26':[['Why did my deduction stay the same in July?','The first three salary bands are unchanged through Rs. 2.2 million. At Rs. 150,000 monthly, both schedules give Rs. 72,000 annual tax before adjustments.']],
 'tax-on-1-lakh-salary-pakistan':[['What is take-home pay on one lakh before other deductions?','With twelve equal taxable salaries and no bonus, Rs. 100,000 less Rs. 500 leaves Rs. 99,500. A separate Rs. 3,000 fund recovery would leave Rs. 96,500.']],
 'tax-card-2026-27-pakistan':[
 ['Which year does this card cover?','These estimates cover the normal July 2026 to June 2027 tax year. Recheck the applicable law for a different period or a special tax year.'],
 ['Is the printable card an official certificate?','No. This is an independent summary of selected rates. Keep a withholding certificate from the payer as evidence of the deduction.']],
 index:[
 ['What are the income tax slabs in Pakistan for 2026-27?','The salary bands use 0%, 1%, 11%, 20%, 25%, 29%, 32% and 35%. The first Rs. 600,000 a year is exempt. Only the part above Rs. 7 million attracts 35%.'],
 ['How do I calculate income tax on salary in Pakistan?','Add the taxable pay for July through June. Find the annual band, add its base tax to the tax on the excess and divide the total by twelve for a monthly average.'],
 ['What does take-home salary mean?','Take-home pay is what remains after income tax and employee deductions. The annual result includes your one-off bonus. The monthly deposit shown here excludes that bonus payment.'],
 ['How do I compare salary tax across years?','Keep the same salary and switch the tax year. At Rs. 200,000 per month, monthly tax is Rs. 19,166.67 for FY 2024-25, Rs. 13,500 for FY 2025-26 and Rs. 13,000 for FY 2026-27.'],
 ['How much income tax is due on Rs. 200,000 a month?','Annual pay is Rs. 2.4 million. Add Rs. 116,000 to 20% of the last Rs. 200,000. Annual tax of Rs. 156,000 works out to Rs. 13,000 per month before adjustments.']]
}
export function optimise(p){
 const {slug,tool,guide,url}=p
 const key=url==='/blog/'?'blog':slug
 if(edits[key]){
   ;[p.title,p.desc]=edits[key]
 }
 if(answers[tool])p.intro=answers[tool]
 if(url==='/')p.heading='Pakistan Income Tax Calculator 2026-27'
 if(url==='/')p.intro='Rs. 100,000 a month gives Rs. 500 monthly tax and Rs. 99,500 before other deductions.'
 if(slug==='fbr-salary-tax-slabs-2025-26'){
   p.heading='FBR salary tax slabs for FY 2026-27 and 2025-26'
   p.intro='At Rs. 200,000 monthly, tax falls from Rs. 13,500 to Rs. 13,000. Compare the same salary across both tax years.'
 }
 if(slug==='filer-check-pakistan')p.intro='Send ATL, a space and your 13-digit CNIC without dashes to 9966. Use the FBR income tax list to check the result online.'
 if(slug==='vehicle-token-tax-guide-pakistan')p.intro='For an ICT car up to 1,000 cc, the lifetime charge is Rs. 20,000. Above that, annual tax depends on the invoice value.'
 if(slug==='salary-slip-tax-calculator-pakistan')p.heading='Salary slip tax and deduction checker'
 if(tool==='load'){
   const name=slug.startsWith('mobile')?'Easyload':p.heading.split(' ')[0]
   p.title='Rs 100 Load = Rs 72.77 | '+name+' Calculator 2026'
   p.intro='Rs. 100 of '+name+' gives Rs. 86.96 balance and about Rs. 72.77 of service at 15% advance tax and an assumed 19.5% usage rate.'
   p.desc='Check '+name+' balance after a Rs. 100 recharge in Pakistan. Calculate credited balance, estimated usage tax and the load needed for a bundle or target amount.'
 }
 if(p.grade){
   const [lo,hi]=p.title.split(' | ')[1].split(' to ')
   p.desc='Check federal BPS-'+p.grade+' salary in Pakistan for FY 2026-27, from '+lo+' to '+hi+'. Compare each pay stage, relief, conveyance, tax and estimated monthly pay.'
 }
 if(p.title.toLowerCase()===p.heading.toLowerCase()&&p.title.length<=47)p.title+=' | PakTaxCalc'
 if(slug==='pension-increase-2026-pakistan')p.intro='A federal baseline of Rs. 50,000 gives a monthly increase of Rs. 3,500 from July 2026. Check your sanctioned baseline before adding arrears.'
 if(slug==='pta-tax-calculator-pakistan')p.intro='Use these illustrative bands for a rough budget only. Confirm the actual device assessment through DIRBS before paying.'
 if(p.title.toLowerCase()===p.heading.toLowerCase())p.heading='Guide to '+p.heading
 p.desc=summaries[p.file.slice(0,-5)]||summaries[key]||p.desc
 p.faq=faq[tool]||qa[key]||(!guide&&calculatorQuestions[tool])
 if(tool==='pension'&&slug.startsWith('armed'))p.faq=[['Where do I find the percentage for a service pension?','Use the percentage on the sanctioned service award. If the document shows only the gross amount, use that amount in the commutation calculator.']]
 if(tool==='pension'&&slug.startsWith('federal'))p.faq=[['How does a late revision affect my federal pension estimate?','Replace the pensionable amounts for the months covered by the revision and recalculate the average. Check the amended award for any change in the approved baseline.']]
 if(tool==='load')p.faq=[loadCase(p).faq]
 if(tool==='pta')p.faq=[['Where do I find the actual PTA tax amount?','Check the assessed amount through the official customs service. The handset price and brand cannot establish a binding registration charge. Use the official amount option to calculate the combined cost.']]
}
const named=(t)=>link(paths[t],({bps:'BPS salary calculator',payslip:'Salary slip generator',leave:'Leave encashment calculator',punjab:'Punjab pension calculator',gratuity:'Punjab gratuity calculator',wht:'Withholding tax calculator'})[t])
export function cluster(p){
 if(p.url===taxCard)return ['/',paths.wht,paths.rental,'/blog/fbr-salary-tax-slabs-2025-26.html','/blog/filer-check-pakistan.html']
 if(['rental','wht'].includes(p.tool)||p.slug.includes('rental-income'))return [paths.rental,'/blog/rental-income-tax-guide-pakistan.html',paths.wht,'/blog/withholding-tax-pakistan.html',taxCard,'/blog/filer-check-pakistan.html','/']
 if(['vehicle','punjabToken'].includes(p.tool)||p.slug.includes('vehicle-token'))return [paths.punjabToken,'/vehicle-token-tax-calculator-pakistan.html','/blog/vehicle-token-tax-guide-pakistan.html']
 if(['increment','reverse','offers','increase'].includes(p.tool)||p.slug.startsWith('salary-after-tax'))return [paths.increment,paths.offers,paths.reverse,paths.bps,'/salary-increase-calculator-pakistan.html','/annual-increment-chart-2027-pakistan.html','/']
 if(p.tool==='payslip')return ['/salary-slip-tax-calculator-pakistan.html','/salary-after-tax-calculator-pakistan.html','/',paths.bps,paths.gratuity]
 if(p.tool==='punjab')return ['/pension-calculator-pakistan.html','/pension-commutation-calculator-pakistan.html',paths.leave]
 if(p.tool==='gratuity')return [paths.leave,paths.payslip,'/']
 if(p.tool==='leave')return [paths.punjab,paths.gratuity,'/federal-government-pension-calculator-pakistan.html']
 if(p.slug==='income-tax-on-allowances-pakistan')return ['/blog/private-employee-salary-tax-pakistan.html','/blog/tax-deduction-on-salary-pakistan-2026.html','/']
 if(p.cat==='Government pay')return [paths.bps,'/bps-salary-pakistan-2026.html','/annual-increment-chart-2027-pakistan.html','/salary-increase-calculator-pakistan.html','/blog/government-employee-salary-tax-pakistan.html','/']
 if(p.cat==='Pensions')return [paths.punjab,paths.leave,'/pension-increase-2026-pakistan.html']
 if(p.cat==='Filing'||/withholding|business|cash-withdrawal|freelance/.test(p.slug))return [paths.wht,'/blog/filer-check-pakistan.html','/']
 if(p.cat==='Salary')return [paths.payslip,'/',paths.bps,'/blog/tax-exemptions-pakistan.html']
 if(/pta|imei/.test(p.slug))return ['/pta-tax-calculator-pakistan.html','/blog/pta-check-imei-online-2026.html','/blog/pta-tax-iphone-2026.html']
 return p.tool||p.guide?['/',paths.wht]:[]
}
const comparison=()=>table(['Monthly salary','FY 2025-26 tax/month','FY 2026-27 tax/month','Annual saving'],[50000,75000,100000,150000,180000,200000,225000,250000,300000,350000,400000,450000,500000,600000,750000,1000000].map(m=>{
 const a=breakdown(m*12,2026).total,b=breakdown(m*12,2027).total
 return [m,a/12,b/12,a-b].map(money)
}))
const baseline=()=>table(['Approved baseline','July 2026 increase','Baseline plus this increase only'],[15000,20000,25000,30000,35000,40000,45000,50000,60000,75000,90000,100000,120000,150000].map(n=>[n,n*.07,n*1.07].map(money)))
export function supplement(p,scales){
 const {slug,tool,url}=p
 if(tool==='increase')return '<p>Calculate your revised <a href="/">income tax on salary</a> or check a <a href="'+paths.increment+'">private percentage increment</a>.</p>'
 if(slug==='rental-income-tax-guide-pakistan')return prose(`
#From the agreement to the deduction certificate
Use the ${link(paths.rental,'rental income tax calculator')} to compare section 155 withholding for an individual, AOP or company. The ${link(card,'FBR withholding card for Tax Year 2027')} lists separate rates. Check the payer’s obligation and eligibility for any reduced rate first.
For a monthly rent of Rs. 75,000 the annual total is Rs. 900,000. An individual landlord on the ATL has a deduction of Rs. 15,000 on the first Rs. 600,000 plus Rs. 30,000 on the remainder. Monthly withholding averages Rs. 3,750 and the expected monthly receipt is Rs. 71,250.
${table(['Month','Rent due','Deduction','Bank credit','Cumulative tax'],['July','August','September','October','November','December','January','February','March','April','May','June'].map((month,i)=>[month,money(75000),money(3750),money(71250),money((i+1)*3750)]))}
At year end compare the Rs. 45,000 total with the certificate from the payer. If a tenant paid two months in advance, keep the payment dates as well as the months they cover. A missing credit can be a timing issue. A missing tax certificate needs a separate enquiry.`)
 if(slug==='pta-check-imei-online-2026')return prose(`
#PTA DIRBS registration and IMEI verification
The ${link(phoneOrder,'FBR Customs General Order of 21 March 2024')} describes registration for an international traveller carrying a device in accompanied baggage. Dial *8484# on a local SIM for the USSD registration route. This opens a menu. Do not send the starred code as an SMS.
For a status check, open the Device Verification System through ${link(dirbs,'FBR’s official DIRBS links')}. Compare the IMEI shown in the phone settings with the device you are buying. Repeat for the second SIM where applicable. Status verification alone does not register a phone.
For registration choose the traveller category that matches your documents. Supply the requested passport, identity and IMEI information only on the official service. Review the generated Payment Slip ID (PSID) and use the approved payment route. Keep the receipt and check status again after confirmation. For an assessed amount use ${link('https://www.weboc.gov.pk/Shared/MobileDeviceDutyInformation.aspx','WeBOC mobile device duty information')}. PakTaxCalc does not collect your IMEI.`)
 if(p.grade){
  const g=p.grade
  return prose(`
#BPS-${g} pay by stage after salary tax
${gradeExample(g,scales,named('bps'))}
${table(['Completed increments','Running basic','Relief','Gross with conveyance','Monthly income tax','Estimated net'],Array.from({length:scales[g][3]+1},(_,i)=>{
 const {basic,relief,gross}=scalePay(g,i,scales),tax=breakdown(gross*12,2027).total/12
 return [i,...[basic,relief,gross,tax,gross-tax].map(money)]
}))}`)
 }
 if(url==='/')return prose(`
#How to calculate income tax on salary in Pakistan
Add taxable salary from July to June. If your employer paid Rs. 150,000 for six months and Rs. 170,000 for six, annual salary is Rs. 1,920,000. A taxable bonus of Rs. 80,000 brings it to Rs. 2 million. Use Annual mode for uneven pay and include the bonus once.
Find Rs. 2 million in the slab table. The band begins at Rs. 1.2 million and carries Rs. 6,000 of base tax. Only Rs. 800,000 remains above that point. Multiply by 11% to get Rs. 88,000. Add the base to reach Rs. 94,000 for the year.
If Rs. 36,000 has already been withheld through December, Rs. 58,000 remains for six months. That is approximately Rs. 9,666.67 per month. The main result shows the full-year monthly average. Actual payroll may collect the balance over fewer months.
#Monthly tax on the same pay across two years
${comparison()}
Read the <a href="/blog/fbr-salary-tax-slabs-2025-26.html">comparison of income tax slabs</a> for the annual thresholds. To see earnings and deductions together, make a printable draft with the ${named('payslip')}. For government pay, use the ${named('bps')} to find your running basic first.`)
 if(slug==='filer-check-pakistan')return prose(`
#FBR filer status check by CNIC
${table(['Route','What to enter','What to check'],[
 ['SMS to 9966','ATL 1234567890123 (example only)','Replace all thirteen digits with your own. Keep one space after ATL.'],
 [link('https://iris.fbr.gov.pk/','IRIS verification'),'Open online verification and choose Active Taxpayer List for income tax. Select CNIC, enter the digits and complete the verification code.','Match the returned identifier and effective date to your transaction.'],
 [link(atl,'FBR download instructions'),'Under the download option, choose the income tax ATL file for the relevant date. Open the downloaded list and use Find with your full identifier.','Check the date on the file. If your result has changed, run a fresh online check.']
])}
${link(atl,'FBR’s official status instructions')} also cover companies, associations and the separate AJK format. After verification, use the ${named('wht')} to see how the result affects your payment.`)
 if(slug==='ntn-registration-guide-pakistan')return prose(`
#Already registered? Find the record before applying again
An individual who has registered before may only need proof of registration. Sign into IRIS and check the name and contact details on the profile. If the employer needs the certificate, follow the <a href="/blog/ntn-certificate-download-by-cnic.html">NTN download instructions</a> and save the latest approved record.
If you registered with an old mobile number, try the recovery route on the official portal. Keep the previous acknowledgement and any correspondence that identifies the registration. Avoid creating another application simply because a PDF has gone missing.
${table(['Request','Record to obtain','Where to check'],[
 ['Payroll asks for your tax identifier','Your registered individual identifier and name','Use the registration profile to confirm the spelling matches your employment record.'],
 ['A bank asks for proof of registration','The approved registration document','Check the latest completed registration or amendment in your own account.'],
 ['A customer wants to apply the active rate','A dated income tax ATL result','Use the <a href="/blog/filer-check-pakistan.html">filer check by CNIC</a> for the transaction date.'],
 ['An office asks for evidence of filing','The acknowledgement for the specified tax year','Open the completed return for the correct year and verify its submission status.'],
 ['A supplier gives you an NTN','A match to the registered name','Check the <a href="/blog/verify-ntn-number-pakistan.html">registration verification procedure</a> before recording it in accounts.']
])}
For a company, ask which legal entity signed the agreement. A director’s personal identifier cannot replace the company record. If the name on the invoice differs from the registered person, clarify the relationship before you enter it into a supplier file.
After registration, review your business address and principal activity. Save the reference number and the date of the accepted application. Keep a private copy of the certificate away from publicly shared folders. Use an updated copy whenever an approved change affects details that the receiving organisation needs.`)
 if(slug==='ntn-certificate-download-by-cnic')return prose(`
#Check a replacement certificate before sending it
${table(['IRIS step','Expected result','If it is missing'],[
 ['Sign in with your registered identifier','Your own taxpayer profile appears.','Recover access through IRIS before requesting a second registration.'],
 ['Open completed registration documents','Find the latest approved registration or amendment, often labelled 181.','Expand the date range and check completed records rather than drafts.'],
 ['Preview the registration document','Check name, registration number and current address.','Review the latest amendment if the address is old.'],
 ['Print to PDF','Reopen the saved file and check every page.','Allow the official preview window and try the browser print command again.']
])}
Use the <a href="/blog/verify-ntn-number-pakistan.html">NTN verification guide</a> to check the registration independently. A bank asking for proof of current filer status may also need a separate <a href="/blog/filer-check-pakistan.html">ATL result</a>.`)
 if(slug==='fbr-salary-tax-slabs-2025-26')return prose(`
#Salary tax comparison for a full year
${comparison()}
The first difference appears above Rs. 2.2 million of annual taxable salary. Above Rs. 10 million, the earlier calculation includes the 9% salary surcharge. The FY 2026-27 estimate applies the salary proviso in section 4AB. Check the ${link(card,'FBR Tax Year 2027 rate card')} and use the <a href="/">monthly salary calculator</a> for a different amount.`)
 if(slug==='government-employee-salary-tax-pakistan')return prose(`
#From a BPS-17 slip to a yearly tax figure
Begin with Rs. 54,140 basic, add Rs. 3,789.80 relief and Rs. 7,500 ordinary conveyance. Suppose payroll confirms an additional Rs. 20,000 of taxable monthly allowances. The monthly taxable total becomes Rs. 85,429.80. Over a full year that is Rs. 1,025,157.60.
Subtract the Rs. 600,000 threshold. The next Rs. 425,157.60 falls in the 1% band. Annual tax is about Rs. 4,251.58 and the monthly average is Rs. 354.30. Deducting a monthly Rs. 5,000 GP fund contribution then leaves Rs. 80,075.50 before any further recoveries.
${table(['Other monthly taxable allowances','Annual gross','Estimated monthly tax','After tax and Rs. 5,000 GP fund'],Array.from({length:21},(_,i)=>{
 const m=65429.8+i*5000,tax=breakdown(m*12,2027).total/12
 return [i*5000,m*12,tax,m-tax-5000].map(money)
}))}
For your own grade, open the ${named('bps')}. If the promotion took effect in the middle of the year, combine actual pay for the months before and after fixation. Enter the total in the annual mode of the <a href="/">salary tax calculator</a>.`)
 if(tool==='pension'&&!slug.startsWith('armed'))return prose(`
#${slug.startsWith('federal')?'Reconstruct the final 24 months':'Choose the right pension record'}
${slug.startsWith('federal')?'The federal Finance Division’s January 2025 order uses pensionable emoluments drawn during the last 24 months of service for covered cases. Add each amount multiplied by the number of months for which it applied, then divide by 24. Check for later corrections before using a final pay certificate.':'A federal civil case covered by the January 2025 order uses the final 24 months of pensionable emoluments. Twelve months at Rs. 72,000 and twelve at Rs. 84,000 give Rs. 78,000. A Punjab employee subject to the July observation rule should use the '+named('punjab')+' instead.'}
#Federal baseline pension increase from July 2026
${slug.startsWith('federal')?`Under the ${link('https://www.finance.gov.pk/circulars/circular_29072026.pdf','29 July 2026 Finance Division order')}, a covered federal pensioner with an approved baseline of Rs. 80,000 receives an increase of Rs. 5,600 a month from 1 July 2026. If the bank first shows the increase in September, look for July and August adjustments totalling Rs. 11,200 as a separate entry.`:`The ${link('https://www.finance.gov.pk/circulars/circular_29072026.pdf','29 July 2026 Finance Division order')} grants 7% of the approved baseline from 1 July 2026 for covered federal pensioners. Read the baseline from your pension record. Exclude arrears and medical allowance when checking the increase in the table.`}
${baseline()}
${slug.startsWith('federal')?'A revision to the pension order may also change the <a href="/pension-commutation-calculator-pakistan.html">commuted portion</a>. If you receive a <a href="/family-pension-calculator-pakistan.html">family pension award</a>, ask which baseline belongs to the beneficiary before calculating arrears.':'Use your order to check the <a href="/pension-commutation-calculator-pakistan.html">commuted portion</a> and factor. A survivor should start with a sanctioned <a href="/family-pension-calculator-pakistan.html">family pension award</a> and the approved beneficiary share.'}`)
 if(slug==='pta-tax-iphone-2026')return prose(`
#Compare iPhone variants before agreeing a price
Open Settings, then General and About on the iPhone you plan to buy. Read the model name, capacity, serial number and IMEI from that screen. A serial number can identify the handset for a warranty enquiry. For a network check, use the IMEI. If the screen lists IMEI2, check that number as well.
Follow ${link(dirbs,'FBR’s mobile device registration page')} to verify the identifiers. Use the <a href="/pta-tax-calculator-pakistan.html">PTA calculator</a> to add any confirmed duty to your purchase budget.
#What if the iPhone was replaced under warranty?
A repair centre may have exchanged the entire handset. The original box could still show the identifier of the phone that went in for repair. Ask for a replacement note showing which device came back, then compare its details with the phone in your hand.
Check the SIM arrangement on the exact variant you intend to use. If the seller demonstrates a working physical SIM, ask how to verify the second identifier before transferring an eSIM. A successful call on one line leaves the other line untested.
If you are selling your old iPhone to fund the purchase, write down the trade-in amount separately. A dealer asking for Rs. 140,000 plus your current phone is quoting the cash difference. Add the amount you could get by selling your phone separately before comparing that quote with a cash-only offer.`)
 if(tool==='pta')return prose(`
#Check the assessed duty before paying
If a seller quotes Rs. 180,000 for the handset and an official assessment shows Rs. 45,000 due, the two amounts come to Rs. 225,000 before delivery. These sample figures show how to total a bill. The duty on another device can differ even at the same purchase price.
Use ${link(dirbs,'FBR’s mobile device registration page')} and <a href="/blog/pta-check-imei-online-2026.html">check each IMEI</a> before accepting a seller’s quote.
#How much duty would cancel out the saving?
Suppose the local price is Rs. 235,000 including registration. An overseas offer of Rs. 205,000 leaves Rs. 30,000 for all additional costs. If insured delivery costs Rs. 6,000, the two prices break even at Rs. 24,000 of duty. You can use this limit when deciding whether to place the order.
Ask for the delivery terms in writing. A quotation that includes import charges may already cover part of the assessment. Identify which amount the seller will pay and which amount you will have to pay yourself.`)
 if(slug==='pta-tax-guide-2026')return prose(`
#Match the IMEI to the handset in front of you
Compare the model, storage, registration status and each SIM identifier. A screenshot from another phone of the same model cannot establish the status of this handset.
${link(dirbs,'FBR’s mobile device registration page')} explains the official route. Use the <a href="/pta-tax-calculator-pakistan.html">PTA calculator</a> to compare the total cost of two offers.
#Before handing over a deposit
Obtain the full model identifier, storage capacity, quoted cash price and a written statement of registration status. Ask the seller to show the device settings and compare every identifier against the paperwork. A phone supporting two SIMs can show more than one IMEI. Keep these numbers private.
An authorised local handset priced at Rs. 235,000 might be cheaper overall than an imported offer at Rs. 205,000 once registration, delivery and warranty costs are considered. In that example the available difference is Rs. 30,000. If the confirmed extra costs exceed it, the apparent discount disappears.
Keep the purchase receipt and any official payment reference. If an identifier remains unresolved, check the record through the authority before paying another charge. A second payment cannot fix an incorrect identifier on the first application.`)
 if(tool==='load')return prose(`
#How much should I load for a target balance?
${table(['Required credit','Load for credit','Load for equivalent usable service'],[50,75,100,120,150,200,250,300,350,400,450,500,600,700,750,800,900,1000,1200,1500,2000,2500,3000,4000,5000].map(a=>[a,a*1.15,a*1.195*1.15].map(money)))}
${loadCase(p).target} Advance tax follows section 236 of the ${link(card,'FBR card')}.`)
 if(slug==='withholding-tax-pakistan')return '<p>Check a payment under the FBR 2026-27 rate card with the '+named('wht')+'.</p>'
 if(tool==='slip')return '<p>Need a printable document? Enter the pay components in the '+named('payslip')+'.</p>'
 return ''
}

export function vehicleGuide(){
 return prose(`
#Islamabad motor vehicle token tax under Finance Act 2026
Use Table 2 for the relevant Islamabad Capital Territory motor vehicle category. The Finance Act amends the West Pakistan Motor Vehicles Taxation Act, 1958 for ICT. Use the engine capacity recorded on the registration document and the invoice value accepted for the vehicle. A badge such as 1.0 or 1.5 can hide a different engine displacement.
${table(['Engine capacity','ICT charge','Payment period'],[['Up to 1,000 cc','Rs. 20,000','Lifetime'],['1,001 to 1,300 cc','0.25% of invoice','Annual'],['1,301 to 1,500 cc','0.25% of invoice','Annual'],['1,501 to 2,000 cc','0.25% of invoice','Annual'],['2,001 to 2,500 cc','0.35% of invoice','Annual'],['2,501 cc and above','0.35% of invoice','Annual']])}
A car with a 998 cc engine falls under the lifetime amount. First check whether this charge has already been paid for that vehicle. A lifetime entry describes how the base tax works. A used vehicle changing hands can still involve a transfer fee or other amounts on the challan.
#How to read a quote from the dealer
A 1,299 cc and a 1,301 cc car appear on different rows but both use 0.25%. For an invoice of Rs. 4 million, dividing by 400 gives Rs. 10,000 per year for either engine. At 1,501 cc the percentage still stays the same. At exactly 2,000 cc the lower annual rate still applies.
For a 2,001 cc vehicle with the same invoice the calculation is Rs. 4 million multiplied by 0.0035. The annual result is Rs. 14,000. The extra Rs. 4,000 comes from the rate difference alone. A vehicle in this group may have a higher actual invoice as well, which would change the comparison.
#Annual ICT tax at different invoice values
The following examples hold the invoice constant across both annual groups. Pick the nearest row for a rough check. Use the <a href="/vehicle-token-tax-calculator-pakistan.html">vehicle token calculator</a> for the exact rupees. The difference column measures the extra annual cost of moving above 2,000 cc at that same value.
${table(['Invoice value','1,001 to 2,000 cc','Above 2,000 cc','Annual difference'],Array.from({length:40},(_,i)=>{
 const v=(i+1)*500000
 return [v,v*.0025,v*.0035,v*.001].map(money)
}))}
#Separate the tax from registration and transfer
Suppose you are buying a used 1,800 cc car for Rs. 5.8 million. The invoice value accepted by the authority is Rs. 4.5 million. On that basis Table 2 gives Rs. 11,250 annually. Using the asking price instead would give Rs. 14,500. Ask which value appears on the official calculation before comparing the totals.
Request a breakdown showing the taxable period, the base motor vehicle tax, any arrears and any federal advance tax. Check the registration number and the date through which the previous payment was recorded. An old outstanding period can make a current demand much higher than a single year’s charge.
ATL status does not change the two percentages in this ICT table. A separate amount under income tax law can require different information. Check the named section on the demand and verify <a href="/blog/filer-check-pakistan.html">filer status</a> where appropriate. Do not multiply the entire challan by a non-filer factor.
#Where does a different schedule apply?
Start with the registration authority. Living in Islamabad does not turn a Punjab registered vehicle into an ICT case. A vehicle brought from another province can have a separate clearance or transfer history. Ask the registering office which periods remain payable in each jurisdiction.
The Act lists other categories separately. A motor cab, a goods vehicle or a motorcycle requires its own classification. An engine size shared with a passenger car does not establish that the same table applies. For an electric vehicle without a stated engine capacity, request the applicable category before selecting a row.
#Estimate the cost over several years
For budgeting, hold the rate and invoice constant and count only unpaid years. For example, a 1,600 cc vehicle with an invoice of Rs. 6 million has a base charge of Rs. 15,000 a year. Three full future years at that rate cost Rs. 45,000. A 2,400 cc vehicle at the same invoice would cost Rs. 63,000 over that period.
${table(['Invoice','Three years at 0.25%','Three years at 0.35%','Extra over three years'],[2000000,2500000,3000000,3500000,4000000,4500000,5000000,5500000,6000000,6500000,7000000,7500000,8000000,8500000,9000000,9500000,10000000].map(v=>[v,v*.0075,v*.0105,v*.003].map(money)))}
These projections assume the law stays the same. They do not calculate historical arrears. An older tax period can have its own schedule and payment deadline. Ask the authority for the amount due for each past period rather than extending today’s rate backwards.
#How to resolve a mismatch
If the receipt shows another engine bracket, compare the registration certificate with the invoice. Check whether the engine has been replaced and whether the change was recorded. Keep the vehicle identification details private when asking a dealer for a general price explanation.
If the engine is right but the amount differs, divide the base annual charge by 0.0025 or 0.0035 as appropriate. A charge of Rs. 17,500 at the higher rate implies Rs. 5 million. Compare the implied figure with the invoice basis on file. This check only works with the base charge separated from other fees.
If a lifetime amount appears twice, obtain a receipt or payment reference for the earlier entry. Check the chassis and registration details against the current record. Ask the issuing authority to trace the payment before paying a second demand. A screenshot showing a debit alone may not identify which vehicle received the credit.
#Official table
${link('https://download1.fbr.gov.pk/Docs/20266291261044366FinanceAct2026.pdf','Finance Act 2026, ICT motor vehicle amendments, Table 2')} checked 23 December 2026. Match the category and period with the current official assessment before payment.`)
}

// Finance Division compendium, Annexure II, OM F.1(5)Imp/2001, pp. 232–233.
const factors=[17.6526,17.0050,16.3710,15.7517,15.1478,14.5602,13.9888,13.4340,12.8953,12.3719,11.8632,11.3684,10.8872,10.4191,9.9639,9.5214,9.0914,8.6742,8.2697,7.8778,7.4983,7.1314,6.7766,6.4342,6.1039,5.7859,5.4749,5.1854,4.9030,4.6321]
const sequence=(length,callback)=>Array.from({length},(_,i)=>callback(i))
const annual=m=>breakdown(m*12,2027).total
const compendium='https://finance.gov.pk/publications/compenduim_of_pension_rules_2018.pdf'
export function examples(p,scales){
 const extra=reference(p,scales)
 if(extra)return extra
 const detail=p.guide&&additionalExample(p.slug)
 if(detail)return detail
 const {slug,tool,grade,url}=p
 if(tool==='load')return recharge(p)
 if(tool==='pta'||slug==='pta-tax-guide-2026')return phone(p)
 if(slug==='rental-income-tax-guide-pakistan')return prose(`
#What if the tenant changes in December?
Suppose the first tenant pays Rs. 65,000 each month for five months. The property then stands empty for one month. A second tenant pays Rs. 80,000 per month from January through June. The two totals are Rs. 325,000 and Rs. 480,000. The rental record should explain all Rs. 805,000 and the vacant month.
Obtain the last payment advice from the first tenant and the first receipt from the second. A deposit returned to one tenant and a fresh deposit received from another can make the same bank statement look unusually large. Match those amounts to the lease terms rather than automatically adding them to ordinary rent.
Ask each payer for its own withholding record where appropriate. Check the amount attributed to the actual owner, the section quoted and the dates covered. The final assessment may require a wider calculation than any single tenant performed. Keep both sets of statements for the annual reconciliation.`)
 if(grade){
   const start=scalePay(grade,0,scales),next=scalePay(grade,1,scales)
   const inc=next.gross-start.gross
   return prose(`
#First increment in BPS-${grade}
Moving from the minimum to one completed increment changes monthly basic from ${money(start.basic)} to ${money(next.basic)}. With running relief, the monthly change is ${money(inc)} before tax. If it first applies in December, the seven payments through June add ${money(inc*7)} to that year’s gross.
For a covered federal retirement, a single month at the new rate contributes only one month to the <a href="/federal-government-pension-calculator-pakistan.html">24-month pension average</a>. If the eligible basic changes by ${money(next.basic-start.basic)} for the final six months, the average changes by ${money((next.basic-start.basic)/4)} with other components unchanged. At the last stage of BPS-${grade}, another ordinary step would exceed the published maximum of ${money(scales[grade][6])}. Check your stage on the fixation statement before projecting another year of increases.`)
 }
 if(tool==='bps')return prose(`
#How to read an appointment letter
A letter offering BPS-16 at the minimum puts you at Rs. 33,720 basic. The standard relief is Rs. 2,360.40. Including ordinary conveyance gives Rs. 43,580.40 before housing or medical payments. If an offer quotes Rs. 55,000 in total, ask the employer to identify the remaining Rs. 11,419.60.
Check whether each extra amount continues after a posting change. A field allowance attached to a particular assignment can end when that assignment ends. Put confirmed recurring amounts in other pay and calculate once more without temporary amounts. The gap between the two estimates is the amount at risk when you move.
For an existing employee, look for a separate order granting advance increments. Two increments on the BPS-16 scale add Rs. 5,440 to the minimum. Enter stage two and check that basic reads Rs. 39,160. A promised increase still awaiting sanction belongs in a separate planning estimate.
#How to query a difference with payroll
Quote the grade, month and stage when writing to the accounts office. List the basic, relief and conveyance figures you used. If all three agree, compare the allowance codes before asking for a change to tax. If basic differs, ask for the latest fixation date first. A revised basic can explain several differences on the same slip.`)
 if(tool==='increase'||slug==='annual-increment-chart-2027-pakistan'||slug==='bps-salary-pakistan-2026'){
   const revision=tool==='increase',chart=slug.startsWith('annual')
   return prose(`
#${revision?'Compare the first three revised pay points':chart?'December increment through June':'Compare starting pay with the fifth stage'}
${revision?'First locate your grade and count the completed increments on the old scale. The following comparison isolates the basic pay change. Each row uses the same stage on both sides. A pay cheque also reflects removed relief, revised allowances, tax and any other deductions.':chart?'For a normal increment paid from December, the tax year contains seven payments at the new rate. This comparison assumes the 7% running relief continues on the higher basic. The December 2027 amounts are projections under the current schedule. A replacement scale would change them.':'Five increments have different cash values across grades. This comparison keeps the grade fixed and adds the published step five times. It excludes any promotion or advance fixation. Use the linked grade to see the rest of the scale.'}
${table(revision?['Grade','Old minimum','New minimum','Stage 1 revised','Stage 2 revised','Basic gain at stage 2']:chart?['Grade','One step','Relief gain','Seven months basic','Seven months incl. relief']:['Grade','Starting basic','Five increments','Stage 5 basic','Stage 5 with relief and conveyance'],Object.entries(scales).map(([g,[old,oldStep,,,basic,step]])=>[link('/bps-'+g+'-salary-pakistan.html','BPS-'+g),...(revision?[old,basic,basic+step,basic+2*step,basic+2*step-old-2*oldStep]:chart?[step,step*.07,step*7,step*7*1.07]:[basic,step*5,basic+step*5,scalePay(g,5,scales).gross]).map(money)]))}
${revision?'#How to reconcile the June and July slips\nTake the old basic out of June gross and put in the revised basic. Remove discontinued allowances from the actual slip. Add the new running relief and only the change in conveyance. If an amount was already included in your June total, adding its entire replacement without removing the old amount inflates July pay.\nFor instance, BPS-1 at the minimum moves from Rs. 13,550 to Rs. 16,280. The basic gain is Rs. 2,730. New relief adds Rs. 1,139.60 and conveyance rises by Rs. 893. The estimated gain of Rs. 4,762.60 is before removing any old payments. If discontinued amounts total Rs. 2,000, the remaining gross increase is Rs. 2,762.60 before additional changes.\n'+table(['Grade','New relief at minimum','Conveyance gain','Change before offsets','If Rs. 2,000 stops'],Object.entries(scales).map(([g,a])=>{const v=scalePay(g,0,scales),change=estimate('increase',{grade:g,basic:a[0],mode:'quick'},scales).value;return ['BPS-'+g,...[v.relief,change-a[4]+a[0]-v.relief,change,change-2000].map(money)]}))+'<h2>Private salary raise after income tax</h2><p>For a private salary comparison, hold the tax year constant to isolate the effect of a raise. The examples assume twelve full months on each salary and no bonus. A midyear increase affects fewer payslips. Count the actual months at each rate before checking annual deductions.</p>'+table(['Old monthly pay','After 10% raise','Added tax','Net gain','Monthly take-home'],sequence(24,i=>{const m=50000+i*15000,next=m*1.1,tax=annual(next)/12,change=tax-annual(m)/12;return [m,next,change,next-m-change,next-tax].map(money)})):'Use the '+named('bps')+' for the current monthly figure. Check a <a href="/promotion-salary-calculator-pakistan.html">promotion fixation</a> separately if you changed grades.'}
`)
 }
 if(tool==='commutation'||tool==='pension'&&!slug.startsWith('armed')){
   const federal=slug.startsWith('federal')
   const schedule=link(compendium,'Finance Division compendium, Annexure II to the 4 September 2001 memorandum')
   const reduction=tool==='commutation'?10000:federal?15000:5000
   return prose(`
#Check the age next birthday on the federal table
${federal?`Find the date of birth on the service book and the retirement date on the sanction. Confirm which age the accounts office used for the next birthday. The ${schedule} gives the factor beside each age. Compare the exact decimal in the order with that row before checking the arithmetic.`:tool==='commutation'?`The ${schedule} lists years purchased by age next birthday. This extract covers ages 51 to 80. Confirm that your scheme uses this table and that your order permits the amount you intend to exchange.`:`The two columns on the right show what you could receive for giving up Rs. 5,000 or Rs. 10,000 a month. These figures use the federal table in the ${schedule}. If your award specifies another table, enter the factor from that award in the calculator above.`}
For an age next birthday of 60, the printed factor is 12.3719. If you have already turned 60 and the applicable age next birthday is 61, the next row reads 11.8632. The distinction changes a lump sum by ${money((12.3719-11.8632)*12*reduction)} for a monthly reduction of ${money(reduction)}.
${table(['Age next birthday','Years purchased','For '+money(reduction)+' exchanged monthly','For '+money(reduction*2)+' monthly'],factors.map((v,i)=>[i+51,v.toFixed(4),money(v*12*reduction),money(v*24*reduction)]))}
${tool==='commutation'?'#Rebuild the lump sum from the monthly difference\nSubtract the reduced monthly pension on your award from the original gross before increases or medical payments. Multiply the difference by twelve to get the annual amount surrendered. Multiply that annual amount by the full factor. Keep all four decimal places until the end.\n'+table(['Amount exchanged monthly','Annual amount','At age next birthday 59','At 60','At 61'],sequence(30,i=>{const x=(i+1)*1000;return [x,12*x,...factors.slice(8,11).map(v=>v*x*12)].map(money)})):'<p>Read the <a href="/pension-increase-2026-pakistan.html">federal pension increase examples</a> separately. Later increases do not belong in the original amount exchanged.</p>'}
#${federal?'How a pay change affects the average':'Estimate the remaining monthly income'}
${federal?'Suppose pensionable pay rose from Rs. 60,000 to Rs. 75,000 during the final two years. For each month at the higher figure, the average rises by Rs. 625. Use the row matching your service record. The last column assumes 30 qualifying years at the standard 70% basis before any reduction.':tool==='commutation'?'For a gross pension of Rs. 60,000, exchanging Rs. 10,000 leaves Rs. 50,000 a month. Exchanging Rs. 20,000 leaves Rs. 40,000. Check whether the larger exchange is permitted and compare the annual loss with the one-time payment before deciding.':'Compare the monthly amount left after surrendering a fixed rupee sum. These figures demonstrate subtraction only. Check your permitted share and any minimum pension with the sanctioning authority before making an election.'}
${federal?table(['Months at Rs. 60,000','Months at Rs. 75,000','Pay over 24 months','Average','Illustrative gross pension'],sequence(25,i=>{const total=60000*(24-i)+75000*i;return [24-i,i,money(total),money(total/24),money(total/24*.7)]})):table(['Gross pension','After '+money(reduction)+' exchange','After '+money(2*reduction),'After '+money(3*reduction),'Annual after first option'],sequence(24,i=>{const x=60000+i*5000;return [x,x-reduction,x-2*reduction,x-3*reduction,12*(x-reduction)].map(money)}))}
${tool==='commutation'?`#Before you compare two pension offers
Use one row for the starting pension, one for the portion exchanged and another for allowances that continue independently. A larger lump sum means less regular cash at the start. Compare that loss with expenses you expect to pay every month. Include medicines, rent and regular support to dependants.
If the approved order is later revised, compare the original and revised gross pension first. A change to qualifying service can alter both the amount surrendered and the amount retained. Ask for separate figures for the revised lump sum and arrears. Counting a correction as a monthly increase can overstate regular income.
Use the <a href="/pension-restoration-calculator-pakistan.html">restoration date calculator</a> only after confirming the starting date and period in the order. A decimal factor expresses years purchased. It is not a calendar date and should not be entered as a number of months.
#What if the paperwork shows a different lump sum?
Work backwards from the approved amount. Divide the lump sum by twelve and by the monthly amount exchanged to find the implied factor. For example, Rs. 1,484,628 divided by twelve and then by Rs. 10,000 gives 12.3719. Check the applicable age column, the edition of the table and the order date if your result is different.`:federal?`#What changes when a federal pay order is revised?
Suppose accounts corrects your pensionable average from Rs. 70,000 to Rs. 72,000. For the 30-year example above, gross monthly pension rises from Rs. 49,000 to Rs. 50,400. Over three full months that is a gross difference of Rs. 4,200. The amount paid into the bank depends on any changes to commutation and other entries.
Look for two dates on the revised order. The effective date tells you which months to include in the calculation. The issue date tells you when the office authorised the change. If the bank has already paid one month at the new rate, deduct that month from the arrears calculation.
For a change in the portion exchanged, ask whether the order also revises the effective date or restoration period. Copy those entries into the <a href="/pension-restoration-calculator-pakistan.html">restoration date calculator</a>. A revised basic salary alone cannot tell you when the full pension resumes.
#Does the commutation payment need a correction?
Take the difference between the two approved monthly amounts surrendered. If that difference is Rs. 500 and the factor stays at 12.3719, the change in the lump sum is Rs. 500 × 12 × 12.3719, or Rs. 74,231.40. Compare that figure with any supplementary payment before adding a claim for a shortfall.`:`#Can the smaller monthly pension cover your bills?
Suppose your gross pension is Rs. 65,000 and your regular costs are Rs. 52,000. Exchanging Rs. 5,000 leaves Rs. 60,000 each month and Rs. 8,000 after bills. Exchanging Rs. 10,000 leaves only Rs. 3,000 after bills. Both examples assume no other deductions or income.
Before choosing, include costs that arrive once a year. An annual expense of Rs. 48,000 requires setting aside Rs. 4,000 a month. In the second example, that would leave a shortfall of Rs. 1,000 each month until income or expenses change.
Check the date on which the monthly reduction ends. The <a href="/pension-restoration-calculator-pakistan.html">restoration date calculator</a> uses the effective date and approved number of months. A factor such as 12.3719 helps price the lump sum. It tells you very little about the timing of your next payment.
#Why can two people exchanging the same amount receive different sums?
The federal factor changes with age next birthday. Read across one row below to keep the monthly reduction fixed. The last column tells you how much smaller the payment would be using the age 61 factor instead of the age 60 factor. Confirm the age on your award before using either figure.`}
${table(['Monthly exchange','Annual exchange','Lump sum at age next birthday 60','Difference using 61 instead'],sequence(19,i=>{const n=reduction+(i+1)*500;return [n,n*12,n*12*factors[9],n*12*(factors[9]-factors[10])].map(money)}))}
${tool==='commutation'?'Keep the first pension credit separate from the commutation receipt. If the bank statement combines the two, request an itemised payment advice. Identify any arrears and the month they cover. Compare the second regular payment against the monthly amount on the order before treating a difference as a recurring shortfall.':federal?'If you receive a revised pension payment order, attach it to the earlier calculation. Mark the months for which the old amount was actually paid. A supplementary lump sum settles a different part of the correction from the monthly pension arrears, even if the bank credits both on the same day.':'For a couple comparing retirement dates, run a separate calculation for each person. Use each award’s own age, qualifying service and pension scheme. Add the two recurring net amounts for the household budget. Keep the one-time receipts separate so they do not inflate the amount available each month.'}`)
 }
 if(slug==='pension-increase-2026-pakistan')return prose(`
#Federal pension increase from 1 July 2026
The ${link('https://www.finance.gov.pk/circulars/circular_29072026.pdf','Finance Division order dated 29 July 2026')} grants 7% of baseline pension for covered federal pensioners. It includes those retiring on or after 1 July 2026. Paragraph 4 addresses specified family pensions and paragraph 6 excludes specified additional payments. Check the approved baseline with the pension office.
${baseline()}
#When a payment arrives late
On a baseline of Rs. 60,000 the new monthly addition is Rs. 4,200. If the first revised payment includes two earlier unpaid increases, those arrears are Rs. 8,400. The total addition that month is Rs. 12,600. The recurring increase remains Rs. 4,200.
#Reconcile the baseline with the current credit
Suppose the bank previously credited Rs. 68,000 against that Rs. 60,000 baseline. If Rs. 8,000 represents separate additions that stay unchanged, the revised ordinary credit becomes Rs. 72,200. Applying 7% to the full credit would give Rs. 72,760. The difference of Rs. 560 is exactly 7% of those other additions.
For a delayed adjustment, mark July as the first eligible month only if the order covers the pensioner from that date. A person who retired later cannot count months before pension became due. Check the first date on the pension payment order and any partial payment shown by the bank.
The following table separates the increase from the pension already being paid. For a case with four unpaid months, combine the one-month and three-month columns. Do not add a full month if a partial adjustment has already been credited.
#Examples of unpaid increases
${table(['Baseline','One month due','Two months due','Three months due','Six months due'],sequence(18,i=>{const m=15000+i*5000;return [m,m*.07,m*.14,m*.21,m*.42].map(money)}))}
#When the order covers a family pension
Paragraph 4 mentions family pensions under the specified federal schemes. Start with the beneficiary’s approved baseline. A deceased employee’s gross pension can differ from the amount sanctioned to the survivor. Ask the disbursing office to show the family award separately and confirm the date of entitlement.
If two people share an award, compare the payment schedule with each beneficiary’s record. A change in one share may be a reallocation of the family entitlement. It does not automatically establish a change in the federal increase. Keep the notification and the revised payment order together.
#What to send with an arrears request
Prepare a list of monthly amounts received, the approved monthly increase and any separate adjustment entries. Include the payment date and identify the first month with a shortfall. Ask for the baseline used by the accounts office and a month-by-month statement of recovery or arrears. A bank transaction description alone seldom shows how the pension section calculated the amount.
For a case crossing departments or shared between governments, paragraph 5 addresses allocation between the authorities. Seek clarification from the office named on the pension order before adding two separate calculations. One allocation can already be included in the amount received.`)
 if(slug==='vehicle-token-tax-guide-pakistan')return prose(`
#A quick check before renewal
Read the capacity and category on the registration card. Compare them with the period on the demand. If the amount shown is an annual charge, check whether a previous year is also outstanding. For an engine of exactly 1,000 cc, ask the registration office for the lifetime payment record. This step often resolves a mismatch before you need to compare invoice values.`)
 if(url==='/'||tool==='salary'&&!p.guide||tool==='slip'){
   const home=url==='/',slip=tool==='slip'
   return prose(`
#${home?'What will a raise leave after tax?':slip?'Match gross salary to the bank transfer':'Monthly salary after tax and payroll deductions'}
${home?'A Rs. 10,000 monthly raise adds Rs. 120,000 to annual income if it lasts the full year. Compare the two tax amounts before assuming you can spend the entire raise. A pay rise that crosses a threshold can attract two rates on different parts of the increase.':slip?'Compare the deposit date to the month on the payslip. An employer may reimburse an expense separately or deduct an earlier advance. Keep both payment references and match the gross earnings first. Use the salary slip generator only if you need a printable draft. The illustration uses a fund contribution of Rs. 3,000 and an advance recovery of Rs. 2,000. Each row assumes twelve equal taxable salaries. If the slip has a different tax figure, start with the amount actually deducted.':'Use guaranteed cash salary before comparing offers. Divide annual base pay by twelve only when the figure excludes performance awards and employer benefits. Keep the actual payment frequency in mind when comparing monthly budgets. The provident fund examples below assume contributions on gross salary. A fund based on basic salary alone will deduct less if the package includes allowances.'}
${table(home?['Current salary','Current tax','Tax after raise','Net monthly gain','Net annual gain']:slip?['Gross','Salary tax','After fund','After advance','Annual deposits']:['Gross monthly','Income tax','Net before fund','With 5% fund','With 10% fund'],sequence(home?38:48,i=>{
  const m=40000+i*10000,t=annual(m)/12,net=m-t,next=annual(m+10000)/12
  return (home?[m,t,next,10000-next+t,(10000-next+t)*12]:slip?[m,t,net-3000,net-5000,12*(net-5000)]:[m,t,net,net-m*.05,net-m*.1]).map(money)
 }))}
${home?'<p>For a move from Rs. 200,000 to Rs. 210,000 monthly, both salaries fall inside the same marginal band. The extra Rs. 120,000 attracts Rs. 24,000 tax over twelve months. The remaining Rs. 96,000 adds Rs. 8,000 to each monthly deposit before other deductions.</p><p>For a raise starting in April, only April, May and June fall in the current year. Add Rs. 30,000 to the annual total in this example. At 20%, extra tax for the three months is Rs. 6,000. A salary certificate covering the whole period will show both rates of pay.</p><p>Compare exact salaries at <a href="/blog/tax-on-2-lakh-salary-pakistan.html">two lakh</a>, <a href="/blog/tax-on-3-lakh-salary-pakistan.html">three lakh</a> or <a href="/blog/tax-on-4-lakh-salary-pakistan.html">four lakh</a>. For your own pay rise, use the private salary option in the <a href="/salary-increase-calculator-pakistan.html">salary increase calculator</a>. Compare the <a href="/blog/tax-on-5-lakh-salary-pakistan.html">Rs. 500,000 example</a> for a higher income or check the <a href="/blog/salary-tax-calculator-pakistan-vs-manual-calculation.html">manual calculation</a>.</p>':'#How a bonus changes the payslip\n'+(slip?'If your bonus slip shows a single tax deduction, compare it with an ordinary month. At Rs. 200,000 a month, a taxable Rs. 100,000 award adds Rs. 20,000 to annual tax. The deduction could include both the usual Rs. 13,000 and the full Rs. 20,000 adjustment.':'How much of a Rs. 100,000 bonus can you spend? Find your normal monthly salary in the first column. Subtract the tax in the second column from the third. The last column shows what you keep if the employer collects all the extra tax from the bonus.')+'\n'+table(['Regular salary','Annual tax without award','Annual tax with award','Tax on award','Award left'],sequence(35,i=>{const m=50000+i*15000,t=annual(m),next=breakdown(m*12+100000,2027).total;return [m,t,next,next-t,100000-next+t].map(money)}))+'<h2>Salary paid for part of the year</h2><p>'+(slip?'Check the pay period at the top of your first slip. Starting on 1 January gives you six full payments up to June. An October start gives nine. If the first payment covers fewer days, use the actual gross amount and include any taxable pay from an earlier job.':'A first job paying Rs. 100,000 a month from January through June gives you Rs. 600,000 for the year. Starting in October would give you Rs. 900,000 and Rs. 3,000 in tax. The table assumes you had no other taxable salary before this job.')+'</p>'+table(['Gross salary','Six months gross','Tax for six months','Nine months gross','Tax for nine months'],sequence(23,i=>{const m=(slip?45000:50000)+i*10000;return [m,m*6,breakdown(m*6,2027).total,m*9,breakdown(m*9,2027).total].map(money)}))}
`)
 }
 const match=slug.match(/^tax-on-([\d-]+)(-lakh)?-salary-/)
 if(match){
   const m=Number(match[1].replace('-','.'))*(match[2]?100000:1)
   return prose(`
#Starting a ${money(m)} job after July
${salaryCases[m][1]}
${table(['First month','Payslips','Taxable total','Tax for year','Tax per paid month','Net per paid month'],['July','August','September','October','November','December','January','February','March','April','May','June'].map((name,i)=>{const count=12-i,t=breakdown(count*m,2027).total;return [name,count,...[m*count,t,t/count,m-t/count].map(money)]}))}
#One-off taxable payments on ${money(m)} monthly
${awardNotes[m]}
${table(['Award','Revised annual salary','Annual tax','Extra tax','Award after tax'],sequence(40,i=>{const bonus=m*(i+1)/20,total=m*12+bonus,t=breakdown(total,2027).total;return [bonus,total,t,t-annual(m),bonus-t+annual(m)].map(money)}))}
#A fund deduction on the same gross salary
${fundNotes[m]}
Each row uses ${money(m)} as the fund base and assumes twelve equal payments. A change of one percentage point moves ${money(m/100)} per month between cash and savings. For a contribution based on basic pay, use the actual deduction shown on the slip.
${table(['Share of gross','Monthly fund','Bank transfer','Annual savings','Yearly net deposits'],sequence(15,i=>{const fund=m*(i+1)/100,net=m-annual(m)/12-fund;return [(i+1)+'%',...[fund,net,12*fund,12*net].map(money)]}))}`)
 }
 return ''
}
