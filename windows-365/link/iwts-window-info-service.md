---
source: https://learn.microsoft.com/windows-365/link/iwts-window-info-service
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "P1dR2SQ3VtRV7NVCtyLEouGGkSg="
last_modified: Sat, 05 Dec 2026 08:16:33 GMT
learn_updated_at: 2026-11-17T18:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/link/iwts-window-info-service
sha256: 24122f07281e1a6b544f6f11aa55cb1c99e1f99b7965af28ae91f338b3d71384
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# IWTSWindowInfoService

## Overview

Various functions which give information related to a DS window that is rendered on the client machine. This allows plugin authors to query this DS window. This allows DS plugin authors to accurately find the current window and provide information about where to correctly render with their products. Implemented by the DS client. The following enumeration, structures, and methods are relevant for this interface.

### RdpSessionType

```cpp
typedef enum RdpSessionType
{
    Desktop = 0,
    RemoteApp = 1,
} RdpSessionType;
```

Determines whether the DS session is a desktop session or a remote app session.

### WTSWindowInfo

Contains a variety of window related information. This window should be of a process that is running in the remote and is being rendered on the client side via DS.

```cpp
typedef struct WTSWindowInfo
{
    HWND Hwnd;
    int Height;
    int Width;
    int ViewWidth;
    int ViewHeight;
    int ViewOffsetX;
    int ViewOffsetY;
    float Scale;
} WTSWindowInfo;
```

## Inheritance

The **IWTSWindowInfoService** interface inherits from the [IUnknown](/en-us/windows/win32/api/unknwn/nn-unknwn-iunknown) interface. **IWTSWindowInfoService** also has these types of members:

## Methods

### IWTSWindowInfoService::GetWindowInfo

```cpp
HRESULT GetWindowInfo(
  [in] HWND remoteHwnd,
  [out] WTSWindowInfo* windowInfo
);
```

**Parameters**

`[in] HWND remoteHwnd`

The HWND of the window on the client machine, that shows the remote process on the client machine.

`[out] WTSWindowInfo* windowInfo`

An instance of `WTSWindowInfoobject` corresponding to the remoteHwnd.

**Return**

Returns `S_OK` on success.

### IWTSWindowInfoService::GetRdpClientProcessId

```cpp
HRESULT GetRdpClientProcessId(
  [out, retval] unsigned long* processId
);
```

**Parameters**

`[out, retval] unsigned long* processId`

A pointer to the process ID of the DS client process.

**Return**

Returns `S_OK` on success.

### IWTSWindowInfoService::GetRdpSessionType

```cpp
HRESULT GetRdpSessionType(
  [out, retval] RdpSessionType* sessionType
);
```

**Parameters**

`[out, retval] RdpSessionType* sessionType`

A pointer to a RdpSessionType object.

**Return**

Returns `S_OK` on success.

### IWTSWindowInfoService::SubscribeWindowChanged

```cpp
HRESULT SubscribeWindowChanged(
  [in] HWND remoteHwnd,
  [in] IWTSWindowChangedCallback* windowChanged
);
```

Monitors a window for changes and invokes a callback upon change.

**Parameters**

`[in] HWND remoteHwnd`

The HWND of the window which you want to subscribe to for changes to.

`[in] IWTSWindowChangedCallback* windowChanged`

The callback which should be invoked upon the window change. This callback is implemented by the DS plugin.

**Return**

Returns `S_OK` on success.

### IWTSWindowInfoService::UnsubscribeWindowChanged

```cpp
HRESULT UnsubscribeWindowChanged(
  [in] HWND remoteHwnd,
  [in] IWTSWindowChangedCallback* windowChanged
);
```

Undo the SubscribeWindowChanged.

**Parameters**

`[in] HWND remoteHwnd`

The HWND of the window which you want to unsubscribe to.

`[in] IWTSWindowChangedCallback* windowChanged`

The callback which should be unregistered on window changes i.e. stop calling the callback.

**Return**

Returns `S_OK` on success.

## Requirements

| Requirement | Value |
| --- | --- |
| Minimum supported client | Windows 11, version 24H2 (build 26100) or later. |
| Target Platform | Windows |
| Header | tsvirtualchannels.h |
