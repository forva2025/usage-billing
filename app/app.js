import subscriptions from './subscriptions.js'
import metering from './metering.js'
import invoicing from './invoicing.js'
export default {title:"Usage billing",services:{subscriptions,metering,invoicing},tools:[
  [
    "subscriptions",
    "renew",
    "Schedule next plan",
    {
      "id": "1",
      "plan": [
        "Scale",
        "Starter"
      ]
    }
  ],
  [
    "metering",
    "batch",
    "Ingest usage batch",
    {
      "id": "1",
      "items": "projectA:100,projectB:200"
    }
  ],
  [
    "metering",
    "reconcile",
    "Check meter totals",
    {
      "id": "1"
    }
  ]
],forms:[
  [
    "subscriptions",
    "open",
    "Open billing month",
    {
      "org": "Orchid",
      "month": "2027-01",
      "plan": [
        "Starter",
        "Scale"
      ]
    }
  ],
  [
    "metering",
    "ingest",
    "Record usage",
    {
      "id": "1",
      "source": "batch-A",
      "units": "1250"
    }
  ],
  [
    "metering",
    "freeze",
    "Freeze month",
    {
      "id": "1"
    }
  ],
  [
    "invoicing",
    "finalize",
    "Finalize invoice",
    {
      "id": "1"
    }
  ]
]}
