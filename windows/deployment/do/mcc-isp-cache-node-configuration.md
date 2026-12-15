---
source: https://learn.microsoft.com/windows/deployment/do/mcc-isp-cache-node-configuration
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "INY6LpqFdpMkSqcPCiK8H5//zg4="
last_modified: Sat, 05 Dec 2026 09:00:01 GMT
learn_updated_at: 2025-10-01T02:59:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/do/mcc-isp-cache-node-configuration
sha256: 41d47f58b2e589f7ab4ba4f2e28ca322eaf937341bb38b766d4db1a012d906db
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Cache node configuration settings

All cache node configuration takes place within Azure portal. This article outlines all of the settings that you're able to configure.

## Settings

| Field Name | Expected Value | Description |
| --- | --- | --- |
| **Cache node name** | Alphanumeric string that contains no spaces | The name of the cache node. You may choose names based on location like Seattle-1. This name must be unique and can't be changed later. |
| **Server IP address** | IPv4 address | IP address of your Microsoft Connected Cache server. This address is used to route end-user devices in your network to the server for Microsoft content downloads. The IP address must be publicly accessible. |
| **Max allowable egress (Mbps)** | Integer in Mbps | The maximum egress (Mbps) of your Connected Cache based on the specifications of your hardware. For example, 10,000 Mbps. |
| **Enable cache node** | Enable or Disable | You can choose to enable or disable a cache node at any time. |

## Storage

| Field Name | Expected Value | Description |
| --- | --- | --- |
| **Cache drive** | File path string | Up to 9 drives can be configured for each cache node to configure cache storage. Enter the file path to each drive. For example: /dev/folder/ |
| **Cache drive size in gigabytes** | Integer in GB | Set the size of each drive configured for the cache node. |

## Client routing

| Field Name | Expected Value | Description |
| --- | --- | --- |
| **Manual routing - Address range/CIDR blocks** | IPv4 CIDR notation | The IP address range (CIDR blocks) that should be routed to the Connected Cache server as a comma separated list. For example: 2.21.234.0/24, 3.22.235.0/24, 4.23.236.0/24 |
| **BGP - Neighbor ASN** | ASN | When configuring BGP, enter the ASN(s) of your neighbors that you want to establish. |
| **BGP - Neighbor IP address** | IPv4 address | When configuring BGP, enter the IP address(es) of neighbors that you want to establish. |
