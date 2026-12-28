import {breakdown,money} from '../js/estimates.mjs'
import {scalePay} from '../js/payroll.mjs'

// Keep the full precision used by the calculator until displaying a value.
export function gradeExample(grade,scales,calculator){
 const [,,,limit,start,step]=scales[grade]
 const pay=i=>scalePay(grade,i,scales)
 const gross=i=>money(pay(i).gross)
 const basic=i=>money(pay(i).basic)
 const tax=i=>breakdown(12*pay(i).gross,2027).total/12
 const gap=i=>money(50000-pay(i).gross)
 const gain=i=>money(step*1.07-tax(i)+tax(i-1))
 const top=pay(limit)
 const example={
  1:()=>`A new appointment at the minimum shows ${basic(0)} basic. If your slip shows ${basic(2)}, the difference covers two increments. Follow row 2 across to ${gross(2)} gross. Use the ${calculator} to add any taxable house rent shown separately on your slip.`,
  2:()=>`Suppose your BPS-2 slip shows ${basic(9)} basic. Subtract ${money(start)} and divide by ${money(step)}. The result is nine completed increments, even though you are looking at the tenth pay point. Enter 9 in the ${calculator} to reproduce this row.`,
  3:()=>`How much does conveyance add to BPS-3 pay? At the minimum, basic and relief come to ${money(pay(0).gross-pay(0).travel)}. With conveyance the total reaches ${gross(0)}. If your office provides transport, check your entitlement before including that allowance in the ${calculator}.`,
  4:()=>`At the BPS-4 maximum, another ${gap(limit)} of taxable income each month would bring annual pay to Rs. 600,000. An allowance paid only once has a much smaller effect. Use the ${calculator} for regular allowances and count any arrears separately when checking the year.`,
  5:()=>`Look at the last three rows. With 28 increments, BPS-5 gross is ${gross(28)}. The next increment takes it to ${gross(29)}, just above Rs. 50,000. The ${calculator} shows how much tax applies if you draw that amount for all twelve months.`,
  6:()=>`The tax column first changes after 25 increments. What if you earned the previous amount for half the year? Six months at ${gross(24)} and six at ${gross(25)} give annual pay of ${money(6*(pay(24).gross+pay(25).gross))}. Use the ${calculator} to check each monthly figure separately.`,
  7:()=>`A BPS-7 employee with 22 increments earns ${gross(22)} before other allowances. Just ${gap(22)} more in regular taxable pay brings the monthly total to Rs. 50,000. Try your own allowances in the ${calculator} if tax appears earlier on your slip than it does here.`,
  8:()=>`If your basic is ${basic(20)}, the tax column assumes you earned ${gross(20)} every month. An increment halfway through the year leaves some months at ${gross(19)}. Check both rows in the ${calculator} before asking accounts about a smaller deduction.`,
  9:()=>`With 18 increments, annual pay on these three lines is ${money(pay(18).gross*12)}. Only ${money(pay(18).gross*12-600000)} exceeds the exemption. Divide the tax on that excess by twelve to check the ${money(tax(18))} monthly estimate in the ${calculator}.`,
  10:()=>`Halfway through BPS-10, basic pay reaches ${basic(15)}. Including relief and conveyance leaves only ${gap(15)} a month before the exemption runs out. If you also receive a duty allowance, enter the taxable part in the ${calculator} to see when withholding starts.`,
  11:()=>`A BPS-11 appointment can change your travel allowance as well as basic pay. The table includes ${money(pay(0).travel)} for conveyance, compared with ${money(scalePay(10,0,scales).travel)} in BPS-10. Use the approved basic on your new order in the ${calculator}. Adding both travel amounts would overstate your pay.`,
  12:()=>`Find ${basic(12)} in the basic column. A full year there produces ${money(tax(12)*12)} in salary tax. A December increment gives you only seven months at that rate of pay. Check the preceding five months at ${basic(11)} in the ${calculator} before estimating the June balance.`,
  13:()=>`At ten increments, monthly gross reaches ${gross(10)}. An employee who joins in January and earns this amount through June has only ${money(pay(10).gross*6)} from this post for the tax year. The ${calculator} assumes a full year, so check earlier employment separately.`,
  14:()=>`The final increment takes gross pay from ${gross(29)} to ${gross(30)}. That puts just ${money(top.gross*12-1200000)} of a full year’s salary in the 11% band. The ${calculator} applies the lower rates to the rest, leaving a monthly gain of ${gain(30)}.`,
  15:()=>`Two BPS-15 employees can earn the same increment and keep different amounts. The sixth brings home an extra ${gain(6)} a month. The twenty-sixth adds ${gain(26)} after tax. Use the ${calculator} to compare adjacent rows with your actual allowances held constant.`,
  16:()=>`At the minimum, BPS-16 basic plus relief comes to ${money(pay(0).gross-pay(0).travel)}. Conveyance brings that to ${gross(0)}. With three increments gross reaches ${gross(3)} and tax starts on these components. Use the ${calculator} to see how a different starting point changes your first payslip.`,
  17:()=>`At seven increments, annual pay is ${money(pay(7).gross*12)}. The eighth pushes part of the increase into the 11% band. Compare the two net figures in the ${calculator}. The difference of ${gain(8)} is what the step adds each month before fund deductions.`,
  18:()=>`Compare the fourth increment with the nineteenth. At ${gross(4)} gross, monthly tax first passes Rs. 500. At ${gross(19)}, annual tax first passes Rs. 116,000. Use the ${calculator} to check the effect of a recurring allowance near either boundary.`,
  19:()=>`An officer at ${basic(10)} basic earns ${money(pay(10).gross*12)} over a full year. One more increment brings annual pay to ${money(pay(11).gross*12)}. The ${calculator} applies 20% only to the part above Rs. 2.2 million. The monthly increase after tax is ${gain(11)}.`,
  20:()=>`Suppose your BPS-20 basic rises from ${basic(5)} to ${basic(6)} in December. The gross increase including relief is ${money(step*1.07)} per month. Seven such payments add ${money(step*1.07*7)} by June. To check withholding, use the ${calculator} for each rate of pay and combine the five earlier months with the seven later ones.`,
  21:()=>`The annual total first passes Rs. 3.2 million after twelve increments. At that point only ${money(pay(12).gross*12-3200000)} attracts 25%. If your slip shows less tax than the ${calculator}, check the effective date on the order. Months at the previous basic of ${basic(11)} still count towards the same year.`,
  22:()=>`At the ceiling, twelve payments of ${gross(limit)} come to ${money(top.gross*12)} before any other allowances. That leaves ${money(4100000-top.gross*12)} of annual income before the 29% band begins. Enter recurring taxable allowances in the ${calculator} and compare the remaining margin with any one-off taxable payment on your certificate.`
 }
 return example[grade]()
}


