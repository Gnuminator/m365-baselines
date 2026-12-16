---
source: https://learn.microsoft.com/intune/user-help/company-portal/intune-app-linux
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "17AwsoNXzk6Ceh95EwrN3VvMdhw="
last_modified: Fri, 04 Dec 2026 03:01:50 GMT
learn_updated_at: 2026-11-11T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/user-help/company-portal/intune-app-linux
sha256: f5eb83f3e4f9a87ccc2bbffd2b50c04a18eb881895d244bc44b1cec995b6c25a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Get the Microsoft Intune app for Linux - Microsoft Intune

This article describes how to install, update, and remove the Microsoft Intune app for Linux on a personal device.

The Microsoft Intune app package is available at https://packages.microsoft.com/. For more information about how to use, install, and configure Linux software packages for Microsoft products, see [Linux Software Repository for Microsoft Products](/en-us/windows-server/administration/linux-package-repository-for-microsoft-software).

## Requirements

The Microsoft Intune app is supported with the following operating systems:

- Ubuntu Desktop, version 24.04 LTS or 26.04 LTS (physical or Hyper-V machine with x86/64 CPUs)
- RedHat Enterprise Linux 9
- RedHat Enterprise Linux 10

## Install Microsoft Intune app for Ubuntu Desktop

A sample script to install the Microsoft Intune app and its dependencies on your device is available on [GitHub](https://go.microsoft.com/fwlink/?linkid=2358529). Review the instructions carefully before installing.

### Uninstall app for Ubuntu Desktop

Run the following commands to uninstall the Microsoft Intune app and remove local registration data from devices running Ubuntu Desktop.

1. Remove the Intune app from your system.

    ```bash
    sudo apt remove intune-portal
    ```
2. Remove the local registration data. This command removes the local configuration data that contains your device registration.

    ```bash
    sudo apt purge intune-portal
    ```

## Install Microsoft Intune app for RedHat Enterprise Linux

A sample script to install the Microsoft Intune app and its dependencies on your device is available on [GitHub](https://go.microsoft.com/fwlink/?linkid=2358529). Review the instructions carefully before installing.

### Uninstall app for RedHat Enterprise Linux

Run the following commands to uninstall the Microsoft Intune app and remove local registration data on devices running RedHat Enterprise Linux.

1. Remove the Intune portal package.

    ```bash
    sudo dnf remove intune-portal
    ```
2. Remove local registration data.

    ```bash
    sudo rm -rf /var/opt/microsoft/mdatp
    sudo rm -rf /etc/opt/microsoft/mdatp
    sudo rm -rf /opt/microsoft/mdatp
    ```
