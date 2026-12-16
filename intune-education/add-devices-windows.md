---
source: https://learn.microsoft.com/intune-education/add-devices-windows
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "iusEm6K8wSc/GxDkvQtVNhOKEwk="
last_modified: Sat, 05 Dec 2026 20:44:58 GMT
learn_updated_at: 2026-06-12T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune-education/add-devices-windows
sha256: 0c183e26a2fa987042d99b69e953e968c3d931c9d9750834cee54339b2c146ee
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Overview of device enrollment for Windows - Intune for Education

After you set up Intune for Education with your information, such as student records, apps, and settings for devices, you can add school devices. New devices connect with and enroll in Intune during initial device setup. There are two ways to add and enroll devices:

- Provisioning package
- Windows Autopilot

This article provides an overview of how to add Windows client devices to Intune for Education, and describes enrollment options and best practices.

## Prerequisites

Important

On October 14, 2025, Windows 10 reached end of support and no longer receives quality and feature updates. Windows 10 is an allowed version in Intune. Devices running this version can still enroll in Intune and use eligible features, but functionality isn't guaranteed and can vary.

A Microsoft Entra ID P1 license is required. This license is included with Microsoft 365 A1 and Intune for Education.

A reliable internet connection is required. If you have a low-bandwidth network, set up devices by using a provisioning package. By using Autopilot, the configuration is minimal and students can set up devices on their home network. The provisioning time for both methods increases based on the number of concurrent device setups, network bandwidth, and size of required apps.

For more information, see:

- [Microsoft Entra ID licensing](/en-us/entra/fundamentals/licensing)
- [Windows Autopilot networking requirements](/en-us/autopilot/networking-requirements)

## Provisioning package overview

A provisioning package (.ppkg) is a file that contains configuration settings. Use it to quickly and efficiently configure Windows client devices without installing a new image. This method ensures that school devices have a standard set of apps and settings when students start using them. Run the package file on the desktop to deploy it, or insert a USB key with the saved package during the Windows Out of Box Experience (OOBE). Devices are ready for sign-in and school use when students or teachers receive them. Use provisioning packages for bulk enrollment and shared device scenarios.

Tip

Even if you're using custom OS images to configure the initial apps and settings, you can create a provisioning package for the sole purpose of enrolling devices in Microsoft Intune.

Use Windows Configuration Designer or the Set up School PCs app to create a provisioning package. Both tools guide you through the configuration process. Devices continue to sync with Intune in the background after provisioning. You can track provisioning progress on the Enrollment Status Page to ensure all required mobile device management policies and apps are delivered before student use.

For bulk enrollment, remember that the bulk enrollment token expires 180 days after you create it. To continue using the same provisioning package, update the token before it expires. After the token expires, you must update the token or create a new provisioning package.

To prepare a provisioned device for a new student, school year, or scenario, reapply the provisioning package. Use Windows Autopilot Reset to retain Microsoft Intune enrollment. You don't need to register devices with Autopilot to use Windows Autopilot Reset.

For more information, see:

- [What is Set up School PCs?](/en-us/education/windows/use-set-up-school-pcs-app)
- [Windows Configuration Designer](/en-us/windows/configuration/provisioning-packages/provisioning-install-icd)
- [Bulk enrollment for Windows devices](/en-us/mem/intune/enrollment/windows-bulk-enroll)
- [Provisioning packages - Windows](/en-us/windows/configuration/provisioning-packages/provisioning-packages)

## Windows Autopilot overview

Windows Autopilot is a collection of technologies that simplifies the setup and configuration of new school devices. You can deploy *Windows Autopilot-registered devices* with required school apps and settings. This method removes the need for imaging. Devices are ready for sign-in and use when students and teachers connect to Wi-Fi. To set up devices by using Windows Autopilot:

1. Register the device with Autopilot in the Microsoft Intune admin center or [Partner center](https://partner.microsoft.com/dashboard/home).
2. Create and assign an Autopilot deployment profile, Enrollment Status Page (ESP) profile, apps, and policies.

Make sure there's a reliable internet connection at your enrollment site, especially if you're enrolling more than one device at the same time. To reduce setup time for students and teachers, use Windows Autopilot to preprovision devices, or work with an OEM or Microsoft partner to preinstall apps and policies.

You can set up Windows Autopilot in Intune for Education or the Microsoft Intune admin center. For more information and how-to guides, see:

- [Set up Windows Autopilot - Intune for Education](windows-autopilot-setup)
- [Overview - Windows Autopilot](/en-us/autopilot/overview)
- [Windows Autopilot for pre-provisioned deployment](/en-us/autopilot/pre-provision#prerequisites)

## When to use provisioning package vs. Windows Autopilot

Use the following table to assess your own school's environment and setup needs, and compare provisioning methods.

| Points to consider | Provisioning package | Windows Autopilot |
| --- | --- | --- |
| Licensing | A Microsoft Entra ID P1 license is required. | A Microsoft Entra ID P1 license is required. |
| Custom OS images | You can use custom OS images to configure initial apps and settings. | You can [preprovision Autopilot devices](/en-us/autopilot/pre-provision), which lets you, a Microsoft partner, or OEM preinstall apps and policies. Devices must remain in the OOBE after you apply the images, because Autopilot provisioning only kicks in during the OOBE. |
| IT staff | IT staff unboxes the device, powers on the device, and configures the device. | Autopilot provisioning is optimized for limited engagement from IT staff, so students and teachers can unbox the device, turn on the device, and complete the initial configuration. |
| OEM and partners | A partner can enroll devices on behalf of your school. | An OEM or partner can enroll devices on behalf of your school. They must first register device IDs in the Windows Autopilot service. To further reduce IT engagement and end-user provisioning time, they can [preprovision devices](/en-us/autopilot/pre-provision). |
| Device user | Commonly used for shared devices, but also supported on devices associated with a single user. A [primary user](/en-us/mem/intune/remote-actions/find-primary-user#what-is-the-primary-user) isn't assigned. | User-driven mode is commonly used for devices assigned to a single user. Self-deploying mode is commonly used for shared devices. |
| Apps | For information about supported apps, see [Provision PCs with apps](/en-us/windows/configuration/provisioning-packages/provision-pcs-with-apps). Silent installation is required for Win32 apps and must be configured in the provisioning package. | All [app types](/en-us/mem/intune/apps/apps-add) are supported. To further reduce deployment time and network load during deployment, preprovision devices, and enable silent installation for Win32 apps. |
| Network | A reliable internet connection is required. Best for low-bandwidth networks. | A reliable internet connection is required. Network bandwidth consumption depends on the number of concurrent device setups and size of required apps. Students can set up devices on their home network. |
| First day of class | Devices are ready for sign-in and use immediately. | Students connect the device to Wi-Fi and complete the remaining setup steps. To further reduce end-user steps, preprovision devices. |
