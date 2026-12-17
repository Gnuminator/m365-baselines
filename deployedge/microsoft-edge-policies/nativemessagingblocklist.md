---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/nativemessagingblocklist
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "bzBKDfILZCePRp0YhdvmJn/UeW0="
last_modified: Fri, 04 Dec 2026 03:19:13 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/nativemessagingblocklist
sha256: e258d07b6160f7ae7e94113e1dda461498e70aa64a17d3cb1db89402a07a8ae1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation NativeMessagingBlocklist

## Configure native messaging block list

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: Not supported
- iOS: Not supported

## Description

Setting this policy specifies which native messaging hosts shouldn't be loaded. A deny list value of \* means all native messaging hosts are denied unless they're explicitly allowed.

If you leave this policy unset, Microsoft Edge loads all installed native messaging hosts.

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

- GP unique name: NativeMessagingBlocklist
- GP name: Configure native messaging block list
- GP path (Mandatory): Administrative Templates/Microsoft Edge/Native Messaging
- GP path (Recommended): N/A
- GP ADMX file name: MSEdge.admx

#### Example value

```
com.native.messaging.host.name1
```

```
com.native.messaging.host.name2
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge\NativeMessagingBlocklist
- Path (Recommended): N/A
- Value name: 1, 2, 3, ...
- Value type: List of REG\_SZ

#### Example registry value

SOFTWARE\Policies\Microsoft\Edge\NativeMessagingBlocklist\1 =

```
com.native.messaging.host.name1
```

SOFTWARE\Policies\Microsoft\Edge\NativeMessagingBlocklist\2 =

```
com.native.messaging.host.name2
```

## Mac information and settings

- Preference Key name: NativeMessagingBlocklist
- Example value:

```xml
<array>
  <string>com.native.messaging.host.name1</string>
  <string>com.native.messaging.host.name2</string>
</array>
```
