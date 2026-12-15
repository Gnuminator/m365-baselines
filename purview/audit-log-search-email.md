---
source: https://learn.microsoft.com/purview/audit-log-search-email
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "oCSTvLooQYc7VdOAjN1sBEMkw0M="
last_modified: Wed, 09 Dec 2026 06:48:42 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/audit-log-search-email
sha256: ff7543f9cf79809a32be20b4824cfba03fc01e3a6df8981eb4960cea8f21beb0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Search the audit log for specific email messages

Use this article to search the Microsoft Purview audit log for specific email messages that are missing, moved, or need investigation. It shows practical Exchange Online PowerShell searches and investigation steps you can use when standard audit searches don't return the records you expect.

Use these methods to investigate:

- Email migration issues
- Messages moved between folders
- Email access patterns
- Missing email items

## Before you begin

To search audit logs for specific email items, you need:

- The *Audit Logs* role assigned in Microsoft Purview
- To connect to Exchange Online PowerShell by using [Connect-ExchangeOnline](/en-us/powershell/module/exchangepowershell/connect-exchangeonline)

## Search for specific email messages

Use these methods to find audit records for specific email messages. Select the method based on what information you have about the email you're looking for.

### Search by email subject or keywords

Use the FreeText parameter to search for:

- Email subject lines
- Keywords from email content
- Sender names
- Any identifying text from the email

To search for audit records by using email subjects, keywords, or other identifying information, run the following command:

```powershell
Search-UnifiedAuditLog -StartDate 01/06/2020 -EndDate 01/20/2020 -FreeText "<subject or keyword>" -ResultSize 1000
```

### Search for moved emails

To search for Move and MoveToDeletedItems operations in a mailbox, run the following command:

```powershell
Search-UnifiedAuditLog -StartDate 01/06/2020 -EndDate 01/20/2020 -UserIds <user1,user2> -Operations Move,MoveToDeletedItems -ResultSize 1000
```

Important

The audit feature for move operations isn't enabled by default.

### Search all email activities

To search for all email-related activities in a mailbox, run the following command:

```powershell
Search-UnifiedAuditLog -StartDate 01/06/2020 -EndDate 01/20/2020 -UserIds <user1,user2> -Operations Send,Create,Move,SoftDelete,HardDelete,MailItemsAccessed -ResultSize 1000
```

## What to do when searches return no result

If your audit log searches don't find the email records you're looking for, try these investigation steps.

### Missing emails after migration

Use the following steps to investigate missing emails after migration when searches return no results.

1. Check if auditing was enabled before the migration occurred.

```powershell
Get-Mailbox <mailbox> | Select AuditEnabled,WhenCreated
```

1. Expand the search date range to cover a broader timeframe.

```powershell
Search-UnifiedAuditLog -StartDate 01/01/2020 -EndDate 03/31/2020 -ObjectIds <mailbox> -ResultSize 1000
```

### Emails moved but no audit records found

Use the following steps to investigate when users move emails but you can't find audit records.

1. Check if auditing is configured for move operations.

```powershell
Get-Mailbox <mailbox> | Select AuditOwner
```

1. Enable auditing for move operations if it's not configured.

```powershell
Set-Mailbox <mailbox> -AuditOwner @{Add="Move","MoveToDeletedItems","SoftDelete","HardDelete"}
```

1. Search using additional operation types that might capture the activity.

```powershell
Search-UnifiedAuditLog -StartDate 01/06/2020 -EndDate 01/20/2020 -ObjectIds <mailbox> -Operations Move,MoveToDeletedItems,Update -ResultSize 1000
```

## Locating specific email messages

The following steps help you investigate when you can't find audit records for specific email messages.

1. Search by subject or keywords

```powershell
Search-UnifiedAuditLog -StartDate 01/06/2020 -EndDate 01/20/2020 -FreeText "<subject or keyword>" -ResultSize 1000 | FL
```

1. Search by user

```powershell
Search-UnifiedAuditLog -StartDate 01/06/2020 -EndDate 01/20/2020 -UserIds <sender> -ResultSize 1000 | FL
```

## Advanced investigation procedures

The following procedures help you resolve issues when standard investigation steps don't resolve the issue.

### Enable comprehensive mailbox auditing

To enable all relevant audit actions and ensure future activities are captured, run the following command:

```powershell
Set-Mailbox <mailbox> -AuditEnabled $true -AuditOwner @{Add="Move","MoveToDeletedItems","SoftDelete","HardDelete","Create"} -AuditDelegate @{Add="SendAs","Move"}
```

### Verify organization-wide audit configuration

To ensure that auditing is enabled at the organization level, run the following command:

```powershell
Set-OrganizationConfig -AuditDisabled $false
```

## Quick reference

### Search parameters

Use these key parameters to search audit logs for specific email items:

| Parameter | Description | Example |
| --- | --- | --- |
| -FreeText | Search for specific email identifiers | `<email subject or unique identifier>` |
| -Operations | Filter by deletion activity types | SoftDelete,HardDelete,MoveToDeletedItems |
| -ResultSize | Number of results to return | 1,000 (standard), 5,000 (comprehensive) |
| -StartDate/-EndDate | Define investigation timeframe | Based on when emails went missing |
| -UserIds | Filter by who performed the action | `<user1@domain.com,user2@domain.com>` |
