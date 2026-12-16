---
source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/exchange-activesync/configure-email-on-mobile-phone
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "AeFWELg8oZV+qgstXriEkNQQj7o="
last_modified: Sat, 05 Dec 2026 03:51:21 GMT
learn_updated_at: 2026-12-03T15:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/exchange-activesync/configure-email-on-mobile-phone
sha256: aa68de3a8f4235a4204c67a29bb4da3753b70cd8e49bfb907eb7ef7964f6cf85
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure mobile phones to access email in Exchange Online

You can configure a mobile phone to use Microsoft Exchange ActiveSync. You should perform this procedure on each mobile phone in your organization.

## Prerequisites

- You've reviewed the manufacturer's documentation for the mobile phone you want to configure.
- Exchange ActiveSync is enabled for the user's mailbox. The mobile email client supports Exchange ActiveSync protocol version 16.1 or later and modern authentication.

Note

For device-specific information about setting up Microsoft Exchange-based email on a phone or tablet, see [Set up Office apps and email on a mobile device](https://support.microsoft.com/office/7dabb6cb-0046-40b6-81fe-767e0b1f014f).

## Configure a mobile phone to use Exchange ActiveSync

Most mobile phones and devices are capable of using Autodiscover to configure the mobile email client to use Exchange ActiveSync. To configure an Exchange Online email account, use a mobile email client that supports modern authentication (OAuth 2.0). Enter the user's email address and follow the sign-in prompts, including multifactor authentication if required.

If the mobile phone is unable to contact the Exchange server automatically through Autodiscover, you'll need to set up the mobile phone manually. Manual setup requires the user's email address and password, as well as the Exchange ActiveSync server name. In most organizations, the Exchange ActiveSync server name is the same as the Outlook on the web (formerly known as Outlook Web App) server name without the /owa, for example, mail.contoso.com.
