---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-volumesetbindbydriveletter
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "QSml038TlHYnI5zTnT1ylxITUgw="
last_modified: Fri, 04 Dec 2026 11:47:37 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-volumesetbindbydriveletter
sha256: afab14ff28a872c3a4d02e50f1b6bf0d6fcf62967be47da9d86f98b0bc89ebb4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UWF_Volume.SetBindByDriveLetter

Sets the **BindByDriveLetter** property, which indicates if the Unified Write Filter (UWF) volume is bound to the physical volume by drive letter or volume name.

## Syntax

```powereshell
UInt32 SetBindByDriveLetter(
    boolean bBindByDriveLetter
);
```

## Parameters

**bBindByDriveLetter** A Boolean value that indicates the type of binding to use. The **BindByDriveLetter** property is set to this value.

| Value | Description |
| --- | --- |
| **true** | Binds the UWF volume by the drive letter (*loose binding*). |
| **false** | Binds the UWF volume by the volume name (*tight binding*). |

## Return Value

Returns an HRESULT value that indicates [WMI status](/en-us/windows/win32/wmisdk/wmi-non-error-constants) or a [WMI error](/en-us/windows/win32/wmisdk/wmi-error-constants).

## Remarks

Binding by volume name is considered more reliable than binding by drive letter, since drive letters can change for a volume if devices are added or removed.

## Requirements

| Windows Edition | Supported |
| --- | --- |
| Windows Home | No |
| Windows Pro | No |
| Windows Enterprise | Yes |
| Windows Education | Yes |
| Windows IoT Enterprise | Yes |
