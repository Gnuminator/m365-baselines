---
source: https://learn.microsoft.com/microsoft-365-apps/outlook/security/prevent-delegate-access-to-irm-messages
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "J822kDDn2py9Y5Xv5JKNdYX244g="
last_modified: Sat, 05 Dec 2026 21:20:41 GMT
learn_updated_at: 2025-05-07T19:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/security/prevent-delegate-access-to-irm-messages
sha256: 23583311c6f440f6b1e4d90047ed4e154ff63856ee429a7f018ceb36fdc857d2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Prevent Mailbox Delegates from Reading Protected Messages

By default, for a *user* mailbox, Information Rights Management (IRM)-protected email messages can be read by any delegate who has **Full Access** permission on the mailbox.

By default, for a *shared* mailbox, IRM-protected email messages can be read by any delegate who has **Full Access** permission on the mailbox, if either of the following conditions are true:

- The delegate opens the message in new Outlook for Windows, Outlook on the web, Outlook for Android, Outlook for iOS, Outlook for Mac, or legacy Outlook for Mac.
- The delegate opens the message in classic Outlook for Windows, and [automapping](/en-us/powershell/module/exchange/add-mailboxpermission#-automapping) is enabled on the shared mailbox.

## Block delegate access to protected messages that are received in the mailbox

In some scenarios, delegates who have **Full Access** permission on a mailbox can be prevented from reading IRM-protected email messages that are received in the mailbox. Use the following table to determine the appropriate prevention method for each scenario. Prevention method descriptions follow the table.

| - | **Delegate uses classic Outlook for Windows** | **Delegate uses new Outlook for Windows** | **Delegate uses Outlook on the web, Outlook for Android, Outlook for iOS, or Outlook for Mac** | **Delegate uses legacy Outlook for Mac** |
| --- | --- | --- | --- | --- |
| **User mailbox in Exchange Online** | Method A or B | Method C | Method C | No prevention possible |
| **Shared mailbox in Exchange Online** | No prevention possible | Method C | Method C | No prevention possible |
| **User mailbox in Exchange Server** | Method A or B | Invalid scenario | No prevention possible | No prevention possible |
| **Shared mailbox in Exchange Server** | No prevention possible | Invalid scenario | No prevention possible | No prevention possible |

### Method A

To restrict delegate access in the applicable scenarios, senders can apply either the [Encrypt-Only](/en-us/azure/information-protection/configure-usage-rights#encrypt-only-option-for-emails) or [Do Not Forward](/en-us/azure/information-protection/configure-usage-rights#do-not-forward-option-for-emails) built-in protection option to new messages. This approach restricts the delegates who can read a protected message to those who are specified in the **To**, **Cc**, or **Bcc** fields of the message.

### Method B

To restrict delegate access in the applicable scenarios, senders can [apply a sensitivity label](/en-us/purview/encryption-sensitivity-labels#how-to-configure-a-label-for-encryption) that assigns either the **Encrypt-Only** or **Do Not Forward** protection option to new messages. This approach restricts the delegates who can read a protected message to those who are specified in the **To**, **Cc**, or **Bcc** fields of the message. For information about how an admin can create this type of sensitivity label, see [Configure encryption](/en-us/purview/encryption-sensitivity-labels#configure-encryption-settings).

Note

If senders instead apply a sensitivity label that [assigns access rights to predetermined users or groups](/en-us/purview/encryption-sensitivity-labels#assign-permissions-now), any of those users or group members can read the protected message, even if they aren't specified in the **To**, **Cc**, or **Bcc** fields of the message.

### Method C

To restrict delegate access in the applicable scenarios, run the [Set-MailboxIRMAccess](/en-us/powershell/module/exchange/set-mailboxirmaccess) cmdlet in [Exchange Online PowerShell](/en-us/powershell/exchange/connect-to-exchange-online-powershell). For more information, see [Block delegates or shared mailbox members from accessing protected messages](https://techcommunity.microsoft.com/t5/exchange-team-blog/consistently-block-delegates-or-shared-mailbox-members-from/ba-p/3473764).
