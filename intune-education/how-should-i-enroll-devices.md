---
source: https://learn.microsoft.com/intune-education/how-should-i-enroll-devices
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "REdxuuBx9st5bKAtGIdM8eNx0r0="
last_modified: Sat, 05 Dec 2026 20:45:10 GMT
learn_updated_at: 2026-06-12T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune-education/how-should-i-enroll-devices
sha256: 86b2e5305f4a668cb6a261f1287cc4d4f4e78fd9d2df2f2cf8d41a281fa1e811
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How should I enroll my devices? - Intune for Education

**Applies to**:

- iOS
- Windows

Intune for Education supports several enrollment methods for iOS and Windows devices. Use this article to compare your options and find the best fit for your school.

| Enrollment method | Platform | Best for |
| --- | --- | --- |
| Set up School PCs app | Windows | Bulk-configuring school-owned PCs using a USB provisioning package. |
| Apple Automated Device Enrollment | iOS | Automatically enrolling school-owned iPads at first power-on. |
| Enrollment managers | Windows | Distributing large-scale enrollment across IT staff or trusted faculty. |
| User self-enrollment | Windows | Letting trusted users, such as teachers, enroll their own devices. |
| Automatic enrollment | Windows | Automatically enrolling devices when users sign in with their school account. |

## Run the Set up School PCs app

Use the [Set up School PCs app](/en-us/education/windows/use-set-up-school-pcs-app) to create and upload a single set of school-optimized settings to each of your Windows PCs. The app guides you through how to create an installation package that's appropriate for school. After you're done configuring settings for your network and devices, the app saves the package to a USB drive. Insert the USB drive directly into each student PC to automatically set up the device for students.

The app is compatible on PCs running:

- Windows 10, version 1703 and later
- Windows 11
- Windows 11 SE

Important

On October 14, 2025, Windows 10 reached end of support and no longer receives quality and feature updates. Windows 10 is an allowed version in Intune. Devices running this version can still enroll in Intune and use eligible features, but functionality isn't guaranteed and can vary.

When you're ready to create and apply a provisioning package, see [Use Set up School PCs app](/en-us/education/windows/suspcs/provisioning-package). To learn more about the app's functionality, see [Technical reference for the Set up School PCs app](/en-us/education/windows/suspcs/reference).

## Give school faculty enrollment manager permissions

If you have a large number of devices to enroll, add *enrollment managers* to your school's Intune subscription. Enrollment managers are staff members with permission to enroll up to 1,000 devices on behalf of your school, which helps distribute the workload across IT staff or trusted faculty. For more information, see [Add enrollment managers](add-enrollment-managers).

## Allow users to enroll their own devices

You can allow trusted users, such as teachers, to enroll their own devices. When a user signs in with their school account, their device automatically joins Microsoft Entra ID and can enroll in Intune without IT intervention. For more information, see [Automatic enrollment via Microsoft Entra join](/en-us/intune/solutions/education/tutorial-school-deployment/enroll-entra-join).

## Enable automatic enrollment

To automatically enroll Windows devices, you must set up automatic enrollment in the Microsoft Intune admin center. Automatic enrollment connects Microsoft Entra ID and Intune so that when a user signs in with their school account, their device automatically enrolls with Intune. For more information about automatic enrollment, see [Enable Windows automatic enrollment](/en-us/intune/device-enrollment/windows/enable-automatic-mdm).

Tip

When you configure device settings for devices enrolling through automatic enrollment, we recommend that you set the maximum number of devices in the Microsoft Entra admin center to **Unlimited**. For more information about this setting, see [Configure device settings](/en-us/entra/identity/devices/manage-device-identities#configure-device-settings).

## Enroll iOS devices with Apple School Manager

Use [Apple School Manager](https://school.apple.com/) with Apple Automated Device Enrollment to automatically enroll school-owned iPads when they're powered on for the first time. After you set up iOS device management in Intune for Education and sync your Apple MDM server tokens, devices enroll automatically through Setup Assistant without requiring users to take any enrollment steps.

For more information, see [Enroll iOS devices in Intune for Education](add-devices-ios-edu).
