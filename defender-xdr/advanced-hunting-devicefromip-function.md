---
source: https://learn.microsoft.com/defender-xdr/advanced-hunting-devicefromip-function
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "t31DyIpWds14rApKxeWn6c257Bg="
last_modified: Sat, 05 Dec 2026 09:23:26 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicefromip-function
sha256: f862ef1158f56d240f42679e303007f1d571722c067c19891c1460b93647d729
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# DeviceFromIP() function in advanced hunting for Microsoft Defender XDR - Microsoft Defender XDR

Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, expressed or implied, with respect to the information provided here.

Use the `DeviceFromIP()` function in your [advanced hunting](advanced-hunting-overview) queries to quickly obtain the list of devices that have been assigned to a certain IP address at a given point in time.

This function returns a table with the following columns:

| Column | Data type | Description |
| --- | --- | --- |
| `IP` | `string` | IP address |
| `DeviceId` | `string` | Unique identifier for the device in the service |

## Syntax

```kusto
invoke DeviceFromIP()
```

## Arguments

This function is invoked as part of a query.

- **x**—The first parameter is typically already a column in the query. In this case, it's the column named `IP`, the IP address for which you want to see a list of devices that have been assigned to it. It should be a local IP address. External IP addresses aren't supported.
- **y**—A second optional parameter is the `Timestamp`, which instructs the function to obtain the most recent assigned devices from a specific time. If not specified, the function returns the latest available records.

## Example

### Get the latest devices that have been assigned specific IP addresses

```kusto
DeviceNetworkEvents
| limit 100
| project IP = LocalIP
| invoke DeviceFromIP()
```
