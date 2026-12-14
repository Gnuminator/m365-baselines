---
source: https://learn.microsoft.com/intune/device-management/actions/lost-mode
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "TJ2NQLfXSX39H0lY4Nnb5vkTWKM="
last_modified: Fri, 04 Dec 2026 19:57:49 GMT
learn_updated_at: 2026-09-28T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-management/actions/lost-mode
sha256: ce71ca4b87dd8b3f99907a6de35dd8a5d62497b09755ff1f851d71d9a1b9f736
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Device Action: Lost Mode - Microsoft Intune

The *Lost Mode* device action in Microsoft Intune allows IT administrators to remotely lock and track lost or stolen devices. When activated, Lost Mode displays a custom message and contact phone number on the device's lock screen—helping facilitate recovery while protecting corporate data.

::: zone pivot="ios"

Once enabled, the device is locked and can't be accessed until Lost Mode is disabled by an administrator. While in Lost Mode, the device's location can also be tracked with the **[Locate device](locate)** action, making it easier to recover.

::: zone-end

::: zone pivot="chromeos"

Chrome Enterprise and the Google Admin console refer to devices in lost mode as *disabled*. For more information about how to disable a device, see the Chrome Enterprise and Education Help documentation.

::: zone-end

## Prerequisites

![](../../media/icons/16/devices.svg)**Device platform requirements**

>
> This action supports the following platforms:
>
> - iOS/iPadOS in [Supervised Mode](../../device-enrollment/apple/enable-supervised-mode)
> - ChromeOS
>

![](../../media/icons/16/rbac.svg)**Roles requirements**

>
> To run this action, at a minimum, use an account that has one of the following roles:
>
> - [Help Desk Operator](/en-us/intune/fundamentals/role-based-access-control/ref-built-in-roles#help-desk-operator)
> - [School Administrator](/en-us/intune/fundamentals/role-based-access-control/ref-built-in-roles#school-administrator)
> - [Custom role](/en-us/intune/fundamentals/role-based-access-control/create-custom-role) that includes:
>     - The permissions **Remote tasks/Enable lost mode**, **Remote tasks/Disable lost mode**
>     - Permissions that provide visibility into and access to managed devices in Intune (for example, Organization/Read, Managed devices/Read)
>

## How to enable Lost Mode from the Intune admin center

1. In the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select [**Devices**](https://go.microsoft.com/fwlink/?linkid=2109431#view/Microsoft_Intune_DeviceSettings/DevicesMenu/%7E/overview) &gt; [**All devices**](https://go.microsoft.com/fwlink/?linkid=2109431#view/Microsoft_Intune_DeviceSettings/DevicesMenu/%7E/allDevices).
2. From the devices list, select a device.
3. At the top of the device overview pane, find the row of action icons. Select **Locate** &gt; **Lost mode (supervised only)**.
4. Under **Lost mode**, select **Enable**.
5. In the **Message to display on lock screen**, type a message to display on the device's lock screen.
6. Optionally, enter a phone number in the **Phone number to display** box.
7. Select **OK** to save your changes.

Tip

In the message you enter to show on the lock screen, include specific details to return the lost device.

## User experience

When you enable Lost Mode, the device is locked. The custom message and phone number you specify are displayed on the lock screen, helping facilitate recovery. While Lost Mode is active, the user can't access the device.

::: zone pivot="ios"

To locate the device during this time, use the [Locate device](locate) action in the admin center.

Note

Some built-in device functionalities might still work. For example, Siri might still be used to make calls unless it's disabled.

## How to disable Lost Mode from the Intune admin center

1. In the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select [**Devices**](https://go.microsoft.com/fwlink/?linkid=2109431#view/Microsoft_Intune_DeviceSettings/DevicesMenu/%7E/overview) &gt; [**All devices**](https://go.microsoft.com/fwlink/?linkid=2109431#view/Microsoft_Intune_DeviceSettings/DevicesMenu/%7E/allDevices).
2. From the devices list, select a device, and then **Lost mode (supervised only)**.
3. Under **Lost mode**, select **Disable**.
4. Select **OK** to save your changes.

::: zone-end

## Reference links

- Microsoft Graph API:
    - [enableLostMode action](/en-us/graph/api/intune-devices-manageddevice-enablelostmode)
    - [disableLostMode action](/en-us/graph/api/intune-devices-manageddevice-disablelostmode)
