---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-servicingenable
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "tRxLu3pEYtpaZry1ZK11zy7Ecms="
last_modified: Sat, 05 Dec 2026 08:59:43 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-servicingenable
sha256: d97ac2789cdb6f08f658cc8a3ec776dcdbfd35368ef56eb66195d4d9426d58db
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UWF_Servicing.Enable

Enables Unified Write Filter (UWF) servicing mode.

## Syntax

```powershell
UInt32 Enable();
```

## Parameters

None.

## Return Value

Returns an HRESULT value that indicates [WMI status](/en-us/windows/win32/wmisdk/wmi-non-error-constants) or a [WMI error](/en-us/windows/win32/wmisdk/wmi-error-constants).

## Remarks

When this method is called, the system will enter servicing mode in the next session after a restart.

## Requirements

| Windows Edition | Supported |
| --- | --- |
| Windows Home | No |
| Windows Pro | No |
| Windows Enterprise | Yes |
| Windows Education | Yes |
| Windows IoT Enterprise | Yes |
