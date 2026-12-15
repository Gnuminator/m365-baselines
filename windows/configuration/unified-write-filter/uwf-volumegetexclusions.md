---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-volumegetexclusions
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "8+IVfqGBvG7pYxffkhEMz4HZ2Cg="
last_modified: Fri, 04 Dec 2026 10:35:18 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-volumegetexclusions
sha256: 46b6226d839ad14d27dea9576970b5a42a7f9b71b7599ef33b0b7023c1fe6b5a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UWF_Volume.GetExclusions

Gets a list of all file exclusions for a Unified Write Filter (UWF) protected volume.

## Syntax

```powershell
UInt32 GetExclusions(
    [out, EmbeddedInstance("UWF_ExcludedFile")] string ExcludedFiles[]
);
```

## Parameters

**ExcludedFiles** [out] An array of [UWF_ExcludedFile](uwf-excludedfile) objects that represent the files and folders that are excluded from UWF filtering for a volume.

## Return Value

Returns an HRESULT value that indicates [WMI status](/en-us/windows/win32/wmisdk/wmi-non-error-constants) or a [WMI error constant](/en-us/windows/win32/wmisdk/wmi-error-constants).

## Remarks

If **GetExclusions** does not find any files or folders in the file exclusion list for the volume, **GetExclusions** sets the *ExcludedFiles* parameter to null.

## Requirements

| Windows Edition | Supported |
| --- | --- |
| Windows Home | No |
| Windows Pro | No |
| Windows Enterprise | Yes |
| Windows Education | Yes |
| Windows IoT Enterprise | Yes |
