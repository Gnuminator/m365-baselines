---
source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/remove-outlook-web-app-mailbox-policy
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "mm0A2poplHMwG3ntiQcfOVcpnU8="
last_modified: Sat, 05 Dec 2026 03:51:25 GMT
learn_updated_at: 2026-11-10T00:44:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/remove-outlook-web-app-mailbox-policy
sha256: ecf003228aa8f61981bfdb0099569c06838e07abdfec5b5f969b8567d458da98
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Remove an Outlook on the web mailbox policy from Exchange Online

You can remove a mailbox policy from Outlook on the web (formerly known as an Outlook Web App mailbox policy) and the new Outlook for Windows using either the Exchange admin center (EAC) or Exchange Online PowerShell.

Note

Don't remove the built-in mailbox policy named "OwaMailboxPolicy-Default".

For information on additional management tasks related to Outlook on the web mailbox policies, see [Outlook on the web mailbox policies](outlook-web-app-mailbox-policies).

## What do you need to know before you begin?

- Estimated time to complete each procedure: 3 minutes.
- You need to be assigned permissions before you can perform this procedure or procedures. For information on the permissions you need, see the "Outlook on the web mailbox policies" entry in the [Feature permissions in Exchange Online](../../permissions-exo/feature-permissions) article.
- For information on how to open the Exchange admin center (EAC), see [Exchange admin center in Exchange Online](../../exchange-admin-center). For information on how to connect to Exchange Online PowerShell, see [Connect to Exchange Online PowerShell](/en-us/powershell/exchange/connect-to-exchange-online-powershell).
- For information about keyboard shortcuts that may apply to the procedures in this article, see [Keyboard shortcuts for the Exchange admin center](../../accessibility/keyboard-shortcuts-in-admin-center).

## Use the EAC to remove a mailbox policy for Outlook on the web and the new Outlook for Windows

1. In the EAC, go to **Roles** &gt; **Outlook Web App policies**, select the policy that you want to remove, and then select **Delete**![Delete icon.](../../exchangeonline/media/itpro_eac_deleteicon.png).
2. In the confirmation window that appears, select **Confirm** to remove the mailbox policy. Or, select **Close X** to cancel.

## Use Exchange Online PowerShell to remove a mailbox policy for Outlook on the web and the new Outlook for Windows

To remove a mailbox policy for Outlook on the web and the new Outlook for Windows, use the following syntax:

```PowerShell
Remove-OwaMailboxPolicy -Identity "<Policy Name>"
```

This example removes the mailbox policy named "Sales Associates" from Outlook on the web and the new Outlook for Windows.

```PowerShell
Remove-OwaMailboxPolicy -Identity "Sales Associates"
```

For detailed syntax and parameter information, see [Remove-OwaMailboxPolicy](/en-us/powershell/module/exchangepowershell/remove-owamailboxpolicy).

## How do you know this worked?

To verify that you've successfully removed an Outlook on the web mailbox policy, perform any of the following steps:

- In the EAC, go to **Roles** &gt; **Outlook Web App policies** and verify the policy is no longer listed.
- In Exchange Online PowerShell, run the following command to verify the policy is no longer listed:

    ```PowerShell
    Get-OwaMailboxPolicy
    ```
