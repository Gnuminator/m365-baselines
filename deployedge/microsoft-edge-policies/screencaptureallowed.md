---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/screencaptureallowed
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "jZaCpUGd7I/i9E5BwMIcciRh7xk="
last_modified: Sat, 05 Dec 2026 01:04:47 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/screencaptureallowed
sha256: fdcd9dc9fd6b4023105aff870e786eaad84cdeb1722adb27f2b20402a816a561
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation ScreenCaptureAllowed

## Allow or deny screen capture

## Supported versions

- Windows: ≥ 83
- macOS: ≥ 83
- Android: ≥ 147
- iOS: Not supported

## Description

If you enable this policy, or don't configure this policy, a webpage uses screen-share APIs (for example, getDisplayMedia() or the Desktop Capture extension API) for a screen capture. If you disable this policy, calls to screen-share APIs fail. For example, if you're using a web-based online meeting, video or screen sharing won't work. However, this policy isn't considered. (and a site will be allowed to use screen-share APIs) if the site matches an origin pattern in any of the following policies: [ScreenCaptureAllowedByOrigins](screencaptureallowedbyorigins), [WindowCaptureAllowedByOrigins](windowcaptureallowedbyorigins), [TabCaptureAllowedByOrigins](tabcaptureallowedbyorigins), [SameOriginTabCaptureAllowedByOrigins](sameorigintabcaptureallowedbyorigins).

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

- GP unique name: ScreenCaptureAllowed
- GP name: Allow or deny screen capture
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
- Value name: ScreenCaptureAllowed
- Value type: REG\_DWORD

#### Example registry value

```
0x00000000
```

## Mac information and settings

- Preference Key name: ScreenCaptureAllowed
- Example value:

```xml
<false/>
```

## Android information and settings

- Preference Key name: ScreenCaptureAllowed
- Example value:

```
false
```
