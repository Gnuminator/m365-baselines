---
source: https://learn.microsoft.com/windows/client-management/config-lock
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Ai1RF/zvUgJPRI/QLYYdewcvmq8="
last_modified: Sat, 05 Dec 2026 08:57:47 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/config-lock
sha256: 05be253500b450a2c82f9f8a030fdb312c0076d19d6fab687d60564f0f7b0e26
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Secured-core configuration lock

In an enterprise organization, IT administrators enforce policies on their corporate devices to keep the devices in a compliant state and protect the OS by preventing users from changing configurations and creating config drift. Config drift occurs when users with local admin rights change settings and put the device out of sync with security policies. Devices in a noncompliant state can be vulnerable until the next sync and configuration reset with the MDM. Windows 11 with config lock enables IT administrators to prevent config drift and keep the OS configuration in the desired state. With config lock, the OS monitors the registry keys that configure each feature and when it detects a drift, reverts to the IT-desired state in seconds.

Secured-core configuration lock (config lock) is a new [secured-core PC (SCPC)](/en-us/windows-hardware/design/device-experiences/oem-highly-secure) feature that prevents configuration drift from secured-core PC features caused by unintentional misconfiguration. In short, it ensures a device intended to be a secured-core PC remains a secured-core PC.

To summarize, config lock:

- Enables IT to "lock" secured-core PC features when managed through MDM
- Detects drift remediates within seconds
- Doesn't prevent malicious attacks

## Windows edition and licensing requirements

The following table lists the Windows editions that support Secured-core configuration lock:

| Windows Pro | Windows Enterprise | Windows Pro Education/SE | Windows Education |
| --- | --- | --- | --- |
| Yes | Yes | Yes | Yes |

Secured-core configuration lock license entitlements are granted by the following licenses:

| Windows Pro/Pro Education/SE | Windows Enterprise E3 | Windows Enterprise E5 | Windows Education A3 | Windows Education A5 |
| --- | --- | --- | --- | --- |
| Yes | Yes | Yes | Yes | Yes |

For more information about Windows licensing, see [Windows licensing overview](/en-us/windows/whats-new/windows-licensing).

## Configuration Flow

After a [secured-core PCs](/en-us/windows-hardware/design/device-experiences/oem-highly-secure) reaches the desktop, config lock will prevent configuration drift by detecting if the device is a secured-core PC or not. When the device isn't a secured-core PC, the lock doesn't apply. If the device is a secured-core PC, config lock locks the policies listed under List of locked policies.

## Enabling config lock using Microsoft Intune

Config lock isn't enabled by default, or turned on by the OS during boot. Rather, you need to turn it on.

The steps to turn on config lock using Microsoft Intune are as follows:

