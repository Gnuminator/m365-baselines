---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-registryfiltercommitregistry
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "czhokBpuHsVyEh/TFulsXesqCl0="
last_modified: Sat, 05 Dec 2026 08:59:42 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-registryfiltercommitregistry
sha256: 782967175daaaa5ec352c4c0ed13b3b9342538c3fc4353e31af764630731b41a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UWF_RegistryFilter.CommitRegistry

Commits changes to the specified registry key and value.

## Syntax

```powershell
UInt32 CommitRegistry(
    [in] string RegistryKey,
    [in] string ValueName
);
```

## Parameters

**RegistryKey** A string that contains the full path of the registry key to be committed.

**ValueName** A string that contains the name of the value to be committed.

## Return Value

Returns an HRESULT value that indicates [WMI status](/en-us/windows/win32/wmisdk/wmi-non-error-constants) or a [WMI error](/en-us/windows/win32/wmisdk/wmi-error-constants).

## Remarks

This method will commit only the value specified by *ValueName* under *RegistryKey* if *ValueName* is specified.

You must use an administrator account to change any properties or call any methods that change the configuration settings.

## Requirements

| Windows Edition | Supported |
| --- | --- |
| Windows Home | No |
| Windows Pro | No |
| Windows Enterprise | Yes |
| Windows Education | Yes |
| Windows IoT Enterprise | Yes |
