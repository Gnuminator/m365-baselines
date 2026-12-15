---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-volumeremoveallexclusions
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "rvA7ySA0fQbV19qxVnPEJsHCvL8="
last_modified: Sat, 05 Dec 2026 08:59:45 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-volumeremoveallexclusions
sha256: b040928e12a7fba9e7a36f7aedeacfe58ad5828f51d2c56ca7c5489b2c55b24d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UWF_Volume.RemoveAllExclusions

Removes all files and folders from the file exclusion list for a volume protected by Unified Write Filter (UWF).

## Syntax

```powershell
UInt32 RemoveAllExclusions();
```

## Parameters

None.

## Return Value

Returns an HRESULT value that indicates [WMI status](/en-us/windows/win32/wmisdk/wmi-non-error-constants) or a [WMI errorj constant](/en-us/windows/win32/wmisdk/wmi-error-constants).

## Remarks

This command does not remove registry exclusions.

You must use an administrator account to remove file or folder exclusions, and you must restart the device for this change to take effect.

## Requirements

| Windows Edition | Supported |
| --- | --- |
| Windows Home | No |
| Windows Pro | No |
| Windows Enterprise | Yes |
| Windows Education | Yes |
| Windows IoT Enterprise | Yes |