1. Ensure that the device to turn on config lock is enrolled in Microsoft Intune.
2. In the [Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Devices** &gt; **Configuration Profiles** &gt; **Create a profile**.
3. Select the following and press **Create**:

    - **Platform**: `Windows 10 and later`
    - **Profile type**: `Templates`
    - **Template name**: Custom

    ![In Configuration profiles, the Create a profile page is showing, with the Platform set to Windows 10 and later, and a Profile Type of Templates.](images/configlock-mem-createprofile.png)
4. Name your profile.
5. When you reach the Configuration Settings step, select "Add" and add the following information:

    - **OMA-URI**: `./Vendor/MSFT/DMClient/Provider/MS%20DM%20Server/ConfigLock/Lock`
    - **Data type**: `Integer`
    - **Value**: `1`

    To turn off config lock, change the value to 0.

    ![In the Configuration settings step, the Edit Row page is shown with a Name of config lock, a Description of Turn-on config lock and the OMA-URI set, along with a Data type of Integer set to a Value of 1.](images/configlock-mem-editrow.png)
6. Select the devices to turn on config lock. If you're using a test tenant, you can select "+ Add all devices".
7. You don't need to set any applicability rules for test purposes.
8. Review the Configuration and select "Create" if everything is correct.
9. After the device syncs with the Microsoft Intune server, you can confirm if the config lock was successfully enabled.

    ![The Profile assignment status dashboard when viewing the config lock device configuration profile, showing one device has succeeded in having this profile applied.](images/configlock-mem-dev.png)

    ![The Device Status for the config lock Device Configuration Profile, showing one device with a Deployment Status as Succeeded and two with Pending.](images/configlock-mem-devstatus.png)

## Configuring secured-core PC features

Config lock is designed to ensure that a secured-core PC isn't unintentionally misconfigured. You keep the ability to enable or disable SCPC features, for example, firmware protection. You can make these changes with group policies or MDM services like Microsoft Intune.

![The Defender Firmware protection setting, with a description of System Guard protects your device from compromised firmware. The setting is set to Off.](images/configlock-mem-firmwareprotect.png)

## FAQ

- Can I disable config lock? Yes. You can use MDM to turn off config lock completely or put it in temporary unlock mode for helpdesk activities.

## List of locked policies

| **CSPs** |
| --- |
| [BitLocker](mdm/bitlocker-csp) |
| [PassportForWork](mdm/passportforwork-csp) |
| [WindowsDefenderApplicationGuard](mdm/windowsdefenderapplicationguard-csp) |
| [ApplicationControl](mdm/applicationcontrol-csp) |

| **MDM policies** | **Supported by Group Policy** |
| --- | --- |
| [DataProtection/AllowDirectMemoryAccess](mdm/policy-csp-dataprotection) | No |
| [DataProtection/LegacySelectiveWipeID](mdm/policy-csp-dataprotection) | No |
| [DeviceGuard/ConfigureSystemGuardLaunch](mdm/policy-csp-deviceguard) | Yes |
| [DeviceGuard/EnableVirtualizationBasedSecurity](mdm/policy-csp-deviceguard) | Yes |
| [DeviceGuard/LsaCfgFlags](mdm/policy-csp-deviceguard) | Yes |
| [DeviceGuard/RequirePlatformSecurityFeatures](mdm/policy-csp-deviceguard) | Yes |
| [DeviceInstallation/AllowInstallationOfMatchingDeviceIDs](mdm/policy-csp-deviceinstallation) | Yes |
| [DeviceInstallation/AllowInstallationOfMatchingDeviceInstanceIDs](mdm/policy-csp-deviceinstallation) | Yes |
| [DeviceInstallation/AllowInstallationOfMatchingDeviceSetupClasses](mdm/policy-csp-deviceinstallation) | Yes |
| [DeviceInstallation/PreventDeviceMetadataFromNetwork](mdm/policy-csp-deviceinstallation) | Yes |
| [DeviceInstallation/PreventInstallationOfDevicesNotDescribedByOtherPolicySettings](mdm/policy-csp-deviceinstallation) | Yes |
| [DeviceInstallation/PreventInstallationOfMatchingDeviceIDs](mdm/policy-csp-deviceinstallation) | Yes |
| [DeviceInstallation/PreventInstallationOfMatchingDeviceInstanceIDs](mdm/policy-csp-deviceinstallation) | Yes |
| [DeviceInstallation/PreventInstallationOfMatchingDeviceSetupClasses](mdm/policy-csp-deviceinstallation) | Yes |
| [DmaGuard/DeviceEnumerationPolicy](mdm/policy-csp-dmaguard) | Yes |
| [WindowsDefenderSecurityCenter/CompanyName](mdm/policy-csp-windowsdefendersecuritycenter) | Yes |
| [WindowsDefenderSecurityCenter/DisableAccountProtectionUI](mdm/policy-csp-windowsdefendersecuritycenter) | Yes |
| [WindowsDefenderSecurityCenter/DisableAppBrowserUI](mdm/policy-csp-windowsdefendersecuritycenter) | Yes |
| [WindowsDefenderSecurityCenter/DisableClearTpmButton](mdm/policy-csp-windowsdefendersecuritycenter) | Yes |
| [WindowsDefenderSecurityCenter/DisableDeviceSecurityUI](mdm/policy-csp-windowsdefendersecuritycenter) | Yes |
| [WindowsDefenderSecurityCenter/DisableEnhancedNotifications](mdm/policy-csp-windowsdefendersecuritycenter) | Yes |
| [WindowsDefenderSecurityCenter/DisableFamilyUI](mdm/policy-csp-windowsdefendersecuritycenter) | Yes |
| [WindowsDefenderSecurityCenter/DisableHealthUI](mdm/policy-csp-windowsdefendersecuritycenter) | Yes |
| [WindowsDefenderSecurityCenter/DisableNetworkUI](mdm/policy-csp-windowsdefendersecuritycenter) | Yes |
| [WindowsDefenderSecurityCenter/DisableNotifications](mdm/policy-csp-windowsdefendersecuritycenter) | Yes |
| [WindowsDefenderSecurityCenter/DisableTpmFirmwareUpdateWarning](mdm/policy-csp-windowsdefendersecuritycenter) | Yes |
| [WindowsDefenderSecurityCenter/DisableVirusUI](mdm/policy-csp-windowsdefendersecuritycenter) | Yes |
| [WindowsDefenderSecurityCenter/DisallowExploitProtectionOverride](mdm/policy-csp-windowsdefendersecuritycenter) | Yes |
| [WindowsDefenderSecurityCenter/Email](mdm/policy-csp-windowsdefendersecuritycenter) | Yes |
| [WindowsDefenderSecurityCenter/EnableCustomizedToasts](mdm/policy-csp-windowsdefendersecuritycenter) | Yes |
| [WindowsDefenderSecurityCenter/EnableInAppCustomization](mdm/policy-csp-windowsdefendersecuritycenter) | Yes |
| [WindowsDefenderSecurityCenter/HideRansomwareDataRecovery](mdm/policy-csp-windowsdefendersecuritycenter) | Yes |
| [WindowsDefenderSecurityCenter/HideSecureBoot](mdm/policy-csp-windowsdefendersecuritycenter) | Yes |
| [WindowsDefenderSecurityCenter/HideTPMTroubleshooting](mdm/policy-csp-windowsdefendersecuritycenter) | Yes |
| [WindowsDefenderSecurityCenter/HideWindowsSecurityNotificationAreaControl](mdm/policy-csp-windowsdefendersecuritycenter) | Yes |
| [WindowsDefenderSecurityCenter/Phone](mdm/policy-csp-windowsdefendersecuritycenter) | Yes |
| [WindowsDefenderSecurityCenter/URL](mdm/policy-csp-windowsdefendersecuritycenter) | Yes |
| [SmartScreen/EnableAppInstallControl](mdm/policy-csp-smartscreen) | Yes |
| [SmartScreen/EnableSmartScreenInShell](mdm/policy-csp-smartscreen) | Yes |
| [SmartScreen/PreventOverrideForFilesInShell](mdm/policy-csp-smartscreen) | Yes |
