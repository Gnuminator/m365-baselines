---
source: https://learn.microsoft.com/windows/configuration/custom-logon
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "S7zxMGaZrZwpWXR/pSo5GXbWLQM="
last_modified: Fri, 04 Dec 2026 13:26:25 GMT
learn_updated_at: 2026-11-25T18:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/custom-logon/
sha256: fe99488d4532fae53e26ccdc9d41ed3a02bf44c09705688785d14e10d461f9ae
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Custom Logon

You can use the Custom Logon feature to suppress Windows UI elements that relate to the Welcome screen and shutdown screen. For example, you can suppress all elements of the Welcome screen UI and provide a custom logon UI. You can also suppress the Blocked Shutdown Resolver (BSDR) screen and automatically end applications while the OS waits for applications to close before a shutdown.

Custom Logon settings don't modify the credential behavior of **Winlogon**, so you can use any credential provider that is compatible with Windows 10 to provide a custom sign-in experience for your device. For more information about creating a custom logon experience, see [Winlogon and Credential Providers](/en-us/windows/win32/secauthn/winlogon-and-credential-providers).

## Requirements

Custom Logon can be enabled on:

- Windows 10 Enterprise
- Windows 10 IoT Enterprise
- Windows 10 Education
- Windows 11 Enterprise
- Windows 11 IoT Enterprise
- Windows 11 Education

## Terminology

**Turn on, enable:** To make the feature available and optionally apply settings to the device. Generally *turn on* is used in the user interface or control panel, whereas *enable* is used for command line.

**Configure:** To customize the setting or subsettings.

**Embedded Logon:** This feature is called Embedded Logon in Windows 10, version 1511.

**Custom Logon:** This feature is called Custom Logon in Windows 10, version 1607 and later.

## Turn on Custom Logon

Custom Logon is an optional component and isn't turned on by default in Windows 10. It must be turned on prior to configuring. You can turn on and configure Custom Logon in a customized Windows 10 image (.wim) if Microsoft Windows hasn't been installed. If Windows has already been installed and you're applying a provisioning package to configure Custom Logon, you must first turn on Custom Logon in order for a provisioning package to be successfully applied.

The Custom Logon feature is available in the Control Panel. You can set Custom Logon by following these steps:

### Turn on Custom Logon in Control Panel

1. In the Windows search bar, type **Turn Windows features on or off** and either press **Enter** or tap or select **Turn Windows features on or off** to open the **Windows Features** window.
2. In the **Windows Features** window, expand the **Device Lockdown** node, and select (to turn on) or clear (to turn off) the checkbox for **Custom Logon**.
3. Select **OK**. The **Windows Features** window indicates that Windows is searching for required files and displays a progress bar. Once found, the window indicates that Windows is applying the changes. When completed, the window indicates the requested changes are completed.

### Turn on Custom Logon using DISM

1. Open a command prompt with administrator rights.
2. Enable the feature using the following command.

    ```cmd
    dism /online /enable-feature /featureName:Client-EmbeddedLogon
    ```

## Configure Custom Logon

### Configure Custom Logon settings using Unattend

You can configure the Unattend settings in the [Microsoft-Windows-Embedded-EmbeddedLogon](/en-us/windows-hardware/customize/desktop/unattend/microsoft-windows-embedded-embeddedlogon) component to add custom logon features to your image during the design or imaging phase. You can manually create an Unattend answer file or use Windows System Image Manager (Windows SIM) to add the appropriate settings to your answer file. For more information about the custom logon settings and XML examples, see the settings in Microsoft-Windows-Embedded-EmbeddedLogon.

The following example shows how to disable all Welcome screen UI elements and the **Switch user** button.

```xml
<settings pass="specialize">
    <component name="Microsoft-Windows-Embedded-EmbeddedLogon" processorArchitecture="x86" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
      <BrandingNeutral>17</BrandingNeutral>
      <AnimationDisabled>1</AnimationDisabled>
      <NoLockScreen>1</NoLockScreen>
      <UIVerbosityLevel>1</UIVerbosityLevel>
      <HideAutoLogonUI>1</HideAutoLogonUI>
    </component>
</settings>
```

### Remove buttons from Logon screen

To remove buttons from the Welcome screen, set the appropriate value for **BrandingNeutral** in the following registry key:

```text
HKLM\Software\Microsoft\Windows Embedded\EmbeddedLogon
```

1. Make sure you have enabled Custom Logon following the instructions in Turn on Custom Logon.
2. In the Windows search bar, type "Registry Editor" to open the **Registry Editor** window.
3. Use the file navigation in the left pane to access **HKLM\Software\Microsoft\Windows Embedded\EmbeddedLogon**.
4. In the right pane, right click on **BrandingNeutral** and select **Modify**.
5. Select the correct **Base** and enter the value for your desired customizations according to the following table, and click **OK** to apply the changes.

Note

Changing the **Base** of **BrandingNeutral** will automatically convert the value field to the selected base. To ensure you are getting the correct value, select the base before entering the value.

The following table shows the possible values. To disable multiple Logon screen UI elements together, you can select the **Decimal** base when modifying the **BrandingNeutral** value, and combine actions by adding the decimal values of the desired actions and inputting the sum as the value of **BrandingNeutral**. For example, to disable the Power button and the Language button, select the decimal option for the base, then add the decimal values of each, in this case 2 and 4 respectively, and input the total (6) as the value for **BrandingNeutral**.

