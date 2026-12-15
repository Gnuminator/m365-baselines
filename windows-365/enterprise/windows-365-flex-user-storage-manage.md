---
source: https://learn.microsoft.com/windows-365/enterprise/windows-365-flex-user-storage-manage
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "iXP+4hjpNlGxvYv6+Gms+Cj4Omc="
last_modified: Sat, 05 Dec 2026 03:50:47 GMT
learn_updated_at: 2026-11-19T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/windows-365-flex-user-storage-manage
sha256: d75065318f357dca944539523cebb775776b06e2b347b2a8036b919c7e3b3acb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage User Experience Sync user storage

The **User storage** tab shows pooled capacity for a User Experience Sync policy and storage details for each user. Use this information to monitor capacity, identify inactive storage, and resolve low-space conditions.

Important

Automatic storage expansion, automatic storage cleanup, restore points, and export are available in public preview.

## Prerequisites

Before you manage user storage, make sure that:

- User Experience Sync is enabled on the provisioning policy. For more information, see [Set up User Experience Sync](windows-365-flex-user-experience-sync-set-up).
- At least one user has connected to a Cloud PC or Cloud App on the policy.
- You have permission to view and manage Windows 365 provisioning policies in Microsoft Intune.

## Open the User storage tab

1. Sign in to the [Microsoft Intune admin center](https://intune.microsoft.com/).
2. Select **Devices**.
3. Under **Manage Windows 365 Cloud PCs**, select **Provision Cloud PCs**.
4. Select **Provisioning policies**.
5. Select a policy that has User Experience Sync enabled.
6. Select **User storage**.

Storage totals and individual user details can take about 30 minutes to reflect in-session changes. Signing out also triggers a storage update.

## Understand storage information

The storage summary shows the values that determine pooled capacity and current consumption.

| Field | Description |
| --- | --- |
| Cloud PC size | The Cloud PC configuration, including its OS disk size. |
| User storage | The fixed storage size or maximum auto-expanding storage size (preview) configured for users. |
| Number of Cloud PCs | The number of Cloud PCs in the policy assignment. |
| Total | The OS disk size multiplied by the number of Cloud PCs. |
| Available | The pooled capacity that isn't allocated to user storage. |
| Used | The pooled capacity allocated to user storage. |
| Exceeded | The amount by which used storage is greater than total storage. This field appears only when the policy exceeds its limit. |

For the capacity calculation and a planning example, see [Set up User Experience Sync](windows-365-flex-user-experience-sync-set-up#plan-pooled-user-storage).

## Understand individual user storage

The user-storage table shows these values for each user:

| Column | Description |
| --- | --- |
| User | The user associated with the storage. |
| Usage | The percentage of the provisioned storage that contains data. |
| Size | The used storage and the configured maximum, such as `3 / 64 GB`. |
| Provisioned size | The amount of storage currently allocated to the user. This value counts against the policy's pooled capacity. |
| State | Whether the storage is attached to a session. |
| Last attached | The last time that the storage was attached. Automatic storage cleanup (preview) uses this value to determine inactivity. |

For auto-expanding storage (preview), **Size** and **Provisioned size** are different. A user might have a 64-GB maximum while only 8 GB is currently provisioned.

## Monitor pooled capacity

Pooled storage can be in one of these conditions:

| Condition | What happens |
| --- | --- |
| Available capacity remains | Windows 365 can create new user storage and expand eligible storage. |
| Used equals total | No capacity remains. Windows 365 can't create or expand storage until capacity becomes available. |
| Used exceeds total | Existing users can attach their storage. New users receive a temporary profile, and automatic storage expansion (preview) is blocked. |

When pooled storage exceeds its limit, a seven-day tolerance period begins. During this period, increase capacity or remove unused storage. If the policy remains over its limit after seven days, Windows 365 deletes user storage, starting with the oldest **Last attached** value, until the policy is under the limit. Deleting user storage also deletes its restore point.

To reduce the chance of reaching the limit, enable the **Windows 365 Flex Cloud PC User Experience Sync Storage Limits** alert. For instructions, see [Alerts in Windows 365](alerts).

## Resolve an exceeded storage limit

Use one or more of these actions to return the policy to its storage limit:

- Increase the number of Cloud PCs in the assignment. Each added Cloud PC increases total pooled capacity by its OS disk size.
- Delete inactive user storage manually.
- [Configure automatic storage cleanup (preview)](windows-365-flex-user-storage-cleanup).

Normal storage creation and expansion resume after the policy is under its limit.

## Delete user storage

Delete user storage when it is no longer needed or when you must resolve a storage problem. Deletion removes the user's Windows settings, application settings, application data, files, and restore point from User Experience Sync.

Warning

Deleting user storage also deletes its restore point. You can't use that restore point to recover the storage after deletion. If the content must be retained, [export the restore point to Azure Storage (preview)](windows-365-flex-user-storage-export) before deletion. If no restore point exists, [create one (preview)](windows-365-flex-user-storage-restore#create-a-restore-point), wait for it to finish, and then export it.

### Delete storage for one user

1. On the **User storage** tab, select the user.
2. Select **Delete**.
3. Review the warning, and then confirm the deletion.

### Delete storage for multiple users

1. On the **User storage** tab, select each user whose storage you want to delete.
2. Select **Delete**.
3. Review the selected users, and then confirm the deletion.

The next time a deleted user signs in, Windows 365 creates new storage by using the current policy settings.

## Help a user free storage space

If an individual user's storage is low or full, ask the user to try these actions in order:

1. Use OneDrive **Free up space** on synced folders. Files marked **Always keep on this device** consume User Experience Sync storage.
2. Delete files that aren't needed from the **Downloads** folder.
3. Run [Storage Sense](/en-us/windows/configuration/storage/storage-sense?tabs=settings).

If those actions don't provide enough space, review the user's maximum storage size and the policy's pooled capacity. You can [configure automatic storage expansion (preview)](windows-365-flex-user-storage-expansion) or delete the user's storage as a last resort.

## Known issues and limitations

### BitLocker policies cause a temporary profile

User Experience Sync doesn't support policies that deny write access to fixed or removable drives that aren't protected by BitLocker. This issue applies to both fixed-size and auto-expanding user storage.

User storage uses Microsoft managed keys instead of BitLocker. If either of the following settings is enabled, the storage can attach, but Windows creates a temporary profile when the user signs in:

| Policy | Setting |
| --- | --- |
| **Windows Component\BitLocker Drive Encryption\Fixed Data Drives** | Deny write access to fixed data drives not protected by BitLocker. |
| **Windows Component\BitLocker Drive Encryption\Removable Data Drives** | Deny write access to removable drives not protected by BitLocker. |

Verify that these settings aren't enabled on Windows 365 Flex Cloud PCs in Shared mode. For more information, see [Troubleshoot User Experience Sync](/en-us/troubleshoot/windows-365/troubleshoot-user-experience-sync#policies-prevent-access-to-individual-user-storage).
