---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/extensioninstallallowlist
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "1kTTcXzR/RIWwnkGPrOXuo4opRM="
last_modified: Fri, 04 Dec 2026 03:38:10 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/extensioninstallallowlist
sha256: 6ce0c2030dd1fe1d1eae549c673ffa90188615e046ce75283b4d5c5c844d195a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation ExtensionInstallAllowlist

## Allow specific extensions to be installed

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: Not supported
- iOS: Not supported

## Description

Setting this policy specifies which extensions aren't subject to the blocklist.

A blocklist value of \* means all extensions are blocked and users can only install extensions listed in the allow list.

By default, all extensions are allowed. However, if you prohibited extensions by policy, you can use the list of allowed extensions to change that policy.

## Supported features

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes
- Per Profile: Yes
- Applies to a profile that is signed in with a Microsoft account: No

## Data type

- List of strings

## Windows information and settings

### Group Policy (ADMX) info

- GP unique name: ExtensionInstallAllowlist
- GP name: Allow specific extensions to be installed
- GP path (Mandatory): Administrative Templates/Microsoft Edge/Extensions
- GP path (Recommended): N/A
- GP ADMX file name: MSEdge.admx

#### Example value

```
extension_id1
```

```
extension_id2
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge\ExtensionInstallAllowlist
- Path (Recommended): N/A
- Value name: 1, 2, 3, ...
- Value type: List of REG\_SZ

#### Example registry value

SOFTWARE\Policies\Microsoft\Edge\ExtensionInstallAllowlist\1 =

```
extension_id1
```

SOFTWARE\Policies\Microsoft\Edge\ExtensionInstallAllowlist\2 =

```
extension_id2
```

## Mac information and settings

- Preference Key name: ExtensionInstallAllowlist
- Example value:

```xml
<array>
  <string>extension_id1</string>
  <string>extension_id2</string>
</array>
```
