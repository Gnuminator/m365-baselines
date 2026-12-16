---
source: https://learn.microsoft.com/exchange/collaboration-exo/public-folders/create-public-folder-mailbox
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "g51yUpqAIOMxyKVfuKVFJ4pfnd4="
last_modified: Thu, 10 Dec 2026 01:08:30 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/collaboration-exo/public-folders/create-public-folder-mailbox
sha256: 48807f6c5022a29f934378f8771b758ca64e2d3e17f37267cb35aabcbc429126
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create a public folder mailbox in Exchange Online

Before you can create a public folder, you must first create a public folder mailbox. Public folder mailboxes contain the hierarchy information plus the content for public folders. The first public folder mailbox you create will be the primary hierarchy mailbox, which contains the only writable copy of the hierarchy. Any additional public folder mailboxes you create will be secondary mailboxes, which contain a read-only copy of the hierarchy.

Note

For more information about the storage quotas and limits for public folders, see [Exchange Online Limits](/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits).

For additional management tasks related to public folders in Exchange Online, see [Public folder procedures in Microsoft 365 or Office 365 and Exchange Online](public-folder-procedures).

## What do you need to know before you begin?

- Estimated time to complete: less than 5 minutes.
- Exchange Server public folders and public folders on legacy Exchange servers can't exist in the same organization. If you try to create a public folder mailbox when you still have legacy public folders, you'll receive the error **An existing Public Folder deployment has been detected. To migrate existing Public Folder data, create new Public Folder mailbox using -HoldForMigration switch.**

    Before you can create public folders in Exchange Server, you need to migrate your legacy public folders to Exchange Server. To do this, follow the steps in [Migrate Public Folders to Exchange 2013 From Previous Versions](/en-us/previous-versions/exchange-server/exchange-150/jj150486%28v=exchg.150%29) for legacy versions. For newer versions, follow [Use batch migration to migrate Exchange Server public folders to Exchange Online](../../collaboration/public-folders/migrate-to-exchange-online). These steps will show you how to create a public folder mailbox that can be used to store your migrated public folders.
- You need to be assigned permissions before you can perform this procedure or procedures. To see what permissions you need, see the "Public folders" entry in the [Feature permissions in Exchange Online](../../permissions-exo/feature-permissions) topic.
- For information about keyboard shortcuts that may apply to the procedures in this topic, see [Keyboard shortcuts for the Exchange admin center](../../accessibility/keyboard-shortcuts-in-admin-center).

Tip

Having problems? Ask for help in the Exchange Online forum at [Exchange Online](/en-us/answers/tags/11/office-exchange-online).

## Use the EAC to create a public folder mailbox

1. Go to **Public folders** &gt; **Public folder mailboxes**, and select **Add a public folder mailbox**.
2. Provide a **Name** for the public folder mailbox.
3. Select **Add**.

## Use Exchange Online PowerShell to create a public folder mailbox

This example creates the primary public folder mailbox.

```PowerShell
New-Mailbox -PublicFolder -Name MasterHierarchy
```

This example creates a secondary public folder mailbox. The only difference between creating the primary hierarchy mailbox and a secondary hierarchy mailbox is that the primary mailbox is the first one created in the organization. You can create additional public folder mailboxes for load balancing purposes.

```PowerShell
New-Mailbox -PublicFolder -Name Istanbul
```

For detailed syntax and parameter information, see [New-Mailbox](/en-us/powershell/module/exchangepowershell/new-mailbox).

## How do you know this worked?

To verify that you have successfully created the primary public folder mailbox, run the following command in Exchange Online PowerShell:

```PowerShell
Get-OrganizationConfig | Format-List RootPublicFolderMailbox
```

For detailed syntax and parameter information, see [Get-OrganizationConfig](/en-us/powershell/module/exchangepowershell/get-organizationconfig).
