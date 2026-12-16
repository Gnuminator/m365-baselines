---
source: https://learn.microsoft.com/microsoft-365-apps/outlook/administration/configure-shared-mailboxes-new-outlook
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "5joIKa6s87sQQlhbLmz6l2nXSyo="
last_modified: Sat, 05 Dec 2026 07:30:40 GMT
learn_updated_at: 2025-05-20T07:05:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/administration/configure-shared-mailboxes-new-outlook
sha256: bdde951ed0fc3dd8003102c12b97d26d433e555bd6cf7bd69d22ede94add1f32
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure shared mailboxes in new Outlook

[Shared mailboxes](/en-us/microsoft-365/admin/email/about-shared-mailboxes) are used when multiple people need access to the same mailbox. This setup is useful for emails dedicated to company information, support, reception desk, or other functions that multiple people share. An administrator can grant users permission to send email from the shared mailbox. This feature is useful for help and support mailboxes, allowing emails to be sent from "Contoso Support" or "Building A Reception Desk."

## Use default OWAMailboxPolicy

This example enables new Outlook for Windows for all mailboxes, including shared mailboxes in the organization:

```powershell
Get-OwaMailboxPolicy | Set-OwaMailboxPolicy -OneWinNativeOutlookEnabled $true
```

For detailed syntax and parameter information, see [Get-OwaMailboxPolicy](/en-us/powershell/module/exchange/get-owamailboxpolicy) and [Set-OwaMailboxPolicy](/en-us/powershell/module/exchange/set-owamailboxpolicy).

## Use custom OWAMailboxPolicy

If only a subset of users within your organization use new Outlook and shared mailboxes, you need to create a custom OWAMailboxPolicy. For more information, see [Create a mailbox policy in Exchange Online for Outlook on the web and the new Outlook for Windows](/en-us/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy)

## PowerShell

Create the policy by using the following syntax:

```powershell
New-OwaMailboxPolicy -Name "<Unique Name>"
```

This example creates a mailbox policy for Outlook on the web and the new Outlook for Windows named SharedMailboxPolicy.

```powershell
New-OwaMailboxPolicy -SharedMailboxPolicy
```

Enable OneWinNativeOutlookEnable:

```powershell
Set-OWAMailboxPolicy “SharedMailboxPolicy” -OneWinNativeOutlookEnable $true
```

Confirm OneWinNativeOutlookEnable is applied to the new policy:

```powershell
Get-OWAMailboxPolicy SharedMailboxesPolicy | FL *onewin*
```

Apply the new OWAMailboxPolicy on the shared mailbox:

```powershell
Set-CASMailbox -<sharedmailbox Identity> -OWAMailboxPolicy “SharedMailboxPolicy”
```

With this newly applied OWAMailboxPolicy, users can access and add shared mailboxes using new Outlook.
