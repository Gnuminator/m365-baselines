---
source: https://learn.microsoft.com/defender-office-365/step-by-step-guides/how-to-enable-dmarc-reporting-for-microsoft-online-email-routing-address-moera-and-parked-domains
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "a8w8Mg4fD3DMAuAn5SWWGfb6nMM="
last_modified: Sat, 05 Dec 2026 09:23:11 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-office-365/step-by-step-guides/how-to-enable-dmarc-reporting-for-microsoft-online-email-routing-address-moera-and-parked-domains
sha256: 42f79c5e1a3b6fd3e9f66521bc0ee0c99d94df353539874dd7ecd1d1299c9418
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enable DMARC reporting for Microsoft Online Email Routing Address (MOERA) and parked domains - Microsoft Defender for Office 365

Best practice for domain email security protection is to protect yourself from spoofing using Domain-based Message Authentication, Reporting, and Conformance (DMARC). Enabling DMARC for your domains should be the first step. For instructions, see [Set up DMARC to validate the From address domain for cloud senders](../email-authentication-dmarc-configure).

This article explains how to configure DMARC for your `onmicrosoft.com` (MOERA) domain and parked custom domains, which aren't covered in [Set up DMARC to validate the From address domain for cloud senders](../email-authentication-dmarc-configure). These domains aren't used for email, but could be exploited by attackers if the domains remain unprotected:

- Your `onmicrosoft.com` domain, also known as the Microsoft Online Email Routing Address (MOERA) domain.
- Parked custom domains that you're currently not using for email yet.

## Prerequisites

Before you begin, make sure you have the following items:

- Microsoft 365 admin center and access to your DNS provider hosting your domains.
- Sufficient permissions as a Global Administrator^\*^ to make the appropriate changes in the Microsoft 365 admin center.
- 10 minutes to complete the steps in this article.

Important

^\*^ Microsoft strongly advocates for the principle of least privilege. Assigning accounts only the minimum permissions necessary to perform their tasks helps reduce security risks and strengthens your organization's overall protection. Global Administrator is a highly privileged role that you should limit to emergency scenarios or when you can't use a different role.

## Activate DMARC for a MOERA domain

Use the following steps to add a DMARC TXT record for your MOERA domain in the Microsoft 365 admin center:

1. Open the Microsoft 365 admin center at https://admin.microsoft.com.
2. On the left-hand navigation, select **Show All**.
3. Expand **Settings** and press **Domains**.
4. Select your tenant domain (for example, contoso.onmicrosoft.com).
5. On the page that loads, select **DNS records**.
6. Select **+ Add record**.
7. A flyout opens. Ensure that the selected Type is **TXT (Text)**.
8. Add `_dmarc` as **TXT name**.
9. Add your specific DMARC value. For more information, see [Syntax for DMARC TXT records](../email-authentication-dmarc-configure#syntax-for-dmarc-txt-records).
10. Press **Save**.

## Activate DMARC for parked domains

Use the following steps to add a DMARC TXT record for your parked custom domains:

1. Check if SPF is already configured for your parked domain. For instructions, see [SPF TXT records for custom cloud domains](../email-authentication-spf-configure#spf-txt-records-for-custom-domains-in-microsoft-365).
2. Contact your DNS Domain provider.
3. Ask to add this DMARC txt record with your appropriate email addresses: `v=DMARC1; p=reject; rua=mailto:d@rua.contoso.com;ruf=mailto:d@ruf.contoso.com`.
