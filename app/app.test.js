import test from 'node:test'
import assert from 'node:assert/strict'
import {lab} from '../core/test.js'
import app from './app.js'
function setup(units){
 const l=lab(app);l.act('subscriptions','open',{org:'A',month:'2027-01',plan:'Starter'})
 for(let i=0;i<2;i++)l.act('metering','ingest',{id:'1',units,source:'a'})
 l.act('metering','freeze',{id:'1'});l.act('invoicing','finalize',{id:'1'});return l
}
test('deduplicate batch and rate overage',()=>assert.equal(setup(1250).state.invoicing.invoices[0].totalMinor,500))
test('late usage crosses threshold without rewriting invoice',()=>{
 const {act,state}=setup(990);act('metering','ingest',{id:'1',units:30,source:'b'})
 assert.equal(state.invoicing.invoices[0].totalMinor,0);assert.equal(state.invoicing.adjustments[0].amount,40)
})

test('atomic batches, source collisions and annual rollover',()=>{
 const {act,state}=lab(app)
 act('subscriptions','open',{org:'Z',month:'2027-12',plan:'Starter'})
 act('subscriptions','renew',{id:'1',plan:'Scale'})
 assert.equal(state.metering.periods[1].month,'2028-01')
 act('metering','batch',{id:'1',items:'A:7,B:4'})
 assert.throws(()=>act('metering','batch',{id:'1',items:'C:6,A:8'}))
 assert.equal(act('metering','reconcile',{id:'1'}),'Matched 11 units')
})
