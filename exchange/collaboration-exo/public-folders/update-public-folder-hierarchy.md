---
source: https://learn.microsoft.com/exchange/collaboration-exo/public-folders/update-public-folder-hierarchy
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "mZrq+t5dzG4jdxmnjlpA61K9mQY="
last_modified: Thu, 10 Dec 2026 01:08:32 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/collaboration-exo/public-folders/update-public-folder-hierarchy
sha256: 8020bd07c35b1a2698fd6b9e30e573b31e7ea41e834639832e6e978a1e835d0b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Update the public folder hierarchy in Exchange Online

You only need to update the public folder hierarchy if you want to manually invoke the hierarchy synchronizer and the mailbox assistant. Both these are invoked at least once every 24 hours for each public folder mailbox in the organization. The hierarchy synchronizer is invoked every 15 minutes if any users are logged on to a secondary mailbox through Microsoft Outlook or a Microsoft Exchange Web Services client.

## What do you need to know before you begin?

- Estimated time to complete: 5 minutes
- You need to be assigned permissions before you can perform this procedure or procedures. To see what permissions you need, see the "Public folders" entry in the [Feature permissions in Exchange Online](../../permissions-exo/feature-permissions) topic.
- You can't perform this procedure in the EAC. You must use Exchange Online PowerShell.
- We recommend that when you run this command with the *InvokeSynchronizer* parameter, you use the *SuppressStatus* parameter. If you don't use this parameter in the command, the output will display status messages every 3 seconds for up to one minute. Until the minute passes, you can't use that instance of Exchange Online PowerShell.
- For information about keyboard shortcuts that may apply to the procedures in this topic, see [Keyboard shortcuts for the Exchange admin center](../../accessibility/keyboard-shortcuts-in-admin-center).

Tip

Having problems? Ask for help in the Exchange Online forum at [Exchange Online](/en-us/answers/tags/11/office-exchange-online).

## Update the public folder hierarchy

This example updates the public folder hierarchy on the public folder mailbox PF\_marketing and suppresses the command's output.

```PowerShell
Update-PublicFolderMailbox -Identity PF_marketing -InvokeSynchronizer -SuppressStatus
```

This example updates all public folder mailboxes and suppresses the command's output.

```PowerShell
Get-Mailbox -PublicFolder | Update-PublicFolderMailbox -InvokeSynchronizer -SuppressStatus
```
