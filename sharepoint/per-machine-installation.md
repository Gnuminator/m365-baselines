---
source: https://learn.microsoft.com/sharepoint/per-machine-installation
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "9ua0LCmKSUd44PffyzpseIZYuRw="
last_modified: Fri, 04 Dec 2026 04:17:34 GMT
learn_updated_at: 2025-11-17T04:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/per-machine-installation
sha256: ecb6118deda0d0a5b916ebc2c7e0ee0fb74de7ac6f19a4b82f873c937017b704
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Install the sync app per-machine (Windows) - SharePoint in Microsoft 365

By default, the OneDrive sync app installs per-user, meaning that you need to install the app for each user on a machine. With the per-machine installation option, you need to install the app once on a PC. This option is especially useful for computers with multiple users and for when you don't want executable files running from a user profile.

Other than where the sync app is installed, the behavior is the same.

## Updates

The OneDrive sync app with the installation option of either per-machine or per-user both use the [same release notes](https://support.office.com/article/845dcf18-f921-435e-bf28-4e24b95e5fc0), support the same update rings, and update in the same time-frame. [More info about the sync app update process](sync-client-update-process).

If you're moving from per-user to per-machine, update settings aren't affected.

## Requirements

The per-machine installation's system requirements are the same as the per-user installation.

The per-machine installation option supports syncing OneDrive and SharePoint files in Microsoft 365 and in SharePoint Server 2019.

The per-machine installation option provides automatic transitioning from the [previous OneDrive sync app (Groove.exe)](transition-from-previous-sync-client).

## Deployment instructions

1. Download OneDriveSetup.exe.
2. Run "OneDriveSetup.exe /allusers" from a command prompt window (which results in a User Account Control prompt) or by using Microsoft Endpoint Configuration Manager.

- The per-user option installs OneDrive for each user account on a PC under the %localappdata% folder.
- The per-machine option installs OneDrive under the "Program Files (x86)" or "Program Files" directory (depending on the OS architecture).

When setup completes, OneDrive starts. If accounts were added on the computer, they're migrated automatically.

## Verify per-machine installation

To verify that you have the per-machine installation, you can use the following registry detection rule in Configuration Manager:

| Field | Value |
| --- | --- |
| Hive | HKEY\_LOCAL\_MACHINE |
| Key | SOFTWARE\Microsoft\OneDrive |
| Name | Version |
| 32-bit on 64-bit | TRUE |
| Type | REG\_SZ |
| Value | 19.043.0304.0007 |

## Revert back to the per-user sync app

We don't support automated migration from per-machine to per-user. To revert back after installing per-machine, uninstall the sync app and [install the latest released version](https://go.microsoft.com/fwlink/?linkid=844652) without the "/allusers" parameter.
