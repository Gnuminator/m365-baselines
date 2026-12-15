---
source: https://learn.microsoft.com/windows/deployment/update/catalog-checkpoint-cumulative-updates
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "abJVYsQVM4zt2m7x3T+BFpTooAU="
last_modified: Fri, 04 Dec 2026 02:41:57 GMT
learn_updated_at: 2026-11-19T18:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/update/catalog-checkpoint-cumulative-updates
sha256: c5382f96956d0e3ca69edee3e10ac9ae3adf461f110fd2c5b00b1a909799dcab
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Checkpoint cumulative updates and the Microsoft Update Catalog

Starting with Windows 11, version 24H2, checkpoint cumulative updates might precede monthly security updates and optional non-security preview updates. However, update processes involving Windows Update and Windows Server Update Services (WSUS) remain unchanged. This article covers how you can use Microsoft Update Catalog to easily update your devices (or images) through checkpoint cumulative updates.

Note

General users in non-IT-managed settings get these updates automatically from the Windows Update channel. This article is intended for IT admins.

## Checkpoint cumulative updates

Starting with Windows 11, version 24H2, monthly cumulative updates use a differential model. Each monthly update carries only the changes since the most recent checkpoint. This change means that the checkpoint update must be present on the device before you can install the target update.

This change allows you to get features and security enhancements via the latest cumulative update through smaller, incremental updates. This way, you can save time, bandwidth, and hard drive space.

Microsoft periodically releases cumulative updates as checkpoints. The subsequent updates consist of multiple files:

- The update package files associated with the checkpoints
- New update package files that contain incremental binary differentials against the version of binaries in the last checkpoint

This process might be repeated multiple times, thereby generating multiple checkpoints during the lifecycle of a given Windows release. Applicable Windows servicing stack can merge all the checkpoints and only download and install content that's missing on the device, especially via Windows Update or WSUS.

If any checkpoint cumulative updates precede a target update, a device or image needs to install all prior checkpoint cumulative updates before it can install the target update. In other words, a post-checkpoint latest cumulative update can be applied to images/devices that are on that checkpoint or on a subsequent latest cumulative update. For updates sourced from Windows Update and WSUS, this process happens seamlessly. You can continue to use the same tools and processes that you currently use for approving and deploying updates. Updating through a checkpoint cumulative updates positions you to efficiently install future checkpoint cumulative updates.

### Applicability

A checkpoint cumulative update is just another monthly cumulative update that informs how subsequent updates are built. There's no policy change or new requirement for when users must install these updates. However, it's a best practice to install monthly security updates at the earliest opportunity to keep your devices protected and productive.

### Update Windows installation media

This feature doesn't introduce any change to the applicability of monthly security updates. As before, these updates apply to the main OS (install.wim) and to WinPE (boot.wim) but not to WinRE (winre.wim).