export const salaryCases={
 50000:[
 'A final settlement can include unpaid wages. If you move to another Rs. 50,000 job without a break, even one extra taxable payment can take you over the exemption.',
 'Joining in August gives you eleven full payments by June, or Rs. 550,000. That leaves room for Rs. 50,000 of other taxable salary before any tax arises. If July was your last month with an earlier employer, include the pay on that certificate before using the August row.'],
 75000:[
 'A new employer may see only the part of the year when you worked there. Two six-month jobs at Rs. 75,000 each still add up to Rs. 900,000. The annual tax on that combined pay is Rs. 3,000.',
 'A five-month contract from February to June pays Rs. 375,000. It leaves Rs. 225,000 of the exemption unused if this was your only salary. Look at the month column as a count of full payments. Replace the first payment with the actual amount if you joined halfway through February.'],
 100000:[
 'If the July to December certificate shows Rs. 600,000 with no tax collected, another six payments of Rs. 100,000 leave all Rs. 6,000 to recover. That could mean Rs. 1,000 per month until June.',
 'A January start and a December start differ by a full payslip. Six payments reach the exemption exactly. The seventh adds Rs. 1,000 in annual tax. These rows assume no earlier salary. Check whether the December slip covers a full month before using the seven-payment average.'],
 150000:[
 'Check the taxable total on the old employer’s certificate. Three months at Rs. 150,000 add Rs. 450,000 to the new employer’s projection. A final settlement can change that figure, so use the certificate if the amounts differ.',
 'Starting in October leaves nine payments through June. The first eight add up to Rs. 1.2 million. The ninth adds Rs. 16,500 in tax at 11%, bringing the total to Rs. 22,500. With no earlier taxable earnings, that averages Rs. 2,500 across the nine payslips.'],
 200000:[
 'A change of jobs can leave two certificates for the same month. Include pay for days worked at each office, then check whether either certificate already includes a separate settlement cheque.',
 'Eleven full payments at Rs. 200,000 reach Rs. 2.2 million exactly. Compare August with July. The additional month takes tax from Rs. 116,000 to Rs. 156,000. If you joined in August after a paid July elsewhere, the eleven-month row covers only your new job.'],
 300000:[
 'On a move between employers, compare year-to-date tax on the last slip with the annual certificate. They can show the same deduction. Giving payroll both documents should never double the credit.',
 'Four full months from March produce Rs. 1.2 million and Rs. 6,000 of tax. Starting one month earlier adds Rs. 300,000 at 11%. The five-month bill becomes Rs. 39,000. Add any earlier salary to the annual total before applying the slabs if this was a transfer.'],
 400000:[
 'If your former employer pays commission after you leave, check whether the final certificate includes it. Record the gross commission and any related withholding together. The bank transfer alone shows only the cash you received.',
 'A November appointment gives eight full months at Rs. 400,000 and reaches the Rs. 3.2 million boundary in June. An October appointment adds a ninth month at 25%, taking tax from Rs. 316,000 to Rs. 416,000. Both figures assume this was the only taxable pay in the year.'],
 500000:[
 'If you change jobs at the same salary, compare the two certificates with the Rs. 6 million annual figure. Look for a joining award or a gap between contracts before questioning the tax deduction.',
 'With eleven payments, pay reaches Rs. 5.5 million. The twelfth payment straddles two bands. Its first Rs. 100,000 attracts Rs. 29,000, and its remaining Rs. 400,000 attracts Rs. 128,000. That explains the Rs. 157,000 difference between the August and July rows when there is no earlier income.']
}

