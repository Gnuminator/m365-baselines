---
source: https://learn.microsoft.com/defender-xdr/advanced-hunting-getanomalousbehaviorsbyvalue-function
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "gE6yVjTXSAME9XUbNvAKmd13FAg="
last_modified: Sat, 05 Dec 2026 09:23:30 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-getanomalousbehaviorsbyvalue-function
sha256: 51c084b03769bcf19aa21e68d19d0c87ce019eb051fe9ab7b185a2d31d1a9095
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# GetAnomalousBehaviorsByValue() function in advanced hunting for Microsoft Defender XDR - Microsoft Defender XDR

Use the `GetAnomalousBehaviorsByValue()` function in [advanced hunting](advanced-hunting-overview) to return behaviors containing an insight that involves a specific entity or contextual value.

The function searches the `Value` fields in each insight's `About` array. You can optionally limit the results to a specific insight type.

## Syntax

```kusto
invoke GetAnomalousBehaviorsByValue(entityValue, insightType)
```

## Parameters

- **entityValue**—Required. A `string` containing the exact `Value` to match in the insight's `About` array. The value can represent an account, country, IP address, ISP, device, resource, or other contextual value.
- **insightType**—Optional. A `string` containing the exact insight type to match, such as `FirstSeen`, `UncommonValue`, or `HighVolumeAnomaly`. If you omit this parameter or specify an empty string, the function matches all insight types.

Invoke the function as part of a query on a tabular input that contains an `Insights` column of type `string`.

## Return value

Returns the rows from the input table containing an insight whose `About` array includes an entry with the specified `Value`. When `insightType` is provided, only insights of that type are evaluated. All columns from the input table are preserved.

## Examples

### Find FirstSeen insights involving a specific account

```kusto
BehaviorInfo
| where ServiceSource == "Microsoft Sentinel"
| invoke GetAnomalousBehaviorsByValue(
    "jsmith@contoso.com",
    "FirstSeen"
)
| project TimeGenerated, BehaviorId, Title, Insights
| order by TimeGenerated desc
```

### Find all insights involving a specific country

Omit the `insightType` parameter to return matching insights of any type.

```kusto
BehaviorInfo
| where ServiceSource == "Microsoft Sentinel"
| invoke GetAnomalousBehaviorsByValue("Sweden")
| project TimeGenerated, BehaviorId, Title, Insights
```
