---
source: https://learn.microsoft.com/entra/global-secure-access/reference-event-enrichment-logs
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "JA8ki/xdvmXtYc12dVhhFEiFEAg="
last_modified: Sat, 05 Dec 2026 09:50:52 GMT
learn_updated_at: 2026-03-25T05:05:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/reference-event-enrichment-logs
sha256: 127dc3170e9fd408baf8038eb4f91ee07abfb244f7cbf80284fc71ac4fa73f29
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Event enrichment in Microsoft 365 enriched logs - Global Secure Access

## Overview

Event enrichment uses Microsoft 365 enriched logs to bring events across different workloads into sharper focus. The result is nuanced insights that are essential for improved security and improved efficiency. Events are carefully chosen and several factors are used to select them. These factors include priority ranking, relevance to security landscapes, and how useful these events are for Sentinel or Defender.

In the future, event coverage is set to broaden, increasing the scope of the security narrative.

## SharePoint Online (preview)

| # | Workload | Operation |
| --- | --- | --- |
| 1 | OneDrive | `FileDeleted` |
| 2 | SharePoint | `FileDeleted` |
| 3 | SharePoint | `FileDeletedFirstStageRecycleBin` |
| 4 | OneDrive | `FileDeletedFirstStageRecycleBin` |
| 5 | OneDrive | `FileDownloaded` |
| 6 | SharePoint | `FileDownloaded` |
| 7 | SharePoint | `FileRecycled` |
| 8 | OneDrive | `FileRecycled` |
| 9 | OneDrive | `FileUploaded` |
| 10 | SharePoint | `FileUploaded` |
| 11 | OneDrive | `ListItemDeleted` |
| 12 | SharePoint | `ListItemRecycled` |

## Teams (limited preview)

| # | Workload | Operation |
| --- | --- | --- |
| 1 | Teams | `AppInstalled` |
| 2 | Teams | `BotAddedToTeam` |
| 3 | Teams | `MemberAdded` |
| 4 | Teams | `MemberRemoved` |
| 5 | Teams | `MemberRoleChanged` |
| 6 | Teams | `TeamDeleted` |
| 7 | Teams | `TeamsAdminAction` |

## Exchange (limited preview)

| # | Workload | Operation |
| --- | --- | --- |
| 1 | Exchange | `New-InboxRule` |
| 2 | Exchange | `New-ManagementRoleAssignment` |
| 3 | Exchange | `New-TransportRule` |
| 4 | Exchange | `Set-AdminAuditLogConfig` |
| 5 | Exchange | `Set-AtpPolicyForO365` |
| 6 | Exchange | `Set-CrossTenantAccessPolicy` |
| 7 | Exchange | `Set-OrganizationConfig` |
| 8 | Exchange | `Set-SharingPolicy` |
| 9 | Exchange | `Set-TransportRule` |

Note

This preview showcases a number of events pivotal to improving security postures and operational capabilities. While the coverage herein is preliminary, it is subject to change without notice as we continue to refine and expand our event enrichment repertoire for Microsoft 365 enriched logs.
