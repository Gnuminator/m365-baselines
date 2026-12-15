---
source: https://learn.microsoft.com/windows/configuration/shared-pc/shared-devices-concepts
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "GO17ZGjvRrziPTwDDyF8cYmPHl0="
last_modified: Fri, 04 Dec 2026 12:04:25 GMT
learn_updated_at: 2024-11-04T18:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/shared-pc/shared-devices-concepts
sha256: f471be61f7ffba6eb45fdb154a233a2cb3abd5d63934dd7b78f697eb10122156
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage multi-user and guest Windows devices

Windows allows multiple users to sign in and use the same device, which is useful in scenarios like touchdown spaces in an enterprise, temporary customer use in retail or shared devices in a school. As more users access the same device, more resources on the devices are used. This can lead to performance issues and a degraded user experience.

To optimize multi-user and guest devices, Windows provides options through a feature called *Shared PC*. These settings are designed to improve the experience for all users on the device, and to reduce the administrative overhead caused by the maintenance of multiple user profiles.

This article describes the different options available in Shared PC.

## Shared PC mode

A Windows device enabled for *Shared PC mode* is designed to be maintenance-free with high reliability. Devices configured in Shared PC mode have different settings designed to improve the experience for all users accessing a shared device.

## Account management

When *Account management* is configured, user profiles are automatically deleted to free up disk space and resources. Account management is performed both at sign-out time and during system maintenance time periods. Shared PC mode can be configured to delete accounts immediately at sign-out, based on disk space thresholds, or based on inactivity thresholds.

Important

Shared PC is designed to take advantage of maintenance time periods, which run while the device is not in use. Therefore, devices should be put to **sleep** instead of shut down, so that they can wake up to perform maintenance tasks.

Tip

While Shared PC does not configure the Windows Update client, it is recommended to configure Windows Update to automatically install updates and reboot during maintenance hours. This will help ensure the device is always up to date without interrupting users when the device is in use.

### Account models

Shared PC offers the possibility to enable a **Guest** option on the sign-in screen. The Guest option doesn't require any user credentials or authentication, and creates a new local account each time it's used with access to the desktop. A **Guest button** is shown on the sign-in screen that a user can select.

![Windows 11 sign-in screen with Guest option enabled.](images/sharedpc-guest-win11.png)

Shared PC also offers a **Kiosk** mode, which automatically executes a specific application when the kiosk account signs-in. This is useful in scenarios where the device is accessed for a specific purpose, such as test taking in a school.

![Windows 11 sign-in screen with Guest and Kiosk options enabled.](images/sharedpc-kiosk-win11se.png)

## Advanced customizations

Shared PC offers advanced customizations for shared devices, such as specific settings for education devices, low end devices, and more.

Shared devices require special considerations regarding power settings. Shared PC makes it easy to configure power settings for shared devices. The power settings are configured in the local group policy object (LGPO).

Note

For devices without Advanced Configuration and Power Interface (ACPI) wake alarms, Shared PC will override real-time clock (RTC) wake alarms to be allowed to wake the PC from sleep (by default, RTC wake alarms are off). This ensures that the widest variety of hardware will take advantage of maintenance periods.

## Additional information

- To learn how to configure Shared PC, see [Set up a shared or guest Windows device](set-up-shared-or-guest-pc).
- For a list of settings configured by the different options offered by Shared PC, see the [Shared PC technical reference](shared-pc-technical).
- For a list of settings exposed by the SharedPC configuration service provider, see [SharedPC CSP](/en-us/windows/client-management/mdm/sharedpc-csp).
- For a list of settings exposed by Windows Configuration Designer, see [SharedPC CSP](/en-us/windows/configuration/wcd/wcd-sharedpc).
