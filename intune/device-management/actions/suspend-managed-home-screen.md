---
source: https://learn.microsoft.com/intune/device-management/actions/suspend-managed-home-screen
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "8VJ/VxsB/qThGt/fxe6eEMywkGE="
last_modified: Fri, 04 Dec 2026 21:45:22 GMT
learn_updated_at: 2026-11-12T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-management/actions/suspend-managed-home-screen
sha256: 8ad91099e292701de2c4e3550c33823ff4dd5efa5a380b747efd4a577d8ab58b
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Device Action: Suspend Managed Home Screen - Microsoft Intune

The *suspend Managed Home Screen* device action in Intune temporarily disables the Managed Home Screen on a device. When the Managed Home Screen is suspended, the device will no longer enforce the Managed Home Screen policies, and the user will have access to the standard home screen and apps.

## Prerequisites

![](../../media/icons/16/devices.svg)**Device platform requirements**

>
> This action supports the following platforms:
>
> - Android Enterprise corporate-owned Fully Managed (COBO)
> - Android Enterprise corporate-owned Dedicated (COSU)
>

![](../../media/icons/16/rbac.svg)**Roles requirements**

>
> To run this action, use an account with at least one of the following roles:
>
> - [Help Desk Operator](/en-us/intune/fundamentals/role-based-access-control/ref-built-in-roles#help-desk-operator)
> - [School Administrator](/en-us/intune/fundamentals/role-based-access-control/ref-built-in-roles#school-administrator)
> - [Custom role](/en-us/intune/fundamentals/role-based-access-control/create-custom-role)that includes:
>     - The permission **Remote tasks/Temporarily Suspend Managed Home Screen**
>     - Permissions that provide visibility into and access to managed devices in Intune (for example, Organization/Read, Managed devices/Read)
>

![](../../media/icons/16/configuration.svg)**Device configuration requirements**

>
> To run this action, the **Alarms & Reminders** permission must be granted to the Managed Home Screen.
>
> For more information, see [Configure permissions for the Managed Home Screen (MHS) on Android Enterprise devices using Microsoft Intune](../../device-configuration/templates/configure-managed-home-screen-permissions-android).

## How to suspend the managed home screen from the Intune admin center

1. In the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select [**Devices**](https://go.microsoft.com/fwlink/?linkid=2109431#view/Microsoft_Intune_DeviceSettings/DevicesMenu/%7E/overview) &gt; [**All devices**](https://go.microsoft.com/fwlink/?linkid=2109431#view/Microsoft_Intune_DeviceSettings/DevicesMenu/%7E/allDevices).
2. From the devices list, select a device.
3. At the top of the device overview pane, find the row of action icons. Select **Remote actions** &gt; **Suspend Managed Home Screen**.

## User experience

Once the Managed Home Screen is suspended, the device will no longer enforce the Managed Home Screen policies, and the user will have access to the standard home screen and apps.

## Reference links

- Microsoft Graph API: [managedDevice resource type](/en-us/graph/api/resources/intune-devices-manageddevice)
- Microsoft Graph API: [suspendManagedHomeScreen action](/en-us/graph/api/intune-devices-manageddevice-suspendmanagedhomescreen)
