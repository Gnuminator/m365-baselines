---
source: https://learn.microsoft.com/exchange/mail-flow-best-practices/use-connectors-to-configure-mail-flow/security-restrictions-examples-to-apply-mail-sent-from-partner-organization
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Spz6/GkyjbxHdhKJW6pO3AN/icQ="
last_modified: Sat, 05 Dec 2026 03:52:56 GMT
learn_updated_at: 2026-12-03T09:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/use-connectors-to-configure-mail-flow/security-restrictions-examples-to-apply-mail-sent-from-partner-organization
sha256: 853c8aa459f98667518fa77cb8ff645e54772f7ed6ebcc530f78299c93aa0b51
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# examples of connector configurations for securing email exchange between Microsoft 365 or Office 365 and your partner organization

Review these connector examples to help you decide whether you want to apply security restrictions to emails sent by a partner organization, and understand what settings will meet your business needs:

## Create a partner organization connector

In the Exchange admin center (EAC), go to **Mail flow &gt; Connectors**. For more information on the procedure, see [For New EAC](set-up-connectors-to-secure-mail-sent-from-partner-organization#for-new-eac).

To start the wizard, click **+**. To create a connector for emails you receive from a partner organization, use the options depicted in the following screenshot:

![Screenshot that shows connector from partner organization to Microsoft 365 or Office 365.](../../exchangeonline/media/e6d15001-989b-48b3-a848-427b800c2a70.png)

Once you choose this mail flow scenario, you can set up a connector that will apply security restrictions to emails that your partner organization sends to you. For some security restrictions, you might need to talk to your partner organization to obtain information to complete some settings. Look for the examples that best meet your needs to help you set up your partner connector.

For information on the examples that you can analyze to determine the one that best meets your needs, see:

- [Example 1: Require that email sent from your partner organization domain contosobank.com is encrypted using transport layer security (TLS)](example1-security-restrictions-mail-sent-from-partner-organization#example-1-require-that-email-sent-from-your-partner-organization-domain-contosobankcom-is-encrypted-using-transport-layer-security-tls)
- [Example 2: Require that email sent from your partner organization domain ContosoBank.com is encrypted and uses their domain certificate](example2-security-restrictions-mail-sent-from-partner-organization#example-2-require-that-email-sent-from-your-partner-organization-domain-contosobankcom-is-encrypted-and-uses-their-domain-certificate)
- [Example 3: Require that all emails are sent from a specific IP address range](example3-security-restrictions-mail-sent-from-partner-organization#example-3-require-that-all-emails-are-sent-from-a-specific-ip-address-range)
- [Example 4: Require that all email sent to your organization from the internet is sent from a specific IP address (third-party email service scenario)](example4-security-restrictions-mail-sent-from-partner-organization#example-4-require-that-all-email-sent-to-your-organization-from-the-internet-is-sent-from-a-specific-ip-address-third-party-email-service-scenario)
- [Example 5: Require that all mail sent from your partner organization IP address or address range is encrypted using TLS](example5-security-restrictions-mail-sent-from-partner-organization#example-5-require-that-all-mail-sent-from-your-partner-organization-ip-address-or-address-range-is-encrypted-using-tls)

Note

Any email sent from your partner organization which doesn't meet security restrictions that you specify won't be delivered.
