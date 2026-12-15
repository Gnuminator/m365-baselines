---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-volumeunprotect
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "U+TW+fvShRqeKGKrM+YiidIrcd0="
last_modified: Sat, 05 Dec 2026 08:59:45 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-volumeunprotect
sha256: f220e292d469444bf3bc94bb3f2008ab1fcdacf337393ef1b7259c3981d4b1eb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UWF_Volume.Unprotect

Disables UWF protection of the volume after the next system restart.

## Syntax

```powershell
UInt32 Unprotect();
```

## Parameters

None.

## Return Value

Returns an HRESULT value that indicates [WMI status](/en-us/windows/win32/wmisdk/wmi-non-error-constants) or a [WMI error constant](/en-us/windows/win32/wmisdk/wmi-error-constants).

## Remarks

Unprotecting the volume does not remove the [UWF_Volume](uwf-volume) entry or any configuration settings from the UWF configuration registry. This means that you can unprotect a volume, and then protect it again later, while keeping any file exclusions or volume configurations that you have defined.

## Requirements

| Windows Edition | Supported |
| --- | --- |
| Windows Home | No |
| Windows Pro | No |
| Windows Enterprise | Yes |
| Windows Education | Yes |
| Windows IoT Enterprise | Yes |
