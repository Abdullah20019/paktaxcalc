import {money} from './estimates.mjs'
export function ledger(data,x){
 const {label,value,rows,note,split}=data
 const fmt=n=>typeof n==='number'?money(n):String(n).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const stages=data.stages?'<details><summary>Basic pay by stage</summary>'+data.stages.map(([i,v])=>'<div class="line"><span>Stage '+i+(i===x.stage?' (selected)':'')+'</span><b>'+money(v)+'</b></div>').join('')+'</details>':''
 const row=([k,n])=>'<div class="line"><span>'+k+'</span><b>'+fmt(n)+'</b></div>'
 const bands=rows.filter(([k])=>k.startsWith('Band')||k==='Surcharge')
 const total=split.reduce((s,v)=>s+v,0)
 const graph=total?'<div class="split" aria-hidden="true">'+split.map(v=>'<i style="flex:'+v+'"></i>').join('')+'</div><div class="legend">Take-home <span>Tax</span><span>Deductions</span></div>':''
 return '<div class="ledger"><div class="row"><h2>'+label+'</h2>'+(x.year?'<small>FY '+(x.year-1)+'-'+x.year.slice(-2)+'</small>':'')+'</div><strong>'+fmt(value)+'</strong>'+graph+rows.filter(r=>!bands.includes(r)).map(row).join('')+(bands.length?'<details><summary>Annual tax by slab</summary>'+bands.map(row).join('')+'</details>':'')+stages+'<small>'+note+'</small></div>'
}
