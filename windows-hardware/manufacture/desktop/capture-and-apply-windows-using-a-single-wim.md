---
source: https://learn.microsoft.com/windows-hardware/manufacture/desktop/capture-and-apply-windows-using-a-single-wim
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "sYFpxzPI5cRUrITamjPObPqNy/U="
last_modified: Fri, 04 Dec 2026 03:56:56 GMT
learn_updated_at: 2025-09-04T17:10:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/capture-and-apply-windows-using-a-single-wim?view=windows-11
sha256: 1e33ca1b900dc5b7d4c15258b57b402537e371655bbcb3952bbb9ca64cecc417
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Capture and Apply Windows using a WIM file

Capture a Windows image (.WIM) file and use it to deploy Windows to new devices.

You can start with either the install.wim file from a Windows distribution ISO, or you can generalize and capture a running Windows image into a .WIM file.

WIM files only capture a single partition. You can usually capture just the Windows partition, and then use files from that image to set up the rest of the partitions on the drive. If you've created a custom partition configuration, see [Capture and Apply Windows, System, and Recovery Partitions](capture-and-apply-windows-system-and-recovery-partitions).

![Diagram showing a new computer with an empty hard drive, plus a single .wim image file, expands to become multiple configured partitions](images/dep-adk-partitions-uefi-overview-capture-windows.jpg)

## Capture the image

1. If you've booted into Windows, generalize the image so that it can be deployed to other devices. For more information, see [Sysprep (Generalize) a Windows installation](sysprep--generalize--a-windows-installation).
2. Boot the device using [Windows PE](winpe-intro).
3. **Optional** Optimize the image to reduce the time it takes your device to boot after you apply the image. Optimizing an image especially helps when you're building an image that you'll be deploying to many machines, like in a build-to-stock scenario.

    ```cmd
    DISM /image:C:\ /optimize-image /boot
    ```
4. Capture the Windows partition. For example:

    ```cmd
    Dism /Capture-Image /ImageFile:"D:\Images\Fabrikam.wim" /CaptureDir:C:\ /Name:Fabrikam
    ```

    Where D: is a USB flash drive or other file storage location.

## Apply the image

1. Boot the device using [Windows PE](winpe-intro).
2. Wipe the hard drive and set up new hard disk partitions using a [script](oem-deployment-of-windows-desktop-editions-sample-scripts?preserve-view=true&amp;view=windows-10#CreatePartitions-_firmware_.txt). Use [CreatePartitions-UEFI.txt](configure-uefigpt-based-hard-drive-partitions) (or [CreatePartitions-BIOS.txt](configure-biosmbr-based-hard-drive-partitions) for older, legacy BIOS devices).

    ```cmd
    diskpart /s CreatePartitions-UEFI.txt
    ```
3. Apply the images using a [script](oem-deployment-of-windows-desktop-editions-sample-scripts?preserve-view=true&amp;view=windows-10#apply-image).

    ```cmd
    D:\ApplyImage.bat D:\Images\Fabrikam.wim
    ```

### Sample script

Below is an simple sample script that applies an image to a disk that's been partitioned using one of the hard disk partitioning scripts from step 2.

Note

To configure for boot with [Windows UEFI 2023 CA](https://support.microsoft.com/topic/kb5025885-how-to-manage-the-windows-boot-manager-revocations-for-secure-boot-changes-associated-with-cve-2023-24932-41a975df-beb2-40c1-99a3-b3ff139f832d), you may use the [/bootex option with bcdboot command](/en-us/windows-hardware/manufacture/desktop/bcdboot-command-line-options-techref-di#command-line-options) in below sample script.

```bat
rem == ApplyImage.bat ==

rem == These commands deploy a specified Windows
rem    image file to the Windows partition, and configure
rem    the system partition.

rem    Usage:   ApplyImage WimFileName
rem    Example: ApplyImage E:\Images\ThinImage.wim ==

rem == Set high-performance power scheme to speed deployment ==
call powercfg /s 8c5e7fda-e8bf-4a96-9a85-a6e23a8c635c

rem == Apply the image to the Windows partition ==
dism /Apply-Image /ImageFile:%1 /Index:1 /ApplyDir:W:\

rem == Copy boot files to the System partition ==
rem == Note: specify /bootex parameter to use Windows UEFI 2023 CA
W:\Windows\System32\bcdboot W:\Windows /s S:

:rem == Copy the Windows RE image to the
:rem    Windows RE Tools partition ==
md R:\Recovery\WindowsRE
xcopy /h W:\Windows\System32\Recovery\Winre.wim R:\Recovery\WindowsRE\

:rem == Register the location of the recovery tools ==
W:\Windows\System32\Reagentc /Setreimage /Path R:\Recovery\WindowsRE /Target W:\Windows

:rem == Verify the configuration status of the images. ==
W:\Windows\System32\Reagentc /Info /Target W:\Windows
```