export function methodFor(p,defaults){
 if(p.slug==='salary-after-tax-calculator-pakistan')return [
 'Which figure on the offer is your monthly salary?',
 'An annual package of Rs. 1.8 million works out to Rs. 150,000 a month only if the whole package is paid in twelve equal instalments. Look for separate lines for employer contributions, insurance and performance pay.',
 'Suppose the package includes Rs. 120,000 that the employer pays directly into a fund. That leaves Rs. 140,000 a month in cash salary before tax. Start with the taxable figure payroll confirms. Enter only your own contribution under employee deductions.']
 if(p.slug.startsWith('armed-forces-pension'))return [
 'Reading an armed forces pension award',
 'Find the pensionable amount and the sanctioned percentage on your service record. If the award already gives a gross monthly pension, applying the percentage to that figure again would cut the pension twice.',
 'For example, an award showing Rs. 60,000 gross and Rs. 45,000 after commutation leaves Rs. 15,000 exchanged each month. A separate medical allowance in the bank credit can hide that difference. Use the two amounts on the order when checking the lump sum.']
 if(p.slug.startsWith('federal-government-pension'))return [
 'Which months count towards federal pensionable pay?',
 'Start at the retirement date and work back through the 24 months covered by your service statement. Against each month, copy the pensionable emoluments approved by accounts. A single credit for arrears may cover several earlier months.',
 'For example, a correction adding Rs. 2,400 to each of four months raises the two-year total by Rs. 9,600. Dividing by 24 gives a Rs. 400 increase in the average. Check whether the revised statement already includes that adjustment before entering it.']
 return defaults
}

