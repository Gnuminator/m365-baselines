---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-registryfilterfindexclusion
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "NcLeKA/NlR44vysRLnLz5dtKgxs="
last_modified: Sat, 05 Dec 2026 08:59:42 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-registryfilterfindexclusion
sha256: 10e83932964107efc261b4efb40bd1efaeba7c41f00c12e1fca30db5d6600b7e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UWF_RegistryFilter.FindExclusion

Checks if a specific registry key is excluded from being filtered by Unified Write Filter (UWF).

## Syntax

```powershell
UInt32 FindExclusion(
    [in] string RegistryKey,
    [out] boolean bFound
);
```

## Parameters

**RegistryKey** [in] A string that contains the full path of the registry key.

**bFound** [out] Indicates if the *RegistryKey* is in the exclusion list of registry keys.

## Return Value

Returns an HRESULT value that indicates [WMI status](/en-us/windows/win32/wmisdk/wmi-non-error-constants) or a [WMI error](/en-us/windows/win32/wmisdk/wmi-error-constants).

## Requirements

| Windows Edition | Supported |
| --- | --- |
| Windows Home | No |
| Windows Pro | No |
| Windows Enterprise | Yes |
| Windows Education | Yes |
| Windows IoT Enterprise | Yes |
