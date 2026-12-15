---
source: https://learn.microsoft.com/windows-365/enterprise/disaster-recovery-plus-set-up
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "WeFRTPvuNRBcw6IMXReXI7cYR9M="
last_modified: Sat, 05 Dec 2026 08:16:06 GMT
learn_updated_at: 2026-11-11T12:42:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/disaster-recovery-plus-set-up
sha256: b527fd823f1558e2d30230dfc96f226b2c0ff01d622b63081363718a99807052
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up disaster recovery plus in Windows 365

To configure [disaster recovery plus](disaster-recovery-plus), use the following steps. For more information about user settings, see [User settings](assign-users-as-local-admin).

Important

When using disaster recovery plus, it's critical to configure and test the entire cross region flow as part of your repeating [business continuity and disaster recovery planning](../business-continuity-disaster-recovery). Before releasing widely across your whole environment, you should activate and deactivate multiple test devices to make sure that it's working as expected. You should also periodically check that your environment is healthy and configured correctly by using the [**Cloud PC optional business continuity and disaster recovery status** report](cross-region-disaster-recovery-report).

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Devices** &gt; **Cloud PC Settings**.
2. Select **Create** (alternately, you can make the following changes to an existing user setting).
3. On the **Settings** page, type a name in the **Name** box.
4. Set the values under **Point-in-time restore service** per your requirements. These values also apply to disaster recovery plus.
5. Select **Optional Business Continuity and Disaster Recovery Settings**.
6. For **Enable additional DR for this User Setting**, select **Disaster Recovery Plus**.
7. For **Network type**, select an option:

    - **Microsoft-hosted network**: Select the **Geography** and **Region** where your Cloud PC backups are created.
    - **Azure network connection** (ANC): Your selected ANC determines where the Cloud PC backups are created for disaster recovery plus. You must configure your ANC for your backup region to support the restored Cloud PCs. Each Cloud PC’s backup uses an IP address in this network’s subnet. Resizing a Cloud PC rebuilds its backup, which needs a free address, so leave headroom before a bulk resize.

        When configuring a backup location, consider things like data sovereignty and geographic distance between the user and the Cloud PC backup location. The greater the distance between your backup Cloud PC and your user’s connect location increases network latency and impacts performance. Full copies of your Cloud PCs are kept in the backup location, including all data stored on the Cloud PC disk.
8. Indicate if end users are allowed to activate and deactivate DR Plus themselves. Currently, users can only activate/deactivate from the Cloud PC user portal.
9. Select **Next**.
10. On the **Assignments** page, add the groups containing users that you want this user setting applied to. All Cloud PCs associated with a user share the same disaster recovery plus settings.
11. On the **Review + create** page, select **Create**.

After you finish this configuration, the first backup of the Cloud PC may take up to three days. Subsequent incremental copies take only a few minutes. To see the current state of backups, check the [Cloud PC optional business continuity and disaster recovery status report](cross-region-disaster-recovery-report).
