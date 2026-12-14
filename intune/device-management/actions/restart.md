---
source: https://learn.microsoft.com/intune/device-management/actions/restart
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "nwAM27dvyjctoLOV82kNW2lV0rk="
last_modified: Fri, 04 Dec 2026 21:00:03 GMT
learn_updated_at: 2026-09-28T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-management/actions/restart
sha256: fd0f27d6af8ce5fb1180ea2c5e2d16717b693986ec490941043b469d261c2c77
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Device Action: Restart - Microsoft Intune

The *restart* action triggers a restart (usually begins within 5 minutes) and might not show a warning to the signed-in user.

Important

The restart depends on the device receiving a push notification. If the device is offline or push notifications are blocked, the restart is delayed until connectivity resumes.

## Prerequisites

![](../../media/icons/16/devices.svg)**Device platform requirements**

>
> This action supports the following platforms:
>
> - Android Enterprise corporate-owned Dedicated (COSU)
> - Android Enterprise corporate-owned Fully Managed (COBO)
> - Android Open Source Project (AOSP)
> - ChromeOS (kiosk mode or managed guest session)
> - iOS/iPadOS in [Supervised Mode](/en-us/intune/intune-service/remote-actions/device-supervised-mode)
> - macOS
> - tvOS 10.2+ in [Supervised Mode](/en-us/intune/intune-service/remote-actions/device-supervised-mode)
> - Windows
>

::: zone pivot="chromeos"

Note

Restart is only available for kiosk devices and managed guest session devices. The restart fails on any other type of device. For more information, see [Kiosk apps, managed guest sessions, and smart cards](https://support.google.com/chrome/a/topic/6128720?) (opens Google Chrome Enterprise Help).

::: zone-end

![](../../media/icons/16/rbac.svg)**Roles requirements**

>
> To run this action, use an account with at least one of the following roles:
>
> - [Help Desk Operator](/en-us/intune/fundamentals/role-based-access-control/ref-built-in-roles#help-desk-operator)
> - [School Administrator](/en-us/intune/fundamentals/role-based-access-control/ref-built-in-roles#school-administrator)
> - [Endpoint Security Manager](/en-us/intune/fundamentals/role-based-access-control/ref-built-in-roles#endpoint-security-manager)
> - [Custom role](/en-us/intune/fundamentals/role-based-access-control/create-custom-role) that includes:
>     - The permission **Remote tasks/Reboot now**
>     - Permissions that provide visibility into and access to managed devices in Intune (for example, Organization/Read, Managed devices/Read)
>

## How to restart a device from the Intune admin center

1. In the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select [**Devices**](https://go.microsoft.com/fwlink/?linkid=2109431#view/Microsoft_Intune_DeviceSettings/DevicesMenu/%7E/overview) &gt; [**All devices**](https://go.microsoft.com/fwlink/?linkid=2109431#view/Microsoft_Intune_DeviceSettings/DevicesMenu/%7E/allDevices).
2. From the devices list, select a device.
3. At the top of the device overview pane, find the row of action icons. Select **Remote actions** &gt; **Restart** &gt; **Yes**.

::: zone pivot="windows,ios"

## User experience

::: zone-end

::: zone pivot="ios"

A passcode-locked device can't reconnect to Wi-Fi until the user unlocks it. Apple encrypts saved Wi-Fi credentials until unlock. Until then, Intune can't communicate with the device.

::: zone-end

::: zone pivot="windows"

When the 5‑minute restart timer starts, Windows attempts to show the notification: *Your device administrator has scheduled a reboot.* Delivering the restart command requires Windows Notification Services (WNS).

For more information about WNS, see [Network endpoint requirements](../../fundamentals/endpoints#windows-push-notification-services-wns-dependencies).

::: zone-end

## Reference links

::: zone pivot="windows"

- Configuration service provider (CSP) used to initiate the action: [Reboot CSP](/en-us/windows/client-management/mdm/reboot-csp)

::: zone-end

- Microsoft Graph API: [rebootNow action](/en-us/graph/api/intune-devices-manageddevice-rebootnow)
