---
source: https://learn.microsoft.com/entra/identity/monitoring-health/reference-powershell-reporting
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "mUMWhj3sL+Y/tHytjQmmrf2H3Bw="
last_modified: Sat, 05 Dec 2026 09:54:38 GMT
learn_updated_at: 2026-02-26T06:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-powershell-reporting
sha256: 0a27b9500d05ac521de7ed8050517e94c25020d78fbcef90933b28bf8083471e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Graph PowerShell monitoring and health cmdlets - Microsoft Entra ID

With Microsoft Entra monitoring and health, you can get details on activities around all the write operations in your directory (audit logs) and authentication data (sign-in logs). Although the information is available by using the Microsoft Graph API, now you can retrieve the same data by using the Microsoft Graph PowerShell cmdlets for Identity monitoring and health.

This article gives you an overview of the Microsoft Graph PowerShell cmdlets to use for audit logs and sign-in logs. [Get started with Microsoft Graph PowerShell](/en-us/powershell/microsoftgraph/get-started).

## Audit logs

[Audit logs](concept-audit-logs) provide traceability through logs for all changes done by various features within Microsoft Entra ID. Examples of audit logs include changes made to any resources within Microsoft Entra ID like adding or removing users, apps, groups, roles, and policies.

You get access to the audit logs using the `Get-MgAuditLogDirectoryAudit` cmdlet.

| Scenario | PowerShell command |
| --- | --- |
| Application Display Name | `Get-MgAuditLogDirectoryAudit -Filter "initiatedBy/app/displayName eq 'Azure AD Cloud Sync'"` |
| Category | `Get-MgAuditLogDirectoryAudit -Filter "category eq 'ApplicationManagement'"` |
| Activity Date Time | `Get-MgAuditLogDirectoryAudit -Filter "activityDateTime gt 2019-04-18"` |
| All of the above | `Get-MgAuditLogDirectoryAudit -Filter "initiatedBy/app/displayName eq 'Azure AD Cloud Sync' and category eq 'ApplicationManagement' and activityDateTime gt 2019-04-18"` |

## Sign-in logs

The [sign-ins](concept-sign-ins) logs provide information about the usage of managed applications and user sign-in activities.

You get access to the sign-in logs using the `Get-MgAuditLogSignIn` cmdlet. Use the following table for more scenarios.

| Scenario | Microsoft Graph PowerShell command |
| --- | --- |
| User Display Name | `Get-MgAuditLogSignIn -Filter "userDisplayName eq 'Timothy Perkins'"` |
| Create Date Time | `Get-MgAuditLogSignIn -Filter "createdDateTime gt 2023-04-18T17:30:00.0Z"` (Everything since 5:30 pm on 4/18) |
| Status | `Get-MgAuditLogSignIn -Filter "status/errorCode eq 50105"` |
| Application Display Name | `Get-MgAuditLogSignIn -Filter "appDisplayName eq 'StoreFrontStudio [wsfed enabled]'"` |
| All of the above | `Get-MgAuditLogSignIn -Filter "userDisplayName eq 'Timothy Perkins' and status/errorCode ne 0 and appDisplayName eq 'StoreFrontStudio [wsfed enabled]'"` |
