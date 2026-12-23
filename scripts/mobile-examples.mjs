import {money} from '../js/estimates.mjs'
import {table,prose,link,dirbs} from './opportunities.mjs'
import {phoneOrder} from './pay-guides.mjs'

const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i+1))
const prices=[50000,60000,75000,80000,90000,100000,120000,125000,140000,150000,160000,175000,180000,200000,220000,225000,240000,250000,275000,300000,325000,350000,375000,400000,425000,450000,475000,500000]
const official=link('https://www.weboc.gov.pk/Shared/MobileDeviceDutyInformation.aspx','WeBOC mobile device duty information')
export function phone(p){
 if(p.tool==='pta'||p.slug==='pta-tax-guide-2026')return prose(`
#Use a customs assessment for the actual price
Open ${official} to look up duty on the official service. For status checks, follow the Device Verification System link on ${link(dirbs,'FBR’s DIRBS page')}. These checks answer different questions. A duty amount estimates what you must pay. Status tells you whether a particular identifier is cleared for network use.
Under the ${link(phoneOrder,'Customs General Order dated 21 March 2024')}, the accompanied baggage route for an international traveller uses DIRBS registration. Have the identity, travel and device information ready. The order describes a local SIM menu reached by dialling *8484#. It also describes the online registration route and mobile operator franchises.
Follow the instructions for your actual category. The system issues a payment slip ID for duties and taxes. Check every digit of the identifier and the amount before paying through an approved channel. Retain the payment reference until registration is confirmed. A bank debit alone does not establish the final status of both SIM slots.
#Compare an imported handset and a local phone
Write the local price in one column and the converted import price in another. Include shipping, any card conversion charges and the cost of accessories missing from one offer. Subtract the import subtotal from the local price. The difference is the maximum registration cost you could pay before the cash saving disappears.
For an imported phone costing Rs. 160,000 plus Rs. 5,000 delivery, a local quote of Rs. 210,000 leaves Rs. 45,000 for registration. If the official assessment is higher, the local offer costs less. If it is lower, check the warranty and return terms before deciding. The example does not assign a duty to any phone model.
${p.tool==='pta'?'Select Official amount in the form to enter the exact rupee assessment. For a phone already priced in rupees, use one as the conversion factor and enter the rupee cost. For a foreign purchase, use the effective exchange rate on your payment advice.':'A model name can describe several regional variants. Compare the storage, the original invoice, each identifier and the physical phone before using another buyer’s total as a price reference. Make sure that price includes the same accessories and warranty period.'}`)
  + (p.tool==='pta'?prose(`
#Purchase budgets after an assessment
The following amounts are hypothetical budgets. Choose the purchase price closest to your converted cost. Add the actual assessment in place of the example columns. These columns illustrate addition and are not passport or CNIC rates.
${table(['Purchase in rupees','With Rs. 15,000','With Rs. 30,000','With Rs. 60,000','With Rs. 100,000'],prices.map(v=>[v,v+15000,v+30000,v+60000,v+100000].map(money)))}
#Currency changes before you pay
If the seller quotes dollars, your bank and the assessment may use different conversion dates. A movement of Rs. 5 per dollar changes the purchase cost by Rs. 2,500 on a USD 500 phone. The table holds the dollar quote steady and changes only the exchange rate. No duties or bank fees are included.
${table(['Price in USD','At Rs. 270','At Rs. 275','At Rs. 280','At Rs. 285','At Rs. 290'],series(25,i=>[i*50,...[270,275,280,285,290].map(r=>money(i*50*r))]))}
#Buying a used iPhone or Samsung
Ask the seller to open the handset settings. Compare model number, storage and IMEI against the original invoice. A dual SIM or eSIM configuration may show more than one identifier. Verify each one before agreeing a price. A receipt for a different phone of the same model cannot establish clearance for this one.
For an iPhone, check our <a href="/blog/pta-tax-iphone-2026.html">iPhone registration guide</a>. For any manufacturer, follow the <a href="/blog/pta-check-imei-online-2026.html">IMEI check instructions</a>. If a result is unclear, postpone payment until the seller can establish the status through the official service.
#What to do with a difference
A seller may describe a phone as approved while quoting a price that excludes registration. Ask for both terms on the same written quote. Keep the amount paid for the handset separate from any registration payment. Confirm that the party promising registration will supply the official payment reference and a way to verify completion.
Avoid sending a passport photograph or identity document to a seller for a casual estimate. The official registration process may need documents. The budget calculator needs only amounts. If you enter an assessed figure here, the result simply adds it to the converted purchase price.`):'')
 return ''
}

