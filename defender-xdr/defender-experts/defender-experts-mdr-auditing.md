---
source: https://learn.microsoft.com/defender-xdr/defender-experts/defender-experts-mdr-auditing
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "CICU6cfGh/z7gtVML08ScRw0OmE="
last_modified: Sat, 05 Dec 2026 09:23:39 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/defender-experts/defender-experts-mdr-auditing
sha256: 0988e5ba7ee2630277cb7f12f07d44032ef1024220826006b6f67f53a901485f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to search the audit logs for actions performed by Defender Experts - Microsoft Defender XDR

**Applies to:**

- [Microsoft Defender Experts MDR](defender-experts-mdr-overview)
- [Microsoft Defender Experts for Servers](defender-experts-servers-overview)

As a tenant administrator, you can use Microsoft Purview to search the audit logs for the times Microsoft Defender Experts signed into your tenant and the actions they did there to perform their investigations. You can also search the audit logs for the changes done by your tenant administrators to the Defender Experts settings.

Auditing is automatically turned on in the Microsoft Defender portal. Features that are audited are logged in the audit log automatically. Auditing can also collect audit logs from GCC environments.

Note

Make sure you have the right [permissions required for audit log search](/en-us/microsoft-365/compliance/audit-log-search#before-you-search-the-audit-log).

## Search the audit logs for actions performed by Defender Experts

Perform the following steps to search audit logs for actions performed by Defender Experts in your tenant:

1. Sign into the [Microsoft Purview portal](https://purview.microsoft.com/) to use [Audit New Search](/en-us/microsoft-365/compliance/audit-new-search).
2. Provide a **Date and time range (UTC)**.
3. Select the **Workload** and **Record type** from the list shown in the following table to further narrow your search.
4. Select **Search** to list the audit logs related to actions taken by our experts in your tenant.

[![Partial screenshot of Microsoft Purview portal Defender New search page.](media/auditing/audit.png)](media/auditing/audit.png#lightbox)

| Action performed by Defender Experts | Workload | Record type |
| --- | --- | --- |
| Sign into customer tenant | AzureActiveDirectory | AzureActiveDirectoryStsLogon |
| Make changes to incidents in Microsoft Defender portal | Microsoft365Defender | MS365Dincident |
| Make changes to alert suppression rules in Microsoft Defender portal | Microsoft365Defender | MS365DSuppressionRule |
| Make changes to indicators in Microsoft Defender for Endpoint | MicrosoftDefenderForEndpoint | MSDEIndicatorsSettings |
| Perform device remediation actions in Microsoft Defender for Endpoint | MicrosoftDefenderForEndpoint | MSDEResponseActions |

[![Partial screenshot of a sample audit log related to Defender Experts.](media/auditing/audit-2.png)](media/auditing/audit-2.png#lightbox)

## Search the audit logs for actions performed by your administrators in the Defender Experts settings

Perform the following steps to search audit logs for changes made by your administrators in the Defender Experts settings:

1. Sign into the [Microsoft Purview portal](https://purview.microsoft.com/) to use [Audit New Search](/en-us/microsoft-365/compliance/audit-new-search).
2. Provide a **Date and time range (UTC)**.
3. Under **Workload**, choose *MicrosoftDefenderExperts*.
4. Select **Search** to list the audit logs related to actions taken by your tenant administrators to the Defender Experts settings.

[![Partial screenshot of Microsoft Purview portal Defender New search page showing the Workload field selected to MicrosoftDefenderExperts.](media/auditing/audit-3.png)](media/auditing/audit-3.png#lightbox)

## Search the audit logs using a PowerShell script

In addition to using Audit New Search in the Microsoft Purview portal, you can use PowerShell cmdlets to search for audit logs. [Search the audit log with a PowerShell script](/en-us/microsoft-365/compliance/audit-log-search-script).
