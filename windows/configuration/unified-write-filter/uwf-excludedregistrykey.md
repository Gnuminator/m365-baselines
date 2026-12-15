---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-excludedregistrykey
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "nD3uz7Uf/X6tdcDgb6Or2YpuI7c="
last_modified: Sat, 05 Dec 2026 08:59:39 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-excludedregistrykey
sha256: 396563852e2e1dbf9b5ab22a3254b3da5b1020cbfbe6d7d13ae97c338892eba4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UWF_ExcludedRegistryKey

Contains the registry keys that are currently in the registry key exclusion list for Unified Write Filter (UWF).

## Syntax

```powershell
class UWF_ExcludedRegistryKey {
    [Read] string RegistryKey;
};
```

## Members

The following tables list any methods and properties that belong to this class.

### Properties

| Property | Data type | Qualifier | Description |
| --- | --- | --- | --- |
| RegistryKey | string | [read] | The full path of the registry key in the registry key exclusion list. |

### Remarks

UWF\_ExcludedRegistryKeydoes not represent an actual WMI object, and you cannot use this class to get or set registry key exclusions.

You can use the [UWF_RegistryFilter.GetExclusions](uwf-registryfiltergetexclusions) or [UWF_RegistryFilter.FindExclusion](uwf-registryfilterfindexclusion) methods to retrieve UWF\_ExcludedRegistryKey objects.

You can use the [UWF_Volume.AddExclusion](uwf-volumeaddexclusion) and [UWF_Volume.RemoveExclusion](uwf-volumeremoveexclusion) methods to add or remove registry keys to the UWF registry key exclusion list.

## Requirements

| Windows Edition | Supported |
| --- | --- |
| Windows Home | No |
| Windows Pro | No |
| Windows Enterprise | Yes |
| Windows Education | Yes |
| Windows IoT Enterprise | Yes |
