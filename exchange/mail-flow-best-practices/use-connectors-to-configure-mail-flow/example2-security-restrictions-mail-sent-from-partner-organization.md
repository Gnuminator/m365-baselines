---
source: https://learn.microsoft.com/exchange/mail-flow-best-practices/use-connectors-to-configure-mail-flow/example2-security-restrictions-mail-sent-from-partner-organization
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "I9XYNz/nqjGJtKZ7or/l9/a36Os="
last_modified: Sat, 05 Dec 2026 03:52:55 GMT
learn_updated_at: 2026-08-03T22:00:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/use-connectors-to-configure-mail-flow/example2-security-restrictions-mail-sent-from-partner-organization
sha256: 7ab7fac260933e10dfd87f1846277fe181fe2ac32847c86f1b755102b96d9d46
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Example 2 - Require that email sent from your partner organization domain ContosoBank.com is encrypted and uses their domain certificate

This configuration can be done in the New EAC and in the Classic EAC.

## New EAC

To do this configuration in the New EAC, perform the following steps:

1. Use all the settings shown in [Example 1 - Require that email sent from your partner organization domain contosobank.com is encrypted using transport layer security (TLS)](example1-security-restrictions-mail-sent-from-partner-organization#example-1-require-that-email-sent-from-your-partner-organization-domain-contosobankcom-is-encrypted-using-transport-layer-security-tls).
2. Add the certificate domain name that your partner organization uses to connect with Microsoft 365 or Office 365.

![Screenshot that shows the screen on which encryption is done using the domain certificate name.](../../exchangeonline/media/encryption-using-certificate-new-eac.png)

## Classic EAC

To do this configuration in the Classic EAC, perform the following steps:

1. Use all the settings shown in [Example 1 - Require that email sent from your partner organization domain contosobank.com is encrypted using transport layer security (TLS)](example1-security-restrictions-mail-sent-from-partner-organization#example-1-require-that-email-sent-from-your-partner-organization-domain-contosobankcom-is-encrypted-using-transport-layer-security-tls).
2. Add the certificate domain name that your partner organization uses to connect with Microsoft 365 or Office 365.

![Screenshot that shows to enter your partner organization certificate name.](../../exchangeonline/media/46229d66-dcfd-4e3d-bc12-9f53a5572f81.png)

When you set these restrictions, all mails from your partner organization domain must be encrypted using TLS, and sent from a server with the certificate name you specify. Any email that doesn't meet these conditions will be rejected.
