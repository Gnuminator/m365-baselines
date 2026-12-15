---
source: https://learn.microsoft.com/windows/configuration/windows-backup/catalog-esr
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "yDv2THZ0VuBT1qN+dIlAp0EuLik="
last_modified: Fri, 04 Dec 2026 06:17:03 GMT
learn_updated_at: 2026-09-29T20:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/windows-backup/catalog-esr
sha256: c1d23c2000a89fd639442ef07cf2a47bc63c6bcc6c625f8f2aaefc4a866fe23e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enterprise State Roaming

**ESR management is moving to Windows settings backup and restore**. Starting May 2026, Enterprise State Roaming (ESR) is now included as part of Windows settings backup and restore. Enterprise State Roaming (ESR) enables eligible Windows settings to roam seamlessly across Windows devices associated with a user’s Microsoft Entra ID account.

When Windows settings backup and restore is enabled, it will now support backup and restore of settings as well as enable roaming of supported settings across devices— subject to the appropriate license such as Azure Information Protection, Enterprise Mobility + Security, Microsoft 365, Microsoft Entra ID, and Windows E3/E5.

Previously, IT admins managed this through the Microsoft Entra portal. For a limited transition period, both Microsoft Entra portal management and Windows settings backup and restore policies will be supported until the end of June 2026. After that, policy based management will be the only supported option, and management through the Microsoft Entra portal will no longer be available.

Please note that the set of ESR settings in scope remains unchanged; only the management experience is changing.

## What you need to do to prepare:

- Review your current use of Enterprise State Roaming.
- Understand and configure Windows settings backup and restore policies using Microsoft Intune or another MDM provider to ensure users’ settings continue to sync.
- If you take no action, Windows will honor both ESR and GPO/MDM roaming controls for one year (prioritizing GPO/MDM); after that, ESR will no longer work, and roaming must be managed through Windows settings backup and restore policies.

No action is required if your organization doesn’t use ESR or doesn’t require backup and restore of user settings and Microsoft Store apps.

## Enterprise State Roaming settings catalog

This article provides a comprehensive list of settings that are backed up to the cloud when using [Enterprise State Roaming](/en-us/entra/identity/devices/enterprise-state-roaming-enable).

- The settings are grouped to match the Windows Settings app, which is divided into different areas, each further divided into categories.
- The settings are organized in a table format, with each setting listed under the appropriate category.
- Each setting is marked with a checkmark (✅) or a cross (❌) to indicate whether it's backed up or not.

::: zone pivot="windows-11"

## Accessibility

| Setting | Backup/Restore |
| --- | --- |
| Speech |  |
| **Voice typing** |  |
| Voice typing launcher (In-app setting) | ✅ |
| Automatic Punctuation (In-app setting) | ✅ |

::: zone-end

## Bluetooth & devices

::: zone pivot="windows-11"

| Setting | Backup/Restore |
| --- | --- |
| Mouse |  |
| Primary Mouse Button | ✅ |
| Pen and Windows Ink |  |
| Pen handedness (Choose which hand you write with) | ✅ |
| Show visual effects | ✅ |
| Show cursor | ✅ |
| Display additional keys pressed when using my pen | ✅ |
| Use the top of the pen to erase ink when it's available | ✅ |
| **Handwriting** |  |
| Font size | ✅ |
| Font | ✅ |
| When I tap a text field with my pen, use the handwriting panel or touch keyboard to input text | ✅ |
| Write with your fingertip | ✅ |
| Touchpad |  |
| Scrolling direction | ✅ |

::: zone-end

::: zone pivot="windows-10"

| Setting | Backup/Restore |
| --- | --- |
| Mouse |  |
| Primary Mouse Button | ✅ |
| Pen and Windows Ink |  |
| Pen handedness (Choose which hand you write with) | ✅ |
| Show visual effects | ❌ |
| Show cursor | ❌ |
| Display additional keys pressed when using my pen | ❌ |
| Use the top of the pen to erase ink when it's available | ❌ |
| **Handwriting** |  |
| Font size | ❌ |
| Font | ❌ |
| When I tap a text field with my pen, use the handwriting panel or touch keyboard to input text | ❌ |
| Write with your fingertip | ❌ |
| Touchpad |  |
| Scrolling direction | ✅ |

::: zone-end

## Network & internet

| Setting | Backup/Restore |
| --- | --- |
| **Wi-Fi** |  |
| **Manage known networks** |  |
| Network Profile Type | ✅ |
| Connect automatically when in range | ✅ |
| Metered connection | ✅ |

## Time & language

| Setting | Backup/Restore |
| --- | --- |
| **Language & region** |  |
| Language profile | ✅ |
| Country or region | ✅ |
| Regional format | ✅ |

## Other settings

| Setting | Backup/Restore |
| --- | --- |
| History Files (Japanese IME Dictionary) | ✅ |
| Web Account Credentials | ✅ |
