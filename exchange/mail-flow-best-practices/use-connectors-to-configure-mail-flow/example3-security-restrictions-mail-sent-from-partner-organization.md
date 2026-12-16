---
source: https://learn.microsoft.com/exchange/mail-flow-best-practices/use-connectors-to-configure-mail-flow/example3-security-restrictions-mail-sent-from-partner-organization
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "BtDRI9ZLuDh2pue5vptG9eJxI20="
last_modified: Sat, 05 Dec 2026 03:52:55 GMT
learn_updated_at: 2026-08-03T22:00:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/use-connectors-to-configure-mail-flow/example3-security-restrictions-mail-sent-from-partner-organization
sha256: d298837bac647df212be571f2f695009c3a4afeda7563396377a0cef4ad8254b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Example 3 - Require that all emails are sent from a specific IP address range

This email could be from a partner organization, such as ContosoBank.com, or from your on-premises environment. For instance, the MX record for your domain, contoso.com, points to on-premises, and you want all emails being sent to contoso.com to come from your on-premises IP addresses only. This condition helps prevent spoofing and ensures your compliance policies can be enforced for all messages.

To do this configuration, specify your partner organization domain name to identify mails from that partner, and then restrict the IP addresses that you accept mails from. Using an IP address makes the connector more specific because it identifies a single address or an address range that your partner organization sends mails from.

You can do this configuration in the New EAC and Classic EAC.

## New EAC

To do this configuration in the New EAC, perform the following procedure:

1. Enter your partner domain as described in [Example 1 - Require that email sent from your partner organization domain contosobank.com is encrypted using transport layer security (TLS)](example1-security-restrictions-mail-sent-from-partner-organization#example-1-require-that-email-sent-from-your-partner-organization-domain-contosobankcom-is-encrypted-using-transport-layer-security-tls).
2. Use the options as shown in the following screenshot:

![Screenshot that shows the screen on which email source IP address is set.](../../exchangeonline/media/receive-email-from-specific-ip-address.png)

## Classic EAC

To do this configuration in the Classic EAC, perform the following procedure:

1. Enter your partner domain as described in [Example 1 - Require that email sent from your partner organization domain contosobank.com is encrypted using transport layer security (TLS)](example1-security-restrictions-mail-sent-from-partner-organization#example-1-require-that-email-sent-from-your-partner-organization-domain-contosobankcom-is-encrypted-using-transport-layer-security-tls).
2. Use the options as shown in the following screenshot:

![Screenshot that shows to enter your partner organization's IP address range.](../../exchangeonline/media/3a6896f0-3a60-4ef7-91e1-7cf7f24a8bc4.png)

When you set these restrictions, all emails that are sent from your partner organization domain, ContosoBank.com, or from your on-premises environment will be from the IP address or an address range you specify. Any mail that doesn't meet these conditions will be rejected.
