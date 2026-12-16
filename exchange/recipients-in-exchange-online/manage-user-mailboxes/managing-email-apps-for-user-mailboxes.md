---
source: https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-user-mailboxes/managing-email-apps-for-user-mailboxes
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "kxNKwT9Y3xkF0NPUmTorA6QWZKw="
last_modified: Wed, 09 Dec 2026 22:25:55 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/manage-user-mailboxes/managing-email-apps-for-user-mailboxes
sha256: 56bc3d98cba1f6ffc97fd7a75a6f1e69b756e1ba370474452b8b8ee4d27f771f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Managing email apps for user mailboxes

## Enable or disable email apps for user mailboxes in Exchange Online

You can use the Exchange admin center (EAC) or Exchange Online PowerShell to enable or disable the following email apps for user mailboxes:

- **Microsoft Exchange ActiveSync**: Exchange ActiveSync is a client protocol that lets users synchronize a mobile device with their Exchange mailbox. Exchange ActiveSync is enabled by default when a user mailbox is created. To learn more, see [Exchange ActiveSync in Exchange Online](../../clients-and-mobile-in-exchange-online/exchange-activesync/exchange-activesync).
- **MAPI**: When MAPI is enabled, a user's mailbox can be accessed by Outlook or other MAPI email clients.
- **Outlook on the web**: When Outlook on the web is enabled, a user can use Outlook on the web to access their mailbox.
- **IMAP** and **POP3**: These are older email protocols that Exchange supports. When enabled, users can use email clients that support these protocols to access their mailbox in Exchange.

Note

Support for Outlook on the web and MAPI, POP3, and IMAP4 email clients is enabled by default when a user mailbox is created.

Outlook on the web is required for the Share to Outlook feature to work in Microsoft Teams and for the new Outlook.

### What do you need to know before you begin?

- Estimated time to complete: 2 minutes.
- You need to be assigned permissions before you can perform this procedure or procedures. To see what permissions you need, see the "Mobile devices" entry in the [Feature permissions in Exchange Online](../../permissions-exo/feature-permissions) article.
- For information about keyboard shortcuts that may apply to the procedures in this article, see [Keyboard shortcuts for the Exchange admin center](../../accessibility/keyboard-shortcuts-in-admin-center).

## Use the Exchange admin center to enable or disable email apps

1. In the EAC, navigate to **Recipients** &gt; **Mailboxes**.
2. In the list of user mailboxes, select the mailbox that you want to enable or disable email apps for. A display pane is shown for the selected user mailbox.
3. On the **General** tab, under **Email apps & mobile devices**, select the **Manage email apps settings** link.
4. In the **Manage settings for email apps** display pane, set **Outlook desktop (MAPI)**, **Mobile (Exchange ActiveSync)**, **IMAP**, **POP3** and **Outlook on the web** to **Enabled** or **Disabled**
5. Select **Save** to save your change. A message **Email app settings updated successfully** is displayed. Select **Close** to exit.

## Use Exchange Online PowerShell to enable or disable email apps

This example disables Exchange ActiveSync for the mailbox of Yan Li.

```PowerShell
Set-CASMailbox -Identity "Yan Li" -ActiveSyncEnabled $false
```

This example disables MAPI for the mailbox of Ken Sanchez.

```PowerShell
Set-CASMailbox -Identity "Ken Sanchez" -MAPIEnabled $true
```

For detailed syntax and parameter information, see [Set-CASMailbox](/en-us/powershell/module/exchangepowershell/set-casmailbox).
