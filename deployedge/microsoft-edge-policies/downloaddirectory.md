---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/downloaddirectory
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "OFyp9Ew+/d8lAKxIxR7LnwOlzcs="
last_modified: Fri, 04 Dec 2026 06:04:31 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/downloaddirectory
sha256: e5574c305e2991dc3dbcb8c7a0bbffb8fdb72994c1042874de1c3be3f26816b1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation DownloadDirectory

## Set download directory

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: Not supported
- iOS: Not supported

## Description

Configures the directory to use when downloading files.

If you enable this policy, Microsoft Edge uses the provided directory regardless of whether the user specified one or chose to be prompted for download location every time. See https://go.microsoft.com/fwlink/?linkid=2095041 for a list of variables that can be used.

If you disable or don't configure this policy, the default download directory is used, and the user can change it.

If you set an invalid path, Microsoft Edge defaults to the user's default download directory.

If the folder specified by the path doesn't exist, the download triggers a prompt that asks the user where they want to save their download.

## Supported features

- Can be mandatory: Yes
- Can be recommended: Yes
- Dynamic Policy Refresh: Yes
- Per Profile: Yes
- Applies to a profile that is signed in with a Microsoft account: No

## Data type

- String

## Windows information and settings

### Group Policy (ADMX) info

- GP unique name: DownloadDirectory
- GP name: Set download directory
- GP path (Mandatory): Administrative Templates/Microsoft Edge
- GP path (Recommended): Administrative Templates/Microsoft Edge - Default Settings (users can override)
- GP ADMX file name: MSEdge.admx

#### Example value

```

        Linux-based OSes (including Mac): /home/${user_name}/Downloads
        Windows: C:\Users\${user_name}\Downloads
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge
- Path (Recommended): SOFTWARE\Policies\Microsoft\Edge\Recommended
- Value name: DownloadDirectory
- Value type: REG\_SZ

#### Example registry value

```

        Linux-based OSes (including Mac): /home/${user_name}/Downloads
        Windows: C:\Users\${user_name}\Downloads
```

## Mac information and settings

- Preference Key name: DownloadDirectory
- Example value:

```xml
<string>
        Linux-based OSes (including Mac): /home/${user_name}/Downloads
        Windows: C:\Users\${user_name}\Downloads</string>
```
