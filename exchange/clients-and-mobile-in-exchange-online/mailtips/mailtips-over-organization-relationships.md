---
source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/mailtips/mailtips-over-organization-relationships
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "uyOwrCH34zt7N3iqBhgrQK+feGI="
last_modified: Thu, 10 Dec 2026 11:41:16 GMT
learn_updated_at: 2026-12-10T09:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/mailtips/mailtips-over-organization-relationships
sha256: a97f73f905aca5cd63918384874c556f80b03b2a6229b33ab0d3218c2c381a99
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# MailTips over organization relationships in Exchange Online

Exchange Online allows you to configure organization relationships with other Exchange organizations. Establishing an organization relationship allows you to enhance the user experience when dealing with the other organization. For example, you can share free or busy data, configure secure message flow, and enable message tracking across both organizations.

## Controlling the MailTips access level

You may want to restrict certain types of MailTips. You can either allow all MailTips to be returned or allow only a limited set that would prevent Non-Delivery Reports (NDRs). You can configure this setting with the *MailTipsAccessLevel* parameter on the **Set-OrganizationRelationship** cmdlet. The following table shows which MailTips are returned over the organization relationship.

| MailTip | Is the MailTip available when the access level is set to All? | Is the MailTip available when the access level is set to Limited? |
| --- | --- | --- |
| Large Audience | Yes | No |
| Automatic Replies | Yes <br> If the remote domain of the recipient is specified as internal, the internal automatic reply is displayed. Otherwise, the external automatic reply is displayed. | Yes <br> The external automatic reply is displayed. |
| Moderated Recipient | Yes | No |
| Oversize Message | Yes | Yes |
| Restricted Recipient | Yes | Yes |
| Mailbox Full | Yes | No |
| Custom MailTips | Yes | No |
| External Recipients | Yes <br> If the remote domain of the recipient is specified as internal, this MailTip is suppressed. Otherwise, the external MailTip is returned. | Yes <br> If the remote domain of the recipient is specified as internal, this MailTip is suppressed. Otherwise, the external MailTip is returned. |

For detailed steps about how to configure MailTips access levels, see [Manage MailTips for organization relationships](manage-mailtips-for-organization-relationships).

## Controlling the MailTips access scope

When you enable MailTips over an organization relationship and set the access level to `All`, the recipient-specific MailTips, Mailbox Full, Automatic Replies, and custom MailTips are returned for all users. However, you may only want to allow these MailTips for a specific set of users. For example, if you set up an organization relationship with a partner, you may want to allow these MailTips only for the users that work with that partner.

To achieve this, you need to first create a group and add all users for whom you want to share recipient-specific MailTips. You can then specify that group on the organization relationship.

After you implement this restriction, your Client Access servers will first verify whether the recipient for whom they received a MailTips query is part of this group. If the recipient is a member of this group, the Client Access servers will proxy back all MailTips including the recipient-specific MailTips. Otherwise, they won't include the recipient-specific MailTips in their response.

For detailed steps about how to configure MailTips access levels, see [Manage MailTips for organization relationships](manage-mailtips-for-organization-relationships).
