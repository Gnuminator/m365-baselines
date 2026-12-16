---
source: https://learn.microsoft.com/microsoft-365/education/guide/2-baseline/devices/baseline-devices-deploy
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "rPX8kK5VuKKUYJWeeVH4vjHZHZg="
last_modified: Fri, 11 Dec 2026 12:59:58 GMT
learn_updated_at: 2026-12-10T21:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/education/guide/2-baseline/devices/baseline-devices-deploy
sha256: 9bfb73201a6d0460a152afa6bd8f50e6229dccfaac4249ec8b2bd43ca11e9ba4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 4 - Deploy and manage devices with Intune and Intune for Education - M365 Education

![](../../images/pillars/icon-devices.png)

![](../../images/sections/baselinesm.png)

## Deploy devices

[Enroll your devices into Intune.](/en-us/mem/intune/industry/education/tutorial-school-deployment/enroll-overview?pivots=windows)

Select one of the following options to learn the next steps about the enrollment method you chose:

- [Automatic Intune enrollment via Microsoft Entra join](/en-us/mem/intune/industry/education/tutorial-school-deployment/enroll-entra-join)
- [Automatic Intune enrollment with provisioning packages](/en-us/mem/intune/industry/education/tutorial-school-deployment/enroll-package)
- [Automatic Intune enrollment with Windows Autopilot](/en-us/mem/intune/industry/education/tutorial-school-deployment/enroll-autopilot)
- [Enroll with Company Portal **iOS**](/en-us/mem/intune/industry/education/tutorial-school-deployment/enroll-ios-company-portal)
- [Enroll devices with Automated Device Enrollment **iOS**](/en-us/mem/intune/industry/education/tutorial-school-deployment/enroll-ios-ade)
- [Enroll devices with Apple Configurator **iOS**](/en-us/mem/intune/industry/education/tutorial-school-deployment/enroll-ios-apple-configurator)

## Manage devices

Microsoft Intune offers a streamlined remote device management experience throughout the school year. IT administrators can optimize device settings, deploy new applications, updates, ensuring that security and privacy are maintained.

With Intune, there are several ways to manage students' devices. Groups can be created to organize devices and students, to facilitate remote management. You can determine which applications students have access to, and fine tune device settings and restrictions. You can also monitor which devices students sign in to, and troubleshoot devices remotely.

Learn more about [managing devices with Intune](/en-us/mem/intune/industry/education/tutorial-school-deployment/manage-overview?tabs=intune).

### Remote actions

Intune allows you to perform actions on devices without having to sign in to the devices. For example, you can send a command to a device to restart or to turn off, or you can locate a device.

Learn more about [remote actions](/en-us/mem/intune/industry/education/tutorial-school-deployment/manage-overview?tabs=intune#remote-actions).

### Remote assistance

With devices managed by Intune, you can remotely assist students and teachers that are having issues with their devices.

Learn more about [remote assistance](/en-us/mem/intune/industry/education/tutorial-school-deployment/manage-overview?tabs=intune#remote-assistance).

### Device inventory and reporting

With Intune, it's possible view and report on current devices, applications, settings, and overall health. You can also download reports to review or share offline.

Learn more about [device inventory and reporting](/en-us/mem/intune/industry/education/tutorial-school-deployment/manage-overview?tabs=intune#device-inventory-and-reporting).

### Device reset options

Intune provides reset functionalities that enable IT administrators to remotely execute them:

- [Factory reset](/en-us/mem/intune/industry/education/tutorial-school-deployment/reset-wipe?tabs=intune&amp;pivots=windows#factory-reset-wipe) (also known as wipe) is used to wipe all data and settings from the device, returning it to the default factory settings.
- [Autopilot reset](/en-us/mem/intune/industry/education/tutorial-school-deployment/reset-wipe?tabs=intune&amp;pivots=windows#autopilot-reset) is used to return the device to a fully configured or known IT-approved state.

Learn more about [device reset options](/en-us/mem/intune/industry/education/tutorial-school-deployment/reset-wipe?tabs=intune&amp;pivots=windows#device-reset-options).

### Wiping and deleting a device

To completely remove a device, you need to perform the following actions:

1. If possible, perform a factory reset (wipe) of the device. If the device can't be wiped, delete the device from Intune using [these steps.](/en-us/mem/intune/remote-actions/devices-wipe#delete-devices-from-the-intune-portal)
2. If the device is registered in Autopilot, delete the Autopilot object using [these steps.](/en-us/mem/intune/remote-actions/devices-wipe#delete-devices-from-the-intune-portal)
3. Delete the device from Microsoft Entra ID using [these steps.](/en-us/mem/intune/remote-actions/devices-wipe#delete-devices-from-the-azure-active-directory-portal)

Learn more about [wiping and deleting a device](/en-us/mem/intune/industry/education/tutorial-school-deployment/reset-wipe?tabs=intune&amp;pivots=windows#wiping-and-deleting-a-device).
