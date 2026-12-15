---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-volumeaddexclusion
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "E+j9JwLzDslyLu3eAil6UnkbOIQ="
last_modified: Fri, 04 Dec 2026 09:29:32 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-volumeaddexclusion
sha256: 92dff454317675d280b12855dde405e44ac6ae0ca1fe71c1d96cc377941bea33
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UWF_Volume.AddExclusion

Adds a file or folder to the file exclusion list for a volume protected by Unified Write Filter (UWF).

## Syntax

```powershell
UInt32 AddExclusion(
    string FileName
);
```

## Parameters

**FileName** A string that contains the full path of the file or folder relative to the volume.

## Return Value

Returns an HRESULT value that indicates [WMI status](/en-us/windows/win32/wmisdk/wmi-non-error-constants) or a [WMI error](/en-us/windows/win32/wmisdk/wmi-error-constants).

## Remarks

You must use an administrator account to add or remove file or folder exclusions during run time, and you must restart the device for new exclusions to take effect.

Important

You can’t add exclusions for the following items:

- The volume root. For example, C: or D:.
- The \Windows folder on the system volume.
- The \Windows\System32 folder on the system volume.
- The \Windows\system32\drivers folder on the system volume.
- Paging files.

However, you can exclude subdirectories and files under these items.

## Requirements

| Windows Edition | Supported |
| --- | --- |
| Windows Home | No |
| Windows Pro | No |
| Windows Enterprise | Yes |
| Windows Education | Yes |
| Windows IoT Enterprise | Yes |
