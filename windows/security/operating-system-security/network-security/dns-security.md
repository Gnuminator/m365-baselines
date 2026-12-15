---
source: https://learn.microsoft.com/windows/security/operating-system-security/network-security/dns-security
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "708RpSxU8q96utxxHjtGdl8EEbE="
last_modified: Sat, 05 Dec 2026 08:21:29 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/dns-security
sha256: 46f5197267ddbc4ff0beea5fca1f818e99eb0f4a2c87067403322d01d5c45596
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Domain Name System (DNS) security

## Domain Name System (DNS) security at a glance

In Windows 11, the Windows DNS client supports [DNS over HTTPS](https://techcommunity.microsoft.com/blog/networkingblog/windows-insiders-gain-new-dns-over-https-controls/2494644) and [DNS over TLS](https://techcommunity.microsoft.com/blog/networkingblog/dns-over-tls-available-to-windows-insiders/3565859), two encrypted DNS protocols. These allow administrators to ensure their devices protect their name queries from on-path attackers, whether they're passive observers logging browsing behavior or active attackers trying to redirect clients to malicious sites. In a Zero Trust model where no trust is placed in a network boundary, having a secure connection to a trusted name resolver is required.

Windows 11 provides group policy and programmatic controls to configure DNS over HTTPS behavior. As a result, IT administrators can extend existing security to adopt new models such as Zero Trust. IT administrators can mandate DNS over HTTPS protocol, ensuring that devices that use insecure DNS will fail to connect to network resources. IT administrators also have the option not to use DNS over HTTPS or DNS over TLS for legacy deployments where network edge appliances are trusted to inspect plain-text DNS traffic. By default, Windows 11 will defer to the local administrator on which resolvers should use encrypted DNS.

Support for DNS encryption integrates with existing Windows DNS configurations such as the Name Resolution Policy Table (NRPT), the system Hosts file, and resolvers specified per network adapter or network profile. The integration helps Windows 11 ensure that the benefits of greater DNS security do not regress existing DNS control mechanisms.

### Learn more

- [Zero Trust DNS](zero-trust-dns/)
- [Secure DNS client over HTTPS](/en-us/windows-server/networking/dns/doh-client-support)
