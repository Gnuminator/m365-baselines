---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-excludedfile
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "o8SwVaV+WQj8UEVJESi5jUoqjEY="
last_modified: Sat, 05 Dec 2026 08:59:39 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-excludedfile
sha256: e056edde5766f43c714c26ad5de61360812b1c17e944404d8efd45b8c0b1d7f5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UWF_ExcludedFile

Contains the files and folders that are currently in the file exclusion list for a volume protected by Unified Write Filter (UWF).

## Syntax

```powershell
class UWF_ExcludedFile {
    [Read] string FileName;
};
```

## Members

The following tables list any methods and properties that belong to this class.

### Properties

| Property | Data type | Qualifier | Description |
| --- | --- | --- | --- |
| FileName | string | [read] | The name of the file or folder path in the file exclusion list, including the full path relative to the volume. |

### Remarks

UWF\_ExcludedFile does not represent an actual WMI object, and you cannot use this class to get or set file exclusions.

You must use the [UWF_Volume.GetExclusions](uwf-volumegetexclusions) method to retrieve UWF\_ExcludedFile objects.

You can use the [UWF_Volume.AddExclusion](uwf-volumeaddexclusion) and [UWF_Volume.RemoveExclusion](uwf-volumeremoveexclusion) methods to add or remove file and folder exclusions to a volume.

## Requirements

| Windows Edition | Supported |
| --- | --- |
| Windows Home | No |
| Windows Pro | No |
| Windows Enterprise | Yes |
| Windows Education | Yes |
| Windows IoT Enterprise | Yes |
