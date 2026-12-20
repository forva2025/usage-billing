import {check,find,qty} from '../core/db.js'
export default {seed:{contracts:[]},actions:{
 renew(s,a,e){
  const old=find(s.contracts,a.id)
  const date=new Date(old.month+'-01T00:00:00Z')
  date.setUTCMonth(date.getUTCMonth()+1)
  const month=date.toISOString().slice(0,7)
  check(!s.contracts.some(x=>x.org===old.org&&x.month===month),'Already scheduled')
  const r={org:old.org,id:String(s.contracts.length+1),month,plan:a.plan,included:a.plan==='Starter'?1000:5000,rate:a.plan==='Starter'?2:1}
  s.contracts.push(r);e('metering','start',r)
 },
 open(s,a,e){check(/^\d{4}-(0[1-9]|1[0-2])$/.test(a.month)&&!s.contracts.some(r=>r.org===a.org&&r.month===a.month))
 const r={...a,id:String(s.contracts.length+1),included:a.plan==='Starter'?1000:5000,rate:a.plan==='Starter'?2:1}
 s.contracts.push(r);e('metering','start',r)}
}}
