---
source: https://learn.microsoft.com/microsoft-365/domains/purpose-of-cname
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "OUIhHJ7l5xFRgStQ+Hyi/00P60M="
last_modified: Tue, 15 Dec 2026 19:16:42 GMT
learn_updated_at: 2026-12-15T17:18:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/domains/purpose-of-cname?view=o365-21vianet
sha256: 481e419120ebec2e079e2edb0e0a04a671043710feae8b61f05b606b7a78e693
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# What's the purpose of the Office 365 CNAME record for MSOID?

**[Check the Domains FAQ](domains-faq)** if you don't find what you're looking for.

Note

The following only Applies to \*\*Office 365 operated by 21Vianet.

You may wonder why you need to add the "MSOID" CNAME record in Office 365. This is a record that has to be added for all custom domains, no matter which subscription you use. Why do you need it? It's a little technical, but essentially, it's so that you'll be directed to the best server for certain authentication processes, so you'll get faster response.

Technical details: When you run a client application that works with Office 365 such as Skype for Business Online, Outlook, Windows PowerShell or Microsoft Azure Active Directory Sync tool, your credentials must be authenticated. Office 365 uses a CNAME record to point to the correct authentication endpoint for your location, which ensures rapid authentication response times.

If this CNAME record is missing for your domain, these applications will use a default authentication endpoint in the United States, which means authentication might be slower. If this CNAME record isn't configured properly-for example, if you have a typo in the **Points to address**-these applications won't be able to authenticate.

**If Office 365 manages your domain's DNS records,** Office 365 sets up this CNAME record for you.

**If you are managing DNS records for your domain at your DNS host,** you create this record yourself by [following the instructions for your DNS host](create-dns-records-at-any-dns-hosting-provider).

If you're planning an Office 365 deployment and want to learn more about all the DNS records that you may need to add or update, read about them in [Reference: External Domain Name System records for Office 365](../networking/external-domain-name-system-records).
