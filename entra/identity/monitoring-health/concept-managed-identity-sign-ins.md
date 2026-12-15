---
source: https://learn.microsoft.com/entra/identity/monitoring-health/concept-managed-identity-sign-ins
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "DqPSAr+BWg65elh3AeGpjwp0yl8="
last_modified: Sat, 05 Dec 2026 08:46:08 GMT
learn_updated_at: 2026-02-26T06:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-managed-identity-sign-ins
sha256: d689441bf242c22b48c586e3227701c4b29b8f00efe5e192e731840daf81f28e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Managed identity sign-in logs - Microsoft Entra ID

Managed identities for Azure resources sign-ins are sign-ins that were performed by resources that have their secrets managed by Azure to simplify credential management. A virtual machine with managed credentials uses Microsoft Entra ID to get an access token.

![Screenshot of the managed identity sign-in log.](media/concept-managed-identity-sign-ins/sign-in-logs-managed-identity.png)

You can't customize the fields shown in this report.

To make it easier to digest the data, these sign-in events are grouped together. Sign-ins from the same entity are aggregated into a single row. You can expand the row to see all the different sign-ins and their different time stamps. Sign-ins are aggregated in the managed identities report when all of the following data matches:

- Managed identity name or ID
- Status
- Resource name or ID

Select an item in the list view to display all sign-ins that are grouped under a node. Select a grouped item to see all details of the sign-in.

Note

Entries in the sign-in logs are system generated and can't be changed or deleted.
