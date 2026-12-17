---
source: https://learn.microsoft.com/intune/user-help/enrollment/enroll-linux
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "8RACQIDMUWrfKlrqcCJQJhK7000="
last_modified: Fri, 04 Dec 2026 03:01:58 GMT
learn_updated_at: 2026-11-11T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/user-help/enrollment/enroll-linux
sha256: f0ff571c0a9306e0d654131f0e0f5edd8a18cef5238fa23ed386af4d8a9b724d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enroll a Linux device in Intune - Microsoft Intune

Enroll a Linux device in Microsoft Intune to get secure access to work or school resources in Microsoft Edge. This article describes how to enroll and register a work or school-provided device on your organization's network.

## System requirements

Enrollment is supported on the following versions of Linux:

- Ubuntu Desktop, version 24.04 LTS or 26.04 LTS (physical, Azure VM, or Hyper-V machine with x86/64 CPUs)
- RedHat Enterprise Linux 9
- RedHat Enterprise Linux 10

Devices must be configured with a GNOME graphical desktop environment, which is automatically included with Ubuntu Desktop, version 24.04 LTS and 26.04 LTS.

Linux devices enrolled with Microsoft Intune are considered corporate-owned devices. Device enrollment isn't supported with personal devices.

We recommend enabling encryption when you first install Ubuntu Desktop on your device. Your organization may require your device to be encrypted, and it's easiest to encrypt the device during OS installation. For help with setting up Ubuntu Desktop, see the following resources on the Ubuntu website:

- [Ubuntu desktop downloads](https://ubuntu.com/download/desktop)
- [How to install Ubuntu desktop](https://ubuntu.com/tutorials/install-ubuntu-desktop#1-overview)

## Prerequisites

Install these apps on your device prior to enrollment:

- [Microsoft Edge web browser, version 102.*X* or later](https://www.microsoft.com/edge): The Edge browser is used to access your organization's websites and other online resources.
- [Microsoft Intune app](../company-portal/intune-app-linux): The Linux version of the Microsoft Intune app is used for enrollment. The Intune app registers your device with your org and enrolls it in Intune.

Note

When a new update becomes available for the Microsoft Intune app, your device might briefly register again during the update. You don’t need to take any action when that happens.

## Enroll device

Follow these steps to register a Linux device on your organization's network.

1. Open the Microsoft Intune app.
2. Sign in with your work or school account.
3. Review the pre-enrollment screens. Then select **Next** to begin enrollment.
4. Wait a few minutes while the Intune app enrolls your device.
    1. If instructed to, update the settings on your device to meet your organization's security requirements.
    2. An on-screen confirmation appears when your device is enrolled and ready-to-use for work. You can begin using your device for work right away.
    3. Sign in to Microsoft Edge with your work or school account to access your org's internal websites.

Note

Ubuntu on WSL2 is not a supported scenario.
