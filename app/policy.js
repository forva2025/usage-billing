import {identity,allowRead} from '../core/boundary.js'
export const roles={
 "subscriptions.open": "operator",
 "metering.ingest": "operator",
 "metering.freeze": "admin",
 "invoicing.finalize": "admin",
 "subscriptions.renew": "operator",
 "metering.batch": "operator",
 "metering.reconcile": "operator"
}
const cols={
 "subscriptions": [
  "contracts"
 ],
 "metering": [
  "periods",
  "events"
 ],
 "invoicing": [
  "invoices",
  "adjustments"
 ]
}
import {requireValue} from '../core/access.js'
const owners={renew:['contracts','org'],batch:['periods','org'],ingest:['periods','org'],reconcile:['periods','org']}
export function bind(cmd,user){
 if(user.demo)return
 for(const field of ['org'])if(Object.hasOwn(cmd.args,field))cmd.args[field]=user.name
 if(cmd.op==='read')cmd.args.user=user.name
}
export function authorize(state,cmd){
 const user=cmd.principal
 identity(user)
 const minimum=roles[cmd.to+'.'+cmd.op]
 requireValue(minimum&&(user.role==='admin'||user.role==='operator'&&minimum==='operator'),403,'Operation denied')
 if(user.role==='admin')return
 const rule=owners[cmd.op]
 if(!rule){
  requireValue(sharedOperations.has(cmd.to+'.'+cmd.op),403,'Unclassified operation')
  return
 }
 const [collection,field]=rule
 const record=state[collection]?.find(x=>x.id===cmd.args.id)
 const owner=record?.[field]
 const shared=false
 requireValue(record&&(owner===user.name||shared),403,'Resource access denied')
}
export function projectView(service,data,user){
 allowRead(service,user)
 data=Object.fromEntries(Object.entries(data).filter(([k])=>cols[service].includes(k)))
 if(user.role==='admin')return data
 const own=(collection,key)=>{data[collection]=data[collection].filter(x=>x[key]===user.name)}
 if(service==='subscriptions')own('contracts','org')
 if(service==='metering'){own('periods','org');own('events','org')}
 if(service==='invoicing'){own('invoices','org');data.adjustments=data.adjustments.filter(x=>data.invoices.some(r=>r.id===x.id))}
 return data
}

const sharedOperations=new Set([
 "subscriptions.open"
])
