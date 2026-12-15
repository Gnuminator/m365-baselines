---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/uwf-filtershutdownsystem
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "uedymexLSeqxv/3LyEPpecWkCi4="
last_modified: Fri, 04 Dec 2026 09:40:56 GMT
learn_updated_at: 2025-01-17T00:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/uwf-filtershutdownsystem
sha256: 4118ebba443ab4ce6c50fba9610754f3a0a5e44be277d670a4983eb5d9ed1aea
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UWF_Filter.ShutdownSystem

Safely shuts down a system protected by UWF, even if the overlay is full.

## Syntax

```powershell
UInt32 ShutdownSystem();
```

## Parameters

None.

## Return Value

Returns an HRESULT value that indicates [WMI status](/en-us/windows/win32/wmisdk/wmi-non-error-constants) or a [WMI error](/en-us/windows/win32/wmisdk/wmi-error-constants).

## Remarks

You must use an administrator account to call this method.

If the overlay is full, or near full, shutting down or restarting the system normally can cause the system to take an extremely long time to shut down. This occurs when the system repeatedly tries to write files during shutdown, which constantly fail due to the overlay being full. You can call this method to safely shut down a system by avoiding this scenario.

If the overlay becomes full while the system is performing a large number of writes, such as copying a large group of files, calling this method can still result in a long shutdown time.

## Requirements

| Windows Edition | Supported |
| --- | --- |
| Windows Home | No |
| Windows Pro | No |
| Windows Enterprise | Yes |
| Windows Education | Yes |
| Windows IoT Enterprise | Yes |
