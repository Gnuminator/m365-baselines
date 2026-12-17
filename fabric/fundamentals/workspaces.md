---
source: https://learn.microsoft.com/fabric/fundamentals/workspaces
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "pumOmARgP4fz7DatGV8fOjy8FPQ="
last_modified: Wed, 16 Dec 2026 06:54:46 GMT
learn_updated_at: 2026-12-16T06:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/fabric/fundamentals/workspaces
sha256: b89f4ad08c6b121655d5151ac7d280b4e4a5d91dcac29589ef70a5862cb2ebb6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Workspaces in Microsoft Fabric and Power BI - Microsoft Fabric

*Workspaces* are places to collaborate with colleagues to create collections of items such as lakehouses, warehouses, and reports, and to create task flows. This article describes workspaces, how to manage access to them, and what settings are available.

If you're just interested in creating a workspace, see [Create a workspace](create-workspaces).

[![Screenshot showing a workspace with folders.](media/workspaces/fabric-workspace-page.png)](media/workspaces/fabric-workspace-page.png#lightbox)

## Work with workspaces

Here are some useful tips about working with workspaces.

- **Set up a task flow for the workspace** to organize your data project and to help others understand and work on your project. Read more about [task flows](task-flow-overview).
- **Pin workspaces** to the top of the workspace flyout list to quickly access your favorite workspaces. Read more about [pin workspaces](create-workspaces#pin-workspaces).
- **Use granular workspace roles** for flexible permissions management in the workspaces: Admin, Member, Contributor, and Viewer. Read more about [workspace roles](roles-workspaces).
- **Create folders in the workspace**: Organize and manage artifacts in the workspace. Read more about [creating folders in workspaces](workspaces-folders).
- **Navigate to current workspace** from anywhere by selecting the icon on left nav pane. Read more about current workspace in this article.
- **Workspace settings**: As workspace admin, you can update and manage your workspace configurations in workspace settings.
- **Manage a workspace in Git**: Git integration in Microsoft Fabric enables Pro developers to integrate their development processes, tools, and best practices straight into the Fabric platform. Learn how to [manage a workspace with Git](../cicd/git-integration/git-get-started).
- **Contact list**: Specify who receives notification about workspace activity. Read more about workspace contact lists in this article.

## Current workspace

After you select and open a workspace, this workspace becomes your current workspace. You can quickly navigate to it from anywhere by selecting the workspace icon from left nav pane.

![Screenshot of current workspace in left nav pane.](media/workspaces/current-workspace-icon-left-nav.png)

## Workspace layout

A workspace consists of a header, a toolbar, and a view area. Two views can appear in the view area: list view and lineage view. Use the controls on the toolbar to select the view you want to see. The following image shows the main workspace components, with list view selected.

[![Screenshot showing the layout of the workspace - header, toolbar, and view area.](media/workspaces/workspace-layout.png)](media/workspaces/workspace-layout.png#lightbox)

1. **Header**: The header contains the name and brief description of the workspace, and also links to other functionality.
2. **Toolbar**: The toolbar contains controls for adding items to the workspace and uploading files. It also contains a search box, filter, and the list view and lineage view selectors.
3. **List view and lineage view selectors**: The list view and lineage view selectors enable you to choose which view you want to see in the view area.
4. **View area**: The view area displays either list view or lineage view.

### List view

List view is divided into the task flow and the items list.

[![Screenshot showing the layout of list view and its controls.](media/workspaces/workspace-list-view.png)](media/workspaces/workspace-list-view.png#lightbox)

1. **Task flow**: Use the task flow to create or view a graphical representation of your data project. The task flow shows the logical flow of the project - it doesn't show the flow of data. To learn more, see [task flows](task-flow-overview).
2. **Items list**: The items list shows the items and folders in the workspace. If you have tasks in the task flow, you can filter the items list by selecting the tasks. In the list view, several columns show key item information. For example, the **Status** column uses indicators to show long-term, non-permanent item states, such as an expiring trial or [dataflow refresh status](../data-factory/dataflows-gen2-monitor#workspace-status).
3. **Resize bar**: You can resize the task flow and items list by dragging the resize bar up or down.
4. **Show/Hide task flow**: If you don't want to see the task flow, you can hide it by using the hide/show arrows at the side of the separator bar.

### Lineage view

Lineage view shows the flow of data between the items in the workspace. To learn more, see [lineage view](../governance/lineage).

## Branched workspace

A **Branched workspace** is a workspace that is linked to a source workspace. It lets developers work on changes in an isolated environment, understand how their work relates to other workspaces, and promote changes back to the main workspace with confidence.

The relationship (link) between a *Branched workspace* and its source workspace is established when the user performs [Git Integration -branch-out operation](../cicd/git-integration/branched-workspace#branch-out-operation). For more information, see [development process using branched workspaces](../cicd/git-integration/branched-workspace).

[![Branched workspace related branches.](../cicd/git-integration/media/branch-out/branch-6.png)](../cicd/git-integration/media/branch-out/branch-6.png#lightbox)

## Workspace settings

Workspace admins can use workspace settings to manage and update the workspace. The settings include general settings of the workspace, like the basic information of the workspace, contact list, SharePoint, license, Azure connections, storage, and other experiences' specific settings.

To open the workspace settings, select the workspace in the nav pane, and then select **More options** &gt; **Workspace settings** next to the workspace name.

![Screenshot showing Open workspace settings in the nav pane.](media/workspaces/open-workspace-settings.png)

You can also open it from the workspace page.

[![Screenshot showing Open workspace settings in workspace.](media/workspaces/open-in-workspace.png)](media/workspaces/open-in-workspace.png#lightbox)

### Workspace contact list

Use the contact list feature to specify which users receive notifications about issues occurring in the workspace. By default, the user who created the workspace is in the contact list. You can add others to that list while [creating workspace](create-workspaces#contact-list) or in workspace settings after creation. Users or groups in the contact list are also listed in the user interface (UI) of the workspace settings, so workspace users know whom to contact.

![Screenshot of contact list setting options.](media/workspaces/contact-list-workspace-settings.png)

### Microsoft 365 and SharePoint

The Workspace SharePoint feature allows you to configure a Microsoft 365 Group whose SharePoint document library is available to workspace users. You create the Group outside of Microsoft Fabric first, with one available method being from SharePoint. Read about creating a [SharePoint shared library](https://support.microsoft.com/office/create-a-new-shared-library-from-onedrive-for-work-or-school-345c8599-05d8-4bf8-9355-2b5cfabe04d0).

Note

Your environment might restrict creating Microsoft 365 Groups or disable creating them from your SharePoint site. If either restriction applies, contact your IT department.

Microsoft Fabric doesn't synchronize permissions between users or groups with workspace access, and users or groups with Microsoft 365 Group membership. A best practice is to [give access to the workspace](give-access-workspaces) to the same Microsoft 365 Group whose file storage you configured. Then manage workspace access by managing membership of the Microsoft 365 Group.

You can configure SharePoint in workspace settings by typing in the name of the Microsoft 365 group that you created earlier. Type just the name, not the URL. Microsoft Fabric automatically picks up the SharePoint for the group.

![Screenshot of adding SharePoint info.](media/workspaces/add-onedrive-info.png)

### Workspace type

By default, Fabric creates workspaces in your organization's shared capacity. When your organization has other capacities, you can assign workspaces, including *My Workspaces*, to any capacity in your organization. You can configure the capacity while creating a workspace or modify it after creation in the workspace settings.

Workspace types are organized into two categories, **Power BI workspace types** and **Fabric workspace types**. To learn more, see [licenses](../enterprise/licenses#workspace-types) article.

![Screenshot of workspace type in workspace settings.](media/workspaces/license-mode-workspace-settings.png)

### Azure connections configuration

Workspace admins can configure dataflow storage to use Azure Data Lake Gen 2 storage and Azure Log Analytics (LA) connection to collect usage and performance logs for the workspace in workspace settings.

[![Screenshot showing Azure resource configuration.](media/workspaces/azure-connection.png)](media/workspaces/azure-connection.png#lightbox)

With the integration of Azure Data Lake Gen 2 storage, you can bring your own storage to dataflows, and establish a connection at the workspace level. Read [Configure dataflow storage to use Azure Data Lake Gen 2](/en-us/power-bi/transform-model/dataflows/dataflows-azure-data-lake-storage-integration) for more detail.

After the connection with Azure Log Analytics (LA), activity log data is sent continuously and is available in Log Analytics in approximately 5 minutes. Read [Using Azure Log Analytics](/en-us/power-bi/transform-model/log-analytics/desktop-log-analytics-overview) for more detail.

### System storage

System storage is the place to manage your semantic model storage in your individual or workspace account so you can keep publishing reports and semantic models. Your own semantic models, Excel reports, and those items that someone has shared with you, are included in your system storage.

In the system storage, you can view how much storage you have used and free up the storage by deleting the items in it.

Keep in mind that you or someone else may have reports and dashboards based on a semantic model. If you delete the semantic model, those reports and dashboards don't work anymore.

[![Screenshot showing Manage your storage.](media/workspaces/system-storage.png)](media/workspaces/system-storage.png#lightbox)

### Remove the workspace

As an admin for a workspace, you can delete it. When you delete the workspace, Fabric deletes its contents for all group members and removes the associated app from AppSource.

In the **Workspace settings** pane, select **Other** &gt; **Remove this workspace**.

[![Screenshot showing deleting workspace.](media/workspaces/remove-workspace.png)](media/workspaces/remove-workspace.png#lightbox)

Warning

Deleting a workspace irretrievably removes its workspace identity. In some scenarios, this loss might cause Fabric items that rely on the workspace identity for trusted workspace access or authentication to break. For more information, see [Delete a workspace identity](../security/workspace-identity#deleting-the-identity).

#### Remove a workspace in a deployment pipeline

If you attempt to delete a workspace via the workspace settings, and that workspace is currently assigned to a [Deployment Pipeline](../cicd/deployment-pipelines/intro-to-deployment-pipelines), the deletion fails.

To remove the workspace, return to the workspace page and select **View Deployment Pipeline**. This action directs you to the relevant pipeline, where you can unassign the workspace and then remove it.

For more information, see [Remove a workspace from a deployment pipeline](../cicd/deployment-pipelines/assign-pipeline#remove-a-workspace-in-a-deployment-pipeline).

## Workspace recycle bin (preview)

Each workspace has a recycle bin that shows items in a retention period. When you delete a [supported item type](../admin/retention-recovery#supported-item-types) and turn on the **Item Recovery** tenant setting, the item moves to the recycle bin instead of being permanently deleted. The **Item Recovery** tenant setting is turned on by default.

To open the recycle bin, select **Recycle bin** from the workspace navigation. From the recycle bin, you can:

- **Restore** a deleted item to its original location in the workspace. Workspace contributors, members, and admins can restore items. When a name conflict occurs, Fabric renames the restored item by appending an underscore and a generated numeric suffix.
- **Delete permanently** to remove an item before the retention period ends. Only workspace admins can permanently delete items.

[![Screenshot of the Workspace recycle bin in the Fabric portal, showing the Restore and Delete permanently buttons in the toolbar along with a list of deleted items.](media/workspaces/workspace-recycle-bin.png)](media/workspaces/workspace-recycle-bin.png#lightbox)

Items remain in the recycle bin for the duration of the retention period configured by the tenant admin (3 to 90 days). At the end of the retention period, the system automatically permanently deletes items.

For more information, see [Recover or permanently delete items](../admin/item-recovery).

## Administering and auditing workspaces

Administration for workspaces is in **OneLake catalog** &gt; **Govern**. Microsoft Fabric admins decide who in an organization can create workspaces and distribute apps. Read about [managing users' ability to create workspaces](../admin/portal-workspace#create-workspaces) in the "Workspace settings" article.

Admins can also see the state of all the workspaces in their organization. They can manage, recover, and even delete workspaces. Read about [managing the workspaces themselves](../admin/portal-workspaces) in the "Manage workspaces" article.

### Auditing

Microsoft Fabric audits the following activities for workspaces.

| Friendly name | Operation name |
| --- | --- |
| Created Microsoft Fabric folder | CreateFolder |
| Deleted Microsoft Fabric folder | DeleteFolder |
| Updated Microsoft Fabric folder | UpdateFolder |
| Updated Microsoft Fabric folder access | UpdateFolderAccess |

Read more about [Microsoft Fabric auditing](/en-us/power-bi/admin/service-admin-auditing).

## Sign-in problems

See the following table if you have trouble signing in.

| Message | Meaning | How to fix |
| --- | --- | --- |
| `browser_storage_unsupported` | Your browser is blocking access to storage, which is required for signing in. | - Check your browser’s privacy settings. - Make sure cookies and local storage (like `sessionStorage` or `localStorage`) are allowed. - Try disabling any extensions that might block storage access. |
| `cluster_resolution_failure_401` | Your network or proxy is blocking authentication headers needed to connect to the service. | - Ask your IT admin to add **app.powerbi.com** to the allow list of your proxy or firewall. This helps your network keep the necessary sign-in information in place when trying to connect to the service. |
| `popup_window_blocked` | Error opening popup window. The browser blocked popups or the environment doesn't support popups. | Allow popups for the site, then retry sign in. |

## Considerations and limitations

Be aware of the following limitations:

- Workspaces can contain up to 1,000 Fabric and Power BI items.
- Workspace names don't support certain special characters when you use an XMLA endpoint. As a workaround, use URL encoding for special characters. For example, use **%2F** for a forward slash **/**.
- A user or a [service principal](/en-us/power-bi/enterprise/service-premium-service-principal) can be a member of up to 1,000 workspaces.
