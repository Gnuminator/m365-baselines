---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-servicingupdatewindows
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "KhBzauetQkTo6xqGIkKc9Qngpkg="
last_modified: Sat, 05 Dec 2026 08:59:43 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-servicingupdatewindows
sha256: 38986bf70a433d70947738f943f7f0d88c7c5f80df54c4916b8b09b31893b487
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UWF_Servicing.UpdateWindows

Calls Windows Update to download and install critical and security updates for your device running Windows 10 Enterprise.

## Syntax

```powershell
UInt32 UpdateWindows(
    [out] UInt32 UpdateStatus
);
```

## Parameters

**UpdateStatus** [out] An integer that contains the status of the Windows Update operation, according to the following table:

| UpdateStatus | Description |
| --- | --- |
| 0 | Success. |
| 3010 | Restart required. |
| Any other value. | Generic error. |

## Return Value

Returns an HRESULT value that indicates [WMI status](/en-us/windows/win32/wmisdk/wmi-non-error-constants) or a [WMI error](/en-us/windows/win32/wmisdk/wmi-error-constants).

## Remarks

This method is meant to be used as part of a servicing script. For more information, see [Service UWF-protected devices](service-uwf-protected-devices).

This method does not disable or enable Unified Write Filter (UWF). If you call this method while UWF is enabled, updates may be lost when the device restarts.

## Requirements

| Windows Edition | Supported |
| --- | --- |
| Windows Home | No |
| Windows Pro | No |
| Windows Enterprise | Yes |
| Windows Education | Yes |
| Windows IoT Enterprise | Yes |
