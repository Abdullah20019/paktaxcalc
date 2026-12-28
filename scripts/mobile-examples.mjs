import {money} from '../js/estimates.mjs'
import {table,prose,link,dirbs} from './opportunities.mjs'
import {phoneOrder} from './pay-guides.mjs'

const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i+1))
const prices=[50000,60000,75000,80000,90000,100000,120000,125000,140000,150000,160000,175000,180000,200000,220000,225000,240000,250000,275000,300000,325000,350000,375000,400000,425000,450000,475000,500000]
const official=link('https://www.weboc.gov.pk/Shared/MobileDeviceDutyInformation.aspx','WeBOC mobile device duty information')
export function phone(p){
 if(p.tool==='pta')return prose(`
#Enter the purchase price and the duty separately
Select Official amount and enter the duty shown for the device in ${official}. For a rupee purchase, enter the price and use 1 as the conversion rate. For a foreign purchase, divide the rupees charged by the card issuer by the original price in dollars. If this rate already includes conversion costs, leave them out of your additional expenses.
A phone priced at USD 600 costs Rs. 168,000 at an example rate of Rs. 280. If the card statement shows Rs. 170,400, use Rs. 284 per dollar instead. That Rs. 2,400 difference belongs to the purchase price. It does not tell you whether the registration charge changed.`)
   + purchaseTables()
 if(p.slug==='pta-tax-guide-2026')return prose(`
#Use a customs assessment for the actual price
Open ${official} to look up duty on the official service. For status checks, follow the Device Verification System link on ${link(dirbs,'FBR’s DIRBS page')}. These checks answer different questions. A duty amount estimates what you must pay. Status tells you whether a particular identifier is cleared for network use.
Under the ${link(phoneOrder,'Customs General Order dated 21 March 2024')}, the accompanied baggage route for an international traveller uses DIRBS registration. Have the identity, travel and device information ready. The order describes a local SIM menu reached by dialling *8484#. It also describes the online registration route and mobile operator franchises.
Follow the instructions for your actual category. The system issues a payment slip ID for duties and taxes. Check every digit of the identifier and the amount before paying through an approved channel. Retain the payment reference until registration is confirmed. A bank debit alone does not establish the final status of both SIM slots.
#Compare an imported handset and a local phone
Write the local price in one column and the converted import price in another. Include shipping, any card conversion charges and the cost of accessories missing from one offer. Subtract the import subtotal from the local price. The difference is the maximum registration cost you could pay before the cash saving disappears.
For an imported phone costing Rs. 160,000 plus Rs. 5,000 delivery, a local quote of Rs. 210,000 leaves Rs. 45,000 for registration. If the official assessment is higher, the local offer costs less. If it is lower, check the warranty and return terms before deciding. The example does not assign a duty to any phone model.
A model name can describe several regional variants. Compare the storage, invoice and each identifier with the physical phone. Ask whether the price includes the same accessories and warranty period.`)
 return ''
}
function purchaseTables(){
 return prose(`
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
Avoid sending a passport photograph or identity document to a seller for a casual estimate. The official registration process may need documents. The budget calculator needs only amounts. If you enter an assessed figure here, the result simply adds it to the converted purchase price.`)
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
#${heading} on ${name}
${scenario}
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
${loadCase(p).checks}

`)
}

// Examples use sample balance requirements, never advertised bundle prices.
const cases={
 jazz:{
  method:['Why a Jazz renewal can fail after a recharge',
   'Suppose the Jazz renewal message asks for Rs. 250 in your main balance. A Rs. 250 recharge from zero credits about Rs. 217.39 after advance tax. You would still be Rs. 32.61 short when the package tries to renew.',
   'Select Desired balance and enter Rs. 250 to get Rs. 287.50 in required load. If you already have usable main balance, enter only the shortfall. A direct purchase through a wallet may quote a final package price instead.'],
  target:'Read across the Rs. 250 row. The middle figure buys Rs. 250 of credit. The larger figure buys Rs. 250 of service before usage tax. When Jazz quotes the balance required for renewal, choose the credit figure. The extra column assumes a tariff that adds 19.5% on top.',
  receipt:'On the Rs. 500 row, the advance amount and the credited balance should add up to the Rs. 500 payment. A renewal that runs straight away will reduce the balance you see afterwards.',
  checks:`If Jazz deducts an advance repayment before the renewal, add that recovery to the balance you need. For example, Rs. 20 due on an earlier advance raises a Rs. 225 credit gap to Rs. 245. At 15%, you would need Rs. 281.75 in load to cover both.
Look at the times on the Jazz recharge and renewal messages. If credit arrived after the renewal attempt, check whether the bundle has activated before using mobile data. A second payment could leave you with more main balance than you meant to buy.`,
  faq:['Does a JazzCash payment always add Jazz balance?','Check the transaction type on the receipt. A package purchase can activate a bundle directly. A prepaid recharge adds main balance, from which a later renewal may be deducted.']
 },
 zong:{
  method:['How much Zong balance is available for data?',
   'The balance shown immediately after a Zong recharge is the figure to compare with a package requirement. A data counter in MB tells you how much of a bundle remains. You cannot add those units to your rupee balance.',
   'If you want Rs. 500 of main balance and have no credit left, enter Rs. 500 under Desired balance. The result is Rs. 575 in load. Switch to Desired usable value only when comparing a service price that excludes usage tax.'],
  target:'For a tax-inclusive Zong data package, first confirm the amount deducted from your main balance. The middle column converts that requirement to a recharge. The final column assumes an additional 19.5% charge when you spend the credit. Using it for an inclusive price would overstate the budget.',
  receipt:'Find the cash amount on your Zong receipt in the first column. Compare the credited amount with the original confirmation message, before any data session or package deduction appears.',
  checks:`A short data session can explain a failed activation. Suppose you had Rs. 40 when you worked out the recharge, but only Rs. 32 remained when the money arrived. A payment based on the original balance leaves you Rs. 8 short. At the example rate, another Rs. 9.20 in load would cover that gap.
Before paying again, check whether the package has already activated. If the data allowance increased and the main balance dropped at the same time, compare the debit with the package confirmation. Keep the time of the transaction if you need to query the amount.`,
  faq:['How do I calculate Zong load for Rs. 300 of balance?','Starting from zero, Rs. 345 buys Rs. 300 of credit at the 15% advance rate. If you have Rs. 40 available, only Rs. 260 needs funding, which takes Rs. 299 of load.']
 },
 telenor:{
  method:['Two Telenor payments on the same number',
   'One person loads Rs. 100 and another sends Rs. 50. At 15% advance tax, the separate credits are about Rs. 86.96 and Rs. 43.48. The calculator treats Rs. 150 as one payment and rounds the result to Rs. 130.43.',
   'The one-paisa difference comes from rounding each transaction separately. If the gap is several rupees, compare the payment times with any advance repayment or package activation before assuming the tax rate changed.'],
  target:'For a Telenor package requiring Rs. 150 in the account, the middle column shows a load of Rs. 172.50 from zero. The last column answers a different question. It allows for another 19.5% when you spend the credit on a service quoted before tax.',
  receipt:'If your shop receipt lists two numbers, match each line with its own recharge message. Calculate the credit on each SIM separately. Money sent to a second SIM cannot fund a renewal on the first.',
  checks:`When a relative sends a top-up, ask for the amount paid and the last few digits of the receiving number. A wallet transfer and a prepaid recharge can have similar receipts. Only include completed prepaid transactions in the amount you enter here.
If the first Rs. 100 payment reached your account but the second is pending, work from the confirmed balance. Check the missing payment reference with the sender before asking for a replacement. Counting a pending transaction can make a package look affordable when the usable balance still falls short.`,
  faq:['Can I use promotional credit for a Telenor renewal?','Only include credit the package terms allow you to spend on that renewal. If the offer restricts a bonus to selected calls, leave it out of the main balance you use for this calculation.']
 },
 ufone:{
  method:['Budgeting for Ufone weekly renewals',
   'Mark each renewal date before deciding what to load. A seven-day package due on the 2nd could also renew on the 9th, 16th, 23rd and 30th. That makes five debits in a single month.',
   'If each renewal takes Rs. 400 of balance, four cost Rs. 1,600 and five cost Rs. 2,000. Select Desired balance and enter the total less any available credit. Allow separately for calls or data outside the package.'],
  target:'The Rs. 400 row gives you the cost of funding a single renewal from zero. Use the middle figure when Ufone states the final deduction from balance. Use the last figure for a price before the assumed 19.5% usage charge. Check the expiry date as well as the price.',
  receipt:'Use the Rs. 1,000 example to check a larger Ufone payment. If you spread the payment across the month, add the individual credits before subtracting the renewals already paid.',
  checks:`If a renewal fails in the final week, go back to the first debit of the month. An early renewal may have used credit you had set aside for the last week. Record each activation date and the amount deducted, including any separate add-on you bought during the period.
For a fifth Rs. 400 renewal, the extra recharge from zero is Rs. 460 at the assumed advance rate. If the bundle expires before the next planned payment, check the available balance again. An out-of-bundle call can change the amount you need to load.`,
  faq:['How much Ufone load covers two Rs. 400 renewals?','Together they need Rs. 800 of credit. With Rs. 60 already available, the gap is Rs. 740. Multiply by 1.15 to get Rs. 851 in load, assuming no other deductions.']
 },
 mobile:{
  method:['Why Rs. 100 of load gives two different results',
   'Rs. 86.96 is the credit you expect to see after paying Rs. 100. The cash price already includes the 15% advance tax. Divide the payment by 1.15 to find the credit. Subtracting Rs. 15 from the payment would give the wrong balance.',
   'Rs. 72.77 is the service value if a 19.5% usage charge applies when you spend that credit. A package advertised at a final price may already include usage tax. Check the offer before adding it again.'],
  target:'Start with the wording on the price list. If it says you need Rs. 200 of balance, the middle column gives Rs. 230 of load. If it quotes Rs. 200 before usage tax, the last column also allows for the assumed 19.5% on the service.',
  receipt:'Advance tax plus the credited amount equals the cash paid. The final column shows how much service that credit buys at the example usage rate. It is not a second credit to add to your balance.',
  checks:`Write down the time of the recharge, the balance immediately before it and the first balance afterwards. Check for automatic renewal, an emergency credit repayment or a paid subscription between those times. Compare the transaction log with the confirmation message. A later balance check cannot isolate the tax on its own.
For another tariff, switch Usage tax to Other rate and enter the percentage shown by your operator. Use zero for a comparison without usage tax. Changing this rate leaves the opening credit from a fixed recharge unchanged. It changes the amount of service that credit buys.`,
  faq:['How much credit does a Rs. 115 Easyload recharge add?','The 15% tax-inclusive example gives Rs. 100 of account credit. The cash difference is Rs. 15. A recovery or immediate package activation can reduce the balance you see.']
 }
}
export const loadCase=p=>cases[p.slug.split('-')[0]]
