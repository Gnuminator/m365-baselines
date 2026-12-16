---
source: https://learn.microsoft.com/exchange/mail-flow-best-practices/use-connectors-to-configure-mail-flow/example1-security-restrictions-mail-sent-from-partner-organization
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "L9CmBVYKfa2sF0B+GEKfOA9h/aU="
last_modified: Sat, 05 Dec 2026 03:52:55 GMT
learn_updated_at: 2026-08-03T22:00:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/use-connectors-to-configure-mail-flow/example1-security-restrictions-mail-sent-from-partner-organization
sha256: a7fc684d6e1803551c22da8e081ae9c6a694cabe9e67967391361abdff266ea0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Example 1 - Require that email sent from your partner organization domain contosobank.com is encrypted using transport layer security (TLS)

To do this configuration, specify your partner organization domain name to identify mails from that partner, and then choose transport layer security (TLS) encryption when you create the connector for mail flow from your partner to Microsoft 365 or Office 365.

During setup of the connector in the New EAC, use the options as shown in the following screenshots:

![Screenshot that shows the screen on which TLS encryption is done.](../../exchangeonline/media/connector-partner-to-365-encryption-tls.png)

Use the screen shown in the following screenshot to enter your partner organization's domain name(s) so that the connector can identify mails sent by your partner:

![Screenshot that shows the screen on which the domain name is set.](../../exchangeonline/media/domain-name-partner-to-365-encryption-tls.png)

Choose the setting shown in the following screenshot to require encryption for all emails from ContosoBank.com using TLS:

![Screenshot that shows the screen on which the mandatory TLS encryption is configured.](../../exchangeonline/media/requiring-tls-encryption.png)

During setup of the connector in the Classic EAC, use the options as shown in the following screenshots:

![Screenshot that shows to choose to use the sender's domain name.](../../exchangeonline/media/3b3b0cc6-3928-4cab-a022-436821f9d559.png)

Use the screen shown in the following screenshot to enter your partner organization's domain name(s) so that the connector can identify mails sent by your partner:

![Screenshot that shows to add partner organization domain name.](../../exchangeonline/media/6ea7db5c-71ff-41cb-bfcd-89be4106f7e1.png)

Choose the setting shown in the following screenshot to require encryption for all emails from ContosoBank.com using TLS:

![Screenshot that shows choose TLS to encrypt email from partner organization.](../../exchangeonline/media/0de0e09c-8420-419f-87fc-cf66f10098ec.png)

When you choose these settings, all emails from your partner organization's domain, ContosoBank.com, must be encrypted using TLS. Any mail that's not encrypted will be rejected.
