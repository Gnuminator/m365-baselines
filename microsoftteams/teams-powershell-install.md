---
source: https://learn.microsoft.com/microsoftteams/teams-powershell-install
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "7/rqYuJ2IhM8znj4wIML966fHbg="
last_modified: Fri, 04 Dec 2026 07:43:44 GMT
learn_updated_at: 2026-09-16T02:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/teams-powershell-install
sha256: 57f9446bd8098bbd6f9b4d6f27fffc34eb9067ca0afad89fcee25701b337a22e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Install Microsoft Teams PowerShell - Microsoft Teams

This article explains how to install the Microsoft Teams PowerShell module using PowerShell Gallery.

## Requirements

Microsoft Teams PowerShell module requires Windows PowerShell 5.1 or PowerShell 7.2 or later on all platforms. Install the [latest version of PowerShell](/en-us/powershell/scripting/install/installing-powershell) available for your operating system.

To check your PowerShell version, run the following command from within a PowerShell session:

```powershell
$PSVersionTable.PSVersion
```

We recommend that you use the Install-Module cmdlet to install the Microsoft Teams PowerShell module.

If PowerShell Gallery (PSGallery) isn't configured as a trusted repository for **PowerShellGet**, the first time you use the PSGallery you see the following message:

```console
Untrusted repository

You are installing the modules from an untrusted repository. If you trust this repository, change
its InstallationPolicy value by running the `Set-PSRepository` cmdlet.

Are you sure you want to install the modules from 'PSGallery'?
[Y] Yes  [A] Yes to All  [N] No  [L] No to All  [S] Suspend  [?] Help (default is "N"):
```

Answer **Yes** or **Yes to All** to continue with the installation.

## Installing using the PowerShellGallery

Microsoft Teams PowerShell module is currently supported for use with Windows PowerShell 5.1 or PowerShell 7.2 or later. Follow these steps to install the module with Windows PowerShell 5.1 for example:

1. Update to [Windows PowerShell 5.1](/en-us/powershell/scripting/windows-powershell/install/installing-windows-powershell#upgrading-existing-windows-powershell). If you're on Windows 10 version 1607 or higher, you already have PowerShell 5.1 installed.
2. Install [.NET Framework 4.7.2](/en-us/dotnet/framework/install) or later.
3. Run the following command to install the latest PowerShellGet:

    ```powershell
    Install-Module -Name PowerShellGet -Force -AllowClobber
    ```
4. Install the Teams PowerShell Module.

    ```powershell
    Install-Module -Name MicrosoftTeams -Force -AllowClobber
    ```

## Offline Installation

In some environments, it's not possible to connect to the PowerShell Gallery. In those situations, follow these [manual installation steps](https://aka.ms/psgallery-manualdownload).

## Sign in

To start working with Microsoft Teams PowerShell module, sign in with your Azure credentials.

```PowerShell
Connect-MicrosoftTeams
```

## Update Teams PowerShell Module

To update any PowerShell module, you should use the same method used to install the module. For example, if you originally used Install-Module, then you should use [Update-Module](/en-us/powershell/module/powershellget/update-module) to get the latest version.

```powershell
Update-Module MicrosoftTeams
```

Warning

If Teams PowerShell has already been imported into your PowerShell session, updating the module will fail. Close PowerShell and re-open a new elevated PowerShell session.

## Uninstall Teams PowerShell

To uninstall Microsoft Teams PowerShell, open a new PowerShell session and use the below method:

```powershell
Uninstall-Module MicrosoftTeams

# Uninstall all versions of the module
Uninstall-Module MicrosoftTeams -AllVersions
```
