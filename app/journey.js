export const steps=[["open",1050],["ingest",1050],["freeze",1050],["finalize",1050]]
export const verify=s=>s.invoicing.invoices[0]?.status==="final"
