---
source: https://learn.microsoft.com/windows-365/enterprise/restore-configure
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ouqGmMezqE+Ysf9ZPHsDK7eKkcA="
last_modified: Sat, 05 Dec 2026 08:16:19 GMT
learn_updated_at: 2026-04-09T20:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/restore-configure
sha256: 6fb41c24be324949e3a6a5f80b4f3747b66fbf234204c8c0427d2e68b60d5070
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Windows 365 to permit point-in-time restore of Cloud PCs

Point-in-time restore can be configured in a new or existing user setting. All users in groups assigned to the user setting have permission to use the point-in-time restore feature. You can configure point-in-time restore to let your enterprise users start a restore on their Cloud PC. You can also configure the system to have a different cadence for short-term restore points.

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Devices** &gt; **Cloud PC Settings** &gt; **Add**. (Alternately, you can edit an existing user setting.)
2. On the **Add user setting** page:
    1. Type a **Name**.
    2. If you want the users for this setting to have local admin rights, select **Enable Local admin**.
    3. If you want end users to have permissions to restore their own Cloud PCs, select **Allow user to initiate restore service**.
    4. For **Frequency of restore-point service**, choose an interval for how often restore points will be created. There's a limit of 10 restore points. So a shorter frequency results in a shorter overall history of restore points.
    5. Select **Next**. ![Screenshot of the add user setting page](media/restore-configure/add-user-setting-page.png)
3. On the **Assignments** page, select the groups that you want to have this setting &gt; **Next**.
4. On the **Review + Create** page, confirm your choices &gt; **Finish**.

Users in the groups assigned to this user setting will now be able to use the point-in-time restore feature as described below.
