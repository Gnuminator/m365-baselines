---
source: https://learn.microsoft.com/windows-365/link/iwts-window-changed-callback
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "vf5h3ch8burGVVbwAf4dz3fp4wE="
last_modified: Sat, 05 Dec 2026 08:16:33 GMT
learn_updated_at: 2026-11-17T18:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/link/iwts-window-changed-callback
sha256: 2e67bdc96d954af06cd087328fc9589e9a77b40283f3127845a229011e695fa5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# IWTSWindowChangedCallback

## Overview

A callback that is invoked whenever a DS window that is subscribed to and it changes. The DS plugin should implement the interface IWTSWindowChangedCallback.

## Inheritance

**IWTSWindowChangedCallback** interface inherits from the [IUnknown](/en-us/windows/win32/api/unknwn/nn-unknwn-iunknown) interface. IWTSWindowChangedCallback also has these types of members:

## Methods

### IWTSWindowChangedCallback::WindowChanged

```cpp
HRESULT WindowChanged(
    [in] const WTSWindowInfo* windowInfo
);
```

The callback function which is invoked when a remote window that is subscribed to changes.

**Parameters**

`[in] const WTSWindowInfo* windowInfo`

A pointer to a `WTSWindowInfo` object of the corresponding remote window.

**Return**

Returns `S_OK` on success.

## Requirements

| Requirement | Value |
| --- | --- |
| Minimum supported client | Windows 11, version 24H2 (build 26100) or later. |
| Target Platform | Windows |
| Header | tsvirtualchannels.h |