| Action | Description | Registry value (Hexadecimal) | Registry value (Decimal) |
| --- | --- | --- | --- |
| Disable all Logon screen UI elements | Disables the Power, Language, and Ease of Access buttons on the Logon and Ctrl+Alt+Del screens. | `0x1` | 1 |
| Disable the Power button | Disables the Power button on the Logon and Ctrl+Alt+Del screens. | `0x2` | 2 |
| Disable the Language button | Disables the Language button on the Logon and Ctrl+Alt+Del screens. | `0x4` | 4 |
| Disable the Ease of Access button | Disables the Ease of Access button on the Logon and Ctrl+Alt+Del screens. | `0x8` | 8 |
| Disable the Switch user button | Disables the Switch User button from the Ctrl+Alt+Del screen, preventing a user from switching accounts. | `0x10` | 16 |
| Disable the Blocked Shutdown Resolver (BSDR) screen | Disables the Blocked Shutdown Resolver (BSDR) screen so that restarting or shutting down the system causes the OS to immediately force close any open applications that are blocking system shut down. No UI is displayed, and users aren't given a chance to cancel the shutdown process. | `0x20` | 32 |

In the following image of the `[ctrl + alt + del]` screen, you can see the Switch user button highlighted by a light green outline, the Language button highlighted by an orange outline, the Ease of Access button highlighted by a red outline, and the power button highlighted by a yellow outline. If you disable these buttons, they're hidden from the UI.

![custom logon screen](images/customlogoncad.jpg)

You can remove the Wireless UI option from the Welcome screen by using Group Policy.

### Remove Wireless UI from Logon screen

You use the following steps to remove Wireless UI from the Welcome screen

1. From a command prompt, run gpedit.msc to open the Local Group Policy Editor.
2. In the Local Group Policy Editor, under **Computer Configuration**, expand **Administrative Templates**, expand **System**, and then tap or click **Logon**.
3. Double-tap or click **Do not display network selection UI**.

## Configure the NFC tap location indicator on the lock screen

On devices that support NFC sign-in with a front-of-display or display-edge NFC antenna, Windows can show an NFC tap location indicator on the lock screen. The indicator helps users identify where to tap their NFC security key, card, or badge when they select security key sign-in.

The indicator is shown by default on the Windows lock screen whenever all the following conditions are true:

- The Windows security key (FIDO) sign-in option is selected.
- Sign-in is pending NFC tap from the user.
- The OEM has provided a valid NFC antenna location configuration.

To learn more about how OEMs configure the indicator location, see [Configure NFC tap location indicator](/en-us/windows-hardware/customize/desktop/nfc-tap-location-indicator).

The indicator provides only tap guidance. It doesn’t affect or alter the security key sign-in flow. Devices can still use a personalized lock screen background with the indicator. For the best visual experience, enable transparency and animation effects on the device.

You can disable the indicator by using the **CredentialProviders/EnableNFCTapLocationIndicator** policy. Disabling the indicator hides the visual tap location guidance only; NFC sign-in is unaffected.

**Windows edition requirements** The following table summarizes the Windows editions and licensing requirements for configuring the NFC tap location indicator:

| Windows edition | Intune/CSP | GPO |
| --- | --- | --- |
| Pro / Pro Education | ✅ | ✖ |
| Enterprise / Education | ✅ | ✅ |
| IOT Enterprise | ✅ | ✅ |

The following instructions provide details about how to configure your devices.

# [Intune/CSP](#tab/intune-csp)
To configure devices with Microsoft Intune, create a custom policy with the [Policy CSP - CredentialProviders](/en-us/windows/client-management/mdm/policy-csp-credentialproviders#enablenfctaplocationindicator).

| Category | Setting name | Value |
| --- | --- | --- |
| CredentialProviders | EnableNFCTapLocationIndicator | Use `0` to hide the NFC tap location indicator.  Use `1` or leave the policy not configured to show the indicator when applicable. |

Assign the policy to a group that contains as members the devices that you want to configure.

Setting:

- **OMA-URI:** ./Device/Vendor/MSFT/Policy/Config/CredentialProviders/EnableNFCTapLocationIndicator
- **Data type**: integer
- **Value:** Use `0` to hide the NFC tap location indicator. Use `1` or leave the policy not configured to show the indicator when applicable.

# [GPO](#tab/GPO)
To configure a device with group policy, use the [Local Group Policy Editor](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc731745%28v=ws.10%29). To configure multiple devices joined to Active Directory, [create or edit](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc754740%28v=ws.11%29) a group policy object (GPO) and use the following settings:

| Group policy path | Group policy setting | Value |
| --- | --- | --- |
| Computer Configuration\Administrative Templates\System\Logon | EnableNFCTapLocationIndicator | Use `0` to hide the NFC tap location indicator.  Use `1` or leave the policy not configured to show the indicator when applicable. |

Group policies can be [linked](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc732979%28v=ws.10%29) to domains or organizational units. [Filter them by using security groups](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc752992%28v=ws.10%29) or by [using WMI filters](/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/jj717288%28v=ws.11%29).

---

## Additional Customizations

The following table shows additional customizations that can be made using registry keys.

| Action | Path | Registry Key and Value |
| --- | --- | --- |
| Hide Autologon UI | HKEY\_LOCAL\_MACHINE\Software\Microsoft\Windows Embedded\EmbeddedLogon | `HideAutoLogonUI = 1` |
| Hide First Logon Animation | HKEY\_LOCAL\_MACHINE\Software\Microsoft\Windows Embedded\EmbeddedLogon | `HideFirstLogonAnimation = 1` |
| Disable Authentication Animation | HKEY\_LOCAL\_MACHINE\Software\Microsoft\Windows\CurrentVersion\Authentication\LogonUI | `AnimationDisabled = 1` |
| Disable Lock Screen | HKEY\_LOCAL\_MACHINE\SOFTWARE\Policies\Microsoft\Windows\Personalization | `NoLockScreen = 1` |
