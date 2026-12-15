---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-registryfilteraddexclusion
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "9JoKxMGVbAlN7zrFsWSjVo/PU9k="
last_modified: Fri, 04 Dec 2026 12:18:27 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-registryfilteraddexclusion
sha256: 465e366453d2961809884ae6af999de2d04d440b1d86d77d7eade146e7ec0138
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UWF_RegistryFilter.AddExclusion

Adds a registry key to the registry exclusion list for Unified Write Filter (UWF).

Important

Only registry subkeys under the following registry keys can be added to the exclusion list.

- HKEY\_LOCAL\_MACHINE\BCD00000000
- HKEY\_LOCAL\_MACHINE\SYSTEM
- HKEY\_LOCAL\_MACHINE\SOFTWARE
- HKEY\_LOCAL\_MACHINE\SAM
- HKEY\_LOCAL\_MACHINE\SECURITY
- HKEY\_LOCAL\_MACHINE\COMPONENTS

Important

Excluding a registry key from filtering also excludes all subkeys from filtering.

## Syntax

```powershell
UInt32 AddExclusion(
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
