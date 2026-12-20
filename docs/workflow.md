# Usage billing

Start with the [repository README](../README.md).

Open Starter, record batch A twice, freeze and finalize. The first 1000 units are included, then each costs two minor units. Scale includes 5000 and charges one per extra unit. Send a different source after freezing and inspect the incremental adjustment. Months are manually opened and frozen.

## Service commands

- **subscriptions** · `open` — Open billing month org, month, plan
- **metering** · `ingest` — Record usage id, source, units
- **metering** · `freeze` — Freeze month id
- **invoicing** · `finalize` — Finalize invoice id

## Verification

Run `npm test` from this repository.


## Extended workflow

Renew opens the next UTC calendar period immediately with the selected rate and does not modify the prior contract. Submit up to 100 source:units pairs. Source IDs are unique across the organization. Identical retries are ignored and conflicts roll back the batch. Check totals before freezing. Adjustments remain separate from invoices.

### Schedule next plan

POST /v1/subscriptions/renew

    {"id":"1","plan":"Scale"}

### Ingest usage batch

POST /v1/metering/batch

    {"id":"1","items":"projectA:100,projectB:200"}

### Check meter totals

POST /v1/metering/reconcile

    {"id":"1"}

[Access, backup and recovery](OPERATIONS.md)

## Staging verification

Reconcile before freezing. Verify duplicate source IDs do not change usage and conflicting payloads roll back all entries. Check late charges against the frozen total and previous adjustments.

Run `npm run contract` to inspect field definitions and `npm run smoke` to verify the local service flow.

### Release gaps

Automate cycle boundaries, link adjustments to subsequent statements, scope exports and add usage charts.
