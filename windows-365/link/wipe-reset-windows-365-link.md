---
source: https://learn.microsoft.com/windows-365/link/wipe-reset-windows-365-link
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "GkXToXh23otaZuvp7SnVIjtswJ0="
last_modified: Sat, 05 Dec 2026 08:16:37 GMT
learn_updated_at: 2026-11-11T00:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/link/wipe-reset-windows-365-link
sha256: 38e4529361b11b58981d15aa94f9cce21e082b8dccce9b5ee62c50b1a0aaf6b9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Wipe or Reset Windows 365 Link device

You can return Windows 365 Link devices to their factory default state. This return to factory settings can be useful:

- When experiencing performance issues or software problems
- To repurpose the device.

There are several ways to return a Windows 365 Link device to its factory default state:

- Intune Wipe remote device action
- Company Portal Reset
- Quick Settings Reset
- Windows Recovery Environment Reset
- Bare Metal Recovery (BMR)

After completing one of these methods to restore the Windows 365 Link device to factory settings, the next time a user turns it on they’ll be prompted through the [Setup and sign-in process](setup) as a first-time user of the device.

## Intune Wipe remote device action

You can use the Intune Wipe device action to restore a Windows 365 Link device to factory settings. For more information, see [Wipe](/en-us/mem/intune-service/remote-actions/devices-wipe#wipe).

## Company Portal Reset

You can use the Company Portal app for Windows to reset a Windows 365 Link device to factory settings.

For more information, see [Reset device in Company Portal app for Windows](/en-us/mem/intune-service/user-help/reset-device-company-portal-windows).

## Quick Settings Reset

To reset a Windows 365 Link device, open **Quick settings &gt; About this device &gt; Reset this device** and follow the prompts. By default, any user can reset the device while preserving enrollment data.

IT admins can control which reset options are available to users. If resets are allowed only for authenticated users, the reset option appears in Quick settings only after signing in. If resets are allowed for any user, the option is available in Quick settings both before and after signing in. During the out-of-box experience (OOBE), device reset is always available via Quick settings and is not configurable.

For each experience, admins can prevent resets, allow a reset that preserves enrollment data, or allow a full reset that clears enrollment data.

To configure these permissions, see [CloudPCDevice Policy CSP](/en-us/windows/client-management/mdm/policy-csp-cloudpcdevice).

Note

To change the default reset permissions, IT admins must configure them via OMA-URI settings in Microsoft Intune. For instructions, see [Use custom settings for Windows client devices in Intune](/en-us/intune/device-configuration/templates/configure-custom-settings-windows).

## Windows Recovery Environment Reset

Windows Recovery Environment (WinRE) can, among other things, reset a Windows 365 Link device to factory settings.

For more information, see [Windows Recovery Environment (Windows RE)](/en-us/windows-hardware/manufacture/desktop/windows-recovery-environment--windows-re--technical-reference?view=windows-11).

A BitLocker recovery key for the device is required to execute a device reset from WinRE. For instructions on how to get the key, see [Self-recovery in Microsoft Entra ID](/en-us/windows/security/operating-system-security/data-protection/bitlocker/recovery-process#self-recovery-in-microsoft-entra-id).

For Windows 365 Link devices, WinRE starts automatically after detecting the following issues:

- Two consecutive failed attempts to start Windows.
- Two consecutive unexpected shutdowns that occur within two minutes of boot completion.
- Two consecutive system reboots within two minutes of boot completion.
- A Secure Boot error (except for issues related to Bootmgr.efi).

## Bare Metal Recovery (BMR)

Bare Metal Recovery (BMR) allows you to recover a Windows 365 Link device by re-imaging it with a factory recovery image. This option is typically used when the device cannot boot or when in‑OS reset options are unavailable.

### Prerequisites

- Physical access to the device
- A USB drive with sufficient capacity
- A supported Windows 365 Link BMR recovery image (language-specific)

### Create and use a BMR recovery drive

Important

Bare Metal Recovery requires physical access to the device and should be used only when remote recovery options are not available.

Note

Some Windows 365 Link BMR images include overlapping language support. If your required language appears in more than one available download, either image can be used successfully. The only difference between these downloads is the full set of additional languages included in each package.

To perform a bare metal recovery, follow these steps:

1. **Download and extract the recovery image** Download and extract the Windows 365 Link BMR image for your required language:

    - [Windows 365 Link BMR image with language set 1](https://surfacerecoverytool.download.prss.microsoft.com/dbazure/download/Windows365Link_BMR_11000_2026.716.12203297.zip) **Supported languages:**

        - English (United States) – `en-US` (default)
        - English (United Kingdom) – `en-GB`
        - French (Canada) – `fr-CA`
        - French (France) – `fr-FR`
        - German – `de-DE`
        - Dutch – `nl-NL`
        - Swedish – `sv-SE`
        - Italian – `it-IT`
        - Danish – `da-DK`
        - Japanese – `ja-JP`
    - [Windows 365 Link BMR image with language set 2](https://surfacerecoverytool.download.prss.microsoft.com/dbazure/download/Windows365Link_BMR_211000_2026.716.12203297.zip) **Supported languages:**

        - English (United States) – `en-US` (default)
        - Spanish (Spain) – `es-ES`
        - German – `de-DE`
        - French (France) – `fr-FR`
        - Dutch – `nl-NL`
        - Finnish – `fi-FI`
        - Swedish – `sv-SE`
        - Polish – `pl-PL`
    - [Windows 365 Link BMR image with language set 3](https://surfacerecoverytool.download.prss.microsoft.com/dbazure/download/Windows365Link_BMR_221000_2026.716.12203297.zip) **Supported languages:**

        - English (United States) – `en-US` (default)
        - Dutch – `nl-NL`
        - French (France) – `fr-FR`
2. **Create a USB factory recovery drive** Follow the instructions in the Surface support documentation, starting with the section [Create and use a USB recovery drive for Surface](https://support.microsoft.com/surface/creating-and-using-a-usb-recovery-drive-for-surface-677852e2-ed34-45cb-40ef-398fc7d62c07)

Important

Ensure that the option "*Back up system files to the recovery drive*" is **unchecked**.

1. **Enter the Windows Recovery Environment (WinRE)**

    Force the device into WinRE by interrupting the boot process:

    1. Turn on or restart the device.
    2. Before Windows finishes loading, press and hold the power button to force a shutdown.
    3. Repeat these steps at least two more times.

    After detecting consecutive failed boot attempts, the device automatically starts WinRE.

    Tip

    Alternatively, you can boot directly into the UEFI menu to select the USB drive as the boot device. For instructions, see [Manage firmware settings for Windows 365 Link devices](manage-firmware-settings).
2. **Use the USB recovery drive to re-image the device in Windows Recovery Environment (WinRE):**

- Insert the recovery USB drive
- In WinRE, select **Advanced options**
- Select **Use device**
- Select **USB Storage**

    The Windows 365 Link device will restart. Once it completes the restart:

    - Choose your keyboard layout
    - Select **Recover from a drive**
    - Skip BitLocker recovery key for the device
    - Select whether to *Just remove my files* or *Fully clean the drive* based on your specific case

The device will restart and install the image from the USB. After the process completes, the device restarts with the factory image applied and can be reprovisioned using your standard Windows 365 and Intune workflows.
