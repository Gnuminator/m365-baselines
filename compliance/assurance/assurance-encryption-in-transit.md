---
source: https://learn.microsoft.com/compliance/assurance/assurance-encryption-in-transit
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "0P2Bckgn9j1adlBZ/IxutPot7aU="
last_modified: Sat, 05 Dec 2026 08:23:04 GMT
learn_updated_at: 2026-04-13T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-encryption-in-transit
sha256: f70fce5d9f5835a40e002a0ee2c1fd53b2d768b4adbd80ca2afe0384aaf08484
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Encryption for data-in-transit - Microsoft Service Assurance

In addition to protecting customer data at rest, Microsoft uses encryption technologies to protect customer data in transit. Data is in transit:

- When a client machine communicates with a Microsoft server
- When a Microsoft server communicates with another Microsoft server
- When a Microsoft server communicates with a non-Microsoft server (for example, Exchange Online delivering email to a third-party email server)

Inter-datacenter communications between Microsoft servers take place over TLS or IPsec, and all customer-facing servers negotiate a secure session using TLS with client machines. For example, Exchange uses TLS 1.2 with 256-bit cipher strength (FIPS 140-2 Level 2-validated). See [Technical reference details about encryption](/en-us/microsoft-365/compliance/technical-reference-details-about-encryption) for a list of TLS cipher suites supported by Microsoft 365. This information applies to the protocols that clients such as Outlook, Microsoft Teams, and Outlook on the web use (for example, HTTP, POP3, and so on).

Microsoft IT SSL issues the public certificates by using SSLAdmin, an internal Microsoft tool that protects the confidentiality of transmitted information. All certificates issued by Microsoft IT have a minimum length of 2,048 bits. Webtrust compliance requires SSLAdmin to make sure that certificates are issued only to public IP addresses owned by Microsoft. Any IP addresses that don't meet this criterion go through an exception process.

All implementation details, such as the version of TLS being used, whether Forward Secrecy is enabled, and the order of cipher suites, are publicly available. One way to see these details is to use a third-party website, such as [Qualys SSL Labs](https://www.ssllabs.com). The following links go to automated test pages from Qualys that display information for these services:

- [Office 365 Portal](https://www.ssllabs.com/ssltest/analyze.html?d=portal.office.com&amp;hideResults=on)
- [Exchange](https://www.ssllabs.com/ssltest/analyze.html?d=outlook.office365.com&amp;hideResults=on)
- [SharePoint](https://www.ssllabs.com/ssltest/analyze.html?d=microsoft-my.sharepoint.com&amp;hideResults=on)
- [Exchange Online Protection](https://ssl-tools.net/mailservers/microsoft-com.mail.protection.outlook.com)
- [Microsoft Teams](https://www.ssllabs.com/ssltest/analyze.html?d=teams.microsoft.com&amp;latest)

For Exchange Online Protection, URLs vary by tenant names. However, all customers can test Microsoft 365 by using **microsoft-com.mail.protection.outlook.com**.
