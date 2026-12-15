---
source: https://learn.microsoft.com/windows/deployment/usmt/usmt-overview
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "FCmNc08QWs2NUuv+AJVGrfV7OoM="
last_modified: Fri, 04 Dec 2026 08:49:54 GMT
learn_updated_at: 2025-06-04T22:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/usmt/usmt-overview
sha256: 7f49e4331a8f830ff508ec61af707ddb2037ea79103046c390ac74bcc603b628
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# User State Migration Tool (USMT) overview

The User State Migration Tool (USMT) can be used to streamline and simplify user state migration during large deployments of Windows operating systems. USMT captures user accounts, user files, operating system settings, and application settings, and then migrates them to a new Windows installation. USMT can be used for both PC replacement and PC refresh migrations. For more information, see [Common migration scenarios](usmt-common-migration-scenarios).

USMT enables the following actions:

- Configure the migration according to the organization's business needs by using the migration rule (.xml) files to control exactly which files and settings are migrated and how they're migrated. For more information about how to modify these files, see [USMT XML reference](usmt-xml-reference).
- Fit the customized migration into the automated deployment process by using the **ScanState** and **LoadState** tools, which control collecting and restoring the user files and settings. For more information, see [User State Migration Tool (USMT) command-line syntax](usmt-command-line-syntax).
- Perform offline migrations. Migrations can be run offline by using the **ScanState** command in Windows Preinstallation Environment (WinPE) or migrations can be performed from previous installations of Windows contained in **Windows.old** directories. For more information about migration types, see [Choose a migration store Type](usmt-choose-migration-store-type) and [Offline migration reference](offline-migration-reference).

## Benefits

USMT provides the following benefits to businesses that are deploying Windows operating systems:

- Safely migrates user accounts, operating system and application settings.
- Lowers the cost of deploying Windows by preserving user state.
- Reduces end-user downtime required to customize desktops and find missing files.
- Reduces help-desk calls.
- Reduces the time needed for the user to become familiar with the new operating system.
- Increases employee satisfaction with the migration experience.

## Limitations

USMT is intended for administrators who are performing large-scale automated deployments. If the user states of only a few computers are being migrated, [PCmover Express](https://go.microsoft.com/fwlink/?linkid=620915) can be used. PCmover isn't a free utility. PCmover Express is a tool created by Microsoft's partner, Laplink.

There are some scenarios in which the use of USMT isn't recommended. These scenarios include:

- Migrations that require end-user interaction.
- Migrations that require customization on a machine-by-machine basis.

## Download and install USMT

USMT is part of the Windows Assessment and Deployment Kit (Windows ADK) and can be downloaded from the following link:

[Download and install the Windows ADK](/en-us/windows-hardware/get-started/adk-install)

Once the Windows ADK installer is downloaded, run the installer, and then in the **Select the features you want to install** page, make sure **User State Migration Tool (USMT)** is selected.
