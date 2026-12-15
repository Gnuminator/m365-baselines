---
source: https://learn.microsoft.com/entra/backup/view-available-backups
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "doavsDPGU+xxmS9eXEtpHI/2b/I="
last_modified: Sat, 05 Dec 2026 09:50:05 GMT
learn_updated_at: 2026-11-17T18:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/backup/view-available-backups
sha256: 68f8e5e0a1ceec87c4ca58da71c7faa653b10e3c877a6255908d5346caa1a0ba
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# View available backups in Microsoft Entra Backup and Recovery - Microsoft Entra

This article describes how to view available backups for your tenant in Microsoft Entra Backup and Recovery.

Microsoft Entra backups provide a point-in-time view of supported tenant objects and their attributes. Backups help administrators review changes and recover from accidental or unwanted modifications.

Key characteristics of Backup and Recovery:

- **One backup per day**: Microsoft Entra automatically creates one backup each day for your tenant.
- **Retention by plan**: Each backup is available for up to seven days with the Standard plan or 30 days with the Premium plan.
- **Non-editable**: Backups can't be modified or deleted.

## Prerequisites

To view available backups in your tenant, you must have the **Microsoft Entra Backup Reader** role or a higher-privileged role.

## View backups

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a **Microsoft Entra Backup Reader**.
2. Browse to **Backup and recovery**. The **Overview** page shows feature highlights, alerts, and recent activity.

    ![Screenshot of the Backup and recovery Overview page in the Microsoft Entra admin center, showing feature highlights and alerts.](media/view-available-backups/backup-recovery-overview.png#lightbox)
3. Select **Backups** to view the list of available backups for your tenant. Each backup shows its timestamp, backup ID, and plan. You can see up to seven backups with the Standard plan or 30 backups with the Premium plan.

    ![Screenshot of the Backups page showing available Premium backups with their timestamps, backup IDs, and plan.](media/view-available-backups/backups-list.png#lightbox)

From the **Backups** page, select a backup to [create a difference report](create-review-difference-reports) or [start a recovery](recover-objects).
