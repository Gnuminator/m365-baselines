---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-admx-userexperiencevirtualization
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "1PVZQK30g/v5D8nEDDFDgnz46+Q="
last_modified: Fri, 04 Dec 2026 05:47:54 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-admx-userexperiencevirtualization
sha256: 530c358b1717a1de243e0112a345e9f1be5aa2e21da18c7db4a5b1337b0da0e4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# ADMX_UserExperienceVirtualization Policy CSP

Tip

This CSP contains ADMX-backed policies which require a special SyncML format to enable or disable. You must specify the data type in the SyncML as `<Format>chr</Format>`. For details, see [Understanding ADMX-backed policies](../understanding-admx-backed-policies).

The payload of the SyncML must be XML-encoded; for this XML encoding, there are a variety of online encoders that you can use. To avoid encoding the payload, you can use CDATA if your MDM supports it. For more information, see [CDATA Sections](http://www.w3.org/TR/REC-xml/#sec-cdata-sect).

## Calculator

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/Calculator
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/Calculator
```

This policy setting configures the synchronization of user settings of Calculator.

By default, the user settings of Calculator synchronize between computers. Use the policy setting to prevent the user settings of Calculator from synchronization between computers.

- If you enable this policy setting, the Calculator user settings continue to synchronize.
- If you disable this policy setting, Calculator user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | Calculator |
| Friendly Name | Calculator |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| Registry Value Name | MicrosoftCalculator6 |
| ADMX File Name | UserExperienceVirtualization.admx |

## ConfigureSyncMethod

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/ConfigureSyncMethod
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/ConfigureSyncMethod
```

This policy setting configures the sync provider used by User Experience Virtualization (UE-V) to sync settings between users' computers. With Sync Method set to "SyncProvider," the UE-V Agent uses a built-in sync provider to keep user settings synchronized between the computer and the settings storage location. This is the default value. You can disable the sync provider on computers that never go offline and are always connected to the settings storage location.

When SyncMethod is set to "None," the UE-V Agent uses no sync provider. Settings are written directly to the settings storage location rather than being cached to sync later.

Set SyncMethod to "External" when an external synchronization engine is being deployed for settings sync. This could use OneDrive, Work Folders, SharePoint or any other engine that uses a local folder to synchronize data between users' computers. In this mode, UE-V writes settings data to the local folder specified in the settings storage path. These settings are then synchronized to other computers by an external synchronization engine. UE-V has no control over this synchronization. It only reads and writes the settings data when the normal UE-V triggers take place.

With notifications enabled, UE-V users receive a message when the settings sync is delayed. The notification delay policy setting defines the delay before a notification appears.

- If you disable this policy setting, the sync provider is used to synchronize settings between computers and the settings storage location.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | ConfigureSyncMethod |
| Friendly Name | Configure Sync Method |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration |
| ADMX File Name | UserExperienceVirtualization.admx |

## ConfigureVdi

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/ConfigureVdi
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/ConfigureVdi
```

This policy setting configures the synchronization of User Experience Virtualization (UE-V) rollback information for computers running in a non-persistent, pooled VDI environment. UE-V settings rollback data and checkpoints are normally stored only on the local computer. With this policy setting enabled, the rollback information is copied to the settings storage location when the user logs off or shuts down their VDI session. Enable this setting to register a VDI-specific settings location template and restore data on computers in pooled VDI environments that reset to a clean state on logout. With this policy enabled you can roll settings back to the state when UE-V was installed or to "last-known-good" configurations. Only enable this policy setting on computers running in a non-persistent VDI environment. The VDI Collection Name defines the name of the virtual desktop collection containing the virtual computers.

- If you enable this policy setting, the UE-V rollback state is copied to the settings storage location on logout and restored on login.
- If you disable this policy setting, no UE-V rollback state is copied to the settings storage location.
- If you don't configure this policy, no UE-V rollback state is copied to the settings storage location.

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
| Name | ConfigureVdi |
| Friendly Name | VDI Configuration |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\WindowsSettings |
| Registry Value Name | VdiState |
| ADMX File Name | UserExperienceVirtualization.admx |

## ContactITDescription

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/ContactITDescription
```

This policy setting specifies the text of the Contact IT URL hyperlink in the Company Settings Center.

- If you enable this policy setting, the Company Settings Center displays the specified text in the link to the Contact IT URL.
- If you disable this policy setting, the Company Settings Center doesn't display an IT Contact link.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | ContactITDescription |
| Friendly Name | Contact IT Link Text |
| Location | Computer Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration |
| ADMX File Name | UserExperienceVirtualization.admx |

## ContactITUrl

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/ContactITUrl
```

This policy setting specifies the URL for the Contact IT link in the Company Settings Center.

- If you enable this policy setting, the Company Settings Center Contact IT text links to the specified URL. The link can be of any standard protocol such as http or mailto.
- If you disable this policy setting, the Company Settings Center doesn't display an IT Contact link.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | ContactITUrl |
| Friendly Name | Contact IT URL |
| Location | Computer Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration |
| ADMX File Name | UserExperienceVirtualization.admx |

## DisableWin8Sync

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/DisableWin8Sync
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/DisableWin8Sync
```

This policy setting defines whether the User Experience Virtualization (UE-V) Agent synchronizes settings for Windows apps.

By default, the UE-V Agent synchronizes settings for Windows apps between the computer and the settings storage location.

- If you enable this policy setting, the UE-V Agent won't synchronize settings for Windows apps.
- If you disable this policy setting, the UE-V Agent will synchronize settings for Windows apps.
- If you don't configure this policy setting, any defined values are deleted.

Note

If the user connects their Microsoft account for their computer then the UE-V Agent won't synchronize Windows apps. The Windows apps will default to whatever settings are configured in the Sync your settings configuration in Windows.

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
| Name | DisableWin8Sync |
| Friendly Name | Do not synchronize Windows Apps |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration |
| Registry Value Name | DontSyncWindows8AppSettings |
| ADMX File Name | UserExperienceVirtualization.admx |

## DisableWindowsOSSettings

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/DisableWindowsOSSettings
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/DisableWindowsOSSettings
```

This policy setting configures the synchronization of Windows settings between computers.

Certain Windows settings will synchronize between computers by default. These settings include Windows themes, Windows desktop settings, Ease of Access settings, and network printers. Use this policy setting to specify which Windows settings synchronize between computers. You can also use these settings to enable synchronization of users' sign-in information for certain apps, networks, and certificates.

- If you enable this policy setting, only the selected Windows settings synchronize. Unselected Windows settings are excluded from settings synchronization.
- If you disable this policy setting, all Windows Settings are excluded from the settings synchronization.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | DisableWindowsOSSettings |
| Friendly Name | Synchronize Windows settings |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\WindowsSettings |
| ADMX File Name | UserExperienceVirtualization.admx |

## EnableUEV

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/EnableUEV
```

This policy setting allows you to enable or disable User Experience Virtualization (UE-V) feature. Reboot is needed for enable to take effect. With Auto-register inbox templates enabled, the UE-V inbox templates such as Office 2016 will be automatically registered when the UE-V Service is enabled. If this option is changed, it will only take effect when UE-V service is re-enabled.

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
| Name | EnableUEV |
| Friendly Name | Enable UEV |
| Location | Computer Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent |
| Registry Value Name | Enabled |
| ADMX File Name | UserExperienceVirtualization.admx |

## Finance

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/Finance
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/Finance
```

This policy setting configures the synchronization of user settings for the Finance app.

By default, the user settings of Finance sync between computers. Use the policy setting to prevent the user settings of Finance from synchronizing between computers.

- If you enable this policy setting, Finance user settings continue to sync.
- If you disable this policy setting, Finance user settings are excluded from synchronization.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | Finance |
| Friendly Name | Finance |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Windows Apps |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Windows8AppList\Microsoft.BingFinance\_8wekyb3d8bbwe |
| Registry Value Name | SyncSettings |
| ADMX File Name | UserExperienceVirtualization.admx |

## FirstUseNotificationEnabled

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/FirstUseNotificationEnabled
```

This policy setting enables a notification in the system tray that appears when the User Experience Virtualization (UE-V) Agent runs for the first time.

By default, a notification informs users that Company Settings Center, the user-facing name for the UE-V Agent, now helps to synchronize settings between their work computers.

With this setting enabled, the notification appears the first time that the UE-V Agent runs.

With this setting disabled, no notification appears.

If you don't configure this policy setting, any defined values are deleted.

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
| Name | FirstUseNotificationEnabled |
| Friendly Name | First Use Notification |
| Location | Computer Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration |
| Registry Value Name | FirstUseNotificationEnabled |
| ADMX File Name | UserExperienceVirtualization.admx |

## Games

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/Games
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/Games
```

This policy setting configures the synchronization of user settings for the Games app.

By default, the user settings of Games sync between computers. Use the policy setting to prevent the user settings of Games from synchronizing between computers.

- If you enable this policy setting, Games user settings continue to sync.
- If you disable this policy setting, Games user settings are excluded from synchronization.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | Games |
| Friendly Name | Games |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Windows Apps |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Windows8AppList\Microsoft.XboxLIVEGames\_8wekyb3d8bbwe |
| Registry Value Name | SyncSettings |
| ADMX File Name | UserExperienceVirtualization.admx |

## InternetExplorer10

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/InternetExplorer10
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/InternetExplorer10
```

This policy setting configures the synchronization of user settings of Internet Explorer 10.

By default, the user settings of Internet Explorer 10 synchronize between computers. Use the policy setting to prevent the user settings for Internet Explorer 10 from synchronization between computers.

- If you enable this policy setting, the Internet Explorer 10 user settings continue to synchronize.
- If you disable this policy setting, Internet Explorer 10 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | InternetExplorer10 |
| Friendly Name | Internet Explorer 10 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| Registry Value Name | MicrosoftInternetExplorer.Version10 |
| ADMX File Name | UserExperienceVirtualization.admx |

## InternetExplorer11

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/InternetExplorer11
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/InternetExplorer11
```

This policy setting configures the synchronization of user settings of Internet Explorer 11.

By default, the user settings of Internet Explorer 11 synchronize between computers. Use the policy setting to prevent the user settings for Internet Explorer 11 from synchronization between computers.

- If you enable this policy setting, the Internet Explorer 11 user settings continue to synchronize.
- If you disable this policy setting, Internet Explorer 11 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | InternetExplorer11 |
| Friendly Name | Internet Explorer 11 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| Registry Value Name | MicrosoftInternetExplorer.Version11 |
| ADMX File Name | UserExperienceVirtualization.admx |

## InternetExplorer8

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/InternetExplorer8
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/InternetExplorer8
```

This policy setting configures the synchronization of user settings for Internet Explorer 8.

By default, the user settings of Internet Explorer 8 synchronize between computers. Use the policy setting to prevent the user settings for Internet Explorer 8 from synchronization between computers.

- If you enable this policy setting, the Internet Explorer 8 user settings continue to synchronize.
- If you disable this policy setting, Internet Explorer 8 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | InternetExplorer8 |
| Friendly Name | Internet Explorer 8 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| Registry Value Name | MicrosoftInternetExplorer.Version8 |
| ADMX File Name | UserExperienceVirtualization.admx |

## InternetExplorer9

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/InternetExplorer9
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/InternetExplorer9
```

This policy setting configures the synchronization of user settings for Internet Explorer 9.

By default, the user settings of Internet Explorer 9 synchronize between computers. Use the policy setting to prevent the user settings for Internet Explorer 9 from synchronization between computers.

- If you enable this policy setting, the Internet Explorer 9 user settings continue to synchronize.
- If you disable this policy setting, Internet Explorer 9 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | InternetExplorer9 |
| Friendly Name | Internet Explorer 9 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| Registry Value Name | MicrosoftInternetExplorer.Version9 |
| ADMX File Name | UserExperienceVirtualization.admx |

## InternetExplorerCommon

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/InternetExplorerCommon
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/InternetExplorerCommon
```

This policy setting configures the synchronization of user settings which are common between the versions of Internet Explorer.

By default, the user settings which are common between the versions of Internet Explorer synchronize between computers. Use the policy setting to prevent the user settings of Internet Explorer from synchronization between computers.

- If you enable this policy setting, the user settings which are common between the versions of Internet Explorer continue to synchronize.
- If you disable this policy setting, the user settings which are common between the versions of Internet Explorer are excluded from settings synchronization. If any version of the Internet Explorer settings are enabled this policy setting shouldn't be disabled.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | InternetExplorerCommon |
| Friendly Name | Internet Explorer Common Settings |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## Maps

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/Maps
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/Maps
```

This policy setting configures the synchronization of user settings for the Maps app.

By default, the user settings of Maps sync between computers. Use the policy setting to prevent the user settings of Maps from synchronizing between computers.

- If you enable this policy setting, Maps user settings continue to sync.
- If you disable this policy setting, Maps user settings are excluded from synchronization.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | Maps |
| Friendly Name | Maps |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Windows Apps |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Windows8AppList\Microsoft.BingMaps\_8wekyb3d8bbwe |
| Registry Value Name | SyncSettings |
| ADMX File Name | UserExperienceVirtualization.admx |

## MaxPackageSizeInBytes

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MaxPackageSizeInBytes
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MaxPackageSizeInBytes
```

This policy setting allows you to configure the UE-V Agent to write a warning event to the event log when a settings package file size reaches a defined threshold. By default the UE-V Agent doesn't report information about package file size.

- If you enable this policy setting, specify the threshold file size in bytes. When the settings package file exceeds this threshold the UE-V Agent will write a warning event to the event log.
- If you disable or don't configure this policy setting, no event is written to the event log to report settings package size.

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
| Name | MaxPackageSizeInBytes |
| Friendly Name | Settings package size warning threshold |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2010Access

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010Access
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010Access
```

This policy setting configures the synchronization of user settings for Microsoft Access 2010.

By default, the user settings of Microsoft Access 2010 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft Access 2010 from synchronization between computers.

- If you enable this policy setting, Microsoft Access 2010 user settings continue to synchronize.
- If you disable this policy setting, Microsoft Access 2010 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2010Access |
| Friendly Name | Microsoft Access 2010 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2010Common

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010Common
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010Common
```

This policy setting configures the synchronization of user settings which are common between the Microsoft Office Suite 2010 applications.

By default, the user settings which are common between the Microsoft Office Suite 2010 applications synchronize between computers. Use the policy setting to prevent the user settings which are common between the Microsoft Office Suite 2010 applications from synchronization between computers.

- If you enable this policy setting, the user settings which are common between the Microsoft Office Suite 2010 applications continue to synchronize.
- If you disable this policy setting, the user settings which are common between the Microsoft Office Suite 2010 applications are excluded from the synchronization settings. If any of the Microsoft Office Suite 2010 applications are enabled, this policy setting shouldn't be disabled
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2010Common |
| Friendly Name | Microsoft Office 2010 Common Settings |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2010Excel

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010Excel
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010Excel
```

This policy setting configures the synchronization of user settings for Microsoft Excel 2010.

By default, the user settings of Microsoft Excel 2010 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft Excel 2010 from synchronization between computers.

- If you enable this policy setting, Microsoft Excel 2010 user settings continue to synchronize.
- If you disable this policy setting, Microsoft Excel 2010 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2010Excel |
| Friendly Name | Microsoft Excel 2010 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2010InfoPath

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010InfoPath
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010InfoPath
```

This policy setting configures the synchronization of user settings for Microsoft InfoPath 2010.

By default, the user settings of Microsoft InfoPath 2010 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft InfoPath 2010 from synchronization between computers.

- If you enable this policy setting, Microsoft InfoPath 2010 user settings continue to synchronize.
- If you disable this policy setting, Microsoft InfoPath 2010 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2010InfoPath |
| Friendly Name | Microsoft InfoPath 2010 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2010Lync

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010Lync
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010Lync
```

This policy setting configures the synchronization of user settings for Microsoft Lync 2010.

By default, the user settings of Microsoft Lync 2010 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft Lync 2010 from synchronization between computers.

- If you enable this policy setting, Microsoft Lync 2010 user settings continue to synchronize.
- If you disable this policy setting, Microsoft Lync 2010 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2010Lync |
| Friendly Name | Microsoft Lync 2010 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| Registry Value Name | MicrosoftLync2010 |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2010OneNote

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010OneNote
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010OneNote
```

This policy setting configures the synchronization of user settings for Microsoft OneNote 2010.

By default, the user settings of Microsoft OneNote 2010 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft OneNote 2010 from synchronization between computers.

- If you enable this policy setting, Microsoft OneNote 2010 user settings continue to synchronize.
- If you disable this policy setting, Microsoft OneNote 2010 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2010OneNote |
| Friendly Name | Microsoft OneNote 2010 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2010Outlook

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010Outlook
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010Outlook
```

This policy setting configures the synchronization of user settings for Microsoft Outlook 2010.

By default, the user settings of Microsoft Outlook 2010 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft Outlook 2010 from synchronization between computers.

- If you enable this policy setting, Microsoft Outlook 2010 user settings continue to synchronize.
- If you disable this policy setting, Microsoft Outlook 2010 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2010Outlook |
| Friendly Name | Microsoft Outlook 2010 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2010PowerPoint

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010PowerPoint
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010PowerPoint
```

This policy setting configures the synchronization of user settings for Microsoft PowerPoint 2010.

By default, the user settings of Microsoft PowerPoint 2010 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft PowerPoint 2010 from synchronization between computers.

- If you enable this policy setting, Microsoft PowerPoint 2010 user settings continue to synchronize.
- If you disable this policy setting, Microsoft PowerPoint 2010 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2010PowerPoint |
| Friendly Name | Microsoft PowerPoint 2010 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2010Project

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010Project
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010Project
```

This policy setting configures the synchronization of user settings for Microsoft Project 2010.

By default, the user settings of Microsoft Project 2010 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft Project 2010 from synchronization between computers.

- If you enable this policy setting, Microsoft Project 2010 user settings continue to synchronize.
- If you disable this policy setting, Microsoft Project 2010 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2010Project |
| Friendly Name | Microsoft Project 2010 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2010Publisher

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010Publisher
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010Publisher
```

This policy setting configures the synchronization of user settings for Microsoft Publisher 2010.

By default, the user settings of Microsoft Publisher 2010 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft Publisher 2010 from synchronization between computers.

- If you enable this policy setting, Microsoft Publisher 2010 user settings continue to synchronize.
- If you disable this policy setting, Microsoft Publisher 2010 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2010Publisher |
| Friendly Name | Microsoft Publisher 2010 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2010SharePointDesigner

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010SharePointDesigner
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010SharePointDesigner
```

This policy setting configures the synchronization of user settings for Microsoft SharePoint Designer 2010.

By default, the user settings of Microsoft SharePoint Designer 2010 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft SharePoint Designer 2010 from synchronization between computers.

- If you enable this policy setting, Microsoft SharePoint Designer 2010 user settings continue to synchronize.
- If you disable this policy setting, Microsoft SharePoint Designer 2010 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2010SharePointDesigner |
| Friendly Name | Microsoft SharePoint Designer 2010 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2010SharePointWorkspace

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010SharePointWorkspace
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010SharePointWorkspace
```

This policy setting configures the synchronization of user settings for Microsoft SharePoint Workspace 2010.

By default, the user settings of Microsoft SharePoint Workspace 2010 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft SharePoint Workspace 2010 from synchronization between computers.

- If you enable this policy setting, Microsoft SharePoint Workspace 2010 user settings continue to synchronize.
- If you disable this policy setting, Microsoft SharePoint Workspace 2010 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2010SharePointWorkspace |
| Friendly Name | Microsoft SharePoint Workspace 2010 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2010Visio

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010Visio
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010Visio
```

This policy setting configures the synchronization of user settings for Microsoft Visio 2010.

By default, the user settings of Microsoft Visio 2010 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft Visio 2010 from synchronization between computers.

- If you enable this policy setting, Microsoft Visio 2010 user settings continue to synchronize.
- If you disable this policy setting, Microsoft Visio 2010 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2010Visio |
| Friendly Name | Microsoft Visio 2010 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2010Word

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010Word
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2010Word
```

This policy setting configures the synchronization of user settings for Microsoft Word 2010.

By default, the user settings of Microsoft Word 2010 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft Word 2010 from synchronization between computers.

- If you enable this policy setting, Microsoft Word 2010 user settings continue to synchronize.
- If you disable this policy setting, Microsoft Word 2010 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2010Word |
| Friendly Name | Microsoft Word 2010 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013Access

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013Access
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013Access
```

This policy setting configures the synchronization of user settings for Microsoft Access 2013.

By default, the user settings of Microsoft Access 2013 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft Access 2013 from synchronization between computers.

- If you enable this policy setting, Microsoft Access 2013 user settings continue to synchronize.
- If you disable this policy setting, Microsoft Access 2013 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013Access |
| Friendly Name | Microsoft Access 2013 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013AccessBackup

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013AccessBackup
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013AccessBackup
```

This policy setting configures the backup of certain user settings for Microsoft Access 2013.

Microsoft Access 2013 has user settings that are backed up instead of synchronizing between computers. Use the policy setting to suppress the backup of specific Microsoft Access 2013 settings.

- If you enable this policy setting, certain user settings of Microsoft Access 2013 will continue to be backed up.
- If you disable this policy setting, certain user settings of Microsoft Access 2013 won't be backed up.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013AccessBackup |
| Friendly Name | Access 2013 backup only |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013Common

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013Common
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013Common
```

This policy setting configures the synchronization of user settings which are common between the Microsoft Office Suite 2013 applications.

By default, the user settings which are common between the Microsoft Office Suite 2013 applications synchronize between computers. Use the policy setting to prevent the user settings which are common between the Microsoft Office Suite 2013 applications from synchronization between computers.

- If you enable this policy setting, the user settings which are common between the Microsoft Office Suite 2013 applications continue to synchronize.
- If you disable this policy setting, the user settings which are common between the Microsoft Office Suite 2013 applications are excluded from the synchronization settings. If any of the Microsoft Office Suite 2013 applications are enabled, this policy setting shouldn't be disabled.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013Common |
| Friendly Name | Microsoft Office 2013 Common Settings |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013CommonBackup

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013CommonBackup
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013CommonBackup
```

This policy setting configures the backup of certain user settings which are common between the Microsoft Office Suite 2013 applications.

Microsoft Office Suite 2013 has user settings which are common between applications and are backed up instead of synchronizing between computers. Use the policy setting to suppress the backup of specific common Microsoft Office Suite 2013 applications.

- If you enable this policy setting, certain user settings which are common between the Microsoft Office Suite 2013 applications will continue to be backed up.
- If you disable this policy setting, certain user settings which are common between the Microsoft Office Suite 2013 applications won't be backed up.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013CommonBackup |
| Friendly Name | Common 2013 backup only |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013Excel

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013Excel
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013Excel
```

This policy setting configures the synchronization of user settings for Microsoft Excel 2013.

By default, the user settings of Microsoft Excel 2013 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft Excel 2013 from synchronization between computers.

- If you enable this policy setting, Microsoft Excel 2013 user settings continue to synchronize.
- If you disable this policy setting, Microsoft Excel 2013 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013Excel |
| Friendly Name | Microsoft Excel 2013 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013ExcelBackup

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013ExcelBackup
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013ExcelBackup
```

This policy setting configures the backup of certain user settings for Microsoft Excel 2013.

Microsoft Excel 2013 has user settings that are backed up instead of synchronizing between computers. Use the policy setting to suppress the backup of specific Microsoft Excel 2013 settings.

- If you enable this policy setting, certain user settings of Microsoft Excel 2013 will continue to be backed up.
- If you disable this policy setting, certain user settings of Microsoft Excel 2013 won't be backed up.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013ExcelBackup |
| Friendly Name | Excel 2013 backup only |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013InfoPath

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013InfoPath
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013InfoPath
```

This policy setting configures the synchronization of user settings for Microsoft InfoPath 2013.

By default, the user settings of Microsoft InfoPath 2013 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft InfoPath 2013 from synchronization between computers.

- If you enable this policy setting, Microsoft InfoPath 2013 user settings continue to synchronize.
- If you disable this policy setting, Microsoft InfoPath 2013 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013InfoPath |
| Friendly Name | Microsoft InfoPath 2013 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013InfoPathBackup

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013InfoPathBackup
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013InfoPathBackup
```

This policy setting configures the backup of certain user settings for Microsoft InfoPath 2013.

Microsoft InfoPath 2013 has user settings that are backed up instead of synchronizing between computers. Use the policy setting to suppress the backup of specific Microsoft InfoPath 2013 settings.

- If you enable this policy setting, certain user settings of Microsoft InfoPath 2013 will continue to be backed up.
- If you disable this policy setting, certain user settings of Microsoft InfoPath 2013 won't be backed up.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013InfoPathBackup |
| Friendly Name | InfoPath 2013 backup only |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013Lync

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013Lync
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013Lync
```

This policy setting configures the synchronization of user settings for Microsoft Lync 2013.

By default, the user settings of Microsoft Lync 2013 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft Lync 2013 from synchronization between computers.

- If you enable this policy setting, Microsoft Lync 2013 user settings continue to synchronize.
- If you disable this policy setting, Microsoft Lync 2013 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013Lync |
| Friendly Name | Microsoft Lync 2013 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013LyncBackup

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013LyncBackup
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013LyncBackup
```

This policy setting configures the backup of certain user settings for Microsoft Lync 2013.

Microsoft Lync 2013 has user settings that are backed up instead of synchronizing between computers. Use the policy setting to suppress the backup of specific Microsoft Lync 2013 settings.

- If you enable this policy setting, certain user settings of Microsoft Lync 2013 will continue to be backed up.
- If you disable this policy setting, certain user settings of Microsoft Lync 2013 won't be backed up.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013LyncBackup |
| Friendly Name | Lync 2013 backup only |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013OneDriveForBusiness

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013OneDriveForBusiness
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013OneDriveForBusiness
```

This policy setting configures the synchronization of user settings for OneDrive for Business 2013.

By default, the user settings of OneDrive for Business 2013 synchronize between computers. Use the policy setting to prevent the user settings of OneDrive for Business 2013 from synchronization between computers.

- If you enable this policy setting, OneDrive for Business 2013 user settings continue to synchronize.
- If you disable this policy setting, OneDrive for Business 2013 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013OneDriveForBusiness |
| Friendly Name | Microsoft OneDrive for Business 2013 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013OneNote

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013OneNote
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013OneNote
```

This policy setting configures the synchronization of user settings for Microsoft OneNote 2013.

By default, the user settings of Microsoft OneNote 2013 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft OneNote 2013 from synchronization between computers.

- If you enable this policy setting, Microsoft OneNote 2013 user settings continue to synchronize.
- If you disable this policy setting, Microsoft OneNote 2013 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013OneNote |
| Friendly Name | Microsoft OneNote 2013 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013OneNoteBackup

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013OneNoteBackup
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013OneNoteBackup
```

This policy setting configures the backup of certain user settings for Microsoft OneNote 2013.

Microsoft OneNote 2013 has user settings that are backed up instead of synchronizing between computers. Use the policy setting to suppress the backup of specific Microsoft OneNote 2013 settings.

- If you enable this policy setting, certain user settings of Microsoft OneNote 2013 will continue to be backed up.
- If you disable this policy setting, certain user settings of Microsoft OneNote 2013 won't be backed up.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013OneNoteBackup |
| Friendly Name | OneNote 2013 backup only |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013Outlook

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013Outlook
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013Outlook
```

This policy setting configures the synchronization of user settings for Microsoft Outlook 2013.

By default, the user settings of Microsoft Outlook 2013 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft Outlook 2013 from synchronization between computers.

- If you enable this policy setting, Microsoft Outlook 2013 user settings continue to synchronize.
- If you disable this policy setting, Microsoft Outlook 2013 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013Outlook |
| Friendly Name | Microsoft Outlook 2013 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013OutlookBackup

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013OutlookBackup
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013OutlookBackup
```

This policy setting configures the backup of certain user settings for Microsoft Outlook 2013.

Microsoft Outlook 2013 has user settings that are backed up instead of synchronizing between computers. Use the policy setting to suppress the backup of specific Microsoft Outlook 2013 settings.

- If you enable this policy setting, certain user settings of Microsoft Outlook 2013 will continue to be backed up.
- If you disable this policy setting, certain user settings of Microsoft Outlook 2013 won't be backed up.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013OutlookBackup |
| Friendly Name | Outlook 2013 backup only |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013PowerPoint

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013PowerPoint
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013PowerPoint
```

This policy setting configures the synchronization of user settings for Microsoft PowerPoint 2013.

By default, the user settings of Microsoft PowerPoint 2013 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft PowerPoint 2013 from synchronization between computers.

- If you enable this policy setting, Microsoft PowerPoint 2013 user settings continue to synchronize.
- If you disable this policy setting, Microsoft PowerPoint 2013 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013PowerPoint |
| Friendly Name | Microsoft PowerPoint 2013 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013PowerPointBackup

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013PowerPointBackup
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013PowerPointBackup
```

This policy setting configures the backup of certain user settings for Microsoft PowerPoint 2013.

Microsoft PowerPoint 2013 has user settings that are backed up instead of synchronizing between computers. Use the policy setting to suppress the backup of specific Microsoft PowerPoint 2013 settings.

- If you enable this policy setting, certain user settings of Microsoft PowerPoint 2013 will continue to be backed up.
- If you disable this policy setting, certain user settings of Microsoft PowerPoint 2013 won't be backed up.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013PowerPointBackup |
| Friendly Name | PowerPoint 2013 backup only |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013Project

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013Project
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013Project
```

This policy setting configures the synchronization of user settings for Microsoft Project 2013.

By default, the user settings of Microsoft Project 2013 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft Project 2013 from synchronization between computers.

- If you enable this policy setting, Microsoft Project 2013 user settings continue to synchronize.
- If you disable this policy setting, Microsoft Project 2013 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013Project |
| Friendly Name | Microsoft Project 2013 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013ProjectBackup

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013ProjectBackup
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013ProjectBackup
```

This policy setting configures the backup of certain user settings for Microsoft Project 2013.

Microsoft Project 2013 has user settings that are backed up instead of synchronizing between computers. Use the policy setting to suppress the backup of specific Microsoft Project 2013 settings.

- If you enable this policy setting, certain user settings of Microsoft Project 2013 will continue to be backed up.
- If you disable this policy setting, certain user settings of Microsoft Project 2013 won't be backed up.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013ProjectBackup |
| Friendly Name | Project 2013 backup only |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013Publisher

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013Publisher
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013Publisher
```

This policy setting configures the synchronization of user settings for Microsoft Publisher 2013.

By default, the user settings of Microsoft Publisher 2013 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft Publisher 2013 from synchronization between computers.

- If you enable this policy setting, Microsoft Publisher 2013 user settings continue to synchronize.
- If you disable this policy setting, Microsoft Publisher 2013 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013Publisher |
| Friendly Name | Microsoft Publisher 2013 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013PublisherBackup

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013PublisherBackup
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013PublisherBackup
```

This policy setting configures the backup of certain user settings for Microsoft Publisher 2013.

Microsoft Publisher 2013 has user settings that are backed up instead of synchronizing between computers. Use the policy setting to suppress the backup of specific Microsoft Publisher 2013 settings.

- If you enable this policy setting, certain user settings of Microsoft Publisher 2013 will continue to be backed up.
- If you disable this policy setting, certain user settings of Microsoft Publisher 2013 won't be backed up.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013PublisherBackup |
| Friendly Name | Publisher 2013 backup only |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013SharePointDesigner

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013SharePointDesigner
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013SharePointDesigner
```

This policy setting configures the synchronization of user settings for Microsoft SharePoint Designer 2013.

By default, the user settings of Microsoft SharePoint Designer 2013 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft SharePoint Designer 2013 from synchronization between computers.

- If you enable this policy setting, Microsoft SharePoint Designer 2013 user settings continue to synchronize.
- If you disable this policy setting, Microsoft SharePoint Designer 2013 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013SharePointDesigner |
| Friendly Name | Microsoft SharePoint Designer 2013 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013SharePointDesignerBackup

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013SharePointDesignerBackup
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013SharePointDesignerBackup
```

This policy setting configures the backup of certain user settings for Microsoft SharePoint Designer 2013.

Microsoft SharePoint Designer 2013 has user settings that are backed up instead of synchronizing between computers. Use the policy setting to suppress the backup of specific Microsoft SharePoint Designer 2013 settings.

- If you enable this policy setting, certain user settings of Microsoft SharePoint Designer 2013 will continue to be backed up.
- If you disable this policy setting, certain user settings of Microsoft SharePoint Designer 2013 won't be backed up.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013SharePointDesignerBackup |
| Friendly Name | SharePoint Designer 2013 backup only |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013UploadCenter

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013UploadCenter
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013UploadCenter
```

This policy setting configures the synchronization of user settings for Microsoft Office 2013 Upload Center.

By default, the user settings of Microsoft Office 2013 Upload Center synchronize between computers. Use the policy setting to prevent the user settings of Microsoft Office 2013 Upload Center from synchronization between computers.

- If you enable this policy setting, Microsoft Office 2013 Upload Center user settings continue to synchronize.
- If you disable this policy setting, Microsoft Office 2013 Upload Center user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013UploadCenter |
| Friendly Name | Microsoft Office 2013 Upload Center |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013Visio

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013Visio
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013Visio
```

This policy setting configures the synchronization of user settings for Microsoft Visio 2013.

By default, the user settings of Microsoft Visio 2013 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft Visio 2013 from synchronization between computers.

- If you enable this policy setting, Microsoft Visio 2013 user settings continue to synchronize.
- If you disable this policy setting, Microsoft Visio 2013 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013Visio |
| Friendly Name | Microsoft Visio 2013 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013VisioBackup

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013VisioBackup
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013VisioBackup
```

This policy setting configures the backup of certain user settings for Microsoft Visio 2013.

Microsoft Visio 2013 has user settings that are backed up instead of synchronizing between computers. Use the policy setting to suppress the backup of specific Microsoft Visio 2013 settings.

- If you enable this policy setting, certain user settings of Microsoft Visio 2013 will continue to be backed up.
- If you disable this policy setting, certain user settings of Microsoft Visio 2013 won't be backed up.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013VisioBackup |
| Friendly Name | Visio 2013 backup only |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013Word

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013Word
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013Word
```

This policy setting configures the synchronization of user settings for Microsoft Word 2013.

By default, the user settings of Microsoft Word 2013 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft Word 2013 from synchronization between computers.

- If you enable this policy setting, Microsoft Word 2013 user settings continue to synchronize.
- If you disable this policy setting, Microsoft Word 2013 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013Word |
| Friendly Name | Microsoft Word 2013 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2013WordBackup

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013WordBackup
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2013WordBackup
```

This policy setting configures the backup of certain user settings for Microsoft Word 2013.

Microsoft Word 2013 has user settings that are backed up instead of synchronizing between computers. Use the policy setting to suppress the backup of specific Microsoft Word 2013 settings.

- If you enable this policy setting, certain user settings of Microsoft Word 2013 will continue to be backed up.
- If you disable this policy setting, certain user settings of Microsoft Word 2013 won't be backed up.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2013WordBackup |
| Friendly Name | Word 2013 backup only |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2016Access

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016Access
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016Access
```

This policy setting configures the synchronization of user settings for Microsoft Access 2016.

By default, the user settings of Microsoft Access 2016 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft Access 2016 from synchronization between computers.

- If you enable this policy setting, Microsoft Access 2016 user settings continue to synchronize.
- If you disable this policy setting, Microsoft Access 2016 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2016Access |
| Friendly Name | Microsoft Access 2016 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2016AccessBackup

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016AccessBackup
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016AccessBackup
```

This policy setting configures the backup of certain user settings for Microsoft Access 2016.

Microsoft Access 2016 has user settings that are backed up instead of synchronizing between computers. Use the policy setting to suppress the backup of specific Microsoft Access 2016 settings.

- If you enable this policy setting, certain user settings of Microsoft Access 2016 will continue to be backed up.
- If you disable this policy setting, certain user settings of Microsoft Access 2016 won't be backed up.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2016AccessBackup |
| Friendly Name | Access 2016 backup only |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2016Common

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016Common
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016Common
```

This policy setting configures the synchronization of user settings which are common between the Microsoft Office Suite 2016 applications.

By default, the user settings which are common between the Microsoft Office Suite 2016 applications synchronize between computers. Use the policy setting to prevent the user settings which are common between the Microsoft Office Suite 2016 applications from synchronization between computers.

- If you enable this policy setting, the user settings which are common between the Microsoft Office Suite 2016 applications continue to synchronize.
- If you disable this policy setting, the user settings which are common between the Microsoft Office Suite 2016 applications are excluded from the synchronization settings. If any of the Microsoft Office Suite 2016 applications are enabled, this policy setting shouldn't be disabled.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2016Common |
| Friendly Name | Microsoft Office 2016 Common Settings |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2016CommonBackup

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016CommonBackup
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016CommonBackup
```

This policy setting configures the backup of certain user settings which are common between the Microsoft Office Suite 2016 applications.

Microsoft Office Suite 2016 has user settings which are common between applications and are backed up instead of synchronizing between computers. Use the policy setting to suppress the backup of specific common Microsoft Office Suite 2016 applications.

- If you enable this policy setting, certain user settings which are common between the Microsoft Office Suite 2016 applications will continue to be backed up.
- If you disable this policy setting, certain user settings which are common between the Microsoft Office Suite 2016 applications won't be backed up.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2016CommonBackup |
| Friendly Name | Common 2016 backup only |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2016Excel

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016Excel
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016Excel
```

This policy setting configures the synchronization of user settings for Microsoft Excel 2016.

By default, the user settings of Microsoft Excel 2016 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft Excel 2016 from synchronization between computers.

- If you enable this policy setting, Microsoft Excel 2016 user settings continue to synchronize.
- If you disable this policy setting, Microsoft Excel 2016 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2016Excel |
| Friendly Name | Microsoft Excel 2016 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2016ExcelBackup

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016ExcelBackup
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016ExcelBackup
```

This policy setting configures the backup of certain user settings for Microsoft Excel 2016.

Microsoft Excel 2016 has user settings that are backed up instead of synchronizing between computers. Use the policy setting to suppress the backup of specific Microsoft Excel 2016 settings.

- If you enable this policy setting, certain user settings of Microsoft Excel 2016 will continue to be backed up.
- If you disable this policy setting, certain user settings of Microsoft Excel 2016 won't be backed up.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2016ExcelBackup |
| Friendly Name | Excel 2016 backup only |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2016Lync

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016Lync
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016Lync
```

This policy setting configures the synchronization of user settings for Microsoft Lync 2016.

By default, the user settings of Microsoft Lync 2016 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft Lync 2016 from synchronization between computers.

- If you enable this policy setting, Microsoft Lync 2016 user settings continue to synchronize.
- If you disable this policy setting, Microsoft Lync 2016 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2016Lync |
| Friendly Name | Microsoft Lync 2016 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2016LyncBackup

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016LyncBackup
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016LyncBackup
```

This policy setting configures the backup of certain user settings for Microsoft Lync 2016.

Microsoft Lync 2016 has user settings that are backed up instead of synchronizing between computers. Use the policy setting to suppress the backup of specific Microsoft Lync 2016 settings.

- If you enable this policy setting, certain user settings of Microsoft Lync 2016 will continue to be backed up.
- If you disable this policy setting, certain user settings of Microsoft Lync 2016 won't be backed up.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2016LyncBackup |
| Friendly Name | Lync 2016 backup only |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2016OneDriveForBusiness

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016OneDriveForBusiness
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016OneDriveForBusiness
```

This policy setting configures the synchronization of user settings for OneDrive for Business 2016.

By default, the user settings of OneDrive for Business 2016 synchronize between computers. Use the policy setting to prevent the user settings of OneDrive for Business 2016 from synchronization between computers.

- If you enable this policy setting, OneDrive for Business 2016 user settings continue to synchronize.
- If you disable this policy setting, OneDrive for Business 2016 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2016OneDriveForBusiness |
| Friendly Name | Microsoft OneDrive for Business 2016 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2016OneNote

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016OneNote
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016OneNote
```

This policy setting configures the synchronization of user settings for Microsoft OneNote 2016.

By default, the user settings of Microsoft OneNote 2016 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft OneNote 2016 from synchronization between computers.

- If you enable this policy setting, Microsoft OneNote 2016 user settings continue to synchronize.
- If you disable this policy setting, Microsoft OneNote 2016 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2016OneNote |
| Friendly Name | Microsoft OneNote 2016 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2016OneNoteBackup

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016OneNoteBackup
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016OneNoteBackup
```

This policy setting configures the backup of certain user settings for Microsoft OneNote 2016.

Microsoft OneNote 2016 has user settings that are backed up instead of synchronizing between computers. Use the policy setting to suppress the backup of specific Microsoft OneNote 2016 settings.

- If you enable this policy setting, certain user settings of Microsoft OneNote 2016 will continue to be backed up.
- If you disable this policy setting, certain user settings of Microsoft OneNote 2016 won't be backed up.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2016OneNoteBackup |
| Friendly Name | OneNote 2016 backup only |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2016Outlook

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016Outlook
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016Outlook
```

This policy setting configures the synchronization of user settings for Microsoft Outlook 2016.

By default, the user settings of Microsoft Outlook 2016 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft Outlook 2016 from synchronization between computers.

- If you enable this policy setting, Microsoft Outlook 2016 user settings continue to synchronize.
- If you disable this policy setting, Microsoft Outlook 2016 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2016Outlook |
| Friendly Name | Microsoft Outlook 2016 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2016OutlookBackup

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016OutlookBackup
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016OutlookBackup
```

This policy setting configures the backup of certain user settings for Microsoft Outlook 2016.

Microsoft Outlook 2016 has user settings that are backed up instead of synchronizing between computers. Use the policy setting to suppress the backup of specific Microsoft Outlook 2016 settings.

- If you enable this policy setting, certain user settings of Microsoft Outlook 2016 will continue to be backed up.
- If you disable this policy setting, certain user settings of Microsoft Outlook 2016 won't be backed up.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2016OutlookBackup |
| Friendly Name | Outlook 2016 backup only |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2016PowerPoint

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016PowerPoint
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016PowerPoint
```

This policy setting configures the synchronization of user settings for Microsoft PowerPoint 2016.

By default, the user settings of Microsoft PowerPoint 2016 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft PowerPoint 2016 from synchronization between computers.

- If you enable this policy setting, Microsoft PowerPoint 2016 user settings continue to synchronize.
- If you disable this policy setting, Microsoft PowerPoint 2016 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2016PowerPoint |
| Friendly Name | Microsoft PowerPoint 2016 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2016PowerPointBackup

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016PowerPointBackup
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016PowerPointBackup
```

This policy setting configures the backup of certain user settings for Microsoft PowerPoint 2016.

Microsoft PowerPoint 2016 has user settings that are backed up instead of synchronizing between computers. Use the policy setting to suppress the backup of specific Microsoft PowerPoint 2016 settings.

- If you enable this policy setting, certain user settings of Microsoft PowerPoint 2016 will continue to be backed up.
- If you disable this policy setting, certain user settings of Microsoft PowerPoint 2016 won't be backed up.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2016PowerPointBackup |
| Friendly Name | PowerPoint 2016 backup only |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2016Project

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016Project
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016Project
```

This policy setting configures the synchronization of user settings for Microsoft Project 2016.

By default, the user settings of Microsoft Project 2016 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft Project 2016 from synchronization between computers.

- If you enable this policy setting, Microsoft Project 2016 user settings continue to synchronize.
- If you disable this policy setting, Microsoft Project 2016 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2016Project |
| Friendly Name | Microsoft Project 2016 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2016ProjectBackup

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016ProjectBackup
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016ProjectBackup
```

This policy setting configures the backup of certain user settings for Microsoft Project 2016.

Microsoft Project 2016 has user settings that are backed up instead of synchronizing between computers. Use the policy setting to suppress the backup of specific Microsoft Project 2016 settings.

- If you enable this policy setting, certain user settings of Microsoft Project 2016 will continue to be backed up.
- If you disable this policy setting, certain user settings of Microsoft Project 2016 won't be backed up.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2016ProjectBackup |
| Friendly Name | Project 2016 backup only |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2016Publisher

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016Publisher
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016Publisher
```

This policy setting configures the synchronization of user settings for Microsoft Publisher 2016.

By default, the user settings of Microsoft Publisher 2016 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft Publisher 2016 from synchronization between computers.

- If you enable this policy setting, Microsoft Publisher 2016 user settings continue to synchronize.
- If you disable this policy setting, Microsoft Publisher 2016 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2016Publisher |
| Friendly Name | Microsoft Publisher 2016 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2016PublisherBackup

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016PublisherBackup
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016PublisherBackup
```

This policy setting configures the backup of certain user settings for Microsoft Publisher 2016.

Microsoft Publisher 2016 has user settings that are backed up instead of synchronizing between computers. Use the policy setting to suppress the backup of specific Microsoft Publisher 2016 settings.

- If you enable this policy setting, certain user settings of Microsoft Publisher 2016 will continue to be backed up.
- If you disable this policy setting, certain user settings of Microsoft Publisher 2016 won't be backed up.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2016PublisherBackup |
| Friendly Name | Publisher 2016 backup only |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2016UploadCenter

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016UploadCenter
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016UploadCenter
```

This policy setting configures the synchronization of user settings for Microsoft Office 2016 Upload Center.

By default, the user settings of Microsoft Office 2016 Upload Center synchronize between computers. Use the policy setting to prevent the user settings of Microsoft Office 2016 Upload Center from synchronization between computers.

- If you enable this policy setting, Microsoft Office 2016 Upload Center user settings continue to synchronize.
- If you disable this policy setting, Microsoft Office 2016 Upload Center user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2016UploadCenter |
| Friendly Name | Microsoft Office 2016 Upload Center |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2016Visio

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016Visio
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016Visio
```

This policy setting configures the synchronization of user settings for Microsoft Visio 2016.

By default, the user settings of Microsoft Visio 2016 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft Visio 2016 from synchronization between computers.

- If you enable this policy setting, Microsoft Visio 2016 user settings continue to synchronize.
- If you disable this policy setting, Microsoft Visio 2016 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2016Visio |
| Friendly Name | Microsoft Visio 2016 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2016VisioBackup

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016VisioBackup
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016VisioBackup
```

This policy setting configures the backup of certain user settings for Microsoft Visio 2016.

Microsoft Visio 2016 has user settings that are backed up instead of synchronizing between computers. Use the policy setting to suppress the backup of specific Microsoft Visio 2016 settings.

- If you enable this policy setting, certain user settings of Microsoft Visio 2016 will continue to be backed up.
- If you disable this policy setting, certain user settings of Microsoft Visio 2016 won't be backed up.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2016VisioBackup |
| Friendly Name | Visio 2016 backup only |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2016Word

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016Word
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016Word
```

This policy setting configures the synchronization of user settings for Microsoft Word 2016.

By default, the user settings of Microsoft Word 2016 synchronize between computers. Use the policy setting to prevent the user settings of Microsoft Word 2016 from synchronization between computers.

- If you enable this policy setting, Microsoft Word 2016 user settings continue to synchronize.
- If you disable this policy setting, Microsoft Word 2016 user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2016Word |
| Friendly Name | Microsoft Word 2016 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice2016WordBackup

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016WordBackup
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice2016WordBackup
```

This policy setting configures the backup of certain user settings for Microsoft Word 2016.

Microsoft Word 2016 has user settings that are backed up instead of synchronizing between computers. Use the policy setting to suppress the backup of specific Microsoft Word 2016 settings.

- If you enable this policy setting, certain user settings of Microsoft Word 2016 will continue to be backed up.
- If you disable this policy setting, certain user settings of Microsoft Word 2016 won't be backed up.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice2016WordBackup |
| Friendly Name | Word 2016 backup only |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice365Access2013

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Access2013
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Access2013
```

This policy setting configures the synchronization of user settings for Microsoft Office 365 Access 2013.

Microsoft Office 365 synchronizes certain settings by default without UE-V. If the synchronization capabilities of Microsoft Office 365 are disabled, then the user settings of Microsoft Office 365 Access 2013 will synchronize between a user's work computers with UE-V by default. Use this policy setting to prevent the user settings of Microsoft Office 365 Access 2013 from synchronization between computers with UE-V.

- If you enable this policy setting, Microsoft Office 365 Access 2013 user settings continue to sync with UE-V.
- If you disable this policy setting, Microsoft Office 365 Access 2013 user settings are excluded from synchronization with UE-V.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice365Access2013 |
| Friendly Name | Microsoft Office 365 Access 2013 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice365Access2016

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Access2016
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Access2016
```

This policy setting configures the synchronization of user settings for Microsoft Office 365 Access 2016.

Microsoft Office 365 synchronizes certain settings by default without UE-V. If the synchronization capabilities of Microsoft Office 365 are disabled, then the user settings of Microsoft Office 365 Access 2016 will synchronize between a user's work computers with UE-V by default. Use this policy setting to prevent the user settings of Microsoft Office 365 Access 2016 from synchronization between computers with UE-V.

- If you enable this policy setting, Microsoft Office 365 Access 2016 user settings continue to sync with UE-V.
- If you disable this policy setting, Microsoft Office 365 Access 2016 user settings are excluded from synchronization with UE-V.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice365Access2016 |
| Friendly Name | Microsoft Office 365 Access 2016 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice365Common2013

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Common2013
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Common2013
```

This policy setting configures the synchronization of user settings which are common between the Microsoft Office Suite 2013 applications.

Microsoft Office 365 synchronizes certain settings by default without UE-V. If the synchronization capabilities of Microsoft Office 365 are disabled, then the user settings which are common between the Microsoft Office Suite 2013 applications will synchronize between a user's work computers with UE-V by default. Use this policy setting to prevent the user settings which are common between the Microsoft Office Suite 2013 applications from synchronization between computers with UE-V.

- If you enable this policy setting, user settings which are common between the Microsoft Office Suite 2013 applications continue to synchronize with UE-V.
- If you disable this policy setting, user settings which are common between the Microsoft Office Suite 2013 applications are excluded from synchronization with UE-V.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice365Common2013 |
| Friendly Name | Microsoft Office 365 Common 2013 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice365Common2016

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Common2016
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Common2016
```

This policy setting configures the synchronization of user settings which are common between the Microsoft Office Suite 2016 applications.

Microsoft Office 365 synchronizes certain settings by default without UE-V. If the synchronization capabilities of Microsoft Office 365 are disabled, then the user settings which are common between the Microsoft Office Suite 2016 applications will synchronize between a user's work computers with UE-V by default. Use this policy setting to prevent the user settings which are common between the Microsoft Office Suite 2016 applications from synchronization between computers with UE-V.

- If you enable this policy setting, user settings which are common between the Microsoft Office Suite 2016 applications continue to synchronize with UE-V.
- If you disable this policy setting, user settings which are common between the Microsoft Office Suite 2016 applications are excluded from synchronization with UE-V.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice365Common2016 |
| Friendly Name | Microsoft Office 365 Common 2016 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice365Excel2013

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Excel2013
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Excel2013
```

This policy setting configures the synchronization of user settings for Microsoft Office 365 Excel 2013.

Microsoft Office 365 synchronizes certain settings by default without UE-V. If the synchronization capabilities of Microsoft Office 365 are disabled, then the user settings of Microsoft Office 365 Excel 2013 will synchronize between a user's work computers with UE-V by default. Use this policy setting to prevent the user settings of Microsoft Office 365 Excel 2013 from synchronization between computers with UE-V.

- If you enable this policy setting, Microsoft Office 365 Excel 2013 user settings continue to sync with UE-V.
- If you disable this policy setting, Microsoft Office 365 Excel 2013 user settings are excluded from synchronization with UE-V.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice365Excel2013 |
| Friendly Name | Microsoft Office 365 Excel 2013 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice365Excel2016

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Excel2016
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Excel2016
```

This policy setting configures the synchronization of user settings for Microsoft Office 365 Excel 2016.

Microsoft Office 365 synchronizes certain settings by default without UE-V. If the synchronization capabilities of Microsoft Office 365 are disabled, then the user settings of Microsoft Office 365 Excel 2016 will synchronize between a user's work computers with UE-V by default. Use this policy setting to prevent the user settings of Microsoft Office 365 Excel 2016 from synchronization between computers with UE-V.

- If you enable this policy setting, Microsoft Office 365 Excel 2016 user settings continue to sync with UE-V.
- If you disable this policy setting, Microsoft Office 365 Excel 2016 user settings are excluded from synchronization with UE-V.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice365Excel2016 |
| Friendly Name | Microsoft Office 365 Excel 2016 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice365InfoPath2013

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365InfoPath2013
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365InfoPath2013
```

This policy setting configures the synchronization of user settings for Microsoft Office 365 InfoPath 2013.

Microsoft Office 365 synchronizes certain settings by default without UE-V. If the synchronization capabilities of Microsoft Office 365 are disabled, then the user settings of Microsoft Office 365 InfoPath 2013 will synchronize between a user's work computers with UE-V by default. Use this policy setting to prevent the user settings of Microsoft Office 365 InfoPath 2013 from synchronization between computers with UE-V.

- If you enable this policy setting, Microsoft Office 365 InfoPath 2013 user settings continue to sync with UE-V.
- If you disable this policy setting, Microsoft Office 365 InfoPath 2013 user settings are excluded from synchronization with UE-V.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice365InfoPath2013 |
| Friendly Name | Microsoft Office 365 InfoPath 2013 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice365Lync2013

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Lync2013
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Lync2013
```

This policy setting configures the synchronization of user settings for Microsoft Office 365 Lync 2013.

Microsoft Office 365 synchronizes certain settings by default without UE-V. If the synchronization capabilities of Microsoft Office 365 are disabled, then the user settings of Microsoft Office 365 Lync 2013 will synchronize between a user's work computers with UE-V by default. Use this policy setting to prevent the user settings of Microsoft Office 365 Lync 2013 from synchronization between computers with UE-V.

- If you enable this policy setting, Microsoft Office 365 Lync 2013 user settings continue to sync with UE-V.
- If you disable this policy setting, Microsoft Office 365 Lync 2013 user settings are excluded from synchronization with UE-V.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice365Lync2013 |
| Friendly Name | Microsoft Office 365 Lync 2013 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice365Lync2016

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Lync2016
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Lync2016
```

This policy setting configures the synchronization of user settings for Microsoft Office 365 Lync 2016.

Microsoft Office 365 synchronizes certain settings by default without UE-V. If the synchronization capabilities of Microsoft Office 365 are disabled, then the user settings of Microsoft Office 365 Lync 2016 will synchronize between a user's work computers with UE-V by default. Use this policy setting to prevent the user settings of Microsoft Office 365 Lync 2016 from synchronization between computers with UE-V.

- If you enable this policy setting, Microsoft Office 365 Lync 2016 user settings continue to sync with UE-V.
- If you disable this policy setting, Microsoft Office 365 Lync 2016 user settings are excluded from synchronization with UE-V.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice365Lync2016 |
| Friendly Name | Microsoft Office 365 Lync 2016 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice365OneNote2013

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365OneNote2013
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365OneNote2013
```

This policy setting configures the synchronization of user settings for Microsoft Office 365 OneNote 2013.

Microsoft Office 365 synchronizes certain settings by default without UE-V. If the synchronization capabilities of Microsoft Office 365 are disabled, then the user settings of Microsoft Office 365 OneNote 2013 will synchronize between a user's work computers with UE-V by default. Use this policy setting to prevent the user settings of Microsoft Office 365 OneNote 2013 from synchronization between computers with UE-V.

- If you enable this policy setting, Microsoft Office 365 OneNote 2013 user settings continue to sync with UE-V.
- If you disable this policy setting, Microsoft Office 365 OneNote 2013 user settings are excluded from synchronization with UE-V.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice365OneNote2013 |
| Friendly Name | Microsoft Office 365 OneNote 2013 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice365OneNote2016

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365OneNote2016
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365OneNote2016
```

This policy setting configures the synchronization of user settings for Microsoft Office 365 OneNote 2016.

Microsoft Office 365 synchronizes certain settings by default without UE-V. If the synchronization capabilities of Microsoft Office 365 are disabled, then the user settings of Microsoft Office 365 OneNote 2016 will synchronize between a user's work computers with UE-V by default. Use this policy setting to prevent the user settings of Microsoft Office 365 OneNote 2016 from synchronization between computers with UE-V.

- If you enable this policy setting, Microsoft Office 365 OneNote 2016 user settings continue to sync with UE-V.
- If you disable this policy setting, Microsoft Office 365 OneNote 2016 user settings are excluded from synchronization with UE-V.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice365OneNote2016 |
| Friendly Name | Microsoft Office 365 OneNote 2016 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice365Outlook2013

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Outlook2013
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Outlook2013
```

This policy setting configures the synchronization of user settings for Microsoft Office 365 Outlook 2013.

Microsoft Office 365 synchronizes certain settings by default without UE-V. If the synchronization capabilities of Microsoft Office 365 are disabled, then the user settings of Microsoft Office 365 Outlook 2013 will synchronize between a user's work computers with UE-V by default. Use this policy setting to prevent the user settings of Microsoft Office 365 Outlook 2013 from synchronization between computers with UE-V.

- If you enable this policy setting, Microsoft Office 365 Outlook 2013 user settings continue to sync with UE-V.
- If you disable this policy setting, Microsoft Office 365 Outlook 2013 user settings are excluded from synchronization with UE-V.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice365Outlook2013 |
| Friendly Name | Microsoft Office 365 Outlook 2013 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice365Outlook2016

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Outlook2016
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Outlook2016
```

This policy setting configures the synchronization of user settings for Microsoft Office 365 Outlook 2016.

Microsoft Office 365 synchronizes certain settings by default without UE-V. If the synchronization capabilities of Microsoft Office 365 are disabled, then the user settings of Microsoft Office 365 Outlook 2016 will synchronize between a user's work computers with UE-V by default. Use this policy setting to prevent the user settings of Microsoft Office 365 Outlook 2016 from synchronization between computers with UE-V.

- If you enable this policy setting, Microsoft Office 365 Outlook 2016 user settings continue to sync with UE-V.
- If you disable this policy setting, Microsoft Office 365 Outlook 2016 user settings are excluded from synchronization with UE-V.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice365Outlook2016 |
| Friendly Name | Microsoft Office 365 Outlook 2016 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice365PowerPoint2013

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365PowerPoint2013
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365PowerPoint2013
```

This policy setting configures the synchronization of user settings for Microsoft Office 365 PowerPoint 2013.

Microsoft Office 365 synchronizes certain settings by default without UE-V. If the synchronization capabilities of Microsoft Office 365 are disabled, then the user settings of Microsoft Office 365 PowerPoint 2013 will synchronize between a user's work computers with UE-V by default. Use this policy setting to prevent the user settings of Microsoft Office 365 PowerPoint 2013 from synchronization between computers with UE-V.

- If you enable this policy setting, Microsoft Office 365 PowerPoint 2013 user settings continue to sync with UE-V.
- If you disable this policy setting, Microsoft Office 365 PowerPoint 2013 user settings are excluded from synchronization with UE-V.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice365PowerPoint2013 |
| Friendly Name | Microsoft Office 365 PowerPoint 2013 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice365PowerPoint2016

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365PowerPoint2016
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365PowerPoint2016
```

This policy setting configures the synchronization of user settings for Microsoft Office 365 PowerPoint 2016.

Microsoft Office 365 synchronizes certain settings by default without UE-V. If the synchronization capabilities of Microsoft Office 365 are disabled, then the user settings of Microsoft Office 365 PowerPoint 2016 will synchronize between a user's work computers with UE-V by default. Use this policy setting to prevent the user settings of Microsoft Office 365 PowerPoint 2016 from synchronization between computers with UE-V.

- If you enable this policy setting, Microsoft Office 365 PowerPoint 2016 user settings continue to sync with UE-V.
- If you disable this policy setting, Microsoft Office 365 PowerPoint 2016 user settings are excluded from synchronization with UE-V.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice365PowerPoint2016 |
| Friendly Name | Microsoft Office 365 PowerPoint 2016 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice365Project2013

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Project2013
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Project2013
```

This policy setting configures the synchronization of user settings for Microsoft Office 365 Project 2013.

Microsoft Office 365 synchronizes certain settings by default without UE-V. If the synchronization capabilities of Microsoft Office 365 are disabled, then the user settings of Microsoft Office 365 Project 2013 will synchronize between a user's work computers with UE-V by default. Use this policy setting to prevent the user settings of Microsoft Office 365 Project 2013 from synchronization between computers with UE-V.

- If you enable this policy setting, Microsoft Office 365 Project 2013 user settings continue to sync with UE-V.
- If you disable this policy setting, Microsoft Office 365 Project 2013 user settings are excluded from synchronization with UE-V.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice365Project2013 |
| Friendly Name | Microsoft Office 365 Project 2013 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice365Project2016

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Project2016
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Project2016
```

This policy setting configures the synchronization of user settings for Microsoft Office 365 Project 2016.

Microsoft Office 365 synchronizes certain settings by default without UE-V. If the synchronization capabilities of Microsoft Office 365 are disabled, then the user settings of Microsoft Office 365 Project 2016 will synchronize between a user's work computers with UE-V by default. Use this policy setting to prevent the user settings of Microsoft Office 365 Project 2016 from synchronization between computers with UE-V.

- If you enable this policy setting, Microsoft Office 365 Project 2016 user settings continue to sync with UE-V.
- If you disable this policy setting, Microsoft Office 365 Project 2016 user settings are excluded from synchronization with UE-V.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice365Project2016 |
| Friendly Name | Microsoft Office 365 Project 2016 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice365Publisher2013

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Publisher2013
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Publisher2013
```

This policy setting configures the synchronization of user settings for Microsoft Office 365 Publisher 2013.

Microsoft Office 365 synchronizes certain settings by default without UE-V. If the synchronization capabilities of Microsoft Office 365 are disabled, then the user settings of Microsoft Office 365 Publisher 2013 will synchronize between a user's work computers with UE-V by default. Use this policy setting to prevent the user settings of Microsoft Office 365 Publisher 2013 from synchronization between computers with UE-V.

- If you enable this policy setting, Microsoft Office 365 Publisher 2013 user settings continue to sync with UE-V.
- If you disable this policy setting, Microsoft Office 365 Publisher 2013 user settings are excluded from synchronization with UE-V.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice365Publisher2013 |
| Friendly Name | Microsoft Office 365 Publisher 2013 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice365Publisher2016

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Publisher2016
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Publisher2016
```

This policy setting configures the synchronization of user settings for Microsoft Office 365 Publisher 2016.

Microsoft Office 365 synchronizes certain settings by default without UE-V. If the synchronization capabilities of Microsoft Office 365 are disabled, then the user settings of Microsoft Office 365 Publisher 2016 will synchronize between a user's work computers with UE-V by default. Use this policy setting to prevent the user settings of Microsoft Office 365 Publisher 2016 from synchronization between computers with UE-V.

- If you enable this policy setting, Microsoft Office 365 Publisher 2016 user settings continue to sync with UE-V.
- If you disable this policy setting, Microsoft Office 365 Publisher 2016 user settings are excluded from synchronization with UE-V.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice365Publisher2016 |
| Friendly Name | Microsoft Office 365 Publisher 2016 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice365SharePointDesigner2013

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365SharePointDesigner2013
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365SharePointDesigner2013
```

This policy setting configures the synchronization of user settings for Microsoft Office 365 SharePoint Designer 2013.

Microsoft Office 365 synchronizes certain settings by default without UE-V. If the synchronization capabilities of Microsoft Office 365 are disabled, then the user settings of Microsoft Office 365 SharePoint Designer 2013 will synchronize between a user's work computers with UE-V by default. Use this policy setting to prevent the user settings of Microsoft Office 365 SharePoint Designer 2013 from synchronization between computers with UE-V.

- If you enable this policy setting, Microsoft Office 365 SharePoint Designer 2013 user settings continue to sync with UE-V.
- If you disable this policy setting, Microsoft Office 365 SharePoint Designer 2013 user settings are excluded from synchronization with UE-V.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice365SharePointDesigner2013 |
| Friendly Name | Microsoft Office 365 SharePoint Designer 2013 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice365Visio2013

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Visio2013
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Visio2013
```

This policy setting configures the synchronization of user settings for Microsoft Office 365 Visio 2013.

Microsoft Office 365 synchronizes certain settings by default without UE-V. If the synchronization capabilities of Microsoft Office 365 are disabled, then the user settings of Microsoft Office 365 Visio 2013 will synchronize between a user's work computers with UE-V by default. Use this policy setting to prevent the user settings of Microsoft Office 365 Visio 2013 from synchronization between computers with UE-V.

- If you enable this policy setting, Microsoft Office 365 Visio 2013 user settings continue to sync with UE-V.
- If you disable this policy setting, Microsoft Office 365 Visio 2013 user settings are excluded from synchronization with UE-V.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice365Visio2013 |
| Friendly Name | Microsoft Office 365 Visio 2013 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice365Visio2016

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Visio2016
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Visio2016
```

This policy setting configures the synchronization of user settings for Microsoft Office 365 Visio 2016.

Microsoft Office 365 synchronizes certain settings by default without UE-V. If the synchronization capabilities of Microsoft Office 365 are disabled, then the user settings of Microsoft Office 365 Visio 2016 will synchronize between a user's work computers with UE-V by default. Use this policy setting to prevent the user settings of Microsoft Office 365 Visio 2016 from synchronization between computers with UE-V.

- If you enable this policy setting, Microsoft Office 365 Visio 2016 user settings continue to sync with UE-V.
- If you disable this policy setting, Microsoft Office 365 Visio 2016 user settings are excluded from synchronization with UE-V.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice365Visio2016 |
| Friendly Name | Microsoft Office 365 Visio 2016 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice365Word2013

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Word2013
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Word2013
```

This policy setting configures the synchronization of user settings for Microsoft Office 365 Word 2013.

Microsoft Office 365 synchronizes certain settings by default without UE-V. If the synchronization capabilities of Microsoft Office 365 are disabled, then the user settings of Microsoft Office 365 Word 2013 will synchronize between a user's work computers with UE-V by default. Use this policy setting to prevent the user settings of Microsoft Office 365 Word 2013 from synchronization between computers with UE-V.

- If you enable this policy setting, Microsoft Office 365 Word 2013 user settings continue to sync with UE-V.
- If you disable this policy setting, Microsoft Office 365 Word 2013 user settings are excluded from synchronization with UE-V.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice365Word2013 |
| Friendly Name | Microsoft Office 365 Word 2013 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## MicrosoftOffice365Word2016

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Word2016
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/MicrosoftOffice365Word2016
```

This policy setting configures the synchronization of user settings for Microsoft Office 365 Word 2016.

Microsoft Office 365 synchronizes certain settings by default without UE-V. If the synchronization capabilities of Microsoft Office 365 are disabled, then the user settings of Microsoft Office 365 Word 2016 will synchronize between a user's work computers with UE-V by default. Use this policy setting to prevent the user settings of Microsoft Office 365 Word 2016 from synchronization between computers with UE-V.

- If you enable this policy setting, Microsoft Office 365 Word 2016 user settings continue to sync with UE-V.
- If you disable this policy setting, Microsoft Office 365 Word 2016 user settings are excluded from synchronization with UE-V.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | MicrosoftOffice365Word2016 |
| Friendly Name | Microsoft Office 365 Word 2016 |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| ADMX File Name | UserExperienceVirtualization.admx |

## Music

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/Music
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/Music
```

This policy setting configures the synchronization of user settings for the Music app.

By default, the user settings of Music sync between computers. Use the policy setting to prevent the user settings of Music from synchronizing between computers.

- If you enable this policy setting, Music user settings continue to sync.
- If you disable this policy setting, Music user settings are excluded from the synchronizing settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | Music |
| Friendly Name | Music |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Windows Apps |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Windows8AppList\Microsoft.ZuneMusic\_8wekyb3d8bbwe |
| Registry Value Name | SyncSettings |
| ADMX File Name | UserExperienceVirtualization.admx |

## News

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/News
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/News
```

This policy setting configures the synchronization of user settings for the News app.

By default, the user settings of News sync between computers. Use the policy setting to prevent the user settings of News from synchronizing between computers.

- If you enable this policy setting, News user settings continue to sync.
- If you disable this policy setting, News user settings are excluded from synchronization.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | News |
| Friendly Name | News |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Windows Apps |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Windows8AppList\Microsoft.BingNews\_8wekyb3d8bbwe |
| Registry Value Name | SyncSettings |
| ADMX File Name | UserExperienceVirtualization.admx |

## Notepad

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/Notepad
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/Notepad
```

This policy setting configures the synchronization of user settings of Notepad.

By default, the user settings of Notepad synchronize between computers. Use the policy setting to prevent the user settings of Notepad from synchronization between computers.

- If you enable this policy setting, the Notepad user settings continue to synchronize.
- If you disable this policy setting, Notepad user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | Notepad |
| Friendly Name | Notepad |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| Registry Value Name | MicrosoftNotepad6 |
| ADMX File Name | UserExperienceVirtualization.admx |

## Reader

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/Reader
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/Reader
```

This policy setting configures the synchronization of user settings for the Reader app.

By default, the user settings of Reader sync between computers. Use the policy setting to prevent the user settings of Reader from synchronizing between computers.

- If you enable this policy setting, Reader user settings continue to sync.
- If you disable this policy setting, Reader user settings are excluded from the synchronization.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | Reader |
| Friendly Name | Reader |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Windows Apps |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Windows8AppList\Microsoft.Reader\_8wekyb3d8bbwe |
| Registry Value Name | SyncSettings |
| ADMX File Name | UserExperienceVirtualization.admx |

## RepositoryTimeout

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/RepositoryTimeout
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/RepositoryTimeout
```

This policy setting configures the number of milliseconds that the computer waits when retrieving user settings from the settings storage location.

You can use this setting to override the default value of 2000 milliseconds.

- If you enable this policy setting, set the number of milliseconds that the system waits to retrieve settings.
- If you disable or don't configure this policy setting, the default value of 2000 milliseconds is used.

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
| Name | RepositoryTimeout |
| Friendly Name | Synchronization timeout |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration |
| ADMX File Name | UserExperienceVirtualization.admx |

## SettingsStoragePath

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/SettingsStoragePath
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/SettingsStoragePath
```

This policy setting configures where the settings package files that contain user settings are stored.

- If you enable this policy setting, the user settings are stored in the specified location.
- If you disable or don't configure this policy setting, the user settings are stored in the user's home directory if configured for your environment.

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
| Name | SettingsStoragePath |
| Friendly Name | Settings storage path |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration |
| ADMX File Name | UserExperienceVirtualization.admx |

## SettingsTemplateCatalogPath

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/SettingsTemplateCatalogPath
```

This policy setting configures where custom settings location templates are stored and if the catalog will be used to replace the default Microsoft templates installed with the UE-V Agent.

- If you enable this policy setting, the UE-V Agent checks the specified location once each day and updates its synchronization behavior based on the templates in this location. Settings location templates added or updated since the last check are registered by the UE-V Agent. The UE-V Agent deregisters templates that were removed from this location.

If you specify a UNC path and leave the option to replace the default Microsoft templates unchecked, the UE-V Agent will use the default Microsoft templates installed by the UE-V Agent and custom templates in the settings template catalog. If there are custom templates in the settings template catalog which use the same ID as the default Microsoft templates, they'll be ignored.

If you specify a UNC path and check the option to replace the default Microsoft templates, all of the default Microsoft templates installed by the UE-V Agent will be deleted from the computer and only the templates located in the settings template catalog will be used.

- If you disable this policy setting, the UE-V Agent won't use the custom settings location templates.
- If you disable this policy setting after it has been enabled, the UE-V Agent won't restore the default Microsoft templates.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | SettingsTemplateCatalogPath |
| Friendly Name | Settings template catalog path |
| Location | Computer Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration |
| ADMX File Name | UserExperienceVirtualization.admx |

## Sports

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/Sports
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/Sports
```

This policy setting configures the synchronization of user settings for the Sports app.

By default, the user settings of Sports sync between computers. Use the policy setting to prevent the user settings of Sports from synchronizing between computers.

- If you enable this policy setting, Sports user settings continue to sync.
- If you disable this policy setting, Sports user settings are excluded from synchronization.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | Sports |
| Friendly Name | Sports |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Windows Apps |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Windows8AppList\Microsoft.BingSports\_8wekyb3d8bbwe |
| Registry Value Name | SyncSettings |
| ADMX File Name | UserExperienceVirtualization.admx |

## SyncEnabled

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/SyncEnabled
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/SyncEnabled
```

This policy setting allows you to enable or disable User Experience Virtualization (UE-V). Only applies to Windows 10 or earlier.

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
| Name | SyncEnabled |
| Friendly Name | Use User Experience Virtualization (UE-V) |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration |
| Registry Value Name | SyncEnabled |
| ADMX File Name | UserExperienceVirtualization.admx |

## SyncOverMeteredNetwork

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/SyncOverMeteredNetwork
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/SyncOverMeteredNetwork
```

This policy setting defines whether the User Experience Virtualization (UE-V) Agent synchronizes settings over metered connections.

By default, the UE-V Agent doesn't synchronize settings over a metered connection.

With this setting enabled, the UE-V Agent synchronizes settings over a metered connection.

With this setting disabled, the UE-V Agent doesn't synchronize settings over a metered connection.

If you don't configure this policy setting, any defined values are deleted.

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
| Name | SyncOverMeteredNetwork |
| Friendly Name | Sync settings over metered connections |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration |
| Registry Value Name | SyncOverMeteredNetwork |
| ADMX File Name | UserExperienceVirtualization.admx |

## SyncOverMeteredNetworkWhenRoaming

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/SyncOverMeteredNetworkWhenRoaming
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/SyncOverMeteredNetworkWhenRoaming
```

This policy setting defines whether the User Experience Virtualization (UE-V) Agent synchronizes settings over metered connections outside of the home provider network, for example when connected via a roaming connection.

By default, the UE-V Agent doesn't synchronize settings over a metered connection that's roaming.

With this setting enabled, the UE-V Agent synchronizes settings over a metered connection that's roaming.

With this setting disabled, the UE-V Agent won't synchronize settings over a metered connection that's roaming.

If you don't configure this policy setting, any defined values are deleted.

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
| Name | SyncOverMeteredNetworkWhenRoaming |
| Friendly Name | Sync settings over metered connections even when roaming |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration |
| Registry Value Name | SyncOverMeteredNetworkWhenRoaming |
| ADMX File Name | UserExperienceVirtualization.admx |

## SyncProviderPingEnabled

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/SyncProviderPingEnabled
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/SyncProviderPingEnabled
```

This policy setting allows you to configure the User Experience Virtualization (UE-V) sync provider to ping the settings storage path before attempting to sync settings. If the ping is successful then the sync provider attempts to synchronize the settings packages. If the ping is unsuccessful then the sync provider doesn't attempt the synchronization.

- If you enable this policy setting, the sync provider pings the settings storage location before synchronizing settings packages.
- If you disable this policy setting, the sync provider doesn't ping the settings storage location before synchronizing settings packages.
- If you don't configure this policy, any defined values will be deleted.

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
| Name | SyncProviderPingEnabled |
| Friendly Name | Ping the settings storage location before sync |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration |
| Registry Value Name | SyncProviderPingEnabled |
| ADMX File Name | UserExperienceVirtualization.admx |

## SyncUnlistedWindows8Apps

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/SyncUnlistedWindows8Apps
```

This policy setting defines the default settings sync behavior of the User Experience Virtualization (UE-V) Agent for Windows apps that aren't explicitly listed in Windows App List.

By default, the UE-V Agent only synchronizes settings of those Windows apps included in the Windows App List.

With this setting enabled, the settings of all Windows apps not expressly disable in the Windows App List are synchronized.

With this setting disabled, only the settings of the Windows apps set to synchronize in the Windows App List are synchronized.

If you don't configure this policy setting, any defined values are deleted.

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
| Name | SyncUnlistedWindows8Apps |
| Friendly Name | Sync Unlisted Windows Apps |
| Location | Computer Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration |
| Registry Value Name | SyncUnlistedWindows8Apps |
| ADMX File Name | UserExperienceVirtualization.admx |

## Travel

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/Travel
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/Travel
```

This policy setting configures the synchronization of user settings for the Travel app.

By default, the user settings of Travel sync between computers. Use the policy setting to prevent the user settings of Travel from synchronizing between computers.

- If you enable this policy setting, Travel user settings continue to sync.
- If you disable this policy setting, Travel user settings are excluded from synchronization.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | Travel |
| Friendly Name | Travel |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Windows Apps |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Windows8AppList\Microsoft.BingTravel\_8wekyb3d8bbwe |
| Registry Value Name | SyncSettings |
| ADMX File Name | UserExperienceVirtualization.admx |

## TrayIconEnabled

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/TrayIconEnabled
```

This policy setting enables the User Experience Virtualization (UE-V) tray icon. By default, an icon appears in the system tray that displays notifications for UE-V. This icon also provides a link to the UE-V Agent application, Company Settings Center. Users can open the Company Settings Center by right-clicking the icon and selecting Open or by double-clicking the icon. When this group policy setting is enabled, the UE-V tray icon is visible, the UE-V notifications display, and the Company Settings Center is accessible from the tray icon.

With this setting disabled, the tray icon doesn't appear in the system tray, UE-V never displays notifications, and the user can't access Company Settings Center from the system tray. The Company Settings Center remains accessible through the Control Panel and the Start menu or Start screen.

If you don't configure this policy setting, any defined values are deleted.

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
| Name | TrayIconEnabled |
| Friendly Name | Tray Icon |
| Location | Computer Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration |
| Registry Value Name | TrayIconEnabled |
| ADMX File Name | UserExperienceVirtualization.admx |

## Video

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/Video
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/Video
```

This policy setting configures the synchronization of user settings for the Video app.

By default, the user settings of Video sync between computers. Use the policy setting to prevent the user settings of Video from synchronizing between computers.

- If you enable this policy setting, Video user settings continue to sync.
- If you disable this policy setting, Video user settings are excluded from synchronization.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | Video |
| Friendly Name | Video |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Windows Apps |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Windows8AppList\Microsoft.ZuneVideo\_8wekyb3d8bbwe |
| Registry Value Name | SyncSettings |
| ADMX File Name | UserExperienceVirtualization.admx |

## Weather

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/Weather
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/Weather
```

This policy setting configures the synchronization of user settings for the Weather app.

By default, the user settings of Weather sync between computers. Use the policy setting to prevent the user settings of Weather from synchronizing between computers.

- If you enable this policy setting, Weather user settings continue to sync.
- If you disable this policy setting, Weather user settings are excluded from synchronization.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | Weather |
| Friendly Name | Weather |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Windows Apps |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Windows8AppList\Microsoft.BingWeather\_8wekyb3d8bbwe |
| Registry Value Name | SyncSettings |
| ADMX File Name | UserExperienceVirtualization.admx |

## Wordpad

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/Wordpad
```

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_UserExperienceVirtualization/Wordpad
```

This policy setting configures the synchronization of user settings of WordPad.

By default, the user settings of WordPad synchronize between computers. Use the policy setting to prevent the user settings of WordPad from synchronization between computers.

- If you enable this policy setting, the WordPad user settings continue to synchronize.
- If you disable this policy setting, WordPad user settings are excluded from the synchronization settings.
- If you don't configure this policy setting, any defined values will be deleted.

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
| Name | Wordpad |
| Friendly Name | WordPad |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Microsoft User Experience Virtualization &gt; Applications |
| Registry Key Name | Software\Policies\Microsoft\UEV\Agent\Configuration\Applications |
| Registry Value Name | MicrosoftWordpad6 |
| ADMX File Name | UserExperienceVirtualization.admx |
