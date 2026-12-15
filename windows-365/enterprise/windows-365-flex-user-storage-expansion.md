---
source: https://learn.microsoft.com/windows-365/enterprise/windows-365-flex-user-storage-expansion
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "NvXWNjypoN+kWW9e2/91cbRf2t4="
last_modified: Sat, 05 Dec 2026 08:16:27 GMT
learn_updated_at: 2026-11-19T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/windows-365-flex-user-storage-expansion
sha256: 0d07e8c71eabd5ea2c33fa76bf033a19e77a7ec8ba96644db2a8057eb2f157fb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure automatic User Experience Sync storage expansion (preview)

Automatic storage expansion (preview) starts each new user with a small amount of User Experience Sync storage and increases it as the user stores data. You set the maximum size, and Windows 365 manages growth between the supported sizes.

Important

Automatic User Experience Sync storage expansion is available in public preview.

## How automatic expansion works

New user storage starts at 4 GB. When free space drops below approximately 1 GB, Windows 365 starts an expansion to the next supported size. The user's session remains connected during the expansion.

Storage grows through these sizes until it reaches the maximum configured for the policy:

| Current size | Next size |
| --- | --- |
| 4 GB | 8 GB |
| 8 GB | 16 GB |
| 16 GB | 32 GB |
| 32 GB | 64 GB |
| 64 GB | No further expansion. |

During public preview, expansion typically takes 2.5 to 5 minutes after the service detects the threshold. The user's session remains connected during this time. Storage usage on the **User storage** tab can take about 30 minutes or a user sign-out to refresh.

Expansion changes only the provisioned size. It doesn't change the configured maximum or the policy's total pooled capacity.

## Configure auto-expanding storage

To configure automatic expansion:

1. Sign in to the [Microsoft Intune admin center](https://intune.microsoft.com/).
2. Select **Devices**.
3. Under **Manage Windows 365 Cloud PCs**, select **Provision Cloud PCs**.
4. Select **Provisioning policies**.
5. Select a policy that has User Experience Sync enabled.
6. Select **User storage** &gt; **Settings**.
7. Under **Storage**, set **User storage type** to **Auto-expanding storage**.
8. Set **Maximum user storage size** to 4 GB, 8 GB, 16 GB, 32 GB, or 64 GB.
9. Review the information message that describes the effect on existing and new users.
10. Select **Save**.

For a new policy, the default maximum is 64 GB.

## Change the storage type

You can change a policy between auto-expanding and fixed-size storage. Changing the storage type doesn't resize existing user storage immediately.

| Change | Existing users | New users |
| --- | --- | --- |
| Auto-expanding to fixed-size | Keep their current provisioned size. Storage doesn't grow or shrink to the selected fixed size. | Start at the selected fixed size. |
| Fixed-size to auto-expanding | Keep their current provisioned size and can grow toward the configured maximum. | Start at 4 GB and can grow toward the configured maximum. |

If you lower the maximum size, Windows 365 doesn't shrink storage that is already larger than the new maximum. Automatic expansion is one way only.

## Understand pooled-capacity limits

Automatic expansion allocates capacity from the policy's pooled user storage. If the policy reaches or exceeds its pooled limit:

- Existing users can attach their current storage.
- Automatic expansion is blocked.
- New users who don't have storage receive a temporary profile.

Expansion resumes after the policy returns below its limit. To add or reclaim capacity, increase the number of Cloud PCs in the assignment, delete unused storage, or [configure automatic storage cleanup (preview)](windows-365-flex-user-storage-cleanup).

For more information about pool states, see [Manage User Experience Sync user storage](windows-365-flex-user-storage-manage#monitor-pooled-capacity).

## Known issues and limitations

### OneDrive files don't download

Some OneDrive policies prevent cloud files from downloading when a device has less than a configured amount of free space. Auto-expanding user storage starts at 4 GB. If the OneDrive policy requires more free space than the starting storage can provide, OneDrive can block file hydration before storage reaches the expansion threshold.

Review policies that control OneDrive downloads or hydration. If a policy requires more free space than auto-expanding storage initially provides, change the policy requirement or use fixed-size user storage that meets the requirement.

### Storage expansion limitations

- Storage doesn't expand past the configured maximum.
- The largest supported size is 64 GB.
- Custom sizes and growth steps aren't supported.
- Storage doesn't shrink after it expands.
- Expansion is blocked while the policy is at or above its pooled limit.
