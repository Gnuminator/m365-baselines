---
source: https://learn.microsoft.com/defender-xdr/advanced-hunting-getuncommonvaluebehaviors-function
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "9NPHn+yZ6ZANLc+19roz9Xqe79Y="
last_modified: Sat, 05 Dec 2026 09:23:31 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-getuncommonvaluebehaviors-function
sha256: 5034fc9a98482ee4ae747d5435b050ed14a6c8f1d8e6caaff42eee0931789ab6
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# GetUncommonValueBehaviors() function in advanced hunting for Microsoft Defender XDR - Microsoft Defender XDR

Use the `GetUncommonValueBehaviors()` function in [advanced hunting](advanced-hunting-overview) to return behaviors that contain at least one `UncommonValue` insight in the `Insights` column.

An `UncommonValue` insight indicates that a value associated with the behavior, such as a country or internet service provider (ISP), is rarely observed across the organization.

## Syntax

```kusto
invoke GetUncommonValueBehaviors()
```

## Parameters

This function has no explicit parameters. Invoke it as part of a query on a tabular input that contains an `Insights` column of type `string`.

## Return value

Returns the rows from the input table that contain at least one `UncommonValue` insight. All columns from the input table are preserved.

## Example

### Find Microsoft Sentinel behaviors with uncommon values

```kusto
BehaviorInfo
| where ServiceSource == "Microsoft Sentinel"
| invoke GetUncommonValueBehaviors()
| project TimeGenerated, BehaviorId, Title, Insights
| order by TimeGenerated desc
```
