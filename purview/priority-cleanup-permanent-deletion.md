---
source: https://learn.microsoft.com/purview/priority-cleanup-permanent-deletion
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "8GZH74qat0GpnotWHUDLDIK1NGU="
last_modified: Wed, 09 Dec 2026 06:36:19 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/priority-cleanup-permanent-deletion
sha256: 2f8d24f5be88c9dac329ccd722daa42c1f48cb3872d2866de08dcfa208a0c6b4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Permanently delete files with Microsoft Purview Priority Cleanup

>
> *[Microsoft Purview service description](/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description)*

Use Microsoft Purview Priority Cleanup to permanently delete targeted files from SharePoint and OneDrive after the required review and approval. This option bypasses the SharePoint and OneDrive recycle bins. After deletion, the content is no longer discoverable in SharePoint search, Microsoft 365 Copilot, or eDiscovery.

Permanent deletion is an additional option for a Priority Cleanup policy. Use the standard Priority Cleanup workflow when you want identified items to move to the second-stage Recycle Bin.

Before you begin, review the required roles, approvers, auditing, and simulation requirements.

## Prerequisites

Before you configure permanent deletion:

- Review the prerequisites, permissions, approver requirements, and simulation process in [Override holds to clean up files for Copilot and reclaim storage](priority-cleanup-onedrive-sharepoint).
- Assign the **Priority Cleanup Admin** role to the administrator who creates and manages the policy.
- Assign the required roles to each approver before policy creation.
- Enable auditing at least one day before you create and run the first Priority Cleanup policy.
- Confirm that the permanent deletion option is available in your tenant. Public preview rollout begins on August 24, 2026.

Important

Permanent deletion can override retention settings or eDiscovery holds. Deleting items subject to legal holds requires explicit administrator approval for disposition. Items already copied to an eDiscovery review set aren't deleted by Priority Cleanup.

## Understand permanent deletion and recovery limitations

When an administrator selects **Delete data permanently**, they request permanent deletion of the targeted SharePoint and OneDrive content. Deleted content bypasses the recycle bins and isn't recoverable under ordinary circumstances. Review the consequences before you configure and approve permanent deletion.

After permanent deletion, Microsoft can retain a protected copy of the deleted content for up to 90 days. This copy is kept solely to handle exceptional privacy or security incidents involving permanent deletion. Customers, including users and administrators, can't access the copy. The copy isn't available through SharePoint search or eDiscovery.

In an exceptional scenario, customers can submit a support ticket to request recovery. Recovery is subject to Microsoft review and approval and is attempted only on a best-effort basis. Recovery isn't guaranteed. The temporary retention of deleted content doesn't provide a customer-accessible recovery option.

For general Microsoft 365 data-handling policies, see [Data retention, deletion, and destruction in Microsoft 365](/en-us/compliance/assurance/assurance-data-retention-deletion-and-destruction-overview).

This recovery information applies to SharePoint and OneDrive. For mailbox cleanup, see [Use priority cleanup to expedite the permanent deletion of sensitive information from mailboxes](priority-cleanup-exchange).

## Configure permanent deletion

Create a Priority Cleanup policy and explicitly select the permanent deletion option.

1. [Sign in to the Microsoft Purview portal](https://purview.microsoft.com/) and go to **Solutions** &gt; **Data Lifecycle Management** &gt; **Priority cleanup**.
2. Select **+ Create a priority cleanup**.
3. Enter the policy name and description, choose an adaptive or static scope, select the SharePoint or OneDrive locations, and define the query for the targeted files.
4. On the **Choose what to do with the content** page, select **Delete data permanently**.

    [![Screenshot of Microsoft Purview Priority Cleanup policy settings with Delete data permanently selected.](media/priority-cleanup-permanent-deletion/delete-data-permanently.png)](media/priority-cleanup-permanent-deletion/delete-data-permanently.png#lightbox)
5. Choose whether to delete matched items as soon as possible or prevent deletion until a set time.
6. Assign the required approvers.
7. Run the policy in simulation mode and review the returned samples.
8. After the simulation results are satisfactory, have a second Priority Cleanup admin review the results and turn on the policy.

Important

The last person to edit the policy can't also turn it on.

## Review and approve permanent deletion

Required approvers review identified items before permanent deletion occurs. Items subject to legal holds require explicit administrator approval for disposition.

1. In the Microsoft Purview portal, go to **Data Lifecycle Management** &gt; **Priority cleanup** &gt; **Pending cleanups**.
2. Select the cleanup and review the identified items, their locations, and their history.
3. Select the items to delete, and then select **Approve disposal**.
4. Acknowledge the action, optionally add a comment, and then select **Apply**.

After all required approvals are complete, the selected items bypass the recycle bins and are permanently deleted. The deleted content is no longer discoverable in SharePoint search, Microsoft 365 Copilot, or eDiscovery.

If an item shouldn't be deleted, select **Relabel**, and then assign an existing retention label.

## Monitor permanent deletion

Use the cleanup ID and auditing to monitor the policy and deletion activity.

1. Go to **Data Lifecycle Management** &gt; **Priority cleanup** and open the policy details.
2. Copy the cleanup ID.
3. In the [auditing solution](audit-search#get-started-with-search), use the cleanup ID as the keyword search string.
4. Check for the **PriorityCleanupFileDeleted** operation, which indicates that Priority Cleanup permanently deleted an item.
