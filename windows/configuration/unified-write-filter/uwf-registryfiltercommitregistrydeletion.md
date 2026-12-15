---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-registryfiltercommitregistrydeletion
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "bV3BysqxKjxgPEz6rxhrcj1DJW8="
last_modified: Sat, 05 Dec 2026 08:59:42 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-registryfiltercommitregistrydeletion
sha256: 01fde7333ad6e746ef3ea1f07c305e8f2100d60c30efeb14656bacaf65a4d58e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UWF_RegistryFilter.CommitRegistryDeletion

Deletes the specified registry key or registry value and commits the deletion.

## Syntax

```powershell
UInt32 CommitRegistryDeletion(
    string Registrykey,
    string ValueName
);
```

## Parameters

**RegistryKey** A string that contains the full path of the registry key that contains the value to be deleted. If *ValueName* is empty, the entire registry key is deleted.

**ValueName** A string that contains the name of the value to be deleted.

## Return Value

Returns an HRESULT value that indicates [WMI status](/en-us/windows/win32/wmisdk/wmi-non-error-constants) or a [WMI error](/en-us/windows/win32/wmisdk/wmi-error-constants).

## Remarks

If *ValueName* is specified, this method will delete only the value specified by *ValueName* that is contained by *RegistryKey*. If *ValueName* is empty, the entire *RegistryKey* and all its sub keys are deleted.

This method deletes the registry key or registry value from both the overlay and the persistent storage.

You must use an administrator account to change any properties or call any methods that change the configuration settings.

## Requirements

| Windows Edition | Supported |
| --- | --- |
| Windows Home | No |
| Windows Pro | No |
| Windows Enterprise | Yes |
| Windows Education | Yes |
| Windows IoT Enterprise | Yes |
