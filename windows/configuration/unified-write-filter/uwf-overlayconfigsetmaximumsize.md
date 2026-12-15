---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-overlayconfigsetmaximumsize
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "PmyoPVXakAfg7KStNpLbKVGUbuU="
last_modified: Sat, 05 Dec 2026 08:59:41 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-overlayconfigsetmaximumsize
sha256: 0b5933c57fb74cbe5fabb4857751c931be93d0d2df5586090274c4346c9b3bdf
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UWF_OverlayConfig.SetMaximumSize

Sets the maximum cache size of the Unified Write Filter (UWF) overlay.

## Syntax

```powershell
UInt32 SetMaximumSize(
    UInt32 size
);
```

## Parameters

**size** An integer that represents the maximum cache size, in megabytes, of the overlay.

## Return Value

Returns an HRESULT value that indicates [WMI status](/en-us/windows/win32/wmisdk/wmi-non-error-constants) or a [WMI error](/en-us/windows/win32/wmisdk/wmi-error-constants).

## Remarks

When the size of the overlay reaches the *size* value, UWF returns an error for any attempt to write to a protected volume.

If the overlay type is disk-based, your device must meet the following requirements to change the maximum size of the overlay.

- UWF must be disabled in the current session.
- The *size* value must be at least 1024.
- The system volume on your device must have available free space greater than the new maximum size value.

If the overlay type is RAM-based, your device must meet the following requirement to change the maximum size of the overlay.

- UWF must be disabled in the current session.

## Requirements

| Windows Edition | Supported |
| --- | --- |
| Windows Home | No |
| Windows Pro | No |
| Windows Enterprise | Yes |
| Windows Education | Yes |
| Windows IoT Enterprise | Yes |
