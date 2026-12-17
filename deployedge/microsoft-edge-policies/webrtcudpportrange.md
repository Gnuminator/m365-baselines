---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/webrtcudpportrange
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "HgmKT6mJONYf+zP+BytwINajtrM="
last_modified: Sat, 05 Dec 2026 12:44:58 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/webrtcudpportrange
sha256: ace0c400afd0aa87fafbadc276c53315b50d7c154aa2525c9e3a7e286f907f1c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation WebRtcUdpPortRange

## Restrict the range of local UDP ports used by WebRTC

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: ≥ 140
- iOS: Not supported

## Description

Restricts the UDP port range used by WebRTC to a specified port interval (endpoints included).

By configuring this policy, you specify the range of local UDP ports that WebRTC can use.

If you don't configure this policy, or if you set it to an empty string or invalid port range, WebRTC can use any available local UDP port.

## Supported features

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: No - Requires browser restart
- Per Profile: Yes
- Applies to a profile that is signed in with a Microsoft account: No

## Data type

- String

## Windows information and settings

### Group Policy (ADMX) info

- GP unique name: WebRtcUdpPortRange
- GP name: Restrict the range of local UDP ports used by WebRTC
- GP path (Mandatory): Administrative Templates/Microsoft Edge
- GP path (Recommended): N/A
- GP ADMX file name: MSEdge.admx

#### Example value

```
10000-11999
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge
- Path (Recommended): N/A
- Value name: WebRtcUdpPortRange
- Value type: REG\_SZ

#### Example registry value

```
10000-11999
```

## Mac information and settings

- Preference Key name: WebRtcUdpPortRange
- Example value:

```xml
<string>10000-11999</string>
```

## Android information and settings

- Preference Key name: WebRtcUdpPortRange
- Example value:

```
10000-11999
```
