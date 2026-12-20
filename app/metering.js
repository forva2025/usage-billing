import {check,find,qty} from '../core/db.js'
function ingest(s,a,e){
 const r=find(s.periods,a.id)
 const existing=s.events.find(x=>x.org===r.org&&x.source===a.source)
 if(existing){
  check(existing.id===a.id&&+existing.units===+a.units,'Conflicting source')
  return 'Duplicate ignored'
 }
 r.units+=qty(a.units);check(Number.isSafeInteger(r.units*r.rate))
 s.events.push({...a,org:r.org})
 if(r.frozen)e('invoicing','adjust',{...r,source:a.source})
}
export default {seed:{periods:[],events:[]},actions:{
 start(s,a){s.periods.push({...a,units:0,frozen:false})},
 ingest,
 batch(s,a,e){
  const entries=a.items.split(',')
  check(entries.length<=100)
  for(const item of entries){
   check(/^[\w.-]+:\d+$/.test(item),'Use source:units pairs')
   const [source,units]=item.split(':')
   ingest(s,{id:a.id,source,units},e)
  }
 },
 reconcile(s,a){
  const r=find(s.periods,a.id)
  const total=s.events.filter(x=>x.id===r.id).reduce((n,x)=>n+Number(x.units),0)
  check(total===r.units,'Usage discrepancy')
  return 'Matched '+total+' units'
 },
 freeze(s,a,e){const r=find(s.periods,a.id);check(!r.frozen);r.frozen=true;e('invoicing','draft',r)}
}}
