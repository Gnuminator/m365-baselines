---
source: https://learn.microsoft.com/windows-365/enterprise/report-connected-windows-365-flex-cloud-pcs
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Yp1if1Kb2y1Hze6bUz4VwGQh/xs="
last_modified: Thu, 10 Dec 2026 21:47:55 GMT
learn_updated_at: 2026-12-10T21:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/report-connected-windows-365-flex-cloud-pcs
sha256: 3a3ca04b9d8cff34289d290536567a77022c4c4d282171af2d5fa863bf8ec228
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Connected Windows 365 Flex Cloud PCs report for Windows 365

This report helps you:

- Understand the maximum number of concurrent connections for each Cloud PC license size that you own (maximum concurrency limit).
- See which users are currently connected to their Windows 365 Flex Cloud PC and see their session length.
- See which users are currently using the concurrency buffer (Windows 365 Flex Cloud PCs in Dedicated mode only).
- Restart Windows 365 Flex Cloud PCs to get concurrency below the set threshold.
- Make sure you have purchased the right number of licenses for your peak usage.

## Maximum concurrency limit

Interpret the concurrency limit for the selected Cloud PC size and mode:

- **Dedicated mode:** An assignment uses its reserved concurrent connections, or shares the remaining concurrency for that Cloud PC size if no connections are reserved for it. The remaining concurrency excludes licences reserved for other Flex assignments, including Shared-mode assignments. For details, see [Concurrency management](introduction-windows-365-flex#concurrency-management).
- **Shared mode:** Each shared Cloud PC requires one license and supports one connected user at a time. Check how many Cloud PCs are fully provisioned and available in the affected provisioning policy. Idle Cloud PCs in another provisioning policy that the user doesn't have access to can't be used.

If no concurrency is available, additional users can't connect, subject to the [concurrency buffer](concurrency-buffer) for eligible Dedicated-mode Cloud PCs. Shared mode doesn't have a concurrency buffer.

For Shared mode, check that provisioning has completed and that a Cloud PC is available in the affected policy. After another user signs out, that Cloud PC becomes available when it's ready for the next user. If all Cloud PCs are consistently in use, increase the configured **Cloud PC number**, make sure you have the required licenses, and allow provisioning to complete. Purchasing additional licenses alone doesn't provision more Cloud PCs.

For Dedicated mode, use the session length information to identify sessions to end or Cloud PCs to restart, and review the available licenses and any configured reservations. Restarting a Cloud PC disconnects its user.

For configuration guidance, see [Create provisioning policies](create-provisioning-policy#create-assignments).

## Requirements

The following permissions are required to view this report:

- SharedUseLicenseUsageReport
- SharedUseServicePlans

To assign these permissions, go to **Tenant administration** &gt; **Roles** &gt; **Create** &gt; **Windows 365 role**.

## Use the Connected Windows 365 Flex Cloud PCs report

To get to the **Connected Windows 365 Flex Cloud PCs** report, sign in to [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Reports** &gt; **Cloud PC overview** &gt; **Connected Windows 365 Flex Cloud PCs (preview)** &gt; select a Cloud PC size.

[![Screenshot of getting to the Cloud PC utilization report.](media/report-connected-windows-365-flex-cloud-pcs/view-report.png)](media/report-connected-windows-365-flex-cloud-pcs/view-report.png#lightbox)

If you have provisioned Windows 365 Flex Cloud PCs in Shared mode, the related assignments are displayed under the selected Cloud PC size.

## Report data

This report is specific to Windows 365 Flex dedicated and Shared mode. It doesn't apply to other Windows 365 plans. If you haven't purchased any Windows 365 Flex licenses for your tenant, no data is displayed in the report.

### Concurrent connection history

The report shows the following data aggregated for the last 28 days:

- **Current connections**: Number of currently connected Windows 365 Flex Cloud PCs.
- **Concurrent connection history**: This graph can help you decide if you need to purchase more licenses to increase your concurrency limit.
- **Most concurrent connections**: Highest number of connected Windows 365 Flex Cloud PCs for the filtered range:
    - Daily for past 7 or 28 days.
    - Hourly for the past one, three, or seven days.
- **Limit**: Maximum concurrency limit for the selected scope. The selected scope can be either the purchased license type (eg: Cloud PC Frontline 2vCPU/8GB/128GB) or a smaller scope such as the Provisioning policy assignment name.
- **Reached concurrency limit**: Warnings for approaching and reaching the maximum concurrency limit.

The **Concurrent connection history** chart shows usage against the limit for the tenant or selected assignment. For Shared mode, check provisioning and available Cloud PCs in the affected policy; idle Cloud PCs in another provisioning policy that the user doesn't have access to can't be used. Exceeding a Dedicated-mode limit can indicate use of the [concurrency buffer](concurrency-buffer). Shared mode doesn't have a concurrency buffer.

### Connected devices

To see which users are currently connected, select **Connected**.

This section shows which Cloud PCs are currently connected. To bring concurrency below the maximum limit, you can restart Cloud PCs to disconnect the user from their session.
