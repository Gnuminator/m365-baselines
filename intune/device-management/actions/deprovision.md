---
source: https://learn.microsoft.com/intune/device-management/actions/deprovision
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "xyRT9b+3ujFaMionsrqtgRWTcEE="
last_modified: Fri, 04 Dec 2026 08:29:24 GMT
learn_updated_at: 2026-05-05T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-management/actions/deprovision
sha256: e18662a0b2294c4bb2983e8e6f033c542b84c401167b008461e4687dfaf17a2b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Device Action: Deprovision - Microsoft Intune

The *deprovision* device action in Microsoft Intune enables IT administrators to remove Google Admin policies from ChromeOS devices that are no longer in use by the organization.

## Prerequisites

![](../../media/icons/16/devices.svg)**Device platform requirements**

>
> This action supports the following platforms:
>
> - ChromeOS
>

![](../../media/icons/16/rbac.svg)**Roles requirements**

>
> To run this action, use an account with at least one of the following roles:
>
> - [Help Desk Operator](/en-us/intune/fundamentals/role-based-access-control/ref-built-in-roles#help-desk-operator)
> - [School Administrator](/en-us/intune/fundamentals/role-based-access-control/ref-built-in-roles#school-administrator)
> - [Custom role](/en-us/intune/fundamentals/role-based-access-control/create-custom-role) that includes:
>     - The permission **Remote tasks/Retire**
>     - Permissions that provide visibility into and access to managed devices in Intune (for example, Organization/Read, Managed devices/Read)
>

## How to deprovision a device from the Intune admin center

1. In the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select [**Devices**](https://go.microsoft.com/fwlink/?linkid=2109431#view/Microsoft_Intune_DeviceSettings/DevicesMenu/%7E/overview) &gt; [**All devices**](https://go.microsoft.com/fwlink/?linkid=2109431#view/Microsoft_Intune_DeviceSettings/DevicesMenu/%7E/allDevices).
2. From the devices list, select a device.
3. At the top of the device overview pane, find the row of action icons. Select **Deprovision**. To confirm, select **Yes**.

After you deprovision a device, it remains in the Intune admin center and the Google Admin console. In the **System info** pane, the device status changes to **Deprovisioned**. The device can't be enrolled again until you restore it to factory settings. For more information about the deprovision action, such as how to select the best reason for deprovisioning, see the [Chrome Enterprise and Education Help documentation](https://support.google.com/chrome/a/answer/3523633?).

## Reference links

- Microsoft Graph API: [deprovision action](/en-us/graph/api/intune-devices-manageddevice-deprovision)
