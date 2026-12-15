---
source: https://learn.microsoft.com/windows/client-management/mdm/windowsbackupandrestore-csp
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ASIke+FTUzgBu101v+njYJUUbDo="
last_modified: Mon, 07 Dec 2026 09:30:30 GMT
learn_updated_at: 2026-12-07T06:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/windowsbackupandrestore-csp
sha256: a616df804ea06e428b2b9a71373f302eea97da9b68057f929e62503ef0a8a371
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# WindowsBackupAndRestore CSP

The following list shows the WindowsBackupAndRestore configuration service provider nodes:

- ./Device/Vendor/MSFT/WindowsBackupAndRestore
    - EnableWindowsRestore
    - RestoreFlowStatus
    - RestoreFlowTimeStamp

## EnableWindowsRestore

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 11, version 24H2 [10.0.26100.4188] and later  ✅ Windows 11, version 25H2 [10.0.26200.4188] and later |

```Device
./Device/Vendor/MSFT/WindowsBackupAndRestore/EnableWindowsRestore
```

Sets a policy to enable Windows Restore.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `bool` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | false |

**Allowed values**:

| Value | Description |
| --- | --- |
| false (Default) | Windows Restore Not Configured. |
| true | Windows Restore Enabled. |

## RestoreFlowStatus

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 11, version 24H2 [10.0.26100.4188] and later  ✅ Windows 11, version 25H2 [10.0.26200.4188] and later |

```Device
./Device/Vendor/MSFT/WindowsBackupAndRestore/RestoreFlowStatus
```

Restore Flow status.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Get |

## RestoreFlowTimeStamp

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 11, version 24H2 [10.0.26100.4188] and later  ✅ Windows 11, version 25H2 [10.0.26200.4188] and later |

```Device
./Device/Vendor/MSFT/WindowsBackupAndRestore/RestoreFlowTimeStamp
```

Restore flow entry time.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Get |
