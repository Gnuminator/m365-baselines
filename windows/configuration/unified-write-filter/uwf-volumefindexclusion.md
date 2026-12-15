---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-volumefindexclusion
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "brD5d38BWHxUvrXd5PrPi6qHVbU="
last_modified: Sat, 05 Dec 2026 08:59:44 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-volumefindexclusion
sha256: 456a1ebb3fadbc2837b2a67f7db3ece54be31e17bbb39dc28f0369cd3bbd35e3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UWF_Volume.FindExclusion

Checks if a specific file or folder is in the exclusion list for a volume protected by Unified Write Filter (UWF).

## Syntax

```powershell
UInt32 FindExclusion (
    [in] string FileName,
    [out] boolean bFound
);
```

## Parameters

**FileName** [in] A string that contains the full path of the file or folder relative to the volume.

**bFound** [out] Indicates if *FileName* is in the file exclusion list for the volume.

## Return Value

Returns an HRESULT value that indicates [WMI status](/en-us/windows/win32/wmisdk/wmi-non-error-constants) or a [WMI error constant](/en-us/windows/win32/wmisdk/wmi-error-constants).

## Remarks

**FindExclusion** sets *bFound* to **true** only for file and folder exclusions that have been explicitly added to the exclusion list. Files and subfolders that are in an excluded folder are not identified as excluded by **FindExclusion**, unless they have been explicitly excluded.

## Requirements

| Windows Edition | Supported |
| --- | --- |
| Windows Home | No |
| Windows Pro | No |
| Windows Enterprise | Yes |
| Windows Education | Yes |
| Windows IoT Enterprise | Yes |
