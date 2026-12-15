---
source: https://learn.microsoft.com/windows/security/identity-protection/passkeys
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "1OwnUQMbJBIqc1u0s6Kn5g44Pjg="
last_modified: Fri, 04 Dec 2026 02:39:34 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/identity-protection/passkeys/
sha256: 069d0db10c38faeafe8e5e145c64868475c3d5b05073ca3736cdb01bd143e19f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Passkeys

## Passkeys at a glance

Windows 11 makes it much harder for hackers who exploit stolen passwords via phishing attacks by empowering users to replace passwords with passkeys. Passkeys are the cross-platform future of secure sign-in. Microsoft and other technology leaders support passkeys across their platforms and services.

A passkey is a unique, unguessable cryptographic secret that is securely stored on the device. Instead of using a username and password to sign in to a website or application, Windows 11 users can create and use a passkey with Windows Hello, a plugin passkey provider, an external FIDO2 security key, or their mobile device. Passkeys on Windows work in any browsers or apps that support them for sign in.

Passkeys created and saved with Windows Hello are protected by Windows Hello or Windows Hello for Business. Users can sign in to the site or app by using their face, fingerprint, or device PIN. Users can manage their passkeys from **Settings** &gt; **Accounts** &gt; **Passkeys**.

### Learn more

- [Support for passkeys in Windows](/en-us/windows/security/identity-protection/passkeys)
- [Enable passkeys (FIDO2) for your organization](/en-us/entra/identity/authentication/how-to-enable-passkey-fido2)
- [Plugin passkey manager support](/en-us/windows/apps/develop/security/third-party)

## Passkeys in depth

Passkeys provide a more secure and convenient method to logging into websites and applications compared to passwords. Unlike passwords, which users must remember and type, passkeys are stored as secrets on a device and can use a device's unlock mechanism (such as biometrics or a PIN). Passkeys can be used without the need for other sign-in challenges, making the authentication process faster, secure, and more convenient.

You can use passkeys with any applications or websites that support them, to create and sign in with Windows Hello. Once a passkey is created and stored with Windows Hello, you can use your device's biometrics or PIN to sign in. Alternatively, you can use a companion device (phone or tablet) to sign in.

Note