WinRE is serviced by applying the servicing stack update from a cumulative update (latest cumulative update doesn't apply) and SafeOS Dynamic Update. This is how it worked before the introduction of checkpoint cumulative updates. There's no change to WinRE servicing. Applying the servicing stack update followed by SafeOS Dynamic Update is the only way to service WinRE. For more information, see [Update Windows installation media with Dynamic Update](media-dynamic-update).

## Updating from the Microsoft Update Catalog

Monthly Windows updates are available through multiple release channels. [Microsoft Update Catalog](https://www.catalog.update.microsoft.com) is one of the channels available to IT-managed organizations and general users. It's listed in the release notes of each Windows security and non-security update, documented on [Windows 11 update history](https://support.microsoft.com/servicing/os/windows-11/2026/09/windows-11-version-26h2-update-history) pages. You can find it under the heading "How to get this update" on each release note. That section explains how to install this update depending on your selected release channel.

[![Screenshot that shows a portion of the release notes on how to install this update, focused on the Catalog tab.](media/catalog-checkpoint-cumulative-updates/release-note-install-this-update-catalog.png)](media/catalog-checkpoint-cumulative-updates/release-note-install-this-update-catalog.png#lightbox)

To use [Microsoft Update Catalog](https://www.catalog.update.microsoft.com/) to install a given monthly cumulative update, first determine and download the prior checkpoint cumulative updates. Then choose from two methods to install update files individually and sequentially or all at once.

### Finding prior checkpoint cumulative updates

Begin by searching the [Microsoft Update Catalog](https://www.catalog.update.microsoft.com/) for the KB number corresponding to the desired Windows update. You can find the KB number at the top of each release note on the Windows update history pages for your Windows version (for example, "KBxxxxxxx"). On the search results page, select the option that matches your device architecture (**arm64** or **x64**), and then choose **Download**.

The download pop-up shows all prior checkpoints for the update so that you can conveniently download all `.msu` files and install them on your image or device. For example, Microsoft Update Catalog shows the [July 2026 cumulative update (KB5101650)](https://support.microsoft.com/help/5101650) has one preceding checkpoint cumulative update, [KB5043080](https://support.microsoft.com/help/5043080).

[![Screenshot of the Microsoft Update Catalog that shows a July 2026 update download, which includes one checkpoint update.](media/catalog-checkpoint-cumulative-updates/microsoft-update-catalog-download.png)](media/catalog-checkpoint-cumulative-updates/microsoft-update-catalog-download.png#lightbox)

### Installing checkpoint cumulative updates

Checkpoint cumulative updates are available for Arm64 and x64 architectures. Standalone packages for most updates under each KB identifier contain multiple `.msu` files that require installation in a specific order. You can install this update by installing all `.msu` files together (method 1) or by installing each `.msu` file individually, in order (method 2).

| Capability | WUSA | DISM |
| --- | --- | --- |
| Install an `.msu` package | Yes | Yes |
| Install on a running OS | Yes | Yes |
| Install an offline image | No | Yes |
| Automatically discover required checkpoint cumulative updates in a package folder | No | Yes |

#### Method 1: Install all .msu files together

This method automates the appropriate sequencing of all the `.msu` files for you. For each desired update, take the following steps:

1. Download all `.msu` files for the KB corresponding to the desired update from Microsoft Update Catalog.
2. Place them in the same folder (for example, C:/Packages).
3. Use [Deployment Image Servicing and Management (DISM.exe)](/en-us/windows-hardware/manufacture/desktop/what-is-dism) to install the target update with the desired KB number in the name.

DISM uses the folder specified in **PackagePath** to discover and install all of the `.msu` files in the correct order.

Note

The command examples in this article use the following placeholders:

- [KB Identifier] - The KB number of the target update (in the format of "KBxxxxxxx")
- [architecture] - Type of processor, specifically [arm64] or [x64]
- [UpdateID] - The unique identifier assigned to the update by the Microsoft Update Catalog

#### Updating Windows PC

To install this update to a running Windows PC, choose one of the following actions:

- Run the following command from an elevated Command Prompt:

    `DISM /Online /Add-Package /PackagePath:c:\packages\windows11.0-[KB Identifier]-[architecture]_[UpdateID].msu`
- Run the following command from an elevated Windows PowerShell prompt:

    `Add-WindowsPackage -Online -PackagePath "c:\packages\windows11.0-[KB Identifier]-[architecture]_[UpdateID].msu"`

Important

Don't use [Windows Update Standalone Installer](https://support.microsoft.com/topic/description-of-the-windows-update-standalone-installer-in-windows-799ba3df-ec7e-b05e-ee13-1cdae8f23b19#bkmk_wusa_and_checkpoint). It's not fully supported for this method.

#### Updating Windows Installation media

To install this update to Windows Installation media, see [Update Windows installation media with Dynamic Update](/en-us/windows/deployment/update/media-dynamic-update).

Note

When downloading other Dynamic Update packages, ensure that their month matches the month of the KB for the update you want to install. If the SafeOS Dynamic Update or Setup Dynamic Update isn't available for the same month as this KB, use the most recently published version of each. All Windows updates are cumulative.

To add this update to a mounted image, run a command from an elevated Command Prompt or an elevated Windows PowerShell prompt:

- Elevated Command Prompt:

    `DISM /Image:mountdir /Add-Package /PackagePath:Windows11.0-[KB Identifier]-[architecture].msu`
- Elevated Windows PowerShell prompt:

    `Add-WindowsPackage -Path "c:\offline" -PackagePath "Windows11.0-[KB Identifier]-[architecture].msu" -PreventPending`

#### Method 2: Install each .msu file individually, in order

This method requires you to install all the `.msu` files sequentially, with the checkpoint update file first. Use DISM or the [Windows Update Standalone Installer](https://support.microsoft.com/topic/description-of-the-windows-update-standalone-installer-in-windows-799ba3df-ec7e-b05e-ee13-1cdae8f23b19).

Download and install each `.msu` file individually by using either DISM or the [Windows Update Standalone Installer](https://support.microsoft.com/topic/description-of-the-windows-update-standalone-installer-in-windows-799ba3df-ec7e-b05e-ee13-1cdae8f23b19) in the following order:

1. **Checkpoint cumulative update**: windows11.0-[KB Identifier]-[architecture]\_[UpdateID].msu
2. **Latest cumulative update (LCU)**: windows11.0-[KB Identifier]-[architecture]\_[UpdateID].msu

Tip

When you search the [Microsoft Update Catalog](https://www.catalog.update.microsoft.com/home.aspx) for the target KB and select your architecture, the download pop-up lists any preceding checkpoint cumulative updates alongside the target update. You can download all `.msu` files in a single step.

### Customization scenarios with checkpoint cumulative updates

The following considerations apply to devices that require customization.

#### Device has the latest checkpoint cumulative update and doesn't need customization

This scenario involves devices or images that have the latest checkpoint cumulative update installed and don't need Features on Demand (FoD) or language pack customization. Update these devices to the latest target cumulative update with no change to your existing process. You can copy the target `.msu` file from Microsoft Update Catalog and install it by using [Add-WindowsPackage (DISM)](/en-us/powershell/module/dism/add-windowspackage) or [DISM operating system package (`.cab` or `.msu`) servicing command-line options](/en-us/windows-hardware/manufacture/desktop/dism-operating-system-package-servicing-command-line-options).

Examples of eligible devices:

| Device is on | Needs to install |
| --- | --- |
| - The checkpoint cumulative update, 2024-09 (KB5043080) | - A subsequent monthly security update like 2024-11 (KB5046617), or<br>- A subsequent optional nonsecurity release like 2024-11 (KB5046740) |
| - A subsequent optional nonsecurity preview release like 2024-09 (KB5043178), or<br>- A subsequent monthly security update like 2024-10 (KB5044284) | - A subsequent monthly security update like 2025-01 (KB5050009), or<br>- A subsequent optional nonsecurity release like 2024-11 (KB5046740) |

#### Device needs FoD or language pack customization

Installing FoDs or language packs requires the full cumulative update payload. Sometimes, it can be split across files associated with each preceding checkpoint cumulative update. To customize FoDs or language packs for offline media, install all prior checkpoint cumulative updates and the target cumulative update regardless of whether the device already had any of the prior checkpoint cumulative updates installed. You must use DISM to do this.

1. Copy the `.msu` files of the latest cumulative update (the target) and all prior checkpoint cumulative updates to a local folder. Ensure that there are no other `.msu` files present.
2. Mount the `install.wim` file.
3. Run `DISM /add-package` with the latest `.msu` file as the sole target.
4. Run `/Cleanup-Image /StartComponentCleanup`.
5. Dismount.
6. Optional: Run `DISM /export-image` to optimize the image size.

#### Device doesn't have the latest checkpoint cumulative update and doesn't need customization

Devices that aren't on the latest checkpoint cumulative update and don't need FoD/language pack customization can use one of the two installation methods described in Installing checkpoint cumulative updates.

If there are four total checkpoint cumulative updates available and the device already has the first one installed, DISM installs only the updates needed and in the correct order.
