import React from 'react'
export default function Focus({s,submit,forms}){
 const records=s.metering.periods
 const allowed=forms.some(f=>f[0]==="metering"&&f[1]==="reconcile")
 return <article className="focus">
  <h2>Period reconciliation</h2>
  {!records.length&&<p>Open a billing month to begin recording usage.</p>}
  {records.slice(-6).reverse().map((r,i)=><div className="focusRow" key={i}>
   <div><strong>{r.org+" · "+r.month}</strong><div>{r.units+" recorded units · "+(r.frozen?"frozen":"open")}</div></div>
   {allowed&&(true)&&<button onClick={()=>submit({to:'metering',op:'reconcile',args:{id:r.id}})}>Match raw events</button>}
  </div>)}
 </article>
}