Starting in Windows 11, version 22H2 with [KB5030310](https://support.microsoft.com/kb/5030310), Windows provides a native experience for passkey management. However, passkeys can be used in all supported versions of Windows clients.

This article describes how to create and use passkeys on Windows devices.

## Plugin passkey managers

![](../../images/feature-overviews/new-button-title.svg) The new plugin model for passkey providers enables users to manage their passkeys with plugin passkey managers. This model ensures a seamless platform experience, regardless of whether passkeys are managed directly by Windows or by a third-party authenticator. When a plugin passkey provider is used, the passkeys are securely protected and managed by the plugin provider.

[![Screenshot of the save passkey dialog box showing third-party providers.](../../images/feature-overviews/passkey-save-plugin-authenticator.png)](../../images/feature-overviews/passkey-save-plugin-authenticator.png#lightbox)

Microsoft Password Manager integrates with this plugin model to enable users to save and use their synced passkeys across Windows on browsers and native applications.

## How passkeys work

Microsoft has long been a founding member of the FIDO Alliance and has helped to define and use passkeys natively within a platform authenticator like Windows Hello. Passkeys utilize the FIDO industry security standard, which is adopted by all major platforms. Leading technology companies like Microsoft are backing passkeys as part of the FIDO Alliance, and numerous websites and apps are integrating support for passkeys.

The FIDO protocols rely on standard public/private key cryptography techniques to offer more secure authentication. When a user registers with an online service, their client device generates a new key pair. The private key is stored securely on the user's device, while the public key is registered with the service. To authenticate, the client device must prove that it possesses the private key by signing a challenge. The private keys can only be used after they're unlocked by the user using the Windows Hello unlock factor (biometrics or PIN).

FIDO protocols prioritize user privacy, as they're designed to prevent online services from sharing information or tracking users across different services. Additionally, any biometric information used in the authentication process remains on the user's device and isn't transmitted across the network or to the service.

### Passkeys compared to passwords

Passkeys have several advantages over passwords, including their ease of use and intuitive nature. Unlike passwords, passkeys are easy to create, don't need to be remembered, and don't need to be safeguarded. Additionally, passkeys are unique to each website or application, preventing their reuse. They're highly secure because they're only stored on the user's devices, with the service only storing public keys. Passkeys are designed to prevent attackers to guess or obtain them, which helps to make them resistant to phishing attempts where the attacker might try to trick the user into revealing the private key. Passkeys are enforced by the browsers or operating systems to only be used for the appropriate service, rather than relying on human verification. Finally, passkeys provide cross-device and cross-platform authentication, meaning that a passkey from one device can be used to sign in on another device.

## Windows edition and licensing requirements

The following table lists the Windows editions that support passkeys:

| Windows Pro | Windows Enterprise | Windows Pro Education/SE | Windows Education |
| --- | --- | --- | --- |
| Yes | Yes | Yes | Yes |

Passkeys license entitlements are granted by the following licenses:

| Windows Pro/Pro Education/SE | Windows Enterprise E3 | Windows Enterprise E5 | Windows Education A3 | Windows Education A5 |
| --- | --- | --- | --- | --- |
| Yes | Yes | Yes | Yes | Yes |

For more information about Windows licensing, see [Windows licensing overview](/en-us/windows/whats-new/windows-licensing).

## User experience

Users can follow the steps in the following topics to create, use, and manage their passkeys on Windows:

- [Create a passkey](https://support.microsoft.com/windows/create-and-save-a-passkey-in-windows-e92cd3e0-11fa-4630-a5ea-3ccc0396b3d9)
- [Use a passkey](https://support.microsoft.com/windows/use-a-passkey-in-windows-7aee894a-d8df-46d8-bf15-1ff0549a9b7e)
- [Manage passkeys](https://support.microsoft.com/windows/manage-your-passkeys-in-windows-6a70599a-25e1-4461-86be-d67d1023c69f)

## Passkey privacy consent on Windows 11

Starting in Windows 11 version 24H2, users are prompted for privacy consent before applications can access passkeys. If a user declines the consent prompt, passkey registration and authentication don't work for the applications where consent was declined.

Users can manage passkey access at any time in **Settings** &gt; **Privacy & security** &gt; **Passkey access**. From this page, users can allow or block individual applications from accessing passkeys.

If a user declines passkey access for an application, they can restore it by following these steps:

1. Open **Settings** &gt; **Privacy & security** &gt; **Passkey access**.
2. Find the application in the list and toggle the switch to allow passkey access.

### Enterprise management of passkey consent

Note

Enterprise policies for managing passkey consent prompts are currently available in Windows Insiders builds and are targeted for general availability by end of June 2026.

For enterprise environments, administrators can configure the Settings page visibility to ensure users have access to passkey privacy settings. For more information, see [Settings Policy CSP - PageVisibilityList](/en-us/windows/client-management/mdm/policy-csp-settings#pagevisibilitylist).

## Passkeys in Bluetooth-restricted environments

For passkey cross-device authentication scenarios, both the Windows device and the mobile device must have Bluetooth enabled and connected to the Internet. This allows the user to authorize another device securely over Bluetooth without transferring or copying the passkey itself.

Some organizations restrict Bluetooth usage, which includes the use of passkeys. In such cases, organizations can allow passkeys by permitting Bluetooth pairing exclusively with passkey-enabled FIDO2 authenticators.

To limit the use of Bluetooth to only passkey use cases, use the [Bluetooth Policy CSP](/en-us/windows/client-management/mdm/policy-csp-bluetooth) and the [DeviceInstallation Policy CSP](/en-us/windows/client-management/mdm/policy-csp-deviceinstallation).

### Device configuration

The following instructions provide details about how to configure your devices. Select the option that best suits your needs.

# [Intune/CSP](#tab/intune)
To configure devices with Microsoft Intune, [you can use a custom policy](/en-us/mem/intune/configuration/custom-settings-configure) with these settings:

| Setting |
| --- |
| - OMA-URI: `./Device/Vendor/MSFT/Policy/Config/Bluetooth/`[AllowAdvertising](/en-us/windows/client-management/mdm/policy-csp-bluetooth#allowadvertising)<br>- Data type: **Integer**<br>- Value: `0`<br>When set to `0`, the device doesn't send out advertisements. |
| - OMA-URI: `./Device/Vendor/MSFT/Policy/Config/Bluetooth/`[AllowDiscoverableMode](/en-us/windows/client-management/mdm/policy-csp-bluetooth#allowdiscoverablemode)<br>- Data type: **Integer**<br>- Value: `0`<br>When set to `0`, other devices can't detect the device. |
| - OMA-URI: `./Device/Vendor/MSFT/Policy/Config/Bluetooth/`[AllowPrepairing](/en-us/windows/client-management/mdm/policy-csp-bluetooth#allowpreparing)<br>- Data type: **Integer**<br>- Value: `0`<br>Prevents specific bundled Bluetooth peripherals from automatically pairing with the host device. |
| - OMA-URI: `./Device/Vendor/MSFT/Policy/Config/Bluetooth/`[AllowPromptedProximalConnections](/en-us/windows/client-management/mdm/policy-csp-bluetooth#allowpromptedproximalconnections)<br>- Data type: **Integer**<br>- Value: `0`<br>Prevents users from using Swift Pair and other proximity-based scenarios. |
| - OMA-URI: `./Device/Vendor/MSFT/Policy/Config/Bluetooth/`[ServicesAllowedList](/en-us/windows/client-management/mdm/policy-csp-bluetooth#servicesallowedlist)<br>- Data type: **String**<br>- Value: `{0000FFFD-0000-1000-8000-00805F9B34FB};{0000FFF9-0000-1000-8000-00805F9B34FB}` Set a list of allowable Bluetooth services and profiles: - FIDO Alliance Universal Second Factor Authenticator service (`0000fffd-0000-1000-8000-00805f9b34fb`) - FIDO2 secure client-to-authenticator transport service (`0000FFF9-0000-1000-8000-00805F9B34FB`)For more information, see [FIDO CTAP 2.1 standard specification](https://fidoalliance.org/specs/fido-v2.1-ps-20210615/fido-client-to-authenticator-protocol-v2.1-ps-20210615.html#ble-fido-service) and [Bluetooth Assigned Numbers document](https://www.bluetooth.com/wp-content/uploads/Files/Specification/HTML/Assigned_Numbers/out/en/Assigned_Numbers.pdf?v=1713387868258). |
| - OMA-URI: `./Device/Vendor/MSFT/Policy/Config/DeviceInstallation/`[PreventInstallationOfMatchingDeviceIDs](/en-us/windows/client-management/mdm/policy-csp-deviceinstallation#preventinstallationofmatchingdeviceids)<br>- Data type: **String**<br>- Value: `<enabled/><data id="DeviceInstall_IDs_Deny_Retroactive" value="true"/><data id="DeviceInstall_IDs_Deny_List" value="1&#xF000;BTH\MS_BTHPAN"/>`<br>Disables the existing Bluetooth Personal Area Network (PAN) network adapter, preventing the installation of the Bluetooth Network Adapter that can be used for network connectivity or tethering. |

# [PowerShell](#tab/powershell)
Configure your devices using PowerShell scripts via the [MDM Bridge WMI Provider](/en-us/windows/win32/dmwmibridgeprov/mdm-bridge-wmi-provider-portal).

Important

For all device settings, the WMI Bridge client must be executed as SYSTEM (LocalSystem) account.

To test the PowerShell script, you can:

1. [Download the psexec tool](/en-us/sysinternals/downloads/psexec)
2. Open an elevated command prompt and run: `psexec.exe -i -s powershell.exe`
3. Run the script in the PowerShell session

```powershell
# Bluetooth configuration
$namespaceName = "root\cimv2\mdm\dmmap"
$className = "MDM_Policy_Config01_Bluetooth02"
New-CimInstance -Namespace $namespaceName -ClassName $className -Property @{
    ParentID="./Vendor/MSFT/Policy/Config";
    InstanceID="Bluetooth";
    AllowDiscoverableMode=0;
    AllowAdvertising=0;
    AllowPrepairing=0;
    AllowPromptedProximalConnections=0;
    ServicesAllowedList="{0000FFF9-0000-1000-8000-00805F9B34FB};{0000FFFD-0000-1000-8000-00805F9B34FB}"
}

# Device installation configuration
$namespaceName = "root\cimv2\mdm\dmmap"
$className = "MDM_Policy_Config01_DeviceInstallation02"
New-CimInstance -Namespace $namespaceName -ClassName $className -Property @{
    ParentID="./Vendor/MSFT/Policy/Config";
    InstanceID="DeviceInstallation";
    PreventInstallationOfMatchingDeviceIDs='<![CDATA[<Enabled/><Data id="DeviceInstall_IDs_Deny_List" value="1&#xF000;BTH\MS_BTHPAN"/><Data id="DeviceInstall_IDs_Deny_Retroactive" value="true"/>]]>'
}
```

For more information, see [Use PowerShell scripting with the WMI Bridge Provider](/en-us/windows/client-management/mdm/using-powershell-scripting-with-the-wmi-bridge-provider).

---

Note

Once the settings are applied, if you try to pair a device via Bluetooth, it will initially pair and immediately disconnect. The Bluetooth device is blocked from loading and not available from Settings nor Device Manager.

### Learn more

- [Enable passkeys (FIDO2) for your organization](/en-us/entra/identity/authentication/how-to-enable-passkey-fido2)
- [Plugin passkey manager support](/en-us/windows/apps/develop/security/third-party)

## ![](../../images/icons/feedback.svg) Provide feedback

To provide feedback for passkeys, open [**Feedback Hub**](feedback-hub:?tabid=2&amp;newFeedback=true) and use the category **Security and Privacy &gt; Passkey**.
