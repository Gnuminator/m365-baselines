---
source: https://learn.microsoft.com/defender-xdr/advanced-hunting-getanomalousbehaviorsabout-function
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "0210U7IstpgP95nwmUJu03dwUkA="
last_modified: Sat, 05 Dec 2026 09:23:30 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-getanomalousbehaviorsabout-function
sha256: 21680fa05223cf7f3f8ba21bd65deddc4ba0f4d0e28fbda26d3045fa3494e325
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# GetAnomalousBehaviorsAbout() function in advanced hunting for Microsoft Defender XDR - Microsoft Defender XDR

Use the `GetAnomalousBehaviorsAbout()` function in [advanced hunting](advanced-hunting-overview) to return behaviors whose insights match multiple entity or contextual criteria.

The function searches the `About` array of each insight. All supplied filters must be satisfied within the same insight for the behavior to be returned.

The function supports up to three filter objects.

## Syntax

```kusto
invoke GetAnomalousBehaviorsAbout(filters)
```

## Parameters

- **filters**—Required. A `dynamic` JSON array containing one to three filter objects.

Each filter object supports the following properties:

| Property | Required | Description |
| --- | --- | --- |
| `Kind` | Yes | The exact entity or context type to match, such as `Account`, `Country`, `IP`, `Host`, or `ISP`. |
| `Value` | No | The exact value to match for the specified `Kind`. Omit `Value` or specify an empty string to match any value of that `Kind`. |

All filter objects use AND logic. A behavior is returned only when every filter is matched within the same insight's `About` array.

Invoke the function as part of a query on a tabular input that contains an `Insights` column of type `string`.

## Return value

Returns the rows from the input table containing at least one insight whose `About` array satisfies all specified filter criteria. All columns from the input table are preserved.

## Examples

### Find insights involving a specific account and any country

```kusto
BehaviorInfo
| where ServiceSource == "Microsoft Sentinel"
| invoke GetAnomalousBehaviorsAbout(
    dynamic([
        {
            "Kind": "Account",
            "Value": "jsmith@contoso.com"
        },
        {
            "Kind": "Country"
        }
    ])
)
| project TimeGenerated, BehaviorId, Title, Insights
| order by TimeGenerated desc
```

### Find insights involving an exact country, account, and IP address

```kusto
BehaviorInfo
| where ServiceSource == "Microsoft Sentinel"
| invoke GetAnomalousBehaviorsAbout(
    dynamic([
        {
            "Kind": "Country",
            "Value": "Brazil"
        },
        {
            "Kind": "Account",
            "Value": "jsmith@contoso.com"
        },
        {
            "Kind": "IP",
            "Value": "1.2.3.4"
        }
    ])
)
| project TimeGenerated, BehaviorId, Title, Insights
```
