---
source: https://learn.microsoft.com/windows-365/enterprise/cross-region-disaster-recovery-report
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "YLnJF5ye57knK4YCJMg3bjsVt5E="
last_modified: Sat, 05 Dec 2026 08:16:03 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/cross-region-disaster-recovery-report
sha256: cdfeade2766b308b75a093f7d1f67b9ecdb44902346a248259211b91cbc637b4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Cloud PC optional business continuity and disaster recovery status report.

The **Cloud PC optional business continuity and disaster recovery status** report shows you pertinent information about the health of your disaster recovery with [cross region disaster recovery](cross-region-disaster-recovery) or [disaster recovery plus](disaster-recovery-plus).

## Use the Cloud PC optional business continuity and disaster recovery status report

To get to the **Cloud PC optional business continuity and disaster recovery status report**, sign in to [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Reports** &gt; **Cloud PC overview** &gt; **Cloud PC optional business continuity and disaster recovery status**.

The device list shows the individual Cloud PCs with the following columns:

- **Device name**
- **User principal name**
- **Configuration alert**
    - **Healthy**
    - **Unhealthy**
- **License type**
    - **Cross region**
    - **DR Plus**
    - **None**
- **Disaster recovery status**
    - **Active outage**
    - **Activation expiring**
    - **Not active**
- **Current restore point**
- **Backup CPC status**
- **Activation expiration**
- **User settings**

Each row in the report gives links to the specific Cloud PC where you can find greater detail regarding the devices connection history and related performance. You can use the **Columns** and **Add filter** options to customize the report. Filters are available for:

- **Activation expiration**
- **Configuration alert**
- **Disaster recovery status**
- **License type**
