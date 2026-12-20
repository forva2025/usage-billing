export const portDefault=4180
export const project={
  "id": "usage_billing",
  "race": 0,
  "collection": "contracts",
  "base": 0,
  "denial": [
    "subscriptions",
    "renew",
    {
      "id": "1",
      "plan": "Scale"
    }
  ],
  "services": [
    "subscriptions",
    "metering",
    "invoicing"
  ],
  "delay": 500
}
export const edges={
  "invoicing": [],
  "metering": [
    "invoicing.adjust",
    "invoicing.draft"
  ],
  "subscriptions": [
    "metering.start"
  ]
}
export const workspace=process.env.LAB_WORKSPACE||'demo'
if(!/^[a-z][a-z0-9_]{0,30}$/.test(workspace))throw Error('Invalid workspace')
