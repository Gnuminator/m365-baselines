---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-abovelock
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "I9e4EJDUAbS6IouEyvpVbWxBpBs="
last_modified: Fri, 04 Dec 2026 05:46:53 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-abovelock
sha256: f6d08c77b9ed222d65e1664c9992aaed9431b4877d5b251c707a40ad5dabd83d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# AboveLock Policy CSP

## AllowActionCenterNotifications

Note

This policy is deprecated and may be removed in a future release.

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | Not applicable | ✅ Windows 10, version 1507 [10.0.10240] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/AboveLock/AllowActionCenterNotifications
```

This policy is deprecated.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 1 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 | Not allowed. |
| 1 (Default) | Allowed. |

## AllowCortanaAboveLock

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1607 [10.0.14393] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/AboveLock/AllowCortanaAboveLock
```

This policy setting determines whether or not the user can interact with Cortana using speech while the system is locked.

- If you enable or don't configure this setting, the user can interact with Cortana using speech while the system is locked.
- If you disable this setting, the system will need to be unlocked for the user to interact with Cortana using speech.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 1 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 | Not allowed. |
| 1 (Default) | Allowed. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | AllowCortanaAboveLock |
| Friendly Name | Allow Cortana above lock screen |
| Location | Computer Configuration |
| Path | Windows Components &gt; Search |
| Registry Key Name | SOFTWARE\Policies\Microsoft\Windows\Windows Search |
| Registry Value Name | AllowCortanaAboveLock |
| ADMX File Name | Search.admx |

## AllowToasts

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1607 [10.0.14393] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/AboveLock/AllowToasts
```

Specifies whether to allow toast notifications above the device lock screen. Most restricted value is 0.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 1 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 | Not allowed. |
| 1 (Default) | Allowed. |

## ConfigureAudioOnLockScreen

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 11, version 24H2 [10.0.26100] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/AboveLock/ConfigureAudioOnLockScreen
```

This policy will allow the audio above lock screen to be managed by IT admins and allow apps like digital signage to play audio above lock screen without having a user signed on.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | No audio playback or recording on lock screen (aside from OS defined exceptions). |
| 1 | Audio playback allowed on lock screen. Audio recording isn't allowed. |
| 2 | Audio playback and recording allowed on lock screen. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | ConfigureAudioOnLockScreen |
| Path | Audio &gt; AT &gt; WindowsComponents &gt; Audio |
| Element Name | ConfigureAudioOnLockScreen\_Enum |
