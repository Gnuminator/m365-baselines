---
source: https://learn.microsoft.com/windows/configuration/unified-write-filter/hibernate-once-resume-many-horm
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "g1Uc1YQs0xKnk/XgVNIVW23s4Uc="
last_modified: Fri, 04 Dec 2026 04:52:07 GMT
learn_updated_at: 2025-08-08T17:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/unified-write-filter/hibernate-once-resume-many-horm
sha256: adb5e762cb42433bc58bc6e2d64bbd898e4bde5abebe16f49c9da98a68f0fed1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Hibernate Once/Resume Many (HORM)

You can use the Hibernate Once/Resume Many (HORM) feature with Unified Write Filter (UWF) to start your device in a preconfigured state. When HORM is enabled, your system always resumes and restarts from the last saved hibernation file (hiberfil.sys).

A device with HORM enabled can quickly be turned off or shut down, and then restarted into the preconfigured state, even if a sudden power loss.

Note

HORM can't be used on devices running Windows 11, version 24H2, or newer versions of Windows, if Virtualization-Based Security (VBS) is enabled.

Note

HORM can be used on Unified Extensible Firmware Interface (UEFI) devices running Windows 10, version 1709, or newer versions of Windows, only. In previous Windows versions, the installation procedure for UEFI creates a hidden system partition. Because UWF can't protect hidden partitions, HORM can't be used on any devices that contain a hidden partition, including UEFI-capable devices on older versions of Windows.

## Requirements

Windows 10 Enterprise, Windows 10 Education, or Windows IoT Core (IoT Core). Supported on x86-based and x64-based devices.

On Windows 10, version 21H2 or newer versions of Windows, Read-Only Media mode must be implemented to enable HORM.

## UWF configuration

UWF must be enabled before you can enable or disable HORM. UWF must be configured in the following ways to protect the hibernation file from becoming invalid:

- All fixed volumes that are mounted on the system are protected by UWF.
- Your system must not have any file, folder, or registry exclusions configured for UWF.
- The UWF overlay must be configured to use RAM mode. HORM doesn't support disk-backed overlays.

UWF doesn't filter hibernation files from being written to disk. If you want to protect the preconfigured state of your device, lock down any functionality that can modify the hibernation file. For example, disable hibernation, hybrid sleep, and fast startup for standard user accounts to prevent the saved hibernation file from being overwritten when entering sleep, hibernate, or shutdown state.

To disable hybrid sleep and fast startup on your device, follow these steps.

### How to disable hybrid sleep

1. Open the Local Group Policy Editor (gpedit.msc) and navigate to the following path. Computer Configuration\Administrative Templates\System\Power Management\Sleep settings
2. Enable the following two settings under the path:

    Turn off hybrid sleep (plugged in) Turn off hybrid sleep (on battery)

### How to disable fast startup

To disable fast startup, set the following registry value:

Important

Follow the steps in this section carefully. Serious problems might occur if you modify the registry incorrectly. Before you modify it, [back up the registry for restoration](https://support.microsoft.com/help/322756) in case problems occur.

Key: HKEY\_LOCAL\_MACHINE\SYSTEM\CurrentControlSet\Control\Session Manager\Power Name: HiberbootEnabled Type: DWORD Value: 0 (0 = Disabled、1 = Enabled)

### How to prevent Windows from entering hibernation due to the system idle time-out or user operations

Configure the following two policies in Local Group Policy Editor (gpedit.msc):

Policy to prevent Windows from entering hibernation by the system idle time:

1. Under the following path: Computer Configuration\Administrative Templates\System\Power Management\Sleep settings
2. Enable these two settings and set the value to 0.

    Specify the system hibernate timeout (plugged in) Specify the system hibernate timeout (on battery)

Disable the policy to show "Hibernation" in the power options menu:

1. Under the following path: Computer Configuration\Windows Components\File Explorer
2. Disable the following setting: Show hibernate in the power options menu

Note

- Don't disable hibernate (i.e. powercfg /h off) because it deletes the hiberfil.sys which HORM requires.
- Even after you set all these settings, the timestamp of hiberfil.sys is updated after the system reboot. This is because UWF can't filter the hiberfil.sys file, and the file needs to be compressed and decompressed during the system reboot. However, this doesn't change the content of hiberfil.sys so the preconfigured state of the device is protected.

## Configure HORM

1. On the device, open a command prompt as an administrator.
2. To enable hibernation on the device, type the following command:

    `powercfg /h on`
3. To enable UWF on your device, type the following command:

    `uwfmgr.exe filter enable`
4. To protect all volumes on your device, type the following command:

    `uwfmgr.exe volume protect all`

    Note

    DVD RW and floppy drives throw an expected error that can be safely ignored.
5. To restart your device to enable UWF, type the following command:

    `uwfmgr.exe filter restart`
6. After the device restarts, to verify the UWF changes that you made on your device, type the following command:

    `uwfmgr.exe get-config`
7. To enable HORM on your device, type the following command:

    `uwfmgr.exe filter enable-horm`

    Note

    Remove all file and registry exclusions before you enable HORM.
8. (Optional) In Control Panel, set the Power Option **When I press the power button** to avoid displaying the command prompt when resuming from hibernation, or use a script to close the command prompt on startup.
9. To hibernate the system one time to create an initial hibernation file, at the command prompt, type the following command:

    `shutdown /h`
10. Press the power button to wake the system from hibernation.
11. After the system starts from hibernation to create an initial hibernation file, to shut down and restart the system, type the following command:

    `uwfmgr.exe restart`
12. When HORM is enabled, you can't change the UWF configuration. To make changes, you must first disable HORM. To disable HORM, type the following command:

    `uwfmgr.exe filter disable-horm`
13. To restart the system to finish disabling HORM, type the following command:

    `uwfmgr.exe restart`

    The system restarts normally with HORM disabled.

Warning

Don't uninstall UWF when the filter is enabled or when HORM is enabled, either online or offline by using Windows PE.

## Fix an issue when you can't disable HORM

In rare circumstances, your device can enter a state where you can't disable HORM normally.

If you can't disable HORM on your device, use following procedure to resolve this issue:

1. Start your device in Windows PE.
2. Type the following command:

    `bcdedit.exe /set {bootmgr} custom:26000024 0`
3. Restart the device:

    `shutdown /r/t 0`
4. Disable HORM:

    `uwfmgr.exe filter disable-horm`
5. Enable HORM:

    `uwfmgr.exe filter enable-horm`
6. Hibernate the device:

    `shutdown /h`
