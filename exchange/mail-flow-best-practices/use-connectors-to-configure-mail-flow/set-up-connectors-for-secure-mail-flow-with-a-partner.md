---
source: https://learn.microsoft.com/exchange/mail-flow-best-practices/use-connectors-to-configure-mail-flow/set-up-connectors-for-secure-mail-flow-with-a-partner
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "/QMMB1a2Tp88Omtz/j1Bbcm3PkA="
last_modified: Wed, 09 Dec 2026 22:09:45 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/use-connectors-to-configure-mail-flow/set-up-connectors-for-secure-mail-flow-with-a-partner
sha256: 8bb59c352dda6d3b975bf31c70a653e241930f8b6b174e9a977471a2ee454cbc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up connectors for secure mail flow with a partner organization in Exchange Online

You can create connectors to apply security restrictions to mail exchanges with a partner organization. A partner can be an organization you do business with, such as a bank. It can also be a third-party cloud service that provides services such as archiving, anti-spam, and filtering.

You can create a connector to enforce encryption via transport layer security (TLS). You can also apply other security restrictions such as specifying domain names or IP address ranges that your partner organization sends mail from.

Note

Setting up a connector to exchange mail with a partner organization is optional; mail flows to and from your partner organization occur without connectors.

If email messages don't meet the security restrictions that you specify, the messages will be rejected.

For more information on setting up, using, and managing connectors for mail exchange, see:

- [Set up a connector to apply security restrictions to mail sent from Microsoft 365 or Office 365 to your partner organization](set-up-connectors-to-secure-mail-sent-to-partner-organization#set-up-a-connector-to-apply-security-restrictions-to-mail-sent-from-microsoft-365-or-office-365-to-your-partner-organization)
- [Set up a connector to apply security restrictions to mail sent from your partner organization to Microsoft 365 or Office 365](set-up-connectors-to-secure-mail-sent-from-partner-organization#set-up-a-connector-to-apply-security-restrictions-to-mail-sent-from-your-partner-organization-to-microsoft-365-or-office-365)
- [Change a connector that Microsoft 365 or Office 365 is using for mail flow](change-connector-used-by-m365-o365-for-mail-flow#change-a-connector-that-microsoft-365-or-office-365-is-using-for-mail-flow)
- [Examples of connector configurations for securing email exchange between Microsoft 365 or Office 365 and your partner organization](security-restrictions-examples-to-apply-mail-sent-from-partner-organization#examples-of-connector-configurations-for-securing-email-exchange-between-microsoft-365-or-office-365-and-your-partner-organization)

If you use a third-party cloud service for email filtering and need instructions for making this work with Microsoft 365 or Office 365, see [Mail flow best practices for Exchange Online and Microsoft 365 or Office 365 (overview)](../mail-flow-best-practices).
