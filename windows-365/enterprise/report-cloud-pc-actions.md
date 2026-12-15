---
source: https://learn.microsoft.com/windows-365/enterprise/report-cloud-pc-actions
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "xkmrhXc1FAYASvhtSGvQu8aaif4="
last_modified: Sat, 05 Dec 2026 08:16:16 GMT
learn_updated_at: 2026-11-11T00:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/report-cloud-pc-actions
sha256: 84f72aacb05cafc2f961701aac7ec2f3603425b6fbddc2c138b7e5f03394f6f1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Cloud PC actions report for Windows 365

This report shows you the status and completion progress of [device actions](remotely-manage-cloud-pc) admins have taken on Cloud PCs, including [Move actions](move-cloud-pc#monitor-a-move). The report includes:

- Single device actions on the **Devices** tab.
- Multiple device actions using **Bulk device actions** on the **Bulk batches** tab.
- Actions started for Cloud PCs from within a provisioning policy.

The report shows actions from the last 90 days.

## Use the Cloud PC actions report

To get to the **Cloud PC actions** report, sign in to [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Devices** &gt; **Monitor** &gt; **Cloud PC actions**.

## Devices tab

The tab shows the following columns:

- **Device name**
- **Primary user UPN**
- **Action**: The following actions are included in the report:
    - Create Snapshot
    - Move Region
    - Place Under Review
    - Power On/Off (Windows 365 Flex only)
    - Reprovision
    - Resize
    - Restart
    - Restore
    - Troubleshoot
- **Status**: There are four possible statuses for an action:
    - **Succeeded**: The action completed successfully.
    - **Failed**: The action didn't complete. When available, you can select **Retry** to try again.
    - **Pending**: The action is in progress. Don't make changes to the Cloud PC (like removing the license).
    - **Review required**: An admin must take action to complete the action. For example, assigning a target license to a device in **Resize Pending License** state for the **Resize** action.
- **Date initiated**

## Bulk batches tab

When an admin takes an action on multiple Cloud PCs at once using **Bulk device actions**, the actions are combined into a batch.

The tab shows the following columns:

- **Batch name** - An automatically generated name for a batch of devices undergoing a remote action.
- **Action** - Same as **Devices** tab.
- **Completion** - The progress of the action on the batch of devices.
- **Date initiated**

## View device actions per provisioning policy

To view action status for devices in a provisioning policy, in [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Devices**&gt; **Provision Cloud PCs**, select a provisioning policy. Under **Action Status**, you see the Cloud PC actions report filtered to the provisioning policy.
