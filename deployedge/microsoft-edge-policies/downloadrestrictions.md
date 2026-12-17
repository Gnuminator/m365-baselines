---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/downloadrestrictions
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "leDJi6MwntglmuJu6xQ26USV2o8="
last_modified: Fri, 04 Dec 2026 02:30:28 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/downloadrestrictions
sha256: 71db4901b6536a4952116600e056a8b9ef23b86bf63674f34e96bdfd46f10086
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation DownloadRestrictions

## Allow download restrictions

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: ≥ 140
- iOS: Not supported

## Description

Configures the type of downloads that Microsoft Edge completely blocks, without letting users override the security decision.

Set 'BlockDangerousDownloads' to allow all downloads except for those that carry Microsoft Defender SmartScreen warnings of known dangerous downloads or that have dangerous file type extensions.

Set 'BlockPotentiallyDangerousDownloads' to allow all downloads except for those that carry Microsoft Defender SmartScreen warnings of potentially dangerous or unwanted downloads or that have dangerous file type extensions.

Set 'BlockAllDownloads' to block all downloads.

Set 'BlockMaliciousDownloads' to allow all downloads except for those that carry Microsoft Defender SmartScreen warnings of known malicious downloads.

If you don't configure this policy or set the 'DefaultDownloadSecurity' option, the downloads go through the usual security restrictions based on Microsoft Defender SmartScreen analysis results.

Note that these restrictions apply to downloads from web page content, as well as the 'download link...' context menu option. These restrictions don't apply to saving or downloading the currently displayed page, nor do they apply to the Save as PDF option from the printing options.

See https://go.microsoft.com/fwlink/?linkid=2094934 for more info on Microsoft Defender SmartScreen.

Policy options mapping:

- DefaultDownloadSecurity (0) = No special restrictions
- BlockDangerousDownloads (1) = Block malicious downloads and dangerous file types
- BlockPotentiallyDangerousDownloads (2) = Block potentially dangerous or unwanted downloads and dangerous file types
- BlockAllDownloads (3) = Block all downloads
- BlockMaliciousDownloads (4) = Block malicious downloads

Use the preceding information when configuring this policy.

## Policy options mapping:

>
> Use this information when configuring this policy.

- DefaultDownloadSecurity (0) = No special restrictions
- BlockDangerousDownloads (1) = Block malicious downloads and dangerous file types
- BlockPotentiallyDangerousDownloads (2) = Block potentially dangerous or unwanted downloads and dangerous file types
- BlockAllDownloads (3) = Block all downloads
- BlockMaliciousDownloads (4) = Block malicious downloads
    - Windows: ≥ 100
    - macOS: ≥ 100
    - Android: ≥ 140
    - iOS: Not supported

## Supported features

- Can be mandatory: Yes
- Can be recommended: Yes
- Dynamic Policy Refresh: Yes
- Per Profile: Yes
- Applies to a profile that is signed in with a Microsoft account: No

## Data type

- Integer

## Windows information and settings

### Group Policy (ADMX) info

- GP unique name: DownloadRestrictions
- GP name: Allow download restrictions
- GP path (Mandatory): Administrative Templates/Microsoft Edge
- GP path (Recommended): Administrative Templates/Microsoft Edge - Default Settings (users can override)
- GP ADMX file name: MSEdge.admx

#### Example value

```
Block potentially dangerous or unwanted downloads and dangerous file types
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge
- Path (Recommended): SOFTWARE\Policies\Microsoft\Edge\Recommended
- Value name: DownloadRestrictions
- Value type: REG\_DWORD

#### Example registry value

```
0x00000002
```

## Mac information and settings

- Preference Key name: DownloadRestrictions
- Example value:

```xml
<integer>2</integer>
```

## Android information and settings

- Preference Key name: DownloadRestrictions
- Example value:

```
2
```
