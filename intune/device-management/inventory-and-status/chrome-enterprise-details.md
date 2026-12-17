---
source: https://learn.microsoft.com/intune/device-management/inventory-and-status/chrome-enterprise-details
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "o10M8UVn+J7S4nJASGL86pA8APM="
last_modified: Fri, 11 Dec 2026 00:46:57 GMT
learn_updated_at: 2026-12-10T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-management/inventory-and-status/chrome-enterprise-details
sha256: dd8f654ea8857689d2973b54c8e53871aaf1578a45f5729ab224e7cecb474c53
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# View ChromeOS Device Information - Microsoft Intune

View details about your Chrome Enterprise connector and ChromeOS devices in the Microsoft Intune admin center. Information becomes available after:

- You establish the connection between Google Admin console and Microsoft Intune.
- The initial device sync finishes.
- The status in the admin center shows as **Active**.

You can view synced devices in the **Devices** &gt; **All devices** list and throughout the admin center where Intune-managed devices are shown. This article describes the information available, which you can use for monitoring or reporting, and where to find it in the admin center.

## Prerequisites

To view ChromeOS devices and device details, you must be assigned a role with *read* permission for *Chrome Enterprise*.

Devices must be enrolled before you can see them in the admin center. Enrollment for ChromeOS devices is done in the Google Admin center. You can create the connection before or after you enroll devices. For more information, see [Enroll ChromeOS devices in Google Admin console](https://support.google.com/chrome/a/answer/1360534).

## View ChromeOS devices

Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) and go to **Devices** &gt; **All devices** to view an aggregated list of all devices in Intune, including those running ChromeOS. The following information is shown for ChromeOS devices:

- **Device name**: Device names for ChromeOS devices appear as `Chrome- {serialNumber}`.
- **Managed by**: ChromeOS devices are managed by **Intune**.
- **Ownership**: ChromeOS devices are always marked as **Corporate**.
- **Compliance**: Compliance policies aren't supported with ChromeOS devices in Intune, so they appear in this column as **Not evaluated**.

Select **Filter** to filter the device list by platform. You can also go to the navigation menu and select **ChromeOS** for an exclusive view of ChromeOS devices.

## View ChromeOS device details

Directly select a device to view more details about it. The device's **Overview** page shows the device name, and lists key properties of the device, such as ownership, serial number, primary user, and device model.

You can also view properties and system info for a device, as described in the following sections.

### Properties

Select **Properties** to view management information about the device.

The following properties sync back to the Google Admin console. Any changes made to these properties in Intune also show up in the Google Admin console.

- Management name, known in Google Admin as the *asset ID*
- User
- Location
- Notes

### System info

Select **System info** to see a real-time snapshot of the information available from the Google Admin console.

### Delegated administration

You can create dynamic device groups based on a [Google Admin organizational unit](https://knowledge.workspace.google.com/kb/how-to-create-an-organizational-unit-000007002) as a way to delegate administrators to Intune-synced ChromeOS devices. This section describes how to create a dynamic device group so that you can control admin access to the ChromeOS device inventory and remote device actions in the Microsoft Intune admin center.

1. In the Microsoft Intune admin center, [create a group](../../fundamentals/tenant-administration/add-groups#add-groups-to-intune) with the following details:

    1. For **Membership type**, select **Dynamic Device**.
    2. Select **Add a dynamic query**.
    3. For **Property**, select **enrollmentProfileName**.
    4. Select the **Operator**, depending on how you want the rule to work.
    5. For **Value**, enter the name of a Google Admin organizational unit.
2. Create a scope tag for an Intune RBAC role. The scope tag determines the level of access for the Intune role. When you get to **Assignments**, include the dynamic device group you previously created. For more information, see [Use role-based access (RBAC) and scope tags for distributed IT](../../fundamentals/role-based-access-control/scope-tags#to-create-a-scope-tag).

    After you save the scope tag, it applies to every device that's part of the dynamic device group. The organizational unit's information syncs with the *enrollmentProfileName* device object property in Microsoft Entra ID, using the full path format shown in System info.

    For example: `/OU Level1/OU Level2`.

    The maximum length of the string is 255 characters. Intune truncates the first part of the string if it exceeds the maximum number of characters.

    For example: `/OU Level1/OU Level2/.../OU Level18` becomes `evel1/OU Level2/.../OU Level18`.
