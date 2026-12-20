import {check,find,qty} from '../core/db.js'
const cost=r=>Math.max(0,r.units-r.included)*r.rate
export default {seed:{invoices:[],adjustments:[]},actions:{
 draft(s,a){s.invoices.push({...a,totalMinor:cost(a),status:'draft'})},
 finalize(s,a){const r=find(s.invoices,a.id);check(r.status==='draft');r.status='final'},
 adjust(s,a){
  const r=find(s.invoices,a.id)
  const prior=s.adjustments.filter(x=>x.id===a.id).reduce((n,x)=>n+x.amount,0)
  s.adjustments.push({id:a.id,source:a.source,amount:cost(a)-prior-r.totalMinor})
 }
}}
