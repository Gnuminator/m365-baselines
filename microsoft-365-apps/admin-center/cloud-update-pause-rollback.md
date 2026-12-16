---
source: https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-pause-rollback
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "bpMI07fLhUssHN88maYKB9/QcsY="
last_modified: Fri, 04 Dec 2026 07:12:27 GMT
learn_updated_at: 2026-09-22T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/admin-center/cloud-update-pause-rollback
sha256: ff22ef6299ed6ee5954a85d24fecf442ee3a07be8eaf84ef205d4a1262b282c3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Pause and rollback - Microsoft 365 Apps

Use pause and rollback in cloud update to help respond to issues with updates for Microsoft 365 Apps. Pause temporarily stops update activity. Rollback returns selected devices to a previous version while you investigate or resolve an issue.

This article explains how pause and rollback work.

Important

Pause and rollback are available only for devices managed by the Monthly Enterprise profile.

## Pause a profile

Use pause when you need to stop update activity immediately. For example, if an update causes compatibility issues with another app in your environment, you can pause the profile while you investigate and resolve the issue.

- When you pause a profile, the remaining update deployments stop until an admin resumes the profile. Resume the profile as soon as possible so that devices can continue to receive updates.
- If an update is already in progress on a device, the installation continues. If needed, use rollback for affected devices.
- You can start rollback while the profile is paused.
- Rollout waves continue to follow their release schedule while a profile is paused. When the profile resumes, any waves that became eligible during the pause start immediately instead of restarting the rollout schedule.

To pause or resume a profile, follow these steps:

1. Sign in to the Microsoft 365 Apps admin center with an account that has permission to manage cloud update.
2. In the navigation pane, expand **Cloud Update**, and then select **Monthly Enterprise**.
3. On the **Overview** tab for the Monthly Enterprise profile, select **Pause updates**. After the profile is paused, the button changes to **Resume updates**.
4. To confirm that the profile is paused, verify that the status next to **Rollout information** changed from active to paused.
5. To resume update activity, return to the Monthly Enterprise profile, and then select **Resume updates**.

## Roll back devices

Use rollback when you need to return affected devices to a previous version. For example, if users experience an issue with an add-in after an update, you can roll back the affected devices while you investigate and resolve the issue.

Cloud Update lets you roll back eligible devices to either of the two previous Monthly Enterprise Channel versions.

Note

Starting in September 2026, rolled-back devices no longer resume automatically when a new Monthly Enterprise Channel version is released. An admin must resume the devices by selecting **Actions** &gt; **Manage rolled back devices**. Until then, the devices remain on their selected rollback target. You can monitor rolled-back devices and their status on the **Devices** tab.

The following considerations apply to rollback:

- Rolled-back devices remain on the selected target version until an admin resumes them.
- You can roll back devices while the profile is paused.
- Rollback doesn't change the assigned update channel for a device.
- Rollback supports Microsoft Entra groups that contain user objects. Cloud update matches those users to their corresponding devices in Inventory. If a targeted user has multiple eligible devices in Inventory, rollback applies to each eligible device.

To roll back devices, follow these steps:

1. Sign in to the Microsoft 365 Apps admin center with an account that has permission to manage cloud update.
2. In the navigation pane, expand **Cloud Update**, and then select **Monthly Enterprise**.
3. On the **Overview** tab for the Monthly Enterprise profile, select **Actions** &gt; **Roll back devices**.
4. In the flyout, select the target version and build that you want the devices to use. Depending on the version installed on each device, the available targets can include the previous Monthly Enterprise Channel version or an earlier version with the latest available security update.
5. Choose the devices to roll back. You can target rollback in one of the following ways:
    - Select **Roll back all devices** to roll back all eligible devices. This option also prevents other devices from continuing with the update.
    - Enter one or more device names.
    - Enter one or more Microsoft Entra group names.
6. Review your selections and then start the rollback action.

Rollback can take up to 24 hours to complete, depending on device connectivity, content download, and user postponement. You can monitor rollback status on the **Devices** tab or by selecting **Actions** &gt; **Manage rolled back devices**.

## Resume rolled-back devices

Use resume when you want rolled-back devices to return to the normal update process. Resuming removes the rollback state and allows devices to receive updates based on their assigned profile and update schedule.

To resume rolled-back devices, follow these steps:

1. Sign in to the Microsoft 365 Apps admin center with an account that has permission to manage cloud update.
2. In the navigation pane, expand **Cloud Update**, and then select **Monthly Enterprise**.
3. On the **Overview** tab for the Monthly Enterprise profile, select **Actions** &gt; **Manage rolled back devices**.
4. Resume individual devices or all rolled-back devices:
    - To resume an individual device, locate the device, and then select **Resume**.
    - To resume all devices, turn on **Resume updates for all rolled back devices**, and then select **Resume** for **All devices**.

After you resume devices, they can begin receiving updates based on their profile configuration. Depending on device connectivity and update conditions, it might take up to 24 hours for update activity to resume.

## Update rolled-back devices with a newer security update

If a newer security update becomes available while devices are rolled back, you can apply another rollback action to update those devices without resuming them. For example, after you roll back a device to a previous Monthly Enterprise Channel version, a newer security build can later become available for that version. Apply another rollback action and select that build to install the security update while keeping the device rolled back.

The new rollback action replaces the existing rollback target for the selected devices. The devices remain rolled back until an admin resumes them.

Note

Use **Roll back devices** to apply the newer security build. Don't select **Resume**, because resuming returns the devices to the normal update process.

To apply a newer security update to rolled-back devices, follow these steps:

1. Sign in to the Microsoft 365 Apps admin center with an account that has permission to manage cloud update.
2. In the navigation pane, expand **Cloud Update**, and then select **Monthly Enterprise**.
3. On the **Overview** tab for the Monthly Enterprise profile, select **Actions** &gt; **Roll back devices**.
4. In the flyout, select the newer security build for the version that the devices are currently rolled back to.
5. Enter the names of the rolled-back devices or the Microsoft Entra groups that contain the devices you want to update.
6. Review your selections and then start the rollback action.

The selected devices install the newer security build and remain rolled back. They don't return to the normal update process until an admin resumes them. Monitor their status on the **Devices** tab or by selecting **Actions** &gt; **Manage rolled back devices**.
