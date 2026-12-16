---
source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/mailtips/configure-large-audience-size
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "+Qb97fYeUl9T3t9DElz9Ktg5NNU="
last_modified: Sat, 05 Dec 2026 03:51:22 GMT
learn_updated_at: 2026-12-04T18:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/mailtips/configure-large-audience-size
sha256: 5abb2b0858b1afd1ec4e967633fdaf80375a624f26aabf88ce099a9fef0c8640
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure the large audience size for your organization in Exchange Online

You can use Exchange Online PowerShell to configure various settings that define how you use MailTips in your organization.

## What do you need to know before you begin?

- Estimated time to complete: 5 minutes
- You must have the required permissions before you can perform this procedure. To see what permissions you need, see the "Organization configuration" entry in the [Feature permissions in Exchange Online](../../permissions-exo/feature-permissions) topic.
- You can only use Exchange Online PowerShell to perform this procedure.

Tip

Having problems? Ask for help in the Exchange Online forum at [Exchange Online](/en-us/answers/tags/11/office-exchange-online).

## Use Exchange Online PowerShell to configure the large audience size for your organization

You use the **Set-OrganizationConfig** cmdlet to configure the large audience size for your organization. When the sender adds a distribution group that has more members than the configured large audience size, they are shown the Large Audience MailTip. The large audience size is set to 25 by default. This example configures the large audience size to 50 in your organization.

```Set
Set-OrganizationConfig -MailTipsLargeAudienceThreshold 50
```

For detailed syntax and parameter information, see [Set-OrganizationConfig](/en-us/powershell/module/exchangepowershell/set-organizationconfig).
