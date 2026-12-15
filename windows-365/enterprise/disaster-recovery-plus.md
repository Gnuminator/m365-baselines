---
source: https://learn.microsoft.com/windows-365/enterprise/disaster-recovery-plus
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "LZL+dNGnNsKHobXMUJgOC+HJrWs="
last_modified: Sat, 05 Dec 2026 08:16:06 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/disaster-recovery-plus
sha256: e1c185ec84f6068a0068f3739c2daef0d9a08691b24c5a12e567cdbf16cbcde5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows 365 disaster recovery plus

Windows 365 disaster recovery plus is an optional service for Windows 365 Enterprise that helps improve disaster recovery and data resilience for Cloud PCs. Disaster recovery plus:

- Creates three copies of the Cloud PC OS disk to a different geography/region.
- Allocates and reserves capacity for a Cloud PC in the alternate region.

If there's an Azure regional level event that restricts access to Cloud PCs in the primary region, the disk copies can be used to restore the device to the allocated Cloud PC in the alternate region.

When you configure Windows 365 disaster recovery plus for a user, Windows 365 makes a copy of the OS disk for all of the user’s Cloud PCs, to the alternate geography/region you specify. The initial full disk copy may take up to three days, but subsequent incremental copies take only minutes.

## Compared to point-in-time restore and cross region disaster recovery

To successfully restore a Cloud PC during an outage, [point-in-time restore](restore-overview) to an alternate zone and [cross region disaster recovery](cross-region-disaster-recovery) depend on the target region/zone capacity.

Windows 365 disaster recovery plus allocates resources when configured, proactively reserving the resources. This proactive allocation greatly increases the likelihood that the restore succeeds.

If a point-in-time restore fails due to capacity constraints, Windows 365 Disaster Recovery Plus provides a secondary opportunity to restore the Cloud PC to the reserved capacity of the alternate region.

## Restore point objective and restore time objective

If there's an outage, the service has the following target objectives for disaster recovery plus:

- Restore point objective (RPO) of &lt; 61 minutes.
- Restore time objective (RTO) of &lt; 31 minutes.

Devices are restored as quickly as possible.

## Temporary Cloud PC

When activated, disaster recovery plus temporarily creates a copy of the users’ Clouds PCs in an alternate region. It uses the latest restore point for each Cloud PC, and includes all installed applications, user settings, and data.

The user is shown a warning message when using the temporary Windows 365 Disaster Recovery Plus device.

When you deactivate disaster recovery plus after the outage event, the temporary Cloud PC is deleted. No applications, settings, data, or other information is preserved from the temporary Cloud PC. Anything you save to the temporary Cloud PC won’t be copied back to your primary device. However, if you store files in OneDrive, they’ll automatically sync to your primary device.
