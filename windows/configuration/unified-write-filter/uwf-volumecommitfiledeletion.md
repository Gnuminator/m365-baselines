---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-volumecommitfiledeletion
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "cfcCMUF6IpVu0bXbxzHnFOuVFZw="
last_modified: Sat, 05 Dec 2026 08:59:44 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-volumecommitfiledeletion
sha256: 5250e088c5226a5d720cc3bf84b5e012a431736d36645b1ee71bd6bd36a59eac
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UWF_Volume.CommitFileDeletion

Deletes the specified file and commits the deletion to the physical volume.

## Syntax

```powershell
UInt32 CommitFileDeletion(
    string FileName
);
```

## Parameters

**FileName** [in] A string that contains the path of the file to delete, but does not include the drive letter or volume name. For example: “\users\test.dat”.

## Return Value

Returns an HRESULT value that indicates [WMI status](/en-us/windows/win32/wmisdk/wmi-non-error-constants) or a [WMI error constant](/en-us/windows/win32/wmisdk/wmi-error-constants).

## Remarks

The *FileName* must contain the name of a file that exists on the physical volume. The **CommitFileDeletion** method cannot delete a file that does not exist.

You must use an administrator account to call this method.

## Requirements

| Windows Edition | Supported |
| --- | --- |
| Windows Home | No |
| Windows Pro | No |
| Windows Enterprise | Yes |
| Windows Education | Yes |
| Windows IoT Enterprise | Yes |
