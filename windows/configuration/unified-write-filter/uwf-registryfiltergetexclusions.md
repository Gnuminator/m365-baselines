---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-registryfiltergetexclusions
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "9C+K6RQX8de/HasbUktQSrCTiY8="
last_modified: Sat, 05 Dec 2026 08:59:42 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-registryfiltergetexclusions
sha256: 8986297c27b8ac8c43c1a843e60048a83fc2fd0dabd6802fd5829f3039d9981f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UWF_RegistryFilter.GetExclusions

Retrieves all registry key exclusions from a device that is protected by Unified Write Filter (UWF).

## Syntax

```powershell
UInt32 GetExclusions(
    [out, EmbeddedInstance("UWF_ExcludedRegistryKey")] string ExcludedKeys[]
);
```

## Parameters

**ExcludedKeys** [out] An array of [UWF_ExcludedRegistryKey](uwf-excludedregistrykey) objects that represent the registry keys excluded from UWF filtering.

## Return Value

Returns an HRESULT value that indicates [WMI status](/en-us/windows/win32/wmisdk/wmi-non-error-constants) or a [WMI error](/en-us/windows/win32/wmisdk/wmi-error-constants).

## Remarks

If this method does not find any registry keys in the registry key exclusion list, it sets the *ExcludedKeys* parameter to null.

## Requirements

| Windows Edition | Supported |
| --- | --- |
| Windows Home | No |
| Windows Pro | No |
| Windows Enterprise | Yes |
| Windows Education | Yes |
| Windows IoT Enterprise | Yes |
