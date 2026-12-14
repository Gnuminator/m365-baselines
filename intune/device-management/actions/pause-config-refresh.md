---
source: https://learn.microsoft.com/intune/device-management/actions/pause-config-refresh
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "suLInQ6lSzWnMHdrfGg1RGqFNBs="
last_modified: Fri, 04 Dec 2026 08:29:24 GMT
learn_updated_at: 2026-09-28T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-management/actions/pause-config-refresh
sha256: fe844e1b5aa9dd027c9b30e8174ef8732d34599012c77ccd4905d46702a5382d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Device Action: Pause Config Refresh - Microsoft Intune

Use the *pause Config Refresh* action in Microsoft Intune to temporarily suspend automatic policy enforcement on Windows 11 devices. This action is helpful when you need to troubleshoot, perform maintenance, or apply manual changes that shouldn't be overwritten by Intune policies.

Config Refresh is a Windows feature that periodically reapplies policy settings to ensure devices stay compliant with your defined configurations. IT admins can configure the refresh cadence to run as frequently as every 30 minutes or as infrequently as once every 24 hours (1,440 minutes).

With the pause Config Refresh action, IT admins can suspend policy refresh for a specified duration—up to 1,440 minutes. After the pause period ends, Config Refresh resumes automatically.

## Prerequisites

![](../../media/icons/16/devices.svg)**Device platform requirements**

>
> This action supports the following platforms:
>
> - Windows 11
>

![](../../media/icons/16/configuration.svg)**Device configuration requirements**

>
> To use this action, make sure devices meet the following requirements:
>
> - Config Refresh is enabled.
>
>
> To learn more, see [Config Refresh](/en-us/windows/security/book/operating-system-security-system-security#-config-refresh).

![](../../media/icons/16/rbac.svg)**Roles requirements**

>
> To run this action, use an account with at least one of the following roles:
>
> - [Intune Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#intune-administrator)
> - [Custom role](/en-us/intune/fundamentals/role-based-access-control/create-custom-role) that includes:
>     - The permission **Remote tasks/Run Pause Configuration Refresh**
>     - Permissions that provide visibility into and access to managed devices in Intune (for example, Organization/Read, Managed devices/Read)
>

## How to pause Config Refresh from the Intune admin center

1. In the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select [**Devices**](https://go.microsoft.com/fwlink/?linkid=2109431#view/Microsoft_Intune_DeviceSettings/DevicesMenu/%7E/overview) &gt; [**All devices**](https://go.microsoft.com/fwlink/?linkid=2109431#view/Microsoft_Intune_DeviceSettings/DevicesMenu/%7E/allDevices).
2. From the devices list, select a device.
3. At the top of the device overview pane, find the row of action icons. Select **Remote actions** &gt; **Pause Config Refresh**.
4. Specify the number of minutes to pause Config Refresh in the **Time period to Pause Config Refresh**. The maximum is 1,440 minutes (24 hours).
5. Select **Pause**.

Note

If Config Refresh is paused and you want to resume, then select **Pause** again for 0 minutes to resume Config Refresh enforcement.

## Reference links

- Microsoft Graph API: [pauseConfigurationRefresh action](/en-us/graph/api/intune-devices-manageddevice-pauseconfigurationrefresh) in the Microsoft Graph API documentation.
- Configuration service provider (CSP) used to initiate the action: [DMClient CSP](/en-us/windows/client-management/mdm/dmclient-csp#deviceproviderprovideridconfigrefresh)
