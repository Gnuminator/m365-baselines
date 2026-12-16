---
source: https://learn.microsoft.com/exchange/multi-geo-location/understanding-ip-address-geolocation-exchange-online-audit
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "VTTuL4kezQGgSpv191Vsoq9vJlc="
last_modified: Sat, 05 Dec 2026 03:53:42 GMT
learn_updated_at: 2026-11-21T00:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/multi-geo-location/understanding-ip-address-geolocation-exchange-online-audit
sha256: 730877a9eb77955d59a7bf7930e6431f5eb2be0a7998f409356146845744f0b7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Understand IP address geolocation in Exchange Online audit logs

Exchange Online audit records may include a Microsoft-managed backend server’s private IP address. Microsoft treats these addresses as private and doesn't advertise them globally or register them for geolocation. So public IP geolocation services may report a location that differs from the server’s physical location.

Note

An unexpected IP location doesn't necessarily indicate that customer data was processed outside the customer's expected region.

Microsoft’s internal tools can identify the backend server associated with an IP address and verify its physical region. Contact Microsoft Support if you need confirmation of a server’s location.

## How Exchange Online infrastructure is organized

Exchange Online infrastructure has two main parts.

### Client connectivity and service entry points

Customers connect through Microsoft-managed service endpoints. Geographically distributed infrastructure and routing provides access to Exchange Online.

### Backend mailbox infrastructure

Backend mailbox servers run in Microsoft datacenters in specific regions. Each server has network addresses assigned as part of Microsoft’s managed infrastructure. The backend addresses might differ from the public-facing addresses that customers use to connect.

Exchange Online and related Microsoft 365 services use the backend mailbox servers for mailbox operations. For some operations, audit records capture the private IP address of the backend server involved.

## How Microsoft validates backend server location

Microsoft’s internal infrastructure inventory and network management tools provide authoritative records of backend server placement.

The tools are used to:

1. Map an IP address to its backend server.
2. Confirm the server’s physical region.
3. Check whether the server is part of the expected regional infrastructure.

This information is more reliable to confirm server location than using third-party IP geolocation.

Microsoft’s [EU Data Boundary](/en-us/privacy/eudb/eu-data-boundary-learn) commitments cover the storage and processing of in-scope customer data within the boundary, subject to documented exceptions and transfer scenarios. For information about when data transfers or network transit outside the EU Data Boundary may occur, see [Continuing data transfers that apply to all EU Data Boundary services](/en-us/privacy/eudb/eu-data-boundary-transfers-for-all-services).

Exchange Online uses regional infrastructure and service routing. An IP location in an audit record is not definitive evidence of where customer data was processed.

## What to do if an IP location is unexpected?

If an audit record shows an IP address with an unexpected location, use the following steps:

1. Find the IP address in the audit event.
2. Download the [Microsoft IP Range GeoLocation](https://www.microsoft.com/download/details.aspx?id=53601) dataset and check it for available public location information.

    Important

    - The dataset lists Microsoft IP address ranges with associated country, region, and city information.
    - The dataset is intended for geolocation providers, not customer network configuration.
    - The dataset doesn't authoritatively identify the physical location of every Exchange Online backend server. Don't use it as definitive evidence of where a mailbox operation was processed.
3. Contact Microsoft Support if you need to confirm the server’s region.

    Include the following information when you contact Support:

    - IP address shown in the audit record
    - Operation timestamp
    - Affected Microsoft 365 service
    - Audit event or correlation identifier, if available.
    - Expected region.
