---
source: https://learn.microsoft.com/windows-365/enterprise/report-cloud-pc-utilization
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Fm38Qe2MUcobnPQwsMi5mZ2uWrE="
last_modified: Sat, 05 Dec 2026 08:16:16 GMT
learn_updated_at: 2026-10-15T20:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/report-cloud-pc-utilization
sha256: f098af7855b7d7c85e5305792cf1c435040473632b35f5f3029212152273707e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Cloud PC utilization report for Windows 365

The Cloud PC utilization report helps you monitor and optimize Cloud PC usage in your organization. It shows you how much time users spend on their Cloud PCs and when they last connected to them.

By reviewing Cloud PCs with low usage, you can reduce costs by:

- Reassigning under-used Cloud PC licenses to other users who might use them more often.
- Identifying and deprovisioning Cloud PCs that are inactive for long periods of time.

## Use the Cloud PC utilization report

To get to the **Cloud PC utilization** report, sign in to [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Devices** &gt; **Cloud PC performance** &gt; **Cloud PC utilization**.

[![Screenshot of getting to the Cloud PC utilization report.](media/report-cloud-pc-utilization/view-report.png)](media/report-cloud-pc-utilization/view-report.png#lightbox)

## Cloud PC utilization report page (tenant data)

The report shows the following tenant data aggregated for the chosen timespan (28, 60, or 90 days):

- This histogram shows the number of Cloud PCs connected for each range:
    - **High time connected**: More than 80 hours.
    - **Average time connected**: 40-80 hours.
    - **Low time connected**: Less than 40 hours.
    - **None**: Zero hours.
- List of individual Cloud PCs with the following columns:
    - **Device name**
    - **User UPN**: The user's identifier in Active Directory in the form of an email address.
    - **PC type**
    - **Time connected**: The total hours that the user has been connected to the Cloud PC over the last four weeks.
    - **Date last connected**: The date when the user most recently connected to their Cloud PC (within the last 60 days). If the user isn't currently connected to the Cloud PC, this date is the sign out time. If the user is connected to the Cloud PC, this date is the most recent connection time.
    - **Date created**: The date the Cloud PC was created.
    - **Device type**: The type of Cloud PC based on the offering (Enterprise, Windows 365 Flex dedicated, Windows 365 Flex shared).

### Filters

The **Add filters** control lets you filter the table by:

- **PC type**
- **Time connected**
- **Date last connected**

You can use these filters to help you understand usage patterns and identify Cloud PCs that are underused and can be deprovisioned or downgraded.

## Device level data

You can see similar utilization data on a per-Cloud PC basis:

1. Sign in to [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Reports** &gt; **Cloud PC overview** &gt; **Cloud PC utilization**.
2. Select a device and then select **Performance (preview)**.
3. The **Time connected** section shows usage data for this Cloud PC. For more detail, in this section, select **View report**.
