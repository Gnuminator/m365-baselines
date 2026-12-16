---
source: https://learn.microsoft.com/defender-xdr/mto-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "pqetFa0jTX3WD5Djae6FJTqiWeo="
last_modified: Sat, 05 Dec 2026 09:23:59 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/mto-overview
sha256: eaa0c42e39e208262fbcf5977d4da72be22ed7e44ee7c7d8b26a4f50627cfdf0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Defender multitenant management - Microsoft Defender XDR

Multitenant management for Microsoft Defender XDR and Microsoft Sentinel in the Defender portal provides your security operations teams with a single, unified view of all the tenants you manage. This view enables your teams to quickly investigate incidents and perform advanced hunting across data from multiple tenants, improving your security operations.

## Microsoft Sentinel support

For each tenant, the Defender portal allows you to connect to one primary workspace and multiple secondary workspaces for Microsoft Sentinel. In the context of this article, a workspace is a Log Analytics workspace with Microsoft Sentinel enabled.

If you have tenants with Microsoft Sentinel workspaces onboarded to the Defender portal, you can:

- Triage incidents and alerts across Security Information and Event Management (SIEM) and eXtended Detection and Response (XDR) data.
- Proactively search for SIEM and XDR data across multiple tenants.
- Manage cases across multiple tenants.

Each workspace must be onboarded to the Defender portal for each of your tenants separately, as you would in a single-tenant scenario.

For more information, see:

- [Connect Microsoft Sentinel to Microsoft Defender XDR](/en-us/azure/sentinel/microsoft-sentinel-onboard)
- [Multitenant organizations documentation](/en-us/azure/active-directory/multi-tenant-organizations/)
- [Multiple Microsoft Sentinel workspaces in the Defender portal](/en-us/azure/sentinel/workspaces-defender-portal)

## Feature availability

Multitenant management is also available to US government customers. Refer to the following table for specific scenarios for GCC, GCC High, DoD, and Commercial customers.

| Scenario | Availability |
| --- | --- |
| Multitenant management | Available to all GCC, GCC High, DoD, and Commercial customers. |
| Cross-cloud collaboration | - Both DoD and GCC High customers can manage tenants in each other's clouds.  - GCC customers can manage tenants in the Commercial cloud. |

## Benefits of multitenant management

Some of the key benefits you get with multitenant management for Defender XDR and the Microsoft Sentinel in the Defender portal include:

- **A centralized place to manage incidents and cases across tenants**: A unified view provides SOC analysts with all the information they need to investigate incidents and cases across multiple tenants, eliminating the need to sign in and out of each one.
- **Streamlined threat hunting**: Multi-tenancy support enables SOC teams use Microsoft Defender XDR advanced hunting capabilities to create Kusto Query Language (KQL) queries that proactively hunt for threats across multiple tenants.
- **Multi-customer management for partners**: Managed Security Service Provider (MSSP) partners can now gain visibility into cases, security incidents, alerts, and threat hunting across multiple customers through a single pane of glass.

## What does multitenant management include?

The following key capabilities are available for each tenant you have access to in multitenant management for Microsoft Defender XDR and Microsoft Sentinel in the Defender portal:

| Capability | Description |
| --- | --- |
| **Incidents & alerts** &gt; **[Incidents](mto-incidents-alerts)** | Manage incidents originating from multiple tenants. |
| **Incidents & alerts** &gt; **[Alerts](mto-incidents-alerts)** | Manage alerts originating from multiple tenants. |
| **[Cases](mto-manage-cases)** | Manage cases originating from multiple tenants. |
| **Hunting** &gt; **[Advanced hunting](mto-advanced-hunting)** | Proactively hunt for intrusion attempts and breach activity across multiple tenants at the same time. |
| **Hunting** &gt; **[Custom detection rules](/en-us/defender-xdr/custom-detections-overview)** | View and manage custom detection rules across multiple tenants. |
| **Assets** &gt; **Devices** &gt; **[Tenants](mto-tenant-devices)** | For all tenants and at a tenant-specific level, explore the device counts across different values such as device type, device value, onboarding status, and risk status. |
| **Endpoints** &gt;**Vulnerability Management** &gt; **[Dashboard](mto-dashboard)** | The Microsoft Defender Vulnerability Management dashboard provides both security administrators and security operations teams with aggregated vulnerability management information across multiple tenants. |
| **Endpoints** &gt; **Vulnerability management** &gt; **[Tenants](mto-dashboard)** | For all tenants and at a tenant-specific level, explore vulnerability management information across different values such as exposed devices, security recommendations, weaknesses, and critical CVEs. |
| **Configuration** &gt; **Settings** | Lists the tenants you have access to. Use this page to view and manage your tenants. |
| **Multi-tenant management** &gt; **[Tenant groups](mto-tenant-groups)** | Organize the tenants you manage into named groups and switch the multitenant view between those groups. |

## Limitations

Mutitenant management supports multitenant single workspaces. This means that you can query multiple tenants and their primary workspace through Advanced Hunting without Lighthouse. [Azure Lighthouse](/en-us/azure/lighthouse/) is required when you want to query a secondary workspace in a different tenant (from Advanced Hunting, analytic rules, workbooks, etc.). For these queries, use the workspace() operator from either the multitenant management portal or `security.microsoft.com`.
