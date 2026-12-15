---
source: https://learn.microsoft.com/compliance/assurance/assurance-resource-limits
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "SVXPV+AxAqkXbLxD7iwS/PlOU8c="
last_modified: Sat, 05 Dec 2026 08:23:09 GMT
learn_updated_at: 2026-01-27T23:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-resource-limits
sha256: 82e22d1ff168487a2e2715bb1763d7d64927db3da87ddde9435e25747cd9bd43
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft 365 Resource Limits - Microsoft Service Assurance

Resource limits are enforced through quotas and throttling. Microsoft Entra ID and the individual Microsoft 365 services use both methods. Limits are service-specific and change over time as new capabilities are added. For details on the current limits for the various services, see the following topics:

- [Microsoft Entra service limits and restrictions](/en-us/azure/azure-resource-manager/management/azure-subscription-service-limits)
- [Exchange Limits](/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits)
- [SharePoint software boundaries and limits](https://support.office.com/article/SharePoint-Online-software-boundaries-and-limits-8F34FF47-B749-408B-ABC0-B605E1F6D498)
- [File Size Limits in Sway](https://support.office.com/article/File-size-limits-in-Sway-4db21bc6-b42b-499f-9272-66e089db109f)

In addition to these limits, Microsoft Entra ID and Microsoft 365 use several throttling mechanisms. Throttling within the service is especially important because network resources in Microsoft's datacenters are optimized for the broad set of customers that use the services. Throttling mechanisms include:

- Microsoft Entra ID and Microsoft 365 feature user-level throttling, which limit the number of transactions or concurrent calls (by script or code) that a single user can perform.
- A default PowerShell throttling policy that the service assigns to each tenant when it creates the tenant. These settings affect other items, such as the maximum number of simultaneous PowerShell sessions that a single administrator can open.
- Each Exchange Online customer has a default Exchange Web Services (EWS) policy that the service tunes for EWS client operations, and throttling that applies to all Outlook clients.
