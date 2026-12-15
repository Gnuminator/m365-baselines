---
source: https://learn.microsoft.com/intune/device-configuration/templates/ref-holographic-upgrade-settings
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "bWqZhjsC3XaqlMIFQp/HyAneJ/Y="
last_modified: Fri, 04 Dec 2026 21:45:06 GMT
learn_updated_at: 2026-07-01T22:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-configuration/templates/ref-holographic-upgrade-settings
sha256: b37b8794efc469bd689e47712877249d002e8f4460fdcff9d3bad4b6926b41ba
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Upgrade to Windows Holographic for Business in Microsoft Intune - Microsoft Intune

Microsoft Intune includes many settings to help manage and protect your devices. This article lists and describes the settings to upgrade HoloLens (1st gen) devices running Windows Holographic to Windows Holographic for Business.

This article applies to:

- Microsoft HoloLens (1st gen) devices

Important

HoloLens (1st gen) devices can run Windows Holographic and Windows Holographic for Business. All HoloLens 2 devices use Windows Holographic for Business. You don't need to update the edition of any HoloLens 2 device, regardless of the device SKU.

As part of your mobile device management (MDM) solution, use these settings to upgrade your HoloLens (1st gen) Windows Holographic devices. For the Microsoft HoloLens (1st gen), you can purchase the Commercial Suite to get the required license for the upgrade. For more information, see [Unlock Windows Holographic for Business features](/en-us/hololens/hololens1-upgrade-enterprise).

As an Intune administrator, you can create and assign these settings to your devices.

For more information on this feature, see [Upgrade Windows editions or enable S mode](configure-edition-upgrade-windows).

## Before you begin

- On October 14, 2025, [Windows 10 reached end of support](/en-us/lifecycle/announcements/windows-10-end-of-support) and won't receive quality and feature updates. Windows 10 is an **allowed** version in Intune. Devices running this version can still enroll in Intune and use eligible features, but functionality won't be guaranteed and can vary.
- [Create a Windows client edition upgrade and mode switch device configuration profile](configure-edition-upgrade-windows#create-the-profile).
- When you create a Windows client edition upgrade and mode switch device configuration profile, there are more settings than what's listed in this article. The settings in this article are supported on Windows Holographic for Business devices.

## Edition upgrade

- **Edition to upgrade to**: Select **Windows 10 Holographic for Business**.
- **License File**: Browse to and select the XML license file that was provided to you.

    ![In Intune, enter the XML file name that includes the Holographic for Business license information.](media/ref-holographic-upgrade-settings/holographic-edition-upgrade.png)
