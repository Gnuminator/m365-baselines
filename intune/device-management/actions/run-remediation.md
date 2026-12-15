---
source: https://learn.microsoft.com/intune/device-management/actions/run-remediation
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "QitEKb/RIqSPVqhft/GfJ+XILws="
last_modified: Fri, 04 Dec 2026 04:20:16 GMT
learn_updated_at: 2026-10-20T22:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-management/actions/run-remediation
sha256: eab69fdf21b8899d351abd820feb2bb42c01df5bcec6324b82e66b2bbe0e09a2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Device Action: Run Remediation - Microsoft Intune

The *run remediation* action in Microsoft Intune allows IT administrators to proactively detect and resolve support issues on managed devices. This action triggers a remediation script that checks for specific conditions and applies a fix if needed—without requiring user interaction.

Use this action to address common problems such as configuration drift, missing settings, or compliance gaps. It's especially useful for maintaining device health across large environments.

## Prerequisites

![](../../media/icons/16/devices.svg)**Device platform requirements**

>
> This action supports the following platforms:
>
> - Windows
>

![](../../media/icons/16/rbac.svg)**Roles requirements**

>
> To run this action, use an account with at least one of the following roles:
>
> - [Help Desk Operator](/en-us/intune/fundamentals/role-based-access-control/ref-built-in-roles#help-desk-operator)
> - [School Administrator](/en-us/intune/fundamentals/role-based-access-control/ref-built-in-roles#school-administrator)
> - [Custom role](/en-us/intune/fundamentals/role-based-access-control/create-custom-role) that includes:
>     - The permission **Remote tasks/Run Remediation**
>     - Permissions that provide visibility into and access to managed devices in Intune (for example, Organization/Read, Managed devices/Read)
>

## How to run a remediation from the Intune admin center

1. In the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select [**Devices**](https://go.microsoft.com/fwlink/?linkid=2109431#view/Microsoft_Intune_DeviceSettings/DevicesMenu/%7E/overview) &gt; [**All devices**](https://go.microsoft.com/fwlink/?linkid=2109431#view/Microsoft_Intune_DeviceSettings/DevicesMenu/%7E/allDevices).
2. From the devices list, select a device.
3. At the top of the device overview pane, find the row of action icons. Select **Run remediation**.
4. In the **Run remediation** pane, select the Script package you want to run from the list.
5. To run the remediation, select **Run remediation**.

To learn more about remediations in Microsoft Intune—including what they are, along with prerequisites and licensing requirements—see [Use Remediations to detect and fix support issues](../tools/deploy-remediations).

## Reference links

- Microsoft Graph API: [initiateOnDemandProactiveRemediation action](/en-us/graph/api/intune-devices-manageddevice-initiateondemandproactiveremediation)
