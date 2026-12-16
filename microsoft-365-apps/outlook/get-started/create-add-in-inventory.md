---
source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/create-add-in-inventory
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "/yLQS/1gKNNnp7dWoopY3E4B6lk="
last_modified: Sat, 05 Dec 2026 21:19:54 GMT
learn_updated_at: 2026-02-07T15:39:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/get-started/create-add-in-inventory
sha256: 458032762436627d99854911ef0cbf758b5dc52db3c9eaf6fe06c6e0d3e4218b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create an add-in inventory to prepare add-ins for new Outlook

## Summary

This article provides information to help streamline the transition from legacy COM (Component Object Model) add-ins to web-based solutions because the fundamental underlying architecture has changed. IT administrators can use the detailed steps in the article to discover, validate, and deploy add-ins for new Outlook within their organization’s tenant.

## Discover the add-ins in your tenant

Create a comprehensive and accurate inventory of all add-ins that are currently deployed across the tenant. This information forms the basis for further analysis and decision making.

1. Use a work or school account that has the Microsoft Office Apps Administrator role assigned to sign in to the [Microsoft 365 Apps admin center](https://config.office.com).
2. In the left pane, select **Inventory**, and then select **Add-ins**.
3. Export the list of COM add-ins to a .csv file.
4. Add the following columns to the .csv file:

    - Host (Outlook, Excel, and so on)
    - Duplicate
    - Deprecated
    - Web add-in alternative available
    - Critical
    - Microsoft
    - Already deployed

    After you finish, save the file as an Excel file (.xls). The information in these columns is a necessary part of your audit to identify relevant add-ins.
5. Retrieve add-in data from the device registry for Outlook from the following location:

>
> `HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Office\Outlook\Addins`
6. Cross-reference the list of Outlook add-ins from the registry with the list that's pulled from the inventory report (.xls file).

Tip

Consider including add-ins that are from hosts other than Outlook because they count toward the 200 add-in limitation.

For more information about how to identify COM add-ins, see [Identify COM add-ins in your organization](/en-us/microsoft-365-apps/outlook/get-started/state-of-com-add-ins).

## Validate the add-in inventory

Refine your inventory to include only those add-ins that you intend to deploy. To refine your inventory, remove duplicate, deprecated, internally developed, or first-party add-ins, and identify which add-ins are relevant and potentially deployable.

### Identify duplicate add-ins

The specific and limited COM/VSTS architecture creates duplication. Each variant of the same add-in appears as one more add-in. For example, the same add-in in 30 languages occupies 30 add-in slots. When you deploy this add-in to a web add-in, the result is one add-in that each user can add as a web add-in. To identify duplicates in the .csv file, follow these steps:

1. In the top row for all columns, add filters.
2. In the appropriate filter, sort the add-ins by name.
3. Look for rows that contain the same add-in name. You can use the search capability on the filter. For example, search for "Zoom." Then, in the filter results, mark one Zoom row as the add-in, and then mark the other Zoom rows as duplicates by typing an 'x' in the **Duplicates** column. Next, use the duplicates column to filter out duplicates from the overall count of add-ins.

### Filter out deprecated add-ins

Apply filters to highlight add-ins that are marked as "Deprecated," and remove them from consideration.

### Exclude internally created add-ins and Microsoft add-ins

Identify and exclude add-ins that you developed and add-ins that Microsoft developed.

### Assess alternatives

For each remaining add-in, search for web alternatives through [the Microsoft commercial marketplace](https://appsource.microsoft.com) or by consulting Microsoft Copilot.

If you can't find an exact match, you can build your own Office Web Add-in to replicate COM functionality. For more information, see [VSTO add-in developer's guide to Office Web Add-ins.](/en-us/office/dev/add-ins/overview/learning-path-transition)

For more information about how to deploy web add-ins and alternatives to COM add-ins, see [Migrate from COM add-ins to web add-ins](migrate-com-to-web-addins).

### Determine relevant add-ins

The relevant add-ins are what remain in the original inventory after you remove the duplicate, deprecated, custom-made, and Microsoft add-ins. Typically, only four percent of the original inventory qualifies under these standards.

### Perform a criticality assessment

Determine which add-ins are critical to business operations and must be kept. To assess the criticality of an add-in, disable it through the registry, and then monitor the result.

### Verification test

Enforce add-in load behavior by setting the `LoadBehavior` registry key in the following location:​

`HKEY\_LOCAL\_MACHINE\SOFTWARE\Microsoft\Office\Outlook\Addins\*AddinName*&gt;​`

| **Value data** | **Behavior** |
| --- | --- |
| 0 | Disabled, doesn't load at all |
| 2 | Load on demand |
| 3 | Load at startup |

## Deploy and maintain add-ins

To strategically deploy the validated and relevant add-ins, ensure compliance with deployment limits, and prioritize business-critical solutions, follow the steps in this section. Perform regular inventory reviews and validation as platform capabilities evolve.

1. Review deployment limits. The current limit is 200 web add-ins per tenant.
2. Prepare your deployment list. Finalize the list of relevant add-ins that have web alternatives and aren't deprecated, duplicated, or internally developed.
3. Deploy add-ins. Use the [Microsoft 365 Admin Portal](https://admin.microsoft.com) to roll out selected add-ins to users. Start at the add-ins that you identified as critical.
4. Monitor and adjust the list of deployed add-ins. Use Windows Registry policies to enforce add-in states and monitor results. Adjust load behaviors as necessary.
5. Plan for future expansion. As deployment needs change, revisit inventory and validation processes to incorporate different add-ins.

For more information about web add-ins deployment, see [Install web add-in counterparts of existing COM add-ins in new Outlook for Windows](install-web-add-ins).
