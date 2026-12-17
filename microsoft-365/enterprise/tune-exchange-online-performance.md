---
source: https://learn.microsoft.com/microsoft-365/enterprise/tune-exchange-online-performance
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "r4D+YDin/bKWo6ZNeG7L1O+O6LA="
last_modified: Tue, 15 Dec 2026 18:55:11 GMT
learn_updated_at: 2026-12-15T17:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/enterprise/tune-exchange-online-performance?view=o365-worldwide
sha256: a7f47065c664868f3b034833426f4822965e3ee70623566924806756e86087e6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Tune Exchange Online performance - Microsoft 365 Enterprise

This article contains general tips and links to other resources that tell you how to improve performance of Exchange Online, particularly in front of a migration. This article is part of the [Network planning and performance tuning for Office 365](/en-us/microsoft-365/networking/network-planning-and-performance) project.

## Things to consider in order to improve Exchange Online performance

To improve the speed of migration and reduce your organization's bandwidth constraints for Exchange Online, consider the following:

- **Reduce mailbox sizes**: Smaller mailbox size improves migration speed.
- **Use the mailbox move capabilities with an Exchange hybrid deployment**: With an Exchange hybrid deployment, offline mail (in the form of .OST files) doesn't require redownload when migrating to Exchange Online. This significantly reduces your download bandwidth requirements.
- **Schedule mailbox moves to occur during periods of low Internet traffic and low on-premises Exchange use**: When scheduling moves, migration requests are submitted to the mailbox replication proxy and might not take place immediately.
- **Use lean popouts for Outlook on the web**: Lean popouts provide smaller, less memory-intensive versions of certain email messages in Microsoft Edge or Internet Explorer by rendering some components on the server. For more information, see [Use lean popouts to reduce memory used when reading mail messages](https://support.office.com/article/a6d6ba01-2562-4c3d-a8f1-78748dd506cf).

## General advice

- Make certain that DNS lookup for outlook.office.com enters the MS-datacenter at a logical entry location for your location.
- Research mailbox caching and choose the appropriate options (regarding caching period, shared mailbox caching, and so on).
- Keep your Outlook data from passing over VPN connections (to a central office) before it goes over the internet.
- Be sure your mailbox data adheres to the limitations on folder, and item, amounts.

For more information about Exchange migration performance, see [Office 365 migration performance and best practices](https://support.office.com/article/d9acb371-fd6c-4c14-aa8e-db5cbe39aa57).
