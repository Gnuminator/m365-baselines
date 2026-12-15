---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-overlaysetcriticalthreshold
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Zwrc4Mq2tX2NleAY1QDs56IeRuA="
last_modified: Sat, 05 Dec 2026 08:59:41 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-overlaysetcriticalthreshold
sha256: 45332acc4bc7ae9d967b067e5762e19ea2a479f3443e3dc819aa7518f25e3495
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UWF_Overlay.SetCriticalThreshold

Sets the critical threshold for monitoring the size of the Unified Write Filter (UWF) overlay.

## Syntax

```powershell
UInt32 SetCriticalThreshold(
    UInt32 size
);
```

## Parameters

**size** An integer that represents the size, in megabytes, of the critical threshold level for the overlay. If *size* is 0 (zero), UWF does not raise critical threshold events.

## Return Value

Returns an HRESULT value that indicates [WMI status](/en-us/windows/win32/wmisdk/wmi-non-error-constants) or a [WMI error](/en-us/windows/win32/wmisdk/wmi-error-constants).

## Remarks

When the size of the overlay reaches or exceeds the *size* threshold value, UWF writes the following notification event to the event log.

| Message ID | Event code | Message text |
| --- | --- | --- |
| UWF\_OVERLAY\_REACHED\_CRITICAL\_LEVEL | 0x80010002L | The UWF overlay size has reached CRITICAL level. |

The critical threshold must be higher than the warning threshold.

## Requirements

| Windows Edition | Supported |
| --- | --- |
| Windows Home | No |
| Windows Pro | No |
| Windows Enterprise | Yes |
| Windows Education | Yes |
| Windows IoT Enterprise | Yes |