const networks={
 jazz:['Jazz',25,250,'Topping up before a weekly renewal','The renewal message gives a balance requirement. Read the current balance first. If you load the whole advertised price again, part of the old credit may sit unused. Check for a previous advance that will be recovered as soon as you top up.'],
 zong:['Zong',40,500,'Buying a data bundle after using mobile data','Pause background data while checking a balance. The credit just before activation can differ from the credit immediately after recharge. A short data session can leave the account below the amount needed for a bundle. Read the confirmation before switching data back on.'],
 telenor:['Telenor',15,150,'Combining a small balance with another recharge','Compare the cash amount on the shop receipt with the recharge message. If two family members top up the same number, reconcile both messages before calculating the shortfall. Available cash balance and promotional credit can have different uses.'],
 ufone:['Ufone',60,400,'Planning several package renewals','A package that renews every seven days may renew five times in a long calendar month. Mark the actual dates. If you plan a single recharge to cover the month, keep the cost of calls outside the bundle separate from the renewal amounts.'],
 mobile:['Easyload',50,300,'Comparing a direct purchase and a balance recharge','A shop might sell a bundle directly for a fixed price or load credit onto a number. Ask which transaction is being made. For a direct purchase the price can include the relevant charges already. A balance recharge must first credit enough money for the subscription.']
}
export function recharge(p){
 const [name,opening,target,heading,scenario]=networks[p.slug.split('-')[0]]
 const paid=(target-opening)*1.15
 const keep=target/1.195
 return prose(`
#${name} balance before and after a recharge
${heading}. ${scenario}
Assume the amount available for the package is ${money(opening)} and the activation message asks for ${money(target)} of credit. The gap is ${money(target-opening)}. Multiply that gap by 1.15 to estimate a recharge of ${money(paid)}. A shop accepting only whole rupees would need at least ${money(Math.ceil(paid))} under this assumption.
The examples below use sample credit targets. They do not describe advertised ${name} bundles. Each row assumes you still have ${money(opening)} available when the payment arrives. Choose a target, check the shortfall and compare the final column with the amount on the recharge receipt.
${table(['Target balance','Additional credit needed','Advance amount','Recharge needed','Whole rupees to load'],series(28,i=>{
 const gap=i*25+target/10
 return [opening+gap,gap,gap*.15,gap*1.15,Math.ceil(gap*115/100)].map(money)
}))}
#Separate the amount shown in your balance from service usage
A balance of ${money(target)} pays for about ${money(keep)} of service before usage tax if the tariff includes a 19.5% charge. The difference is ${money(target-keep)}. That difference is part of the price when credit is spent. Deducting it again from a tax-inclusive bundle price would make the recharge estimate too high.
Suppose a price list explicitly quotes ${money(target)} before service tax. In that case the required balance increases to ${money(target*1.195)} under the same assumption. Starting from ${money(opening)}, the extra recharge is about ${money((target*1.195-opening)*1.15)}. Check the package wording before deciding which number to use.
#Budget for repeated ${name} purchases
Compare the cash required for one, two, three or four identical purchases. This table starts with ${money(opening)} once, at the beginning of the period. It assumes each subscription consumes the stated balance in full and no calls or data outside the package use extra credit.
${table(['Credit per purchase','Load once','For two purchases','For three','For four'],series(26,i=>{
 const credit=target/2+i*20
 return [credit,...[1,2,3,4].map(n=>(credit*n-opening)*1.15)].map(money)
}))}
#How to check a ${money(target)} recharge receipt
If you paid ${money(target)} in cash instead of asking for ${money(target)} in account credit, the expected addition is ${money(target/1.15)}. With the sample opening balance, that makes ${money(opening+target/1.15)} before any recovery or usage. The difference between cash and credited value is ${money(target-target/1.15)}.
Write down the time of the recharge, the balance immediately before it and the first balance afterwards. Check for automatic renewal, an emergency credit repayment or a paid subscription between those times. Compare the transaction log with the confirmation message. A later balance check cannot isolate the tax on its own.
For another tariff, switch Usage tax to Other rate and enter the percentage shown by your operator. Use zero for a comparison without usage tax. Changing this rate should leave the opening credit from a fixed recharge unchanged. It changes the amount of service that credit buys.
`)
}
