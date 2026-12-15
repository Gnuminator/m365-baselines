---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-filterdisable
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "sguzBKHBMcncR9fO5BblDHJsHug="
last_modified: Sat, 05 Dec 2026 08:59:39 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-filterdisable
sha256: 390a0bfb989773ac794237927fc1780b4a14a9dad993f3f0deb17985f71d6eb0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UWF_Filter.Disable

Disables Unified Write Filter (UWF) on the next restart.

## Syntax

```powershell
UInt32 Disable();
```

## Parameters

None.

## Return Value

Returns an HRESULT value that indicates [WMI status](/en-us/windows/win32/wmisdk/wmi-non-error-constants) or a [WMI error](/en-us/windows/win32/wmisdk/wmi-error-constants).

## Remarks

You must use an administrator account to disable UWF.

## Requirements

| Windows Edition | Supported |
| --- | --- |
| Windows Home | No |
| Windows Pro | No |
| Windows Enterprise | Yes |
| Windows Education | Yes |
| Windows IoT Enterprise | Yes |
