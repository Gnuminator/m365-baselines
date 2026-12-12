---
source: https://learn.microsoft.com/defender-xdr/advanced-hunting-getfirstseenbehaviors-function
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "EwjWSCXRGNmXeT7Nw5DsNHuZUss="
last_modified: Sat, 05 Dec 2026 09:23:31 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-getfirstseenbehaviors-function
sha256: c9b9f9bdc8270b5c70c50e35df910697ff5ba8faecd7285d5d967979402dad3a
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# GetFirstSeenBehaviors() function in advanced hunting for Microsoft Defender XDR - Microsoft Defender XDR

Use the `GetFirstSeenBehaviors()` function in [advanced hunting](advanced-hunting-overview) to return behaviors that contain at least one `FirstSeen` insight in the `Insights` column.

A `FirstSeen` insight indicates that a behavior, entity, value, or combination of values was observed for the first time.

## Syntax

```kusto
invoke GetFirstSeenBehaviors()
```

## Parameters

This function has no explicit parameters. Invoke it as part of a query on a tabular input that contains an `Insights` column of type `string`.

## Return value

Returns the rows from the input table that contain at least one `FirstSeen` insight. All columns from the input table are preserved.

## Example

### Find recent Microsoft Sentinel behaviors with FirstSeen insights

```kusto
BehaviorInfo
| where ServiceSource == "Microsoft Sentinel"
| where TimeGenerated > ago(1d)
| invoke GetFirstSeenBehaviors()
| project TimeGenerated, BehaviorId, Title, Insights
```
