---
source: https://learn.microsoft.com/microsoft-365/domains/create-dns-records-when-you-manage-your-dns-records
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Jmlj+I3AQ0wWBmDk3+zLMI97wPQ="
last_modified: Wed, 16 Dec 2026 22:18:09 GMT
learn_updated_at: 2026-12-15T17:18:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/domains/create-dns-records-when-you-manage-your-dns-records?view=o365-21vianet
sha256: edaf14f6dfaa2b2682693d6b2d8ba8a9d5820f0052ebd365aeee63a16740e93c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create DNS records for Microsoft 365 when you manage your DNS records

For detailed instructions about how to create DNS records for Microsoft 365 operated by 21Vianet, including the MX record required for mail routing, see [Create DNS records at any DNS hosting provider for Microsoft 365](create-dns-records-at-any-dns-hosting-provider).

More options and some things to be aware of:

- If you don't know the DNS hosting provider or domain registrar for your domain, see [Find your domain registrar or DNS hosting provider](find-your-domain-registrar). For descriptions of what the DNS records do, see [DNS basics](dns-basics).
- Some DNS hosting providers don't let you create all the required record types, which causes [Service limitations when your hosting provider doesn't support SRV, CNAME, TXT, or redirection](https://support.microsoft.com/office/dfbb03e3-08c1-4c4e-b2f0-891665b29b77). If your provider doesn't support SRV, TXT, or CNAME records, we recommend that you [transfer your domain](buy-a-domain-name) to a [provider that supports all required record types](https://support.microsoft.com/office/dfbb03e3-08c1-4c4e-b2f0-891665b29b77).
- To see which DNS records are required and find the values to use for each record, including the MX record for email, see [Gather the information you need to create Office 365 DNS records](information-for-dns-records). For descriptions of what the DNS records do, see [DNS basics](dns-basics).
