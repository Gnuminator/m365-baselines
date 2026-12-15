---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-maps
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "XZZc/j2sTyJEYmdEg6cIU/TetjM="
last_modified: Fri, 04 Dec 2026 05:48:33 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-maps
sha256: 11c351f591d9ab94704526537d2141e477e84ddd8dfed516cb9d5422b8b1d8d6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Maps Policy CSP

## AllowOfflineMapsDownloadOverMeteredConnection

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1607 [10.0.14393] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/Maps/AllowOfflineMapsDownloadOverMeteredConnection
```

Allows the download and update of map data over metered connections. After the policy is applied, you can verify the settings in the user interface in System &gt; Offline Maps.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 65535 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 | Disabled. Force disable auto-update over metered connection. |
| 1 | Enabled. Force enable auto-update over metered connection. |
| 65535 (Default) | Not configured. User's choice. |

## EnableOfflineMapsAutoUpdate

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1607 [10.0.14393] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/Maps/EnableOfflineMapsAutoUpdate
```

Disables the automatic download and update of map data. After the policy is applied, you can verify the settings in the user interface in System &gt; Offline Maps.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 65535 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 | Disabled. Force off auto-update. |
| 1 | Enabled. Force on auto-update. |
| 65535 (Default) | Not configured. User's choice. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | TurnOffAutoUpdate |
| Friendly Name | Turn off Automatic Download and Update of Map Data |
| Location | Computer Configuration |
| Path | Windows Components &gt; Maps |
| Registry Key Name | Software\Policies\Microsoft\Windows\Maps |
| Registry Value Name | AutoDownloadAndUpdateMapData |
| ADMX File Name | WinMaps.admx |
