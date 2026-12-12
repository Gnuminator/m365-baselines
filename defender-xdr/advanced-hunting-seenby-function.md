---
source: https://learn.microsoft.com/defender-xdr/advanced-hunting-seenby-function
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "e/9ONPjBLp1qyk6R+cRql+ED8sU="
last_modified: Sat, 05 Dec 2026 09:23:35 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-seenby-function
sha256: 15aeac5308181780a62e131822c628929eb98fde716591c4e575531bf790fd8e
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# SeenBy() function in advanced hunting for Microsoft Defender XDR - Microsoft Defender XDR

The `SeenBy()` function is invoked to see a list of onboarded devices that have seen a certain device using the device discovery feature.

This function returns a table that has the following column:

| Column | Data type | Description |
| --- | --- | --- |
| `DeviceId` | `string` | Unique identifier for the device in the service |

You can enter up to 1,000 devices in this function.

## Syntax

```kusto
invoke SeenBy(x)
```

- where **x** is the device ID of interest

Tip

Enrichment functions show supplemental information only when they're available. Availability of information is varied and depends on many factors. Make sure to consider this when using SeenBy() in your queries or in creating custom detections. For best results, we recommend using the SeenBy() function with the DeviceInfo table.

### Example: Obtain list of onboarded devices that have seen a device

```kusto
DeviceInfo
| where OnboardingStatus <> "Onboarded"
| limit 100 | invoke SeenBy()
```
