---
source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "QvD/Qj01yddRsSorUz2ARYJiIiM="
last_modified: Fri, 04 Dec 2026 07:49:01 GMT
learn_updated_at: 2026-11-10T00:44:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties
sha256: ef7e4548a19f215fbe6f4440774bb87ffd3925bb7526756c03b2924047c60370
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# View or configure Outlook on the web mailbox policy properties in Exchange Online

After you create a mailbox policy for Outlook on the web and the new Outlook for Windows, you can configure a variety of options to control the features available to users in Outlook on the web (formerly known as Outlook Web App) and the new Outlook for Windows. For example, you can enable or disable Inbox rules or create a list of allowed file types for attachments.

For more information about mailbox policies for Outlook on the web and the new Outlook for Windows, see [Outlook on the web mailbox policies](outlook-web-app-mailbox-policies).

## What do you need to know before you begin?

- Estimated time to complete each procedure: 3 minutes.
- You need to be assigned permissions before you can perform this procedure or procedures. For information on the permissions you need, see the "Outlook on the web mailbox policies" entry in the [Feature permissions in Exchange Online](../../permissions-exo/feature-permissions) article.
- For information on how to open the Exchange admin center (EAC), see [Exchange admin center in Exchange Online](../../exchange-admin-center). For information on how to connect to Exchange Online PowerShell, see [Connect to Exchange Online PowerShell](/en-us/powershell/exchange/connect-to-exchange-online-powershell).
- For information about keyboard shortcuts that may apply to the procedures in this article, see [Keyboard shortcuts for the Exchange admin center](../../accessibility/keyboard-shortcuts-in-admin-center).

## Use the EAC to view or modify policies for Outlook on the web and the new Outlook for Windows

1. In the [EAC](https://admin.exchange.microsoft.com), go to **Roles** &gt; **Outlook web app policies**. Or, use [**Outlook web app policies**](https://admin.exchange.microsoft.com/#/owapolicies).
2. On the **Outlook web app policies** page, select the policy that you want to view or configure by clicking anywhere in the row other than the button option that appears next to the **Name** column.
3. In the **Details** flyout that opens, the following sections and links are available:

    - **Name**: Select **Manage name** to change the name of the policy in the **Edit name** flyout that opens.

        When you're finished in the **Edit name** flyout, select **Save changes**. Or, select **Close X** to cancel.
    - **Features**: Select **Manage features**. In the **Edit features** flyout that opens, the available settings are visible in the following expandable sections:

        - **Communication management**
        - **Information management**
        - **Security**
        - **User experience**
        - **Time management**

        When you're finished in the **Edit features** flyout, Select **Save changes**. Or, select **Close X** to cancel.
    - **Access**: Select **Manage access**. In the **Edit access** flyout that opens, the available settings are visible in the following sections:

        - **File access**
        - **Offline access**

        When you're finished in the **Edit access** flyout, select **Save changes**. Or, click **Close X** to cancel.

## Use Exchange Online PowerShell to view or modify policies for Outlook on the web and the new Outlook for Windows

### Use Exchange Online PowerShell to view Outlook on the web mailbox policies

To view an Outlook on the web mailbox policy, use the following syntax:

```PowerShell
Get-OwaMailboxPolicy [-Identity "<Policy Name>"]
```

This example returns a summary list of all policies in the organization.

```PowerShell
Get-OwaMailboxPolicy | Format-Table Name
```

This example retrieves detailed information for the policy named "Executives".

```PowerShell
Get-OwaMailboxPolicy -Identity Executives
```

For detailed syntax and parameter information, see [Get-OwaMailboxPolicy](/en-us/powershell/module/exchangepowershell/get-owamailboxpolicy).

### Use Exchange Online PowerShell to modify Outlook on the web mailbox policies

To modify an Outlook on the web mailbox policy, use the following syntax:

```PowerShell
Set-OwaMailboxPolicy -Identity "<Policy Name>" [Settings]
```

This example enables calendar access in the default mailbox policy.

```PowerShell
Set-OwaMailboxPolicy -Identity Default -CalendarEnabled $true
```

For detailed syntax and parameter information, see [Set-OwaMailboxPolicy](/en-us/powershell/module/exchangepowershell/set-owamailboxpolicy).

## How do you know that you've successfully modified an Outlook on the web mailbox policy?

To verify that you've successfully modified an Outlook on the web mailbox policy, perform either of the following steps:

- On the **Outlook web app policies** page in the [EAC](https://admin.exchange.microsoft.com/#/owapolicies), select the policy and review the settings in the **Details** flyout that opens.
- In Exchange Online PowerShell, replace &lt;Policy Name&gt; with the name of the policy, and run the following command to verify the settings:

    ```PowerShell
    Get-OwaMailboxPolicy -Identity "<Policy Name>"
    ```
