---
source: https://learn.microsoft.com/intune/device-configuration/endpoint-security/ref-windows-security-settings-tenant-attach
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "hQYW/0BsyoBhOOeOvK61RUbYXqs="
last_modified: Fri, 04 Dec 2026 08:29:01 GMT
learn_updated_at: 2026-07-01T22:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-configuration/endpoint-security/ref-windows-security-settings-tenant-attach
sha256: 8767c5072e4732c4159d0df7188342b10fe720576ffdf2b24ceead4a6976d456
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Windows Antivirus policy settings from Windows security settings for tenant attached devices in Microsoft Intune - Microsoft Intune

Important

On October 14, 2025, [Windows 10 reached end of support](/en-us/lifecycle/announcements/windows-10-end-of-support) and won't receive quality and feature updates. Windows 10 is an **allowed** version in Intune. Devices running this version can still enroll in Intune and use eligible features, but functionality won't be guaranteed and can vary.

View the Windows Security experience settings you can manage with the **Windows Security experience (preview)** profile from Intune.

The profile is available when you configure [Intune Endpoint security Antivirus policy](antivirus). This profile supports devices you manage with Configuration Manager after configuring the [tenant attach](../../fundamentals/tenant-attach) scenario for Intune.

## Windows Security

- **Enable tamper protection to prevent Microsoft Defender being disabled**[Prevent changes to security settings with Tamper Protection](https://go.microsoft.com/fwlink/?linkid=2066083)

    - **Not configured**
    - **Enabled**
    - **Disabled**
- **Hide the Account protection area in the Windows Security app** CSP: [DisableAccountProtectionUI](/en-us/windows/client-management/mdm/policy-csp-windowsdefendersecuritycenter#windowsdefendersecuritycenter-disableaccountprotectionui)

    - **Not configured** (*default*)
    - **(Disable)** The users can see the display of the Account protection area in Windows Defender Security Center.
    - **(Enable)** The users can see the display of the Account protection area in Windows Defender Security Center.
- **Hide the App and browser control area in the Windows Security app** CSP: [DisableAppBrowserUI](/en-us/windows/client-management/mdm/policy-csp-windowsdefendersecuritycenter#windowsdefendersecuritycenter-disableappbrowserui)

    - **Not configured** (*default*)
    - **(Disable)** The users can see the display of the app and browser protection area in Windows Defender Security Center.
    - **(Enable)** The users cannot see the display of the app and browser protection area in Windows Defender Security Center.
- **Disable the Clear TPM option in the Windows Security app** CSP: [DisableClearTpmButton](/en-us/windows/client-management/mdm/policy-csp-windowsdefendersecuritycenter)

    - **Not configured** (*default*)
    - **(Disable)** The security processor troubleshooting page shows a button that initiates the process to clear the security processor (TPM).
    - **(Enable)** The security processor troubleshooting page will not show a button that initiates the process to clear the security processor (TPM).
- **Hide the Family options area in the Windows Security app** CSP: [DisableFamilyUI](/en-us/windows/client-management/mdm/policy-csp-windowsdefendersecuritycenter#windowsdefendersecuritycenter-disablefamilyui)

    - **Not configured** (*default*)
    - **(Disable)** The users can see the display of the family options area in Windows Defender Security Center.
    - **(Enable)** The users cannot see the display of the family options area in Windows Defender Security Center.
- **Hide the Device security area in the Windows Security app** CSP: [DisableDeviceSecurityUI](/en-us/windows/client-management/mdm/policy-csp-windowsdefendersecuritycenter#windowsdefendersecuritycenter-disabledevicesecurityui)

    - **Not configured** (*default*)
    - **(Disable)** The users can see the display of the Device security area in Windows Defender Security Center.
    - **(Enable)** The users cannot see the display of the Device security area in Windows Defender Security Center.
- **Hide the Device performance and health area in the Windows Security app** CSP: [DisableHealthUI](/en-us/windows/client-management/mdm/policy-csp-windowsdefendersecuritycenter#windowsdefendersecuritycenter-disablehealthui)

    - **Not configured** (*default*)
    - **(Disable)** The users can see the display of the device performance and health area in Windows Defender Security Center.
    - **(Enable)** The users cannot see the display of the device performance and health area in Windows Defender Security Center.
- **Hide the Firewall and network protection area in the Windows Security app** CSP: [DisableNetworkUI](/en-us/windows/client-management/mdm/policy-csp-windowsdefendersecuritycenter#windowsdefendersecuritycenter-disablenetworkui)

    - **Not configured** (*default*)
    - **(Disable)** The users can see the display of the firewall and network protection area in Windows Defender Security Center.
    - **(Enable)** The users cannot see the display of the firewall and network protection area in Windows Defender Security Center.
- **Hide the Windows Security icon from the notification area** CSP: [HideWindowsSecurityNotificationAreaControl](/en-us/windows/client-management/mdm/policy-csp-windowsdefendersecuritycenter)

    - **Not configured** (*default*)
    - **Enabled**
- **Hide the Ransomware data recovery option in the Windows Security app** CSP: [HideRansomwareDataRecovery](/en-us/windows/client-management/mdm/policy-csp-windowsdefendersecuritycenter#windowsdefendersecuritycenter-hideransomwaredatarecovery)

    - **Not configured** (*default*)
    - **(Disable)** The Ransomware data recovery area will be visible.
    - **(Enable)** The Ransomware data recovery area is hidden.
- **Hide the Virus and threat protection area in the Windows Security app** CSP: [DisableVirusUI](/en-us/windows/client-management/mdm/policy-csp-windowsdefendersecuritycenter#windowsdefendersecuritycenter-disablevirusui)

    - **Not configured** (*default*)
    - **(Disable)** The users can see the display of the virus and threat protection area in Windows Defender Security Center.
    - **(Enable)** The users cannot see the display of the virus and threat protection area in Windows Defender Security Center.
- **Prompt users to update TPM firmware if vulnerability is discovered** CSP: [DisableTpmFirmwareUpdateWarning](/en-us/windows/client-management/mdm/policy-csp-windowsdefendersecuritycenter)

    - **Not configured** (*default*)
    - **(Disabled or Not configured)** A warning will be displayed if the firmware of the security processor (TPM) should be updated for TPMs that have a vulnerability.
    - **(Enabled)** No warning will be displayed if the firmware of the security processor (TPM) should be updated.
- **Organization's support email address** CSP: [EnableCustomizedToasts](/en-us/windows/client-management/mdm/policy-csp-windowsdefendersecuritycenter#windowsdefendersecuritycenter-enablecustomizedtoasts)
- **Organization's support phone number** CSP: [EnableCustomizedToasts](/en-us/windows/client-management/mdm/policy-csp-windowsdefendersecuritycenter#windowsdefendersecuritycenter-enablecustomizedtoasts)
- **Organization's support web address** CSP: [EnableCustomizedToasts](/en-us/windows/client-management/mdm/policy-csp-windowsdefendersecuritycenter#windowsdefendersecuritycenter-enablecustomizedtoasts)
- **Organization's support contact name** CSP: [EnableCustomizedToasts](/en-us/windows/client-management/mdm/policy-csp-windowsdefendersecuritycenter#windowsdefendersecuritycenter-enablecustomizedtoasts)
- **Disable Notifications** CSP: [DisableNotifications](/en-us/windows/client-management/mdm/policy-csp-windowsdefendersecuritycenter#windowsdefendersecuritycenter-disablenotifications)

    - **Not configured** (*default*)
    - **(Disable)** The users can see the display of Windows Defender Security Center notifications.
    - **(Enable)** The users cannot see the display of Windows Defender Security Center notifications.
- **Disable Enhanced Notifications** CSP: [DisableEnhancedNotifications](/en-us/windows/client-management/mdm/policy-csp-windowsdefendersecuritycenter#windowsdefendersecuritycenter-disableenhancednotifications)

    - **Not configured** (*default*)
    - **(Disable)** Windows Defender Security Center will display critical and non-critical notifications to users.
    - **(Enable)** Windows Defender Security Center only displays notifications that are considered critical on clients.
