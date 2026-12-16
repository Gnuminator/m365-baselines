---
source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/mailtips/manage-mailtips-for-organization-relationships
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "/obj5u5UxqeUXwRxI1tW1meonsA="
last_modified: Sat, 05 Dec 2026 03:51:22 GMT
learn_updated_at: 2026-10-27T23:28:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/mailtips/manage-mailtips-for-organization-relationships
sha256: 4aa93e14afff181a8e775470028e533ffd206aa9a1251b2f0cf4fb3b9f12665a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage MailTips for organization relationships in Exchange Online

You can use Exchange Online PowerShell to configure custom settings for MailTips between various organizations.

By establishing an organizational relationship, you can enhance the user experience for both organizations by sharing free/busy data, configuring secure message flow, and enabling message tracking. For more information about organizational relationships, see [MailTips over organization relationships](mailtips-over-organization-relationships).

You can use various settings to control how MailTips are used between two organizations that have established an organizational relationship. The procedures in this section illustrate these various controls. In all examples, the on-premises organization is contoso.com, the remote organization is online.contoso.com, and the organizational relationship is named Contoso Online.

You use the **Set-OrganizationRelationship** cmdlet to configure these settings.

## What do you need to know before you begin?

- Estimated time to complete each procedure: 5 minutes
- You need to be assigned permissions before you can perform this procedure or procedures. To see what permissions you need, see the "MailTips" entry in the [Feature permissions in Exchange Online](../../permissions-exo/feature-permissions) topic.
- You can only use Exchange Online PowerShell to perform this procedure.
- For information about keyboard shortcuts that may apply to the procedures in this topic, see [Keyboard shortcuts for the Exchange admin center](../../accessibility/keyboard-shortcuts-in-admin-center).

Tip

Having problems? Ask for help in the Exchange Online forum at [Exchange Online](/en-us/answers/tags/11/office-exchange-online).

## Use Exchange Online PowerShell to enable or disable MailTips between two organizations

This example configures the organizational relationship so that MailTips are returned to senders in the remote organization when composing messages to recipients in your organization.

```PowerShell
Set-OrganizationRelationship "Contoso Online" -MailTipsAccessEnabled $true
```

This example configures the organizational relationship to prevent MailTips from being returned to senders in the remote organization when composing messages to recipients in your organization.

```PowerShell
Set-OrganizationRelationship "Contoso Online" -MailTipsAccessEnabled $false
```

For detailed syntax and parameter information, see [Set-OrganizationRelationship](/en-us/powershell/module/exchangepowershell/set-organizationrelationship).

## Use Exchange Online PowerShell to configure which MailTips are returned to the remote organization

For each organizational relationship, you can determine which set of MailTips are returned to senders in the other organization. This example configures the organizational relationship so that all MailTips are returned.

```PowerShell
Set-OrganizationRelationship "Contoso Online" -MailTipsAccessLevel All
```

This example configures the organizational relationship so that only the Automatic Replies, Oversize Message, Restricted Recipient, and Mailbox Full MailTips are returned.

```PowerShell
Set-OrganizationRelationship "Contoso Online" -MailTipsAccessLevel Limited
```

This example configures the organizational relationship so that no MailTips are returned.

Note

Don't use this method to disable MailTips for this relationship. To disable MailTips, set the *MailTipsAccessEnabled* parameter to `$false`.

```PowerShell
Set-OrganizationRelationship "Contoso Online" -MailTipsAccessLevel None
```

For detailed syntax and parameter information, see [Set-OrganizationRelationship](/en-us/powershell/module/exchangepowershell/set-organizationrelationship).

## Use Exchange Online PowerShell to configure a specific group of users for whom recipient-specific MailTips are returned

You can restrict the return of recipient-specific MailTips to a specific group of users. By default, when you enable MailTips for an organizational relationship, the following recipient-specific MailTips are returned for all users:

- Automatic Replies
- Mailbox Full
- Custom MailTip

You can specify a MailTips access group on the organizational relationship. After you specify a group, the recipient-specific MailTips are returned only for mailboxes, mail contacts, and mail users that are members of that group. This example configures the organizational relationship to return recipient-specific MailTips only for members of the ShareMailTips@contoso.com group.

```PowerShell
Set-OrganizationRelationship "Contoso Online" -MailTipsAccessScope ShareMailTips@contoso.com
```

For detailed syntax and parameter information, see [Set-OrganizationRelationship](/en-us/powershell/module/exchangepowershell/set-organizationrelationship).
