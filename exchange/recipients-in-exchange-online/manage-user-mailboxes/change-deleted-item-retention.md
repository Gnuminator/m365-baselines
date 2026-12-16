---
source: https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-user-mailboxes/change-deleted-item-retention
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "t+LnnXgOuUS3xoLmEI9yW1IUbRQ="
last_modified: Mon, 14 Dec 2026 15:52:31 GMT
learn_updated_at: 2026-12-14T15:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/manage-user-mailboxes/change-deleted-item-retention
sha256: 3ade6fdbdb381e66a6686c7ca4383cbac34fbe97f34b961ca013b012b724add2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Change how long permanently deleted items are kept for an Exchange Online mailbox in Exchange Online

If you've *permanently* deleted an item in Microsoft Outlook or Outlook on the web (formerly known as Outlook Web App), the item is moved to a folder (**Recoverable Items** &gt; **Deletions**) and kept there for 14 days, by default. You can change how long items are kept, up to a maximum of 30 days.

## What do you need to know before you begin?

- Estimated time to complete each procedure: 3 minutes.
- If you place a mailbox on litigation hold, the retention limit is ignored. For more information, see [In-Place Hold and Litigation Hold](../../policy-and-compliance/holds/holds#in-place-hold-and-litigation-hold-in-exchange-server).
- You need permissions before you can do this procedure or procedures. To see what permissions you need, see the "Recipients" section in the [Feature permissions in Exchange Online](../../permissions-exo/feature-permissions) article.
- You can use Exchange Online PowerShell to perform this procedure. To learn how to use Windows PowerShell to connect to Exchange Online, see [Connect to Exchange Online PowerShell](/en-us/powershell/exchange/connect-to-exchange-online-powershell).
- For information about keyboard shortcuts that may apply to the procedures in this article, see [Keyboard shortcuts for the Exchange admin center](../../accessibility/keyboard-shortcuts-in-admin-center).

## Change how long permanently deleted items are kept

In these examples, we increase the retention period to 30 days, the maximum for Exchange Online mailboxes. But you can set the number to whatever you like, up to that limit.

**Example 1:** Set Emily Maier's mailbox to keep deleted items for 30 days. In Exchange Online PowerShell, run the following command.

```PowerShell
Set-Mailbox -Identity "Emily Maier" -RetainDeletedItemsFor 30
```

**Example 2:** Set all user mailboxes in the organization to keep deleted items for 30 days. In Exchange Online PowerShell, run the following command.

```PowerShell
Get-Mailbox -ResultSize unlimited -Filter "RecipientTypeDetails -eq 'UserMailbox'" | Set-Mailbox -RetainDeletedItemsFor 30
```

Need more details about using these commands? See Exchange Online PowerShell Help article [Set-Mailbox](/en-us/powershell/module/exchangepowershell/set-mailbox).

Note

These commands only apply to existing mailboxes and will not affect new mailboxes that you create in the future. To change this setting on all new mailboxes, use a mailbox plan that has a new retention policy that applies to new mailboxes. See [Mailbox plans](mailbox-plans) and [Set-MailboxPlan](/en-us/powershell/module/exchangepowershell/set-mailboxplan) for more information.

## More about deleted items and retention time

When a user permanently deletes a mailbox item (such as an email message, a contact, a calendar appointment, or a task) in Microsoft Outlook and Outlook on the web, the item is moved to the **Recoverable Items** folder and into a subfolder named **Deletions**.

A mailbox item is deleted and moved to the **Recoverable Items** folder when a user does one of the following:

- Deletes an item from the Deleted Items folder
- Empties the Deleted Items folder
- Permanently deletes an item by selecting it and pressing **Shift+Delete**

Users can recover, or purge, deleted items before the retention time for a deleted item expires. To do so, they use the **Recover Deleted Items** feature in Outlook or Outlook on the web. See [Outlook for Windows](https://support.microsoft.com/office/49e81f3c-c8f4-4426-a0b9-c0fd751d48ce) or [Outlook on the web](https://support.microsoft.com/office/a8ca78ac-4721-4066-95dd-571842e9fb11).

To learn more about deleted item retention, the Recoverable Items folder, In-Place Hold, and Litigation Hold, see [Recoverable Items folder in Exchange Online](../../security-and-compliance/recoverable-items-folder/recoverable-items-folder).
