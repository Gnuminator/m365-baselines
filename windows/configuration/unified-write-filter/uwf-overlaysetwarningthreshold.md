---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-overlaysetwarningthreshold
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "XCglO2jNHtXHUvJvihViwkC+e5g="
last_modified: Sat, 05 Dec 2026 08:59:41 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-overlaysetwarningthreshold
sha256: 0cdf0701817ddc2efee15786d84d0d0a59e09dcd0b5516d699fd341c44c2d54d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UWF_Overlay.SetWarningThreshold

Sets the warning threshold for monitoring the size of the Unified Write Filter (UWF) overlay.

## Syntax

```powershell
UInt32 SetWarningThreshold(
    UInt32 size
);
```

## Parameters

**size** An integer that represents the size, in megabytes, of the warning threshold level for the overlay. If *size* is set to 0 (zero), UWF does not raise warning threshold events.

## Return Value

Returns an HRESULT value that indicates [WMI status](/en-us/windows/win32/wmisdk/wmi-non-error-constants) or a [WMI error](/en-us/windows/win32/wmisdk/wmi-error-constants).

## Remarks

When the size of the overlay reaches or exceeds the *size* threshold value, UWF writes the following notification event to the event log.

| Message ID | Event code | Message text |
| --- | --- | --- |
| UWF\_OVERLAY\_REACHED\_WARNING\_LEVEL | 0x80010001L | The UWF overlay size has reached WARNING level. |

The warning threshold must be lower than the critical threshold.

## Requirements

| Windows Edition | Supported |
| --- | --- |
| Windows Home | No |
| Windows Pro | No |
| Windows Enterprise | Yes |
| Windows Education | Yes |
| Windows IoT Enterprise | Yes |
