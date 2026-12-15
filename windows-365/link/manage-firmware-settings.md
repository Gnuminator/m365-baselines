---
source: https://learn.microsoft.com/windows-365/link/manage-firmware-settings
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "IalOY8A7izEYJUAyVfEBgd95+4c="
last_modified: Sat, 05 Dec 2026 08:16:33 GMT
learn_updated_at: 2026-10-20T02:42:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/link/manage-firmware-settings
sha256: ff72aad06c9c40bd8cf9187d9f49c6bba1a39ffddfcbda7fcccdc27549d21076
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage firmware settings for Windows 365 Link devices.

You can use the [Surface Enterprise Management Mode (SEMM)](/en-us/surface/surface-enterprise-management-mode#surface-uefi-configurator) feature with Windows 365 Link to enroll, manage, and remove Unified Extensible Firmware Interface (UEFI) settings. You can access SEMM by using the UEFI Configurator in the [Surface IT Toolkit](/en-us/surface/surface-it-toolkit). The configurator lets you enable or disable hardware components at the firmware level and enroll a Windows 365 LINK device in SEMM.

For full information about SEMM and instructions on how to use it, see [Get started with SEMM](/en-us/surface/surface-enterprise-management-mode#surface-uefi-configurator).

The rest of this article explains the differences and caveats for using SEMM to manage Windows 365 Link UEFI settings.

## Available configuration settings

The following UEFI components and settings can be configured on Windows 365 Link devices:

- Accessories
    - On-board Audio
    - On-board Microphone
    - Wired LAN
- Radio
    - Bluetooth
    - Wi-Fi
    - Wi-Fi & Bluetooth
- Advanced settings
    - Wake-on-power
    - Alternate boot
    - Network stack
- UEFI password (optional)
    - No change
    - Set or modify password
    - Clear password

## Create a UEFI configuration package

Creating a UEFI configuration package for Windows 365 Link is similar to the process for doing the same with Surface. However, there are some differences explained in the following steps.

1. Install the [Surface IT Toolkit](/en-us/surface/surface-it-toolkit).
2. Have a USB key (16 GB) available. This USB key is formatted during this process.
3. Follow the steps in [Create a Surface UEFI configuration package](/en-us/surface/surface-it-toolkit-uefi-config#create-a-surface-uefi-configuration-package) in the Surface documentation, with the following caveats:
    - For **Choose Deployment Build**, select **WinPE**.
    - For **Choose WinPE Package Type**, Select **Configuration Package**.
    - For **Choose Architecture**, select **x64**.
    - For **Select the Devices to be Configured**, select **Windows 365 Link**.
4. When you get to the **Final Review** page, insert or select the USB to be used to create the WinPE package.
5. When the device package creation is complete, note the last two characters of the certificate to use later and then select **Finish**.
6. Boot to WinPE using the newly created USB.
    1. Insert the USB into the Windows 365 Link.
    2. While Windows 365 Link is booting up, press a small object (like a SIM card tool or a paper clip) into the hole under the power port on the back of the device. You can do this when booting up from a powered off state or during a reboot.
    3. On the **Windows 365 Link UEFI** page, select **Boot configuration**.
    4. On the **Configure boot device order** page, hold the left mouse button on **USB Storage** and swipe left.
    5. On the **Boot this device immediately** page, select **OK**.
7. When prompted, enter the last two characters of the certificate thumbprint that you noted earlier.

## Unenroll devices from SEMM

The process to unenroll a Windows 365 Link device from SEMM is the same as the process to [Unenroll Surface devices from SEMM](/en-us/surface/unenroll-surface-devices-from-semm).
