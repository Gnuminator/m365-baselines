---
source: https://learn.microsoft.com/defender-xdr/advanced-hunting-getanomalousbehaviorsbykind-function
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "j7oRJfUekexI8HoLQQ/raj4jbFA="
last_modified: Sat, 05 Dec 2026 09:23:30 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-getanomalousbehaviorsbykind-function
sha256: 1870c1f7ec604e9afaf5b54818bb076809c151901150870f479d3dcd5d733322
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# GetAnomalousBehaviorsByKind() function in advanced hunting for Microsoft Defender XDR - Microsoft Defender XDR

Use the `GetAnomalousBehaviorsByKind()` function in [advanced hunting](advanced-hunting-overview) to return behaviors containing an insight that involves a specific entity or contextual type.

The function searches the `Kind` values in each insight's `About` array. You can optionally limit the results to a specific insight type.

## Syntax

```kusto
invoke GetAnomalousBehaviorsByKind(entityKind, insightType)
```

## Parameters

- **entityKind**—Required. A `string` containing the exact `Kind` value to match in the insight's `About` array. Examples include `Account`, `Country`, `IP`, `Host`, `ISP`, and `Device`.
- **insightType**—Optional. A `string` containing the exact insight type to match, such as `FirstSeen`, `UncommonValue`, or `HighVolumeAnomaly`. If you omit this parameter or specify an empty string, the function matches all insight types.

Invoke the function as part of a query on a tabular input that contains an `Insights` column of type `string`.

## Return value

Returns the rows from the input table containing an insight whose `About` array includes an entry with the specified `Kind`. When `insightType` is provided, only insights of that type are evaluated. All columns from the input table are preserved.

## Examples

### Find FirstSeen insights involving a country

```kusto
BehaviorInfo
| where ServiceSource == "Microsoft Sentinel"
| invoke GetAnomalousBehaviorsByKind("Country", "FirstSeen")
| project TimeGenerated, BehaviorId, Title, Insights
| order by TimeGenerated desc
```

### Find all insights involving an IP address

Omit the `insightType` argument to return matching insights of any type.

```kusto
BehaviorInfo
| where ServiceSource == "Microsoft Sentinel"
| invoke GetAnomalousBehaviorsByKind("IP")
| project TimeGenerated, BehaviorId, Title, Insights
```
