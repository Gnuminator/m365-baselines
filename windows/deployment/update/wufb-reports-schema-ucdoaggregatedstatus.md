---
source: https://learn.microsoft.com/windows/deployment/update/wufb-reports-schema-ucdoaggregatedstatus
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "birKnKmo00b5JI3XdiwvwqyiNRI="
last_modified: Wed, 09 Dec 2026 02:08:47 GMT
learn_updated_at: 2026-12-09T00:49:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/update/wufb-reports-schema-ucdoaggregatedstatus
sha256: ee6862636acfca11def70d0e79aa3ad2c796799a84ceaca17359cbea2386dfa4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UCDOAggregatedStatus data schema - Windows Update for Business reports

UCDOAggregatedStatus is an aggregation of all individual UDDOStatus records across the tenant and summarizes bandwidth savings across all devices enrolled using [Delivery Optimization and Microsoft Connected Cache](/en-us/windows/deployment/do).

## Schema for UCDOAggregatedStatus

| Field | Type | Example | Description |
| --- | --- | --- | --- |
| **AzureADDeviceId** | [string](/en-us/azure/kusto/query/scalar-data-types/string) | `71db1a1a-f1a6-4a25-b88f-79c2f513dae0` | Microsoft Entra Device ID |
| **AzureADTenantId** | [string](/en-us/azure/kusto/query/scalar-data-types/string) | `69ca04b0-703d-4b3a-9184-c4e3c15d6f5e` | Microsoft Entra tenant ID |
| **BWOptPercent28Days** | [real](/en-us/azure/kusto/query/scalar-data-types/real) | `10.61` | Bandwidth optimization (as a percentage of savings of total bandwidth otherwise incurred) for this device. A rolling 28-day basis. |
| **BytesFromCache** | [long](/en-us/azure/kusto/query/scalar-data-types/long) | `285212672` | Total number of bytes that were delivered from Microsoft Connected Cache. |
| **BytesFromCDN** | [long](/en-us/azure/kusto/query/scalar-data-types/long) | `11463008693388` | Total number of bytes that were delivered from a Content Delivery Network (CDN). |
| **BytesFromGroupPeers** | [long](/en-us/azure/kusto/query/scalar-data-types/long) | `30830657175` | Total number of bytes that were delivered from Group peers, sharing the same GroupId. Excludes bytes delivered from LAN peers, even in Group download mode. |
| **BytesFromIntPeers** | [long](/en-us/azure/kusto/query/scalar-data-types/long) | `285212672` | Total number of bytes that were delivered from Internet peers. |
| **BytesFromPeers** | [long](/en-us/azure/kusto/query/scalar-data-types/long) | `285212672` | Total number of bytes delivered via all peers. |
| **ContentType** | [string](/en-us/azure/kusto/query/scalar-data-types/string) | `Driver Updates` | One of the supported types of content. |
| **DeviceCount** | [long](/en-us/azure/kusto/query/scalar-data-types/long) | `27077` | Number of devices. |
| **TenantId** | [string](/en-us/azure/kusto/query/scalar-data-types/string) | `6yy5y416-2d35-3yyf-ab5f-aea713e489d2` | Tenant ID |
| **TimeGenerated** | [datetime](/en-us/azure/kusto/query/scalar-data-types/datetime) | `2022-11-17T22:11:40.1132971Z` | The time the snapshot generated this specific record. This is to determine to which batch snapshot this record belongs. |
| **Type** | [string](/en-us/azure/kusto/query/scalar-data-types/string) | `UCDOAggregatedStatus` | The entity type. |
