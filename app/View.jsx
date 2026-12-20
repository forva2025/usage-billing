import React,{useState} from 'react'
function Dashboard({s,submit}){
const rows=s.invoicing.invoices
return <article><h2>Invoice statements</h2>{rows.map(r=><p key={r.id}>{r.org} · {r.month} · {Math.max(0,r.units-r.included)} extra units × {r.rate} = <b>{r.totalMinor}</b> minor units ({r.status})</p>)}
<a download="invoices.csv" href={'data:text/csv;charset=utf-8,'+encodeURIComponent(['id,units,included,rate,totalMinor',...rows.map(r=>[r.id,r.units,r.included,r.rate,r.totalMinor].join(','))].join('\n'))}>Export invoice totals</a></article>
}

export default function View({s,submit}){return <><article><h2>Allowance tracker</h2>{s.metering.periods.map(r=><p key={r.id}>{r.org} · {r.month} · {r.plan} <progress max={r.included} value={Math.min(r.units,r.included)}/> {r.units}/{r.included} · {Math.max(0,r.units-r.included)*r.rate} projected minor units</p>)}</article><Dashboard s={s} submit={submit}/></>}
