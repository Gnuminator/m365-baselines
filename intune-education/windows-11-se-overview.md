---
source: https://learn.microsoft.com/intune-education/windows-11-se-overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "QCbK6EpnKiOllY+BuoYhJR223fM="
last_modified: Sat, 05 Dec 2026 20:45:18 GMT
learn_updated_at: 2026-06-12T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune-education/windows-11-se-overview
sha256: ebdcb3459fd3b7bbb23a0881f7200b04439a9dc387f2f35bca51a3618763d452
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows 11 SE in Intune for Education - Intune for Education

Windows 11 SE is a cloud-first operating system that's optimized for use in classrooms, grades K-8. Like Intune for Education, Windows 11 SE prioritizes productivity, student privacy, and learning. It offers the power and reliability of Windows 11, with a simplified design that's optimized for low-cost devices.

Use Intune for Education to set up and remotely manage devices running Windows 11 SE. Intune for Education provides nearly the same enrollment and configuration experience for Windows 11 SE as it does for Windows 11 devices. This article describes what to expect when managing Windows 11 SE devices and highlights differences from Windows 11 device management.

## Enrollment

Intune for Education supports the same enrollment process for all Windows devices. The only difference is that when you create a provisioning package by using the Set up School PCs app, you must select Windows 11 SE as the operating system. For more information, see [Use the Set up School PCs app](/en-us/education/windows/suspcs/#create-the-provisioning-package).

### Windows Autopilot

You can use Windows Autopilot to set up Windows 11 SE devices in your organization.

Manual Autopilot registration is supported. However, you can't use Microsoft Configuration Manager or Windows PowerShell to capture hardware hashes from devices running Windows 11 SE.

Work with an OEM, partner, or device reseller to register devices. For more information about how to set up Autopilot and Autopilot deployment profiles on school devices, see [Set up devices with Autopilot](windows-autopilot-setup).

## Device settings

Most Windows device settings in Intune for Education that are supported on Windows 11 are also supported on Windows 11 SE. Support differs for the following settings:

| Setting | Windows 11 | Windows SE | Docs link |
| --- | --- | --- | --- |
| Windows Edition to upgrade to | ✔️ | ❌ Upgrade via product key isn't supported. | For more information, see [Intune for Education updates and upgrade settings](all-edu-settings-windows#updates) |
| Apply custom Start menu layout | ✔️ | ❌ The default layout is already optimized for school use. You can [customize the layout using the ConfigureStartPins policy](/en-us/windows/configuration/start/layout) in Microsoft Intune. | For more information, see [Intune for Education Start menu settings](all-edu-settings-windows#start-menu). |
| Silently move Windows Known Folders to OneDrive | ✔️ | ✔️ Intune for Education automatically enables this setting on Windows 11 SE devices. | For more information, see [Intune for Education OneDrive and Storage settings](all-edu-settings-windows#onedrive-and-storage). |

## App deployment

To install apps on enrolled devices running Windows 11 SE, prepare and add the apps to Microsoft Intune as Win32 apps. You can continue to assign and manage Win32 apps in Microsoft Intune, or assign them directly in Intune for Education. For more information about how to prepare an app, see [Prepare Win32 app content for upload](/en-us/intune/app-management/deployment/create-win32-package). Once you have the app's installation package in `.intunewin` format, [add the Win32 app in Microsoft Intune](/en-us/intune/app-management/deployment/add-win32).

For more information about managing devices and apps for Windows 11 SE, see [Overview of Windows 11 SE](/en-us/education/windows/windows-11-se-overview) in the Windows for Education documentation.
