---
source: https://learn.microsoft.com/entra/identity/users/groups-bulk-download-members
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "juHqgqP2YINpVphnuFQeE3rcM+E="
last_modified: Sat, 05 Dec 2026 09:59:05 GMT
learn_updated_at: 2026-06-18T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/users/groups-bulk-download-members
sha256: c39a2fd56273266d0505dda5182d41dfaf3dd4bb5b407b2b19b27d42a77545d2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Bulk download group membership list - Azure portal - Microsoft Entra ID

## Overview

You can bulk download the members of a group in your organization to a comma-separated values (CSV) file from the Microsoft Entra admin center. All admins and nonadmin users can download group membership lists.

## Bulk download group members

To download all members of a specific group:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com/#view/Microsoft_AAD_IAM/GroupsManagementMenuBlade) and in the left-hand navigation pane, select the **Groups** tab.
2. Select a group from the list and navigate to the **Members** tab.

    ![Screenshot of a selected group's Members tab listing users and service principals.](media/bulk-operations/group-members-tab.png)
3. On the **Members** page command bar, select **Download members**.

    If you see a **Bulk operations** menu instead, select **Bulk operations** &gt; **Download members**.
4. Enter a filename and select **Start bulk operation**.
5. A **Success!** notification appears when the job is submitted. The notification says "Bulk operation download group members submission successful. Click on the title for more information."
6. Select the **Success!** notification title to open the job details. Select the filename to start downloading the CSV file.
7. A **Download successful** notification confirms when the file has been downloaded. You can also select **More activity in the audit log** at the top of the Notifications panel to view all bulk operation activity.

Tip

You can also select **Click here to view the status of each operation** in the download dialog to navigate directly to the **Bulk operation results** page, where you can monitor all pending and completed bulk operations.

### Downloaded CSV file format

The downloaded CSV file contains the following information for each group member:

| Column | Description |
| --- | --- |
| Object ID | The unique identifier (GUID) of the member |
| User principal name | The UPN (for example, `user@contoso.com`) for user members |
| Display name | The display name of the member |
| Member type | Whether the member is a User, Group, or Service Principal |

Tip

You can use the downloaded CSV file as a starting point when you need to remove members from a group. Simply edit the file to include only the members you want to remove, then upload it using the **Remove members** bulk operation.

If you experience errors, you can download and view the results file on the **Bulk operation results** page. The file contains the reason for each error.

## Check download status

You can see the status of all of your pending bulk requests in the **Bulk operation results** page.

1. Navigate to **Identity** &gt; **Users** &gt; **Bulk operation results**.
2. Find your download operation in the list.
3. When **Status** shows **Completed**, select the filename to download the CSV file.

    [![Screenshot that shows the Check status option on the Bulk operation results page.](media/groups-bulk-download-members/bulk-center.png)](media/groups-bulk-download-members/bulk-center.png#lightbox)

## Bulk download service limits

Note

When performing bulk operations, such as import or create, you can encounter a problem if the bulk operation doesn't complete within the hour. To work around this issue, we recommend splitting the number of records processed per batch. For example, before starting an export you could limit the result set by filtering on a group type or user name to reduce the size of the results. By refining your filters, essentially you limit the data returned by the bulk operation. For more information, see [Bulk operations service limitations](../../fundamentals/bulk-operations-service-limitations).
