---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-registryfilterremoveexclusion
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "gkdideqyuJuXSE69BNJQnVBFMIk="
last_modified: Sat, 05 Dec 2026 08:59:43 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-registryfilterremoveexclusion
sha256: b360df453488f3d2bbaafbb8eaf9795e14382a2bce9fc62b525287e13614080e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UWF_RegistryFilter.RemoveExclusion

Removes a registry key from the registry exclusion list for Unified Write Filter (UWF).

## Syntax

```powershell
UInt32 RemoveExclusion(
    string RegistryKey
);
```

## Parameters

**RegistryKey** A string that contains the full path of the registry key.

## Return Value

Returns an HRESULT value that indicates [WMI status](/en-us/windows/win32/wmisdk/wmi-non-error-constants) or a [WMI error](/en-us/windows/win32/wmisdk/wmi-error-constants).

## Remarks

You must restart the device before the registry key is excluded from UWF filtering.

## Requirements

| Windows Edition | Supported |
| --- | --- |
| Windows Home | No |
| Windows Pro | No |
| Windows Enterprise | Yes |
| Windows Education | Yes |
| Windows IoT Enterprise | Yes |
