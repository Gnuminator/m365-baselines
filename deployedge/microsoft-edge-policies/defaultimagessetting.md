---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/defaultimagessetting
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "SZUfD7YBxhBXrtqzgqjQf03DUZw="
last_modified: Sun, 06 Dec 2026 03:45:37 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/defaultimagessetting
sha256: 104715c1cbc5a05a73fcfaa22644c7cbdfba0a6dd4c8d47bc021854735c41a22
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation DefaultImagesSetting

## Default images setting

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: Not supported
- iOS: Not supported

## Description

Set whether websites can display images. You can allow images on all sites ('AllowImages') or block them on all sites ('BlockImages').

If you don't configure this policy, images are allowed by default, and the user can change this setting.

Policy options mapping:

- AllowImages (1) = Allow all sites to show all images
- BlockImages (2) = Don't allow any site to show images

Use the preceding information when configuring this policy.

## Policy options mapping:

>
> Use this information when configuring this policy.

- AllowImages (1) = Allow all sites to show all images
- BlockImages (2) = Don't allow any site to show images

## Supported features

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes
- Per Profile: Yes
- Applies to a profile that is signed in with a Microsoft account: No

## Data type

- Integer

## Windows information and settings

### Group Policy (ADMX) info

- GP unique name: DefaultImagesSetting
- GP name: Default images setting
- GP path (Mandatory): Administrative Templates/Microsoft Edge/Content settings
- GP path (Recommended): N/A
- GP ADMX file name: MSEdge.admx

#### Example value

```
Allow all sites to show all images
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge
- Path (Recommended): N/A
- Value name: DefaultImagesSetting
- Value type: REG\_DWORD

#### Example registry value

```
0x00000001
```

## Mac information and settings

- Preference Key name: DefaultImagesSetting
- Example value:

```xml
<integer>1</integer>
```
