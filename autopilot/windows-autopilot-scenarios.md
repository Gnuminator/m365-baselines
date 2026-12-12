---
source: https://learn.microsoft.com/autopilot/windows-autopilot-scenarios
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "gdjA3rMB+An3nhB2jbMO/lvoJxk="
last_modified: Fri, 04 Dec 2026 18:51:19 GMT
learn_updated_at: 2026-11-12T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/autopilot/windows-autopilot-scenarios
sha256: b3e5b0cfef10f81c33de9177ac90829bb784ca01af19455730298ba9ef55a12c
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Windows Autopilot scenarios and capabilities

## Scenarios

Windows Autopilot supports a growing list of scenarios that organizations commonly need. These needs vary based on:

- Organization type.
- Progress moving to the latest version of Windows.
- The state of transitioning to [modern management](/en-us/windows/client-management/manage-windows-10-in-your-organization-modern-management).

The following Windows Autopilot scenarios are described in this guide:

| **Scenario** | **Description** |
| --- | --- |
| [Windows Autopilot user-driven mode](user-driven) | Deploy and configure devices so that an end user can set it up for themselves. |
| [Windows Autopilot self-deploying mode](self-deploying) | Deploy devices to be automatically configured for shared use, as a kiosk, or as a digital signage device. |
| [Windows Autopilot Reset](windows-autopilot-reset) | Redeploy a device in a business-ready state. |
| [Pre-provisioning](pre-provision) | Pre-provision a device with up-to-date applications, policies, and settings. |
| [Windows Autopilot for existing devices](existing-devices) | Deploy Windows on an existing Windows device. |

These scenarios are summarized in the following video:

## Windows Autopilot capabilities

### Temporary Access Pass

Organizations using [Temporary Access Pass](/en-us/azure/active-directory/authentication/howto-authentication-temporary-access-pass) can use this feature with Windows Autopilot Microsoft Entra join user driven, pre-provisioning, and self-deploying mode for shared devices. The native Windows sign-in credential provider doesn't support Temporary Access Pass so it requires the enablement of WebSign-in. To enable this feature in the organization, follow the Configuration Service Provider (CSP) details outlined in [Policy CSP - Authentication](/en-us/windows/client-management/mdm/policy-csp-authentication#authentication-enablewebsignin). This feature isn't supported with Windows Autopilot Microsoft Entra hybrid join devices and isn't applicable on self-deploying mode kiosks.

### Cortana voiceover and speech recognition during OOBE

In Windows 10, Cortana voiceover and speech recognition during the out-of-box experience (OOBE) is **DISABLED** by default. This default applies to all Windows Pro, Education, and Enterprise editions. This feature isn't available in versions of Windows after Windows 10.

Cortana voiceover and speech recognition can be enabled during OOBE by creating the registry key value `EnableVoiceForAllEditions` in the following registry key:

>
> `HKLM\Software\Microsoft\Windows\CurrentVersion\OOBE\`

This registry key value doesn't exist by default.

The key value is a DWORD with **0** = disabled and **1** = enabled.

| **Value** | **Description** |
| --- | --- |
| **0** | Cortana voiceover is disabled |
| **1** | Cortana voiceover is enabled |
| No value | Device falls back to default behavior of the edition |

To change this key value, use the Windows Configuration Designer (WCD) tool to create as PPKG as documented in [EnableCortanaVoice](/en-us/windows/configuration/wcd/wcd-oobe#enablecortanavoice).

For more information, see [Cortana voice support](/en-us/windows-hardware/customize/desktop/cortana-voice-support).

Note

Microsoft deprecated the Windows Cortana standalone app. The Cortana productivity assistant is still available. For more information on deprecated features on Windows client, go to [Deprecated features for Windows client](/en-us/windows/whats-new/deprecated-features).

### BitLocker encryption

With Windows Autopilot, BitLocker encryption settings can be configured to apply before automatic encryption is started. For more information, see [Setting the BitLocker encryption algorithm for Windows Autopilot devices](bitlocker).
