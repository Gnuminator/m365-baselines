---
source: https://learn.microsoft.com/microsoftteams/cqd-building-mapping
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "2Gli8CN0SawlImcZwkrvdpwt4Ww="
last_modified: Fri, 04 Dec 2026 08:58:35 GMT
learn_updated_at: 2025-09-17T20:39:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/cqd-building-mapping
sha256: 47a5ddbf1a8b0c8f2a78fb1979439356b423c2aed07647e9e872b09ba5ef06ba
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create a building map for Call Quality Dashboard (CQD) - Microsoft Teams

In a Microsoft Teams or Skype for Business deployment, all clients are external. As a result, by default, all clients are reported as outside in Call Quality Dashboard (CQD), regardless of whether the client is connected on an internal corporate network.

When you work with CQD, you need to know the location of an endpoint and whether it was connected to a network you can manage or a network you can't manage, with the assumption that you can only improve networks you can manage. By uploading subnet and building information, you enable CQD to determine whether the endpoint was connected to an internal (managed) network or to an external (unmanaged) network. This distinction is why it's important to create a building map for your organization and [upload it in Teams admin center](cqd-upload-tenant-building-data).

## Building mapping tools

There are many ways to map your organization's subnets. If you need help, you can use the CQDTools PowerShell Module described in this [blog post](https://aka.ms/cqdtools). These tools are based on PowerShell and use Active Directory (AD) Sites and Services and Microsoft DHCP services to help pre-populate your building file. These tools can help with the following tasks:

1. Query AD Sites and Services, and create a building file based on the information contained within.
2. Query a Microsoft DHCP server or servers to pull subnet information and automatically create a building file.
3. Validate an existing building file, checking for duplicates and overlaps.
4. Find unmapped subnets in CQD.
