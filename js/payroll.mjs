// FBR withholding card, Tax Year 2027. Each row describes a specific case.
export const payments = {
 salary:['Salary · 149 (monthly)'],
 rent:['Rent · 155 individual / AOP (annual)'],
 companyRent:['Rent · 155 company',15,30],
 goods:['Goods · 153 ordinary non-company',5.5,11],
 supply:['Goods · 153 ordinary company',5,10],
 professional:['Services · 153 independent professional',15,30],
 it:['Services · 153 qualifying IT',4,8],
 service:['Services · 153 residual category',14,28],
 contract:['Contract · 153 other non-company',8,16],
 company:['Contract · 153 company',7.5,15],
 dividend:['Dividend · 150 ordinary',15,30],
 bank:['Profit on debt · 151 bank deposit',20,40],
 commission:['Commission · 233 general',12,24],
 advertising:['Commission · 233 advertising agent',10,20]
}
export function withholding(key,amount,atl,breakdown){
 if(key==='salary')return breakdown(amount*12,2027).total/12
 if(key==='rent'){
   const tax=amount<=300000?0:amount<=600000?(amount-300000)*.05:
     amount<=2000000?15000+(amount-600000)*.1:155000+(amount-2000000)*.25
   return atl?tax:tax*2
 }
 return amount*payments[key][atl?1:2]/100
}
export function scalePay(grade,stage,scales){
 const [,,,limit,start,step]=scales[grade]
 if(!Number.isInteger(stage)||stage<0||stage>limit)throw new RangeError('Choose a whole stage from 0 to '+limit+' for BPS-'+grade+'.')
 const basic=start+step*stage
 const relief=basic*.07
 const travel=grade<=4?2678:grade<=10?2898:grade<=15?4284:7500
 return {basic,relief,travel,gross:basic+relief+travel}
}

// For TY 2027 the net salary increases at every step, including band edges.
export function requiredGross(target,deductions,pf,breakdown){
 const net=g=>g*(1-pf/100)-breakdown(g*12,2027).total/12-deductions
 let low=0,high=Math.ceil(8*(target+deductions))
 while(low<high){
  const mid=Math.floor((low+high)/2)
  if(net(mid)+1e-7>=target)high=mid
  else low=mid+1
 }
 return low
}
