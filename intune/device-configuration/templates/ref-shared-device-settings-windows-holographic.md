---
source: https://learn.microsoft.com/intune/device-configuration/templates/ref-shared-device-settings-windows-holographic
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "llvQEkVPq+blwBgjK97CvyhqS7Q="
last_modified: Fri, 04 Dec 2026 21:45:06 GMT
learn_updated_at: 2026-07-01T22:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-configuration/templates/ref-shared-device-settings-windows-holographic
sha256: 0a730c353e63bdeb4fca68c9fa76a41a7995632b0645dd5b9a9819a3c49a8bb0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows Holographic Business shared device settings - Microsoft Intune

Windows Holographic for Business devices, like the Microsoft HoloLens, can be used by multiple users. Devices that have multiple users are called shared devices, and are a part of mobile device management (MDM) solutions.

Users can sign in to these shared devices with a guest account. As they use the device, they only get access to features you allow.

This article describes the settings you use in a Windows Holographic for Business device configuration profile in Microsoft Intune. When the profile is created in Intune, you then deploy or assign the profile to device groups in your organization. You can also assign this profile to a device group with mixed device types and OS versions.

For more information on this feature in Intune, see [Control access, accounts, and power features on shared PC or multi-user devices](configure-shared-device). For more information on the Windows CSP, see [AccountManagement CSP](/en-us/windows/client-management/mdm/accountmanagement-csp).

## Before your begin

- [Create a Windows shared multi-user device configuration profile](configure-shared-device).
- When you create a Windows shared user device configuration profile, there are more settings than what's listed in this article. The settings in this article are supported on Windows Holographic for Business devices.

## Shared multi-user device settings

Note

Devices that run Windows Holographic for Business, including the Microsoft HoloLens, only support the **Account management** settings. If you configure any of the other settings shown in Intune, including **Shared PC mode**, it has no impact on these devices.

- **Account management**: Choose if accounts are automatically deleted. Your options:
    - **Not configured** (default): Intune doesn't change or update this setting.
    - **Enabled**: Automatically deletes local accounts created by guests, and accounts in on-premises Active Directory and Microsoft Entra ID. When a user signs off the device, or when system maintenance runs, these accounts are deleted.

        Also enter:

        - **Account Deletion**: Choose when accounts are deleted:
            - **At storage space threshold**
            - **At storage space threshold and inactive threshold**
            - **Immediately after log-out**

        Also enter:

        - **Start delete threshold(%)**: Enter a percentage (0-100) of disk space. When the total disk/storage space drops below the value you enter, the cached accounts are deleted. It continuously deletes accounts to reclaim disk space. Accounts that are inactive the longest are deleted first.
        - **Stop delete threshold(%)**: Enter a percentage (0-100) of disk space. When the total disk/storage space meets the value you enter, the deleting stops.
    - **Disable**: The local, Active Directory, and Microsoft Entra accounts created by guests stay on the device, and aren't deleted.
