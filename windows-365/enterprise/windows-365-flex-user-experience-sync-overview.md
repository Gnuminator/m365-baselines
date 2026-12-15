---
source: https://learn.microsoft.com/windows-365/enterprise/windows-365-flex-user-experience-sync-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Tj9u9/n+g/tl5hF1yfX7LNv1w0k="
last_modified: Fri, 04 Dec 2026 12:06:11 GMT
learn_updated_at: 2026-11-19T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/windows-365-flex-user-experience-sync-overview
sha256: b76f037d4cf52abe2d157e32855aa1222d956bf6d3ab9144079d48da3f22d582
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# User Experience Sync overview for Windows 365 Flex in Shared mode

User Experience Sync preserves a user's Windows settings, application settings, application data, and files across sessions. It is available for [Windows 365 Flex Cloud PCs in Shared mode](introduction-windows-365-flex#windows-365-flex-in-shared-mode) and [Windows 365 Cloud Apps](cloud-apps).

Windows 365 manages the user storage. You don't need to deploy profile agents or manage file-share infrastructure.

## How User Experience Sync works

User Experience Sync creates individual user storage in the Microsoft Cloud. Windows 365 attaches the storage when the user signs in and detaches it when the user signs out.

| Session stage | What happens |
| --- | --- |
| First sign-in | Windows 365 creates and attaches user storage by using the policy's current storage settings. |
| Later sign-ins | Windows 365 attaches the user's existing storage and loads the saved experience. |
| Sign-out | Windows 365 detaches and stores the user storage for the next session. |

![Diagram showing application data and personalized settings following a user between Windows 365 Cloud Apps and shared Cloud PCs.](media/user-experience-sync/user-experience-sync.png)

User storage is unique to each provisioning policy. The same user receives separate storage when they use more than one User Experience Sync policy.

## What User Experience Sync stores

User storage contains data from the user's profile under `C:\Users\%username%`, including:

- Windows settings and personalization.
- Application settings and data.
- Registry files, including `NTUSER.dat` and `USRCLASS.dat`.
- Personal files and folders.

User Experience Sync preserves settings and data for applications that an administrator or Microsoft Intune installs on the Cloud PC. It doesn't install or preserve user-installed applications.

## Data excluded from user storage

User Experience Sync excludes data that can't be used across different devices.

### Nonroamable application data

- `AppData\Local\Packages\*\AC`
- `AppData\Local\Packages\*\SystemAppData`
- `AppData\Local\Packages\*\LocalCache`
- `AppData\Local\Packages\*\TempState`
- `AppData\Local\Packages\*\AppData`

### Nonroamable identity data

- `AppData\Local\Packages\Microsoft.AAD.BrokerPlugin_cw5n1h2txyewy`
- `AppData\Local\Packages\Microsoft.Windows.CloudExperienceHost_cw5n1h2txyewy`
- `AppData\Local\Microsoft\TokenBroker`
- `AppData\Local\Microsoft\OneAuth`
- `AppData\Local\Microsoft\IdentityCache`

You can't customize these exclusions. For more information, see [ApplicationData class remarks](/en-us/uwp/api/windows.storage.applicationdata#remarks) and [Device identity and desktop virtualization](/en-us/entra/identity/devices/howto-device-identity-virtual-desktop-infrastructure#non-persistent-vdi).

## User storage and pooled capacity

Each provisioning policy has pooled user storage. Windows 365 calculates pooled capacity from the OS disk size and the number of Cloud PCs in the assignment.

Individual user storage consumes capacity from this pool. If the pool reaches or exceeds its limit, Windows 365 can't create storage for new users or expand existing storage until capacity becomes available. Existing users can continue to attach their storage.

For planning guidance, see [Set up User Experience Sync](windows-365-flex-user-experience-sync-set-up#plan-pooled-user-storage). To review pool and user details, see [Manage User Experience Sync user storage](windows-365-flex-user-storage-manage).

## Storage management capabilities

| Task | Availability | Article |
| --- | --- | --- |
| Enable User Experience Sync and plan pooled capacity | Generally available | [Set up User Experience Sync](windows-365-flex-user-experience-sync-set-up) |
| Monitor pooled and individual user storage | Generally available | [Manage User Experience Sync user storage](windows-365-flex-user-storage-manage) |
| Grow individual user storage as data increases | Public preview | [Configure automatic storage expansion (preview)](windows-365-flex-user-storage-expansion) |
| Delete inactive user storage automatically | Public preview | [Configure automatic storage cleanup (preview)](windows-365-flex-user-storage-cleanup) |
| Create and restore user-storage restore points | Public preview | [Create and restore user storage (preview)](windows-365-flex-user-storage-restore) |
| Export a restore point to Azure Storage | Public preview | [Export user storage to Azure Storage (preview)](windows-365-flex-user-storage-export) |

Important

Preview capabilities are provided without a service-level agreement and aren't recommended for production workloads. Some features might not be supported or might have constrained capabilities.

## Data protection and recovery

User Experience Sync improves continuity of the user's experience. It isn't a replacement for business continuity, disaster recovery, or a versioned backup service.

Restore points (preview) are always on and can't be disabled. Each user has one restore point, and a new restore point replaces the previous one. Deleting user storage also deletes its restore point. Export the restore point to Azure Storage before deletion when the content must be retained.

## Relationship to snapshot-based reset

[Snapshot-based reset (preview)](windows-365-flex-snapshot-based-reset) and User Experience Sync manage different parts of a shared Cloud PC session:

- Snapshot-based reset returns the Cloud PC system state to a clean baseline after a session.
- User Experience Sync preserves the user's settings, application data, and files across sessions.

You can use both features on supported Windows 365 Flex Cloud PCs in Shared mode.

## Limitations

- User Experience Sync isn't available for Windows 365 Enterprise or Windows 365 Flex in Dedicated mode.
- Direct migration from FSLogix profiles isn't supported.
- User-installed applications don't persist through User Experience Sync.
- User storage remains scoped to its provisioning policy unless an administrator uses cross-policy restore (preview). The destination policy must have User Experience Sync enabled and an active assignment.
- Removing a policy assignment permanently deletes its user storage and restore points.
