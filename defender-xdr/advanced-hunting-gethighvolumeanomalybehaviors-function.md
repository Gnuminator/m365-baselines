---
source: https://learn.microsoft.com/defender-xdr/advanced-hunting-gethighvolumeanomalybehaviors-function
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "loBc1dd78mypTBkwARuIxE0N1Sc="
last_modified: Sat, 05 Dec 2026 09:23:31 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-gethighvolumeanomalybehaviors-function
sha256: ac0ad0735f7b1acd93af32a82c42e8fecb00b80f9ac0f75ed060e05088ffe6e4
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# GetHighVolumeAnomalyBehaviors() function in advanced hunting for Microsoft Defender XDR - Microsoft Defender XDR

Use the `GetHighVolumeAnomalyBehaviors()` function in [advanced hunting](advanced-hunting-overview) to return behaviors that contain at least one `HighVolumeAnomaly` insight in the `Insights` column.

A `HighVolumeAnomaly` insight indicates that an unusually high volume of activity was detected compared to the established behavioral baseline.

## Syntax

```kusto
invoke GetHighVolumeAnomalyBehaviors()
```

## Parameters

This function has no explicit parameters. Invoke it as part of a query on a tabular input that contains an `Insights` column of type `string`.

## Return value

Returns the rows from the input table that contain at least one `HighVolumeAnomaly` insight. All columns from the input table are preserved.

## Example

### Find recent behaviors with unusually high activity volume

```kusto
BehaviorInfo
| where ServiceSource == "Microsoft Sentinel"
| where TimeGenerated > ago(7d)
| invoke GetHighVolumeAnomalyBehaviors()
| project TimeGenerated, BehaviorId, Title, Insights
| order by TimeGenerated desc
```
