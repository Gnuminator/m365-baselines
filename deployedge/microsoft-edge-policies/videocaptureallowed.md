---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/videocaptureallowed
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "/ye16cHx/L2/yRy6BCTqE34fWKo="
last_modified: Thu, 17 Dec 2026 00:52:38 GMT
learn_updated_at: 2026-12-16T18:24:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/videocaptureallowed
sha256: 1c2c251c7e382989a70cdff62ff9da6f86bcc40a7f8bac1ae9abc365f6f69c51
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation VideoCaptureAllowed

## Allow or block video capture

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: ≥ 161
- iOS: Not supported

## Description

Control whether sites can capture video.

If enabled or not configured (default), the user is asked about video capture access for all sites except sites with URLs configured in the [VideoCaptureAllowedUrls](videocaptureallowedurls) policy list, which is granted without prompting.

If you disable this policy, the user isn't prompted, and video capture is only available to URLs configured in [VideoCaptureAllowedUrls](videocaptureallowedurls) policy.

This policy affects all types of video inputs, not only the built-in camera.

## Supported features

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes
- Per Profile: Yes
- Applies to a profile that is signed in with a Microsoft account: No

## Data type

- Boolean

## Windows information and settings

### Group Policy (ADMX) info

- GP unique name: VideoCaptureAllowed
- GP name: Allow or block video capture
- GP path (Mandatory): Administrative Templates/Microsoft Edge
- GP path (Recommended): N/A
- GP ADMX file name: MSEdge.admx

#### Example value

```
Disabled
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge
- Path (Recommended): N/A
- Value name: VideoCaptureAllowed
- Value type: REG\_DWORD

#### Example registry value

```
0x00000000
```

## Mac information and settings

- Preference Key name: VideoCaptureAllowed
- Example value:

```xml
<false/>
```

## Android information and settings

- Preference Key name: VideoCaptureAllowed
- Example value:

```
false
```
