---
source: https://learn.microsoft.com/entra/id-governance/scenarios/provision-microsoft-identity-manager-to-entra
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "QV6TT8g51WIQemmzYl98ieJ/7uE="
last_modified: Tue, 08 Dec 2026 12:19:19 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/scenarios/provision-microsoft-identity-manager-to-entra
sha256: a3f5377282e737463872f681c1e9b674c90054d22455b951412b97b957443c23
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Govern cloud users that are provisioned from on-premises to Microsoft Entra ID with Microsoft Identity Manager

**Scenario:** Manage cloud users that are provisioned from on-premises to Microsoft Entra ID with Microsoft Identity Manager.

[![Conceptual drawing showing MIM provisioning.](media/provision-microsoft-identity-manager-to-entra/provision-microsoft-identity-manager-to-entra.png)](media/provision-microsoft-identity-manager-to-entra/provision-microsoft-identity-manager-to-entra.png#lightbox)

If you have integration scenarios, for users and groups, that aren't in scope for Microsoft Entra Connect cloud sync or Microsoft Entra Connect Sync, then you should consider using the [Microsoft Identity Manager](/en-us/microsoft-identity-manager/microsoft-identity-manager-2016) and the [Microsoft Identity Manager connector for Microsoft Graph](/en-us/microsoft-identity-manager/microsoft-identity-manager-2016-connector-graph). This connector communicates with Microsoft Entra ID via the [Microsoft Graph API v1.0](/en-us/graph/overview) and beta. The end of [support](/en-us/microsoft-identity-manager/microsoft-identity-manager-2016#support-update-for-microsoft-entra-id-p1-or-p2-customers) for Microsoft Identity Manager 2016 is January 9, 2029.