// These examples point to specific rows in the award and savings tables.
export const awardNotes={
 50000:'The first row adds Rs. 2,500 to the annual Rs. 600,000. Only the award attracts tax, so Rs. 25 goes to tax and Rs. 2,475 remains. If the payment also covers expenses, check which part payroll has recorded as taxable before reading across the table.',
 75000:'Even the largest payment in this table leaves you in the 1% band. A double salary award adds Rs. 150,000 to your usual Rs. 900,000, bringing annual pay to Rs. 1,050,000. Compare Rs. 1,500 in extra tax with the amount deducted from your bonus slip.',
 100000:'At Rs. 1 lakh a month the regular salary uses up the whole 1% band. Look at the half-month award of Rs. 50,000. It adds Rs. 5,500 in tax, leaving Rs. 44,500. The ordinary monthly tax of Rs. 500 has already been included in the annual figure.',
 150000:'If the employer promises a quarter of one month’s salary, find Rs. 37,500 below. The extra tax is Rs. 4,125. The Rs. 33,375 left is in addition to regular take-home pay. For a bonus based only on basic pay, first calculate the rupee award shown on the letter.',
 200000:'An award of Rs. 20,000 is one tenth of this monthly salary. The annual bill rises by Rs. 4,000, so the bonus adds Rs. 16,000 to cash pay. For two payments in the same year, use their combined amount and compare the total additional tax with the two deductions.',
 300000:'The year starts with Rs. 3.6 million of regular salary. A Rs. 500,000 award would take it exactly to the next boundary. Compare the Rs. 495,000 and Rs. 510,000 rows. Only the final Rs. 10,000 in the second case attracts 29%.',
 400000:'Two months of salary as a performance award bring annual pay to Rs. 5.6 million. The entire Rs. 800,000 bonus still fits within the 29% band. Any further taxable incentive in the same year would start in the next band, even if it comes on a separate payslip.',
 500000:'The largest award shown is Rs. 1 million, bringing total salary to Rs. 7 million. The extra tax on that award is Rs. 320,000. If payroll offers a larger incentive, the portion above Rs. 7 million falls in the 35% band. Check the annual total before comparing bonus offers.'
}
export const fundNotes={
 50000:'If your bank shows Rs. 47,500 after a full month, compare the 5% row with the fund statement. Rs. 2,500 saved each month would give you Rs. 30,000 of employee contributions by June. The difference from gross salary can be explained entirely by savings in this case.',
 75000:'Raising a voluntary contribution from 4% to 6% would move Rs. 1,500 from your monthly bank deposit to the fund. Over twelve payments that is Rs. 18,000 more in savings. The annual tax stays at Rs. 3,000 in both rows because this comparison assumes no separate tax credit.',
 100000:'A payslip showing Rs. 500 in tax and Rs. 5,000 in a provident fund gives you Rs. 94,500 in the bank. Look for the 5% row. If payroll says the rate is 10%, ask whether it used a basic salary of Rs. 50,000 as the contribution base.',
 150000:'The 5% row assumes Rs. 7,500 goes to the fund each month. If your fund statement shows only Rs. 5,000, divide that amount by 0.05. The implied contribution base is Rs. 100,000. Check the basic salary line before treating the difference as missing savings.',
 200000:'Suppose you need Rs. 175,000 per month after salary tax and savings. The Rs. 13,000 tax leaves Rs. 187,000 before the fund. You have Rs. 12,000 available for contributions, equivalent to 6% of gross. Compare the next row to see how a higher rate affects that budget.',
 300000:'If the payroll team rounds monthly tax to Rs. 34,667, twelve deductions would total Rs. 416,004. The annual tax is Rs. 416,000. The table keeps the full decimal amount until the final step. A few rupees of year-end adjustment can come from rounding alone.',
 400000:'If you put Rs. 40,000 into the fund each month, use the 10% row. The Rs. 62,000 salary tax and the Rs. 40,000 contribution leave Rs. 298,000 for other expenses. Track the Rs. 480,000 annual contribution separately from any amount the employer adds.',
 500000:'An 8% employee contribution takes Rs. 40,000 from the Rs. 408,000 left after monthly tax. The bank receives Rs. 368,000. If the employer matches your contribution, the fund statement may show two entries. Only the employee share reduces the take-home amount in this table.'
}
