---
source: https://learn.microsoft.com/windows-365/enterprise/windows-365-flex-user-experience-sync-set-up
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "cu0Gjvbzwi3OhHPO78IRiXKiBus="
last_modified: Fri, 04 Dec 2026 16:40:40 GMT
learn_updated_at: 2026-11-19T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/windows-365-flex-user-experience-sync-set-up
sha256: e694c977f5c769ef59252691acbbc4b3337af622e80e6e6819c2d6c172397224
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up User Experience Sync for Windows 365 Flex in Shared mode

[User Experience Sync](windows-365-flex-user-experience-sync-overview) preserves a user's Windows settings, application settings, and application data across sessions. You enable it on a provisioning policy for Windows 365 Flex Cloud PCs in Shared mode or Windows 365 Cloud Apps.

## Prerequisites

Before you enable User Experience Sync, make sure that you have:

- A [Windows 365 Flex license](windows-365-flex-license).
- A provisioning policy for Windows 365 Flex in Shared mode or [Windows 365 Cloud Apps](cloud-apps).
- Access to the required [Windows 365](requirements-network) and [Microsoft 365](/en-us/microsoft-365/enterprise/urls-and-ip-address-ranges) endpoints.
- Permissions to create or edit Windows 365 provisioning policies and assignments in Microsoft Intune.

## Plan pooled user storage

Each provisioning policy has its own pooled user storage capacity. Windows 365 calculates the capacity by multiplying the OS disk size in the Cloud PC configuration by the number of Cloud PCs in the assignment:

Total pooled user storage = OS disk size x number of Cloud PCs.

For example, an assignment with 10 Cloud PCs and a 128-GB OS disk provides 1.28 TB of pooled user storage.

Pooled capacity and individual storage size are different values:

- Pooled capacity limits the total user storage available to the policy.
- Individual storage settings control how much storage each user can receive from the pool.

Important

Pooled user storage belongs to one policy and assignment. Removing the assignment permanently deletes all user storage and associated restore points for that assignment.

## Enable User Experience Sync on a new policy

To enable User Experience Sync when you create a provisioning policy:

1. Sign in to the [Microsoft Intune admin center](https://intune.microsoft.com/).
2. Select **Devices**.
3. Under **Manage Windows 365 Cloud PCs**, select **Provision Cloud PCs**.
4. Select **Provisioning policies**.
5. Select **Create policy**.
6. Under **Experience**, select one of these options:
    - To provide a full desktop, select **Access a full Cloud PC desktop**.
    - To provide Cloud Apps, select **Access only apps which run in the cloud**.
7. Under **License type**, select **Flex**.
8. Under **Flex mode**, select **Shared**.
9. Complete the remaining policy settings.
10. On the **Configuration** page, select **Enable user experience sync**.
11. Complete the assignment, and then create the policy.

For the complete provisioning procedure, see [Create provisioning policies for Windows 365](create-provisioning-policy).

When the first user signs in, Windows 365 creates individual user storage by using the storage settings for the policy.

## Enable or disable User Experience Sync on an existing policy

You can't enable or disable User Experience Sync while a policy has an active assignment.

Warning

Removing the assignment deprovisions its Cloud PCs and permanently deletes its user storage and restore points. You can't recover that storage by re-creating the assignment.

To change the User Experience Sync setting on an existing policy:

1. Sign in to the [Microsoft Intune admin center](https://intune.microsoft.com/).
2. Select **Devices**.
3. Under **Manage Windows 365 Cloud PCs**, select **Provision Cloud PCs**.
4. Select **Provisioning policies**.
5. Select the provisioning policy.
6. On the **Properties** tab, remove the group assignment.
7. Edit the **Configuration** settings.
8. Select or clear **Enable user experience sync**.
9. Save the policy.
10. Re-create the group assignment.

## Configure user storage

After you enable User Experience Sync, configure storage from the **User storage** tab instead of the provisioning-policy creation flow:

1. In the Microsoft Intune admin center, select **Devices**.
2. Under **Manage Windows 365 Cloud PCs**, select **Provision Cloud PCs**.
3. Select **Provisioning policies**.
4. Select the User Experience Sync policy.
5. Select **User storage** &gt; **Settings**.

The **User storage settings** pane contains these sections:

| Section | Settings |
| --- | --- |
| Storage | Select fixed-size storage or configure auto-expanding storage (preview). |
| Maintenance | Configure automatic deletion of inactive user storage (preview). |
| Restore points | Restore points (preview) are always on and can't be disabled. Set how often Windows 365 creates a restore point. |

For configuration details, see:

- [Configure automatic storage expansion (preview)](windows-365-flex-user-storage-expansion).
- [Configure automatic storage cleanup (preview)](windows-365-flex-user-storage-cleanup).
- [Create and restore user storage (preview)](windows-365-flex-user-storage-restore).
