---
source: https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-sync-endpoint-api-v2
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "ZIzWEAByZkE2qDhEtMJQ3OfLHA0="
last_modified: Tue, 08 Dec 2026 11:41:23 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-sync-endpoint-api-v2
sha256: 2e497d8c1228aff2a64e2d6ed7eb1355063af31dba2e2179194b50d436c393fd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra Connect Sync V2 endpoint - Microsoft Entra ID

Microsoft has deployed a new endpoint (API) for Microsoft Entra Connect that improves the performance of the synchronization service operations to Microsoft Entra ID. By using the new V2 endpoint, you experience noticeable performance gains on export and import to Microsoft Entra ID. This new endpoint supports:

- Syncing groups with up to 250k members.
- Performance gains on export and import to Microsoft Entra ID.

Note

Currently, the new endpoint does not have a configured group size limit for Microsoft 365 groups that are written back. This may have an effect on your Active Directory and sync cycle latencies. It is recommended to increase your group sizes incrementally.

Note

The Microsoft Entra Connect Sync V2 endpoint API is Generally Available but currently can only be used in these Azure environments:

- Azure Commercial
- Microsoft Azure operated by 21Vianet cloud
- Azure US Government cloud It won't be made available in the Azure German cloud

## Prerequisites

In order to use the new V2 endpoint, you need to use Microsoft Entra Connect V2.0. When you deploy Microsoft Entra Connect V2.0, the V2 endpoint is automatically enabled. There's a known issue where upgrading to the latest V1.6 build resets the group membership limit to 50k. When a server is upgraded to Azure AD Connect V1.6, the customer should reapply the rule changes they initially applied to increase the group membership limit to 250k. This should be done before enabling sync for the server.

## Frequently asked questions

**When will the new end point become the default for upgrades and new installations?** The V2 endpoint is the default setting for Microsoft Entra Connect V2.0, and we advise customers to upgrade to Microsoft Entra Connect V2.0 to use the benefits of this endpoint. There's an issue for customers running the V2 endpoint with an older version. When they try to upgrade to a newer V1.6 release, the 50-K limitation on group membership is reinstated. When a server is upgraded to Azure AD Connect V1.6, the customer should reapply the rule changes they initially applied to increase the group membership limit to 250k. This should be done before enabling sync for the server.
