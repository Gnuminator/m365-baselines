---
source: https://learn.microsoft.com/purview/audit-log-identify-mailbox-rules
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "MaU1RDFkswfa1lUGHTOVsKHfJXE="
last_modified: Wed, 09 Dec 2026 06:48:41 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/audit-log-identify-mailbox-rules
sha256: e504dcf44e4f47a8d7625823eaa13070fba22bc8c0c603f892ac421843126446
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Identify who modified mailbox rules

This guide explains how to investigate changes to mailbox rules in Exchange Online, including how to view a mailbox's current inbox and forwarding rules and how to search the Microsoft Purview audit log to identify who created, modified, or deleted those rules.

Use these methods to investigate:

- Changes to email forwarding rules
- Rules that cause emails to not appear in expected folders
- Unauthorized rule modifications

## Before you begin

To investigate mailbox rule modifications, you need:

- The *Audit Logs* role assigned in Microsoft Purview
- To connect to Exchange Online PowerShell by using [Connect-ExchangeOnline](/en-us/powershell/module/exchangepowershell/connect-exchangeonline)

## How to identify mailbox rule modifications

Use Get-InboxRule to check current mailbox rules and Search-UnifiedAuditLog to find mailbox rule modifications.

### Check current mailbox rules

The Get-InboxRule output shows:

- **Current rule configuration**: Rule configuration
- **Rule actions**: Move, delete, or forward
- **Rule status**: Enabled or disabled

To see what rules currently exist in a mailbox, run the following command:

```powershell
Get-InboxRule -Mailbox <mailbox> | FL Name,Description,DeleteMessage,MoveToFolder,Enabled
```

### Search for rule modification audit records

The Search-UnifiedAuditLog command looks for:

- **New-InboxRule**: New rules created
- **Set-InboxRule**: Existing rules modified
- **Remove-InboxRule**: Rules deleted

To find out who created, modified, or deleted mailbox rules, run the following command:

```powershell
Search-UnifiedAuditLog -StartDate 01/06/2020 -EndDate 01/20/2020 -UserIds <user1,user2> -Operations New-InboxRule,Set-InboxRule,Remove-InboxRule -ResultSize 1000
```

## What to do when searches return no results

If your audit searches don't find rule modification records:

1. **Expand the date range** to capture older changes:

```powershell
Search-UnifiedAuditLog -StartDate 01/01/2020 -EndDate 03/31/2020 -UserIds <user1,user2> -Operations New-InboxRule,Set-InboxRule,Remove-InboxRule -ResultSize 1000
```

1. **Enable auditing** for future rule changes:

```powershell
Set-Mailbox <mailbox> -AuditEnabled $true -AuditOwner @{Add="Create","Update"}
```

## Quick reference

### Key operations for rule investigation

The following table lists the mailbox rule operations that appear in audit results.

| Operation | Description |
| --- | --- |
| New-InboxRule | New mailbox rule created. |
| Remove-InboxRule | Mailbox rule deleted. |
| Set-InboxRule | Existing mailbox rule modified. |

### Essential commands

The following commands are the primary tools for investigating mailbox rule changes.

| Command | Purpose |
| --- | --- |
| `Get-InboxRule -Mailbox <mailbox>` | Check current rule configuration. |
| `Search-UnifiedAuditLog -Operations New-InboxRule,Set-InboxRule,Remove-InboxRule` | Find who made rule changes. |
