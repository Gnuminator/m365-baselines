---
source: https://learn.microsoft.com/windows/deployment/windows-adk-scenarios-for-it-pros
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "m8je//rCks2KpNCt7jbY+cxcwuc="
last_modified: Fri, 04 Dec 2026 09:40:36 GMT
learn_updated_at: 2025-06-04T22:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-adk-scenarios-for-it-pros
sha256: 2151eda2d5471803ada57e652c162d39532b7c5291665348855b5dc08741d422
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows ADK for Windows scenarios for IT Pros

The [Windows Assessment and Deployment Kit](/en-us/windows-hardware/get-started/adk-install) (Windows ADK) contains tools that IT Pros can use to deploy Windows. For an overview of what's new in the latest version of the Windows ADK, see [What's new in the ADK tools](/en-us/windows-hardware/get-started/what-s-new-in-kits-and-tools). For the ADK reference content, see [Desktop manufacturing](/en-us/windows-hardware/manufacture/desktop/).

## Create a Windows image using command-line tools

[DISM](/en-us/windows-hardware/manufacture/desktop/dism---deployment-image-servicing-and-management-technical-reference-for-windows) is used to mount and service Windows images.

Here are some things that can be done with DISM:

- [Mount an offline image](/en-us/windows-hardware/manufacture/desktop/mount-and-modify-a-windows-image-using-dism#mount-an-image).
- [Add and Remove Driver packages to an offline Windows Image](/en-us/windows-hardware/manufacture/desktop/add-and-remove-drivers-to-an-offline-windows-image).
- [Enable or Disable Windows Features Using DISM](/en-us/windows-hardware/manufacture/desktop/enable-or-disable-windows-features-using-dism).
- [Add or Remove Packages Offline Using DISM](/en-us/windows-hardware/manufacture/desktop/add-or-remove-packages-offline-using-dism).
- [Add languages to Windows images](/en-us/windows-hardware/manufacture/desktop/add-language-packs-to-windows).
- [Preinstall Apps Using DISM](/en-us/windows-hardware/manufacture/desktop/preinstall-apps-using-dism).
- [Change the Windows Image to a Higher Edition Using DISM](/en-us/windows-hardware/manufacture/desktop/change-the-windows-image-to-a-higher-edition-using-dism).

[Sysprep](/en-us/windows-hardware/manufacture/desktop/sysprep--system-preparation--overview) prepares a Windows installation for imaging and allows capturing a customized Windows installation.

Here are some things that can be done with Sysprep:

- [Generalize a Windows installation](/en-us/windows-hardware/manufacture/desktop/sysprep--generalize--a-windows-installation#generalize-a-windows-installation).
- [Customize the default user profile by using CopyProfile](/en-us/windows-hardware/manufacture/desktop/customize-the-default-user-profile-by-using-copyprofile).
- [Use answer files](/en-us/windows-hardware/manufacture/desktop/use-answer-files-with-sysprep).

[Windows PE (WinPE)](/en-us/windows-hardware/manufacture/desktop/winpe-intro) is a small operating system used to boot a computer that doesn't have an operating system. Windows PE can be booted into to install a new operating system, recover data, or repair an existing operating system.

A WinPE image can be created using the article [Create bootable Windows PE media](/en-us/windows-hardware/manufacture/desktop/winpe-create-usb-bootable-drive). Types of bootable media include:

- [Create a bootable Windows PE USB drive](/en-us/windows-hardware/manufacture/desktop/winpe-create-usb-bootable-drive#create-a-bootable-windows-pe-usb-drive).
- [Create a WinPE ISO, DVD, or CD](/en-us/windows-hardware/manufacture/desktop/winpe-create-usb-bootable-drive#create-a-winpe-iso-dvd-or-cd).
- [Create a Windows PE VHD to use with Hyper-V](/en-us/windows-hardware/manufacture/desktop/winpe-create-usb-bootable-drive#create-a-windows-pe-vhd-to-use-with-hyper-v).

[Windows Recovery Environment (Windows RE)](/en-us/windows-hardware/manufacture/desktop/windows-recovery-environment--windows-re--technical-reference) is a recovery environment that can repair common operating system problems.

Here are some things that can be done with Windows RE:

- [Customize Windows RE](/en-us/windows-hardware/manufacture/desktop/customize-windows-re).
- [Push-button reset](/en-us/windows-hardware/manufacture/desktop/push-button-reset-overview).

[Windows System Image Manager (WSIM)](/en-us/windows-hardware/customize/desktop/wsim/windows-system-image-manager-technical-reference) helps create answer files that change Windows settings and run scripts during Windows installation.

Here are some things that can be done with WSIM:

- [Create or Open an Answer File](/en-us/windows-hardware/customize/desktop/wsim/create-or-open-an-answer-file).
- [Add a Device Driver Path to an Answer File](/en-us/windows-hardware/customize/desktop/wsim/add-a-device-driver-path-to-an-answer-file).
- [Add a Package to an Answer File](/en-us/windows-hardware/customize/desktop/wsim/add-a-package-to-an-answer-file).
- [Add a Custom Command to an Answer File](/en-us/windows-hardware/customize/desktop/wsim/add-a-custom-command-to-an-answer-file).

For a list of settings that can be changed, see [Unattended Windows Setup Reference](/en-us/windows-hardware/customize/desktop/unattend/).

### Create a provisioning package using Windows ICD

[Windows Imaging and Configuration Designer (ICD)](/en-us/windows/configuration/provisioning-packages/provisioning-install-icd) streamlines the customizing and provisioning of a Windows for desktop editions (Home, Pro, Enterprise, and Education) or a Windows IoT Core (IoT Core) image. Creating, applying, and exporting provisioning packages with the Windows ICD is covered in the article [Create a provisioning package](/en-us/windows/configuration/provisioning-packages/provisioning-create-package).

### IT Pro Windows deployment tools

There are also a few tools included in the Windows ADK that are specific to IT Pros:

- [Volume Activation Management Tool (VAMT) Technical Reference](volume-activation/volume-activation-management-tool)
- [User State Migration Tool (USMT) Technical Reference](usmt/usmt-technical-reference)
