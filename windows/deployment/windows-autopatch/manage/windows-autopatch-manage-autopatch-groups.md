---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/manage/windows-autopatch-manage-autopatch-groups
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "O/5brJH3/DxLOY0D2PW8PNjHeAg="
last_modified: Fri, 04 Dec 2026 05:42:39 GMT
learn_updated_at: 2026-10-28T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-manage-autopatch-groups
sha256: 32fffbc5b1d5953b67ca670d5dcd7e8854b5547d1db9f6cd338da82ba33a05c3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage Windows Autopatch groups

Autopatch groups help Microsoft Cloud-Managed services meet organizations where they are in their update management journey.

An Autopatch group is a logical container or unit that groups several [Microsoft Entra groups](/en-us/entra/fundamentals/groups-view-azure-portal), and software update policies, such as [Update rings policy for Windows 10 and later](/en-us/mem/intune/protect/windows-10-update-rings), [feature updates for Windows 10 and later policies](/en-us/mem/intune/protect/windows-10-feature-updates), [driver update policies](windows-autopatch-manage-driver-and-firmware-updates), [Microsoft 365 App update policies](windows-autopatch-microsoft-365-policies), and [Microsoft Edge update policies](windows-autopatch-edge).

Before you start managing Autopatch groups, ensure you meet the [Windows Autopatch groups prerequisites](../deploy/windows-autopatch-groups-overview#prerequisites).

Note

If you reach the maximum number of Autopatch groups supported (300), and try to create more Autopatch groups, the **Create** option in the Autopatch groups blade is grayed out.

## Create an Autopatch group

Important

Windows Autopatch creates the device-based Microsoft Entra ID assigned groups based on the choices you make in the deployment ring composition page. Additionally, the service assigns the update ring policies for each deployment ring created in the Autopatch group based on the choices made in the Windows Update settings page as part of the Autopatch group guided end-user experience.

Tip

For more information on workloads supported by Windows Autopatch groups, see [Supported software workloads](../deploy/windows-autopatch-groups-overview#software-update-workloads).

**To create an Autopatch group:**

1. Go to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Select **Tenant administration** from the left navigation menu.
3. Under the **Windows Autopatch** section, select **Autopatch groups**.
4. In the **Autopatch groups** blade, select **Create**.
5. In the **Basics** page, enter a **name** and a **description** then select **Next: Deployment rings**.
    1. Enter up to 255 characters for the Autopatch group name and 150 characters maximum for the description. The Autopatch group name is appended to both the update rings and the DSS policy names that get created once the Autopatch group is created.
6. In the **Deployment rings** page, select **Add deployment ring** to add the number of deployment rings to the Autopatch group. When you add a new ring, its default deferral and deadline are spaced with existing rings to maintain deferral and deadline period compliance. Therefore, the deferral and deadline period of the new ring might be before or after the previous ring. Adding a new ring doesn’t modify the deferral or deadline of already existing rings. Autopatch doesn’t set deadlines on Sundays. The deadline is scheduled for the following Monday.
7. Each new deployment ring added must have either a Microsoft Entra device group assigned to it, or a Microsoft Entra group that is dynamically distributed across your deployments rings using defined percentages.
    1. In the **Dynamic groups** area, select **Add groups** to select one or more existing device-based Microsoft Entra groups to be used for Dynamic group distribution.
    2. In the **Dynamic group distribution** column, select the desired deployment ring checkbox. Then, either:
        1. Enter the percentage of devices that should be added from the Microsoft Entra groups selected in step 9. The percentage calculation for devices must equal 100%, or
        2. Select **Apply default dynamic group distribution** to use the default values.
8. In the **Assigned group** column, select **Add group to ring** to add an existing Microsoft Entra group to any of the defined deployment rings. The **Test** and **Last** deployment rings only support Assigned group distribution. These deployment rings don't support Dynamic distribution.
9. Select **Next: Update types**. Select the types of updates you want Windows Autopatch to create policies for. You can select:
    1. Quality updates
    2. Feature updates
    3. Driver updates
    4. Microsoft 365 apps updates
    5. Microsoft Edge updates
10. Select **Next: Deployment settings**. If you selected quality updates and Microsoft 365 apps updates in Step 9, these updates are deployed automatically. Use the dropdown menu to select:
    1. The target version for feature updates
    2. The approval method for driver updates
    3. The channel for Microsoft Edge updates
11. Select **Next: Release schedules**. In this page, select one of the following release schedule presets from the **Select a release schedule preset** dropdown menu:
    1. **Information worker**: Single-user devices that you use in most workplaces
    2. **Shared device**: Devices that multiple users use over a period of time
    3. **Kiosks and billboards**: High uptime devices used to accomplish a specific task that hides notifications and restart at specific times
    4. **Reboot-sensitive devices**: Devices that can’t be interrupted in the middle of a task and only update at a scheduled time
12. The Windows update installation, reboot, and notification behavior setting is based on the selected release schedule preset (in step 11). The setting determines how the Windows Update client behaves for all update types that you selected in Step 9. You can:
    1. Edit the deferrals, deadlines, grace periods as needed
    2. Edit the deployment rings as necessary
    3. If you made changes but want to start over, select **Reset to preset values [release schedule preset]**. The reset depends on which release schedule preset you selected in step 12.
13. Select **Next: Scope tags**. Add the scope tags you want to assign for the Autopatch group. For more information on Scope tags, see [Scoped admins and Autopatch groups](../prepare/windows-autopatch-role-based-access-control#scoped-admins-and-autopatch-groups).
14. Select **Review + create** to review all changes made.
15. Once the review is done, select **Create** to save your Autopatch group.

Caution

**Don't** modify the Microsoft Entra group membership types (Assigned and Dynamic). Otherwise, the Windows Autopatch service isn't able to read the device group membership from these groups, and causes the Autopatch groups feature and other service-related operations to not work properly.

Additionally, it's not supported to have Configuration Manager collections directly synced to any Microsoft Entra group created by Autopatch groups.

Caution

A device-based Microsoft Entra group can only be used with one deployment ring in an Autopatch group at a time. This rule applies to deployment rings within the same Autopatch group and across different deployment rings across different Autopatch groups. If you try to create or edit an Autopatch group to use a device-based Microsoft Entra group that is already used, an error occurs that prevents you from creating or editing the Autopatch group.

## Edit an Autopatch group

Tip

You can't edit an Autopatch group when one or more Windows feature update releases target it. If you try to edit an Autopatch group with one or more ongoing Windows feature update releases targeted to it, you get the following informational banner message: "**Some settings aren't allowed to be modified as there's one or more ongoing Windows feature update release targeted to this Autopatch group.**" For more information on release and phase statuses, see [Windows feature update](windows-autopatch-windows-feature-update-overview).

**To edit an Autopatch group:**

1. Select the **horizontal ellipses (…)** &gt; **Edit** for the Autopatch group you want to edit.
2. In the **Basics** page, you can only modify the **description** of an Autopatch group. You **can't** modify the name. Once you modify the description, or if you don't need to edit the description, select **Next: Deployment rings**. To rename an Autopatch group, see Rename an Autopatch group.
3. In the **Deployment rings** page, edit your deployment rings as necessary or select **Next: Update types**.
4. In the **Update types** page, add or remove update types as necessary, or select **Next: Deployment settings**.
5. In the **Deployment settings** page, edit the deployment settings as necessary, or select **Next: Release schedule**.
6. In the **Release schedule** page, edit the deferral and deadline day as necessary, or select **Next: Scope tags**. If you need to change the release schedule preset, you must create a new Autopatch group.
7. In the **Scope tags** page, edit the scope tags as necessary, or select **Next: Review + save**. For more information on Scope tags, see [Scoped admins and Autopatch groups](../prepare/windows-autopatch-role-based-access-control#scoped-admins-and-autopatch-groups).
8. Select **Review + create** to review all changes made.
9. Once the review is done, select **Save** to finish editing the Autopatch group.

Important

Windows Autopatch creates the device-based Microsoft Entra ID assigned groups based on the choices made in the deployment ring composition page. Additionally, the service assigns the update ring policies for each deployment ring created in the Autopatch group based on the choices made in the Windows Update settings page as part of the Autopatch group guided end-user experience.

Caution

If a device that you previously added to an Autopatch group uses a Microsoft Entra group (via Assigned groups or Dynamic distribution method) and you remove the device from the Microsoft Entra group, the device is removed and deregistered from the Autopatch service. The removed device no longer has any Autopatch service-created policies applied to it and the device doesn't appear in the [Autopatch groups membership report](../deploy/windows-autopatch-register-devices#windows-autopatch-groups-membership-report).

## Rename an Autopatch group

**To rename an Autopatch group:**

1. Select the **horizontal ellipses (…)** &gt; **Rename** for the Autopatch group you want to rename. The **Rename Autopatch group** fly-in opens.
2. In the **New Autopatch group name**, enter the new Autopatch group name, and then select **Rename group**.

Important

Autopatch supports up to 255 characters for the Autopatch group name. When you rename an Autopatch group, all [update rings for Windows 10 and later policy in Intune](/en-us/mem/intune/protect/windows-10-update-rings) and [feature updates for Windows 10 and later policy in Intune](/en-us/mem/intune/protect/windows-10-feature-updates) associated with the Autopatch group are renamed to include the new Autopatch group name in their name string. Also, when you rename an Autopatch group, all Microsoft Entra groups representing the Autopatch group's deployment rings are renamed to include the new Autopatch group name in their name string.

## Delete an Autopatch group

**To delete an Autopatch group:**

1. Select the **horizontal ellipses (…)** &gt; **Delete** for the Autopatch group you want to delete.
2. Select **Yes** to confirm you want to delete the Autopatch group.

Caution

You can't delete an Autopatch group when it's part of one or more active or paused feature update releases. However, you can delete an Autopatch group when the release for either Windows quality or feature updates has either the **Scheduled** or **Paused** statuses.

## Manage device conflict scenarios when using Autopatch groups

Overlap in device membership is a common scenario when working with device-based Microsoft Entra groups. Sometimes dynamic queries can be large in scope or the same assigned device membership can be used across different Microsoft Entra groups.

Since Autopatch groups use your existing Microsoft Entra groups to create your own deployment ring composition, the service takes on the responsibility of monitoring and automatically solving some of the device conflict scenarios that might occur.

Caution

You can only use a device-based Microsoft Entra group with one deployment ring in an Autopatch group at a time. This rule applies to deployment rings within the same Autopatch group and across different deployment rings in different Autopatch groups. If you try to create or edit an Autopatch group to use a device-based Microsoft Entra group that's already in use, an error prevents you from creating or editing the Autopatch group.

### Device conflict in deployment rings within an Autopatch group

Autopatch groups use the following logic to solve device conflicts on your behalf within an Autopatch group:

| Step | Description |
| --- | --- |
| Step 1: Checks for the deployment ring distribution type (**Assigned** or **Dynamic**) that the device belongs to. | For example, if a device is part of one deployment ring with **Dynamic** distribution (Ring3), and one deployment ring with **Assigned** distribution (Test) within the same Autopatch group, the deployment ring with **Assigned** distribution (Test) takes precedence over the one with the **Dynamic** distribution type (Ring3). |
| Step 2: Checks for deployment ring ordering when device belongs to one or more deployment ring with the same distribution type (**Assigned** or **Dynamic**) | For example, if a device is part of one deployment ring with **Assigned** distribution (Test), and in another deployment ring with **Assigned** distribution (Ring3) within the **same** Autopatch group, the deployment ring that comes later (Ring3) takes precedence over the deployment ring that comes earlier (Test) in the deployment ring order. |

Important

When a device belongs to a deployment ring that contains combined distribution types (**Assigned** and **Dynamic**), and a deployment ring that has only the **Dynamic** distribution type, the deployment ring with the combined distribution types takes precedence over the one with only the **Dynamic** distribution. If a device belongs to two deployment rings that contains combined distribution types (**Assigned** and **Dynamic**), the deployment ring that comes later takes precedence over the deployment ring that comes earlier in the deployment ring order.

### Device conflict across different Autopatch groups

Device conflict across different deployment rings in different Autopatch groups might occur. Review the following examples about how the Windows Autopatch service handles the following scenarios:

#### Same device in different deployment rings across different Autopatch groups

| Conflict scenario | Conflict resolution |
| --- | --- |
| You, the IT admin at Contoso Ltd., are using several Autopatch groups. While navigating through devices in the Windows Autopatch Devices blade, you notice that the same device is part of different deployment rings across several different Autopatch groups. This device appears as **Not ready**. | You must resolve this conflict.<br>Autopatch groups inform you about the device conflict in the [**Autopatch groups membership report**](../deploy/windows-autopatch-register-devices#windows-autopatch-groups-membership-report). Select the **Not ready** status for the device you want to address. You're required to manually indicate which of the existing Autopatch groups the device should exclusively belong to. |

#### Device conflict before device registration

When you create or edit an Autopatch group, Windows Autopatch checks if the devices that are part of the Microsoft Entra groups, used in Autopatch groups’ deployment rings, are registered with the service.

| Conflict scenario | Conflict resolution |
| --- | --- |
| Device conflict before device registration due to device membership overlap | You must resolve this conflict.<br>Devices fail to register with the service and are marked with a **Not registered** status. You’re required to make sure the Microsoft Entra groups that are used in an Autopatch group don’t have device membership overlaps. |
