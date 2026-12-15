---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-volumecommitfile
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "IqfdvWgzXmkpMkRJhFyTa6yM/pc="
last_modified: Sat, 05 Dec 2026 08:59:44 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-volumecommitfile
sha256: 700fd7b55e0f0e0b976840cfac161de3c18a9a708fd12afb40f89972b078ab49
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UWF_Volume.CommitFile

Commits changes from the overlay to the physical volume for a specified file on a volume protected by Unified Write Filter (UWF).

## Syntax

```powershell
UInt32 CommitFile(
    [in] string FileName
);
```

## Parameters

**FileName** [in] A string that contains the path of the file to commit on the overlay, but does not include the drive letter or volume name. For example, “\users\test.dat”.

## Return Value

Returns an HRESULT value that indicates [WMI status](/en-us/windows/win32/wmisdk/wmi-non-error-constants) or a [WMI error constant](/en-us/windows/win32/wmisdk/wmi-error-constants).

## Remarks

The *FileName* must contain the name of a file that exists. The **CommitFile** method cannot commit a file that does not exist.

You must use an administrator account to change any properties or call any methods that change the configuration settings.

## Requirements

| Windows Edition | Supported |
| --- | --- |
| Windows Home | No |
| Windows Pro | No |
| Windows Enterprise | Yes |
| Windows Education | Yes |
| Windows IoT Enterprise | Yes |
