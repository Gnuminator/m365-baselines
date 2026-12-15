---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-timelanguagesettings
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "PSPupUq6qIcw9DC2N0iY/bmAcb0="
last_modified: Fri, 04 Dec 2026 05:48:57 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-timelanguagesettings
sha256: 2ee11e5e14eeb3eba806039df6e437dc07001a6de771389cd8fb881ab199a98c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# TimeLanguageSettings Policy CSP

## AllowSet24HourClock

Note

This policy is deprecated and may be removed in a future release.

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | Not applicable | ✅ Windows 10, version 1703 [10.0.15063] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/TimeLanguageSettings/AllowSet24HourClock
```

This policy is deprecated.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | Not allowed. |
| 1 | Allowed. |

## BlockCleanupOfUnusedPreinstalledLangPacks

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/TimeLanguageSettings/BlockCleanupOfUnusedPreinstalledLangPacks
```

This policy setting controls whether the LPRemove task will run to clean up language packs installed on a machine but aren't used by any users on that machine.

- If you enable this policy setting, language packs that are installed as part of the system image will remain installed even if they aren't used by any user on that system.
- If you disable or don't configure this policy setting, language packs that are installed as part of the system image but aren't used by any user on that system will be removed as part of a scheduled clean up task.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | Not blocked. |
| 1 | Blocked. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | BlockCleanupOfUnusedPreinstalledLangPacks |
| Friendly Name | Block clean-up of unused language packs |
| Location | Computer Configuration |
| Path | Control Panel &gt; Regional and Language Options |
| Registry Key Name | Software\Policies\Microsoft\Control Panel\International |
| Registry Value Name | BlockCleanupOfUnusedPreinstalledLangPacks |
| ADMX File Name | Globalization.admx |

## ConfigureTimeZone

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1903 [10.0.18362] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/TimeLanguageSettings/ConfigureTimeZone
```

Specifies the time zone to be applied to the device. This is the standard Windows name for the target time zone.

Tip

To get the list of available time zones, run `Get-TimeZone -ListAvailable` in PowerShell.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

## MachineUILanguageOverwrite

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/TimeLanguageSettings/MachineUILanguageOverwrite
```

This policy setting controls which UI language is used for computers with more than one UI language installed.

- If you enable this policy setting, the UI language of Windows menus and dialogs for systems with more than one language is restricted to a specified language. If the specified language isn't installed on the target computer or you disable this policy setting, the language selection defaults to the language selected by the local administrator.
- If you disable or don't configure this policy setting, there is no restriction of a specific language used for the Windows menus and dialogs.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | Disabled. |
| 1 | Enabled. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | MachineUILanguageOverwrite |
| Friendly Name | Force selected system UI language to overwrite the user UI language |
| Location | Computer Configuration |
| Path | Control Panel &gt; Regional and Language Options |
| Registry Key Name | Software\Policies\Microsoft\MUI\Settings |
| Registry Value Name | MachineUILock |
| ADMX File Name | Globalization.admx |

## RestrictLanguagePacksAndFeaturesInstall

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/TimeLanguageSettings/RestrictLanguagePacksAndFeaturesInstall
```

```Device
./Device/Vendor/MSFT/Policy/Config/TimeLanguageSettings/RestrictLanguagePacksAndFeaturesInstall
```

This policy setting restricts the install of language packs and language features, such as spell checkers, on a device.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | Not restricted. |
| 1 | Restricted. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | RestrictLanguagePacksAndFeaturesInstall |
| Path | Globalization &gt; AT &gt; ControlPanel &gt; RegionalOptions |
