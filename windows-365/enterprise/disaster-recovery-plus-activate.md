---
source: https://learn.microsoft.com/windows-365/enterprise/disaster-recovery-plus-activate
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "jU0duS1DoeYpchU87+4hmolL5RU="
last_modified: Sat, 05 Dec 2026 08:16:06 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/disaster-recovery-plus-activate
sha256: 4b9574dedf2df360a25e6e2e1c89d3132f81d3fda2f8e75a1428991b3b172272
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Activate or deactivate Windows 365 disaster recovery plus

During an outage or for testing, you can activate or deactivate Windows 365 disaster recovery plus to move users to their temporary Cloud PCs and back. Disaster recovery plus is designed for use during a large-scale event, with the temporary Cloud PCs activated and deactivated from the Intune admin center.

Using bulk actions, you can activate/deactivate cross region disaster recovery for individual devices or devices for all users in a group.

Activating disaster recovery plus moves users to a new temporary Cloud PC in a temporary region. Users can’t access the new Cloud PCs until the move is complete. Until the disaster recovery plus is deactivated, users work with the temporary Cloud PC in alternate region.

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Devices** &gt; **All devices** &gt; **User settings**&gt; **Bulk device actions**.
2. On the **Basics** page, select the following options:
    - **OS**: **Windows**
    - **Device type**: **Cloud PCs**
    - **Device action**: **Optional disaster recovery**
    - **Optional disaster recovery**: **Activate disaster recovery plus** or **Deactivate disaster recovery plus**
3. Select **Next**.
4. On the **Devices** page, select at least one device &gt; **Next**.
5. On the **Review + create** page, select **Create**.
