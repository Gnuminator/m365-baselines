---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-volumeremoveexclusion
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "pu7CkMExBGwlwpP1xGKTJ3nKQkA="
last_modified: Sat, 05 Dec 2026 08:59:45 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-volumeremoveexclusion
sha256: b482169d3a4d3a9a5807d01617d037b94aad149ff7fd4676793cb3901f19f533
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UWF_Volume.RemoveExclusion

Removes a specific file or folder from the file exclusion list for a volume protected by Unified Write Filter (UWF).

## Syntax

```powershell
UInt32 RemoveExclusion(
    string FileName
);
```

## Parameters

**FileName** A string that contains the full path of the file or folder relative to the volume.

## Return Value

Returns an HRESULT value that indicates [WMI status](/en-us/windows/win32/wmisdk/wmi-non-error-constants) or a [WMI error constant](/en-us/windows/win32/wmisdk/wmi-error-constants).

## Remarks

You must use an administrator account to remove file or folder exclusions, and you must restart the device for this change to take effect.

## Requirements

| Windows Edition | Supported |
| --- | --- |
| Windows Home | No |
| Windows Pro | No |
| Windows Enterprise | Yes |
| Windows Education | Yes |
| Windows IoT Enterprise | Yes |
