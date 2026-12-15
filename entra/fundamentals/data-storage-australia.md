---
source: https://learn.microsoft.com/entra/fundamentals/data-storage-australia
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "1XesuYtil2MaHsCgM7I8RnD1CSw="
last_modified: Sat, 05 Dec 2026 09:50:28 GMT
learn_updated_at: 2026-04-09T22:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/fundamentals/data-storage-australia
sha256: f8de4ae478ae77ccb4ffd5bff0b54a8e83483acc2d1d2a01972d87d4da876de5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Identity data storage for Australian and New Zealand customers - Microsoft Entra

## Overview

Microsoft Entra ID stores identity data in a location chosen based on the address provided by your organization when subscribing to a Microsoft service like Microsoft 365 or Azure. For information on where your Identity Customer Data is stored, review the Microsoft Trust Center section titled [Where is your data located?](https://www.microsoft.com/trustcenter/privacy/where-your-data-is-located).

Note

Services and applications that integrate with Microsoft Entra ID have access to Identity Customer Data. Evaluate each service and application you use. Determine how that specific service and application process identity data, and whether they meet your company's data storage requirements.

For customers who provided an address in Australia or New Zealand, Microsoft Entra ID keeps identity data for these services within Australian datacenters:

- Microsoft Entra Directory Management
- Authentication

All other Microsoft Entra services store customer data in global datacenters.

## Microsoft Entra multifactor authentication

Multifactor authentication stores Identity Customer Data in global datacenters. To learn more about the user information collected and stored by cloud-based Microsoft Entra multifactor authentication and Azure multifactor authentication Server, see [Microsoft Entra multifactor authentication user data collection](../identity/authentication/concept-mfa-data-residency).
