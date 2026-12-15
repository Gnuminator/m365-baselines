---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-settingssync
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "vFO9zVf2HdwwRBPWVg3RBptasRk="
last_modified: Fri, 04 Dec 2026 05:48:49 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-settingssync
sha256: cf5bc9de34b88c41ea1e9f39501ce480a1812c9b4947c05d716258b969cffe75
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# SettingsSync Policy CSP

Tip

This CSP contains ADMX-backed policies which require a special SyncML format to enable or disable. You must specify the data type in the SyncML as `<Format>chr</Format>`. For details, see [Understanding ADMX-backed policies](../understanding-admx-backed-policies).

The payload of the SyncML must be XML-encoded; for this XML encoding, there are a variety of online encoders that you can use. To avoid encoding the payload, you can use CDATA if your MDM supports it. For more information, see [CDATA Sections](http://www.w3.org/TR/REC-xml/#sec-cdata-sect).

## DisableAccessibilitySettingSync

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 [10.0.19041.6141] and later  ✅ Windows 11, version 22H2 [10.0.22621.5682] and later  ✅ Windows 11, version 24H2 [10.0.26100] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/SettingsSync/DisableAccessibilitySettingSync
```

Prevent the "accessibility" group from syncing to and from this PC. This turns off and disables the "accessibility" group on the "Windows backup" settings page in PC settings.

If you enable this policy setting, the "accessibility" group won't be synced.

Use the option "Allow users to turn accessibility syncing on" so that syncing is turned off by default but not disabled.

If you don't set or disable this setting, syncing of the "accessibility" group is on by default and configurable by the user.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | DisableAccessibilitySettingSync |
| Friendly Name | Do not sync accessibility settings |
| Location | Computer Configuration |
| Path | Windows Components &gt; Sync your settings |
| Registry Key Name | Software\Policies\Microsoft\Windows\SettingSync |
| Registry Value Name | DisableAccessibilitySettingSync |
| ADMX File Name | SettingSync.admx |

## DisableLanguageSettingSync

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 [10.0.19041.6141] and later  ✅ Windows 11, version 22H2 [10.0.22621.5682] and later  ✅ Windows 11, version 24H2 [10.0.26100] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/SettingsSync/DisableLanguageSettingSync
```

Prevent the "language preferences" group from syncing to and from this PC. This turns off and disables the "languages preferences" group on the "Windows backup" settings page in PC settings.

If you enable this policy setting, the "language preferences" group won't be synced.

Use the option "Allow users to turn language preferences syncing on" so that syncing is turned off by default but not disabled.

If you don't set or disable this setting, syncing of the "language preferences" group is on by default and configurable by the user.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | DisableLanguageSettingSync |
| Friendly Name | Do not sync language preferences settings |
| Location | Computer Configuration |
| Path | Windows Components &gt; Sync your settings |
| Registry Key Name | Software\Policies\Microsoft\Windows\SettingSync |
| Registry Value Name | DisableLanguageSettingSync |
| ADMX File Name | SettingSync.admx |

## EnableWindowsBackup

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 [10.0.19041.6141] and later  ✅ Windows 11, version 22H2 [10.0.22621.5682] and later  ✅ Windows 11, version 24H2 [10.0.26100] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/SettingsSync/EnableWindowsBackup
```

This policy setting allows administrators to configure and manage windows backup for their organization.

- If you enable this policy setting, windows backup will occur periodically.
- If you disable or don't configure this policy setting, windows backup won't take place.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | EnableWindowsBackup |
| Friendly Name | Enable Windows Backup |
| Location | Computer Configuration |
| Path | Windows Components &gt; Sync your settings |
| Registry Key Name | Software\Policies\Microsoft\Windows\SettingSync |
| Registry Value Name | EnableWindowsBackup |
| ADMX File Name | SettingSync.admx |
