---
source: https://learn.microsoft.com/windows-365/enterprise/windows-365-flex-user-storage-restore
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Dtkq11OY5sa/DUObBxxjcPsVd6Y="
last_modified: Sat, 05 Dec 2026 08:16:28 GMT
learn_updated_at: 2026-11-19T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/windows-365-flex-user-storage-restore
sha256: 188a67d3eeef75e5ea4d636e6f1aa879551b930ea0f680cd7dd944bb16826125
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create and restore User Experience Sync user storage (preview)

User Experience Sync restore points (preview) let an administrator return a user's storage to an earlier state. You can restore storage within its current policy or restore it to another User Experience Sync policy that has an active assignment.

Important

User Experience Sync restore points are available in public preview.

User-storage restore points are separate from [Cloud PC point-in-time restore](restore-overview). A user-storage restore point contains the user's User Experience Sync storage, not the Cloud PC operating system or device state.

## How restore points work

Restore points are always on and can't be disabled. Each user can have one restore point. Windows 365 creates it automatically on a schedule, or an administrator can create it on demand. A new restore point replaces the existing restore point. Restore-point history and a point-in-time picker aren't available.

Warning

Don't create a restore point after data loss or corruption unless you intend to replace the earlier restore point. The new restore point overwrites the previous copy.

Restore points run in the service. Users can't view, create, or restore them.

Deleting user storage also deletes its restore point. To retain a copy before deletion, [export the restore point to Azure Storage (preview)](windows-365-flex-user-storage-export).

## Prerequisites

Before you create or restore a restore point, make sure that:

- User Experience Sync is enabled on the provisioning policy.
- User storage exists for the user.
- The user is signed out before you create or restore a restore point.
- You have permission to manage Windows 365 provisioning policies and user storage in Microsoft Intune.

For a restore to another policy, the destination policy must have User Experience Sync enabled and an active assignment.

## Set the automatic restore-point frequency

The default automatic restore-point frequency is 30 days. You can change the frequency, but you can't turn off restore points.

To change the frequency:

1. Sign in to the [Microsoft Intune admin center](https://intune.microsoft.com/).
2. Select **Devices**.
3. Under **Manage Windows 365 Cloud PCs**, select **Provision Cloud PCs**.
4. Select **Provisioning policies**.
5. Select a policy that has User Experience Sync enabled.
6. Select **User storage** &gt; **Settings**.
7. Under **Restore points**, set **Automatic restore point frequency**.
8. Select **Save**.

Each automatic run replaces the user's existing restore point.

## Create a restore point

Create a restore point before a risky change. If you plan to delete the user storage, creating a restore point isn't enough because deletion also deletes the restore point. Export it before deletion if the content must be retained.

1. In the Microsoft Intune admin center, select **Devices**.
2. Under **Manage Windows 365 Cloud PCs**, select **Provision Cloud PCs**.
3. Select **Provisioning policies**.
4. Select the User Experience Sync policy.
5. Select **User storage**.
6. Select the user.
7. Select **Create restore point**.
8. Review the replacement warning, and then confirm the action.

Wait for the operation to finish before the user signs in again.

## View a restore point

1. On the **User storage** tab, select **Restore points**.

The restore-points view shows users with an available restore point and its status. From this view, you can restore one or more users or export storage to Azure Storage.

## Restore user storage

You can restore one or more users to the current policy or another policy. Restoring replaces each user's current storage with the state in their restore point. Changes made after the restore point was created are lost.

Confirm that the selected users are signed out and understand that the restore removes changes made after the restore point.

To restore user storage:

1. On the **User storage** tab, select **Restore points**.
2. Select one or more users.
3. Select **Next**.
4. Choose where to restore the user storage:
    - To restore to the current policy, select **Restore to this policy**. No policy selection is required.
    - To restore to another policy, select **Restore to a different policy**, and then select a policy with an active assignment from the list.
5. Review the selected users and restore destination, and then confirm the restore.

Keep the selected users signed out until the restore finishes. For a restore to the current policy, users receive the restored settings, application data, and files the next time they sign in. For a restore to another policy, the restored storage appears on the destination policy. The restore doesn't delete user storage from the source policy.

## Limitations

- Each user has one restore point.
- A new automatic or on-demand restore point replaces the existing restore point.
- Users can't restore their own storage.
- Restore points don't provide version history or continuous backup.
- Restore points aren't a replacement for business continuity or disaster recovery.
