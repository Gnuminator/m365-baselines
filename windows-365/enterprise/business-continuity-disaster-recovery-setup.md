---
source: https://learn.microsoft.com/windows-365/enterprise/business-continuity-disaster-recovery-setup
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "qtHThrvfcAHrHO8b79cT9bRliC8="
last_modified: Fri, 04 Dec 2026 08:55:01 GMT
learn_updated_at: 2026-11-04T21:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/business-continuity-disaster-recovery-setup
sha256: db491add43ce74091766c187fa3cbf1d5fb75b7eec04124e5ec5d1fd961afec2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enable Business Continuity and Disaster Recovery

This article explains how to configure Business Continuity and Disaster Recovery (BCDR) features for Windows 365 Cloud PCs. BCDR features help protect Cloud PCs and support recovery during service interruptions.

## Prerequisites

Before you configure BCDR features, review the following articles:

- [Point-in-time Restore](/en-us/windows-365/enterprise/restore-overview)
- [Cross-region Disaster Recovery in Windows 365](/en-us/windows-365/enterprise/cross-region-disaster-recovery)
- [Disaster Recovery Plus](/en-us/windows-365/enterprise/disaster-recovery-plus)

Ensure that all licensing and service requirements described in those articles are met before proceeding.

## Configure BCDR settings

Important

Creating a new Cloud PC configuration to replace an existing User Setting doesn't result in the loss of existing backup copies, provided that the restore-point frequency and backup region remain unchanged.

1. In Microsoft Intune admin center, select the **Devices** tab.
2. Under **Manage Windows 365 Cloud PCs,** select **Cloud PC Settings.**
3. Select the **Create** button.
4. Select the **Cloud PC configurations** option from the dropdown.
5. Add a **Name** and **Description** (optional).
6. On the Configuration settings tab, navigate to **Business continuity and disaster recovery**.

    1. To configure **Point-in-time Restore**, select **Enable**. For Frequency of restore-point service, choose an interval for how often restore points will be created.
    2. To configure **Cross-Region Disaster Recovery** and/or **Disaster Recovery Plus**, select **Enable**. For Network type, select an option:

        1. **Microsoft-hosted network (MHN)**: Select the Geography and Region where your Cloud PC backups are created. Change the selection of regions as needed.
        2. **Azure network connection (ANC**): Your selected ANC determines where the Cloud PC backups are created. You must configure your ANC for your backup region to support the restored Cloud PC.
    3. Select an appropriate Geography. Select **Change selection** to update specific region groups and regions as needed. When configuring a backup location, consider things like data sovereignty and geographic distance between the user and the Cloud PC backup location. The greater the distance between your backup location and users, the greater the potential impact to latency and user experience.
7. Follow on-screen prompts until you reach the **Assignments** tab. Add the groups containing users that you want this Cloud PC Configuration applied to. All Cloud PCs associated with a user share the same BCDR setting.
8. Proceed to the **Review + create** tab and select **Create**.
9. Within the Cloud PC Settings tab, confirm that Cloud PC Configuration has been appropriately created.
10. Wait up to 24 hours before activating BCDR services.

Important

Devices that are actively in a temporary backup region will not receive the new Cloud PC Configuration until they return back to the primary region.

## Configure Disaster Recovery Plus control for end users

To allow or disallow end users to activate and deactivate DR Plus themselves, configure a Windows App setting.

1. In Microsoft Intune admin center, select the **Devices** tab.
2. Under **Manage Windows 365 Cloud PCs,** select **Cloud PC Settings.**
3. Select the **Create** button.
4. Select the **Windows App settings** option from the dropdown.
5. Add a **Name** and **Description** (optional).
6. For **Allow users to initiate Disaster Recovery Plus service**, select **Enable**.
7. Follow on-screen prompts until you reach the **Assignments** tab. Add the groups containing users that you want this Cloud PC Configuration applied to. All Cloud PCs associated with a user share the same DR Plus setting.
8. Proceed to the **Review + create** tab and select **Create**.
9. Within the Cloud PC Settings tab, confirm that the Windows App setting has been appropriately created.

## Activate and use BCDR features

The process for using each BCDR feature depends on the selected recovery option:

- To restore a Cloud PC to a previous state, see [Restore a single Cloud PC to a previous state](/en-us/windows-365/enterprise/restore-single-cloud-pc).
- To move users to a temporary backup region during a regional outage using Cross-region Disaster Recovery, see [Activate or deactivate Cross-region Disaster Recovery in Windows 365](/en-us/windows-365/enterprise/cross-region-disaster-recovery).
- To move users to a temporary backup region during a regional outage using Disaster Recovery Plus, see [Activate or deactivate Windows 365 Disaster Recovery Plus](/en-us/windows-365/enterprise/disaster-recovery-plus).
