---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/nativemessagingallowlist
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "x/ZhxfYqlJmRwGmq3jvjY4oJlrs="
last_modified: Fri, 04 Dec 2026 03:19:13 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/nativemessagingallowlist
sha256: bd2a588d93d0668284e60ea7f01e9d5855645d276c6c2c6fcefcb31a6438e78f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation NativeMessagingAllowlist

## Control which native messaging hosts users can use

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: Not supported
- iOS: Not supported

## Description

Setting the policy specifies which native messaging hosts aren't subject to the deny list. A deny list value of \* means all native messaging hosts are denied unless they're explicitly allowed.

All native messaging hosts are allowed by default. However, if a native messaging host is denied by policy, the admin can use the allow list to change that policy.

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

- GP unique name: NativeMessagingAllowlist
- GP name: Control which native messaging hosts users can use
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

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge\NativeMessagingAllowlist
- Path (Recommended): N/A
- Value name: 1, 2, 3, ...
- Value type: List of REG\_SZ

#### Example registry value

SOFTWARE\Policies\Microsoft\Edge\NativeMessagingAllowlist\1 =

```
com.native.messaging.host.name1
```

SOFTWARE\Policies\Microsoft\Edge\NativeMessagingAllowlist\2 =

```
com.native.messaging.host.name2
```

## Mac information and settings

- Preference Key name: NativeMessagingAllowlist
- Example value:

```xml
<array>
  <string>com.native.messaging.host.name1</string>
  <string>com.native.messaging.host.name2</string>
</array>
```
