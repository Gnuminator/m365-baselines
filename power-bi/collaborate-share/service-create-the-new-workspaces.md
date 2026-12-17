---
source: https://learn.microsoft.com/power-bi/collaborate-share/service-create-the-new-workspaces
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "zip1cCcFEIb9iL+t7dG1dWR/snU="
last_modified: Fri, 04 Dec 2026 06:37:48 GMT
learn_updated_at: 2026-11-20T22:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-create-the-new-workspaces
sha256: ed62cb03f860a6236f075930075b410a9858e70808e63aa8fde4db90597c48f4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create a workspace in Power BI - Power BI

In workspaces, you create collections of dashboards, reports, paginated reports, semantic models, and dataflows (legacy). If you want, you can also bundle that collection into an *app* and distribute it to a broader audience. You create and manage workspaces in the Power BI service (in a browser at app.powerbi.com), not in Power BI Desktop. Power BI Desktop lets you publish to an existing workspace you have access to but doesn't provide workspace creation settings. For more background, see the [Workspaces in Power BI](service-new-workspaces) article.

![Screenshot of a workspace in Power BI.](media/service-create-the-new-workspaces/power-bi-new-workspaces.png)

## Create a workspace

Important

The following steps apply to the Power BI service (browser). Power BI Desktop doesn't include the workspace creation interface. If you're in Power BI Desktop, open a browser and go to app.powerbi.com to create a workspace.

The unified Fabric experience might show slightly different navigation labels or a + New button instead of **Create**; the steps are otherwise the same.

1. In the Power BI service (browser at app.powerbi.com, not Power BI Desktop), start from the main navigation pane and do one of the following (labels can vary slightly):

    - Select **Workspaces** in the left pane, then **New workspace**.
    - Select **Create** &gt; **Workspaces** &gt; **New workspace**.
    - Or select **+ New** (if shown) &gt; **Workspace**.

    ![Screenshot of the Create a new workspace dialog.](media/service-create-the-new-workspaces/power-bi-workspace-create-new.png)

    The exact placement or styling of the **New workspace** option might vary slightly based on tenant navigation updates or preview features.

    If you don't see **Create** or **New workspace**, possible reasons:

    - Your Power BI license is free (workspace creation beyond My workspace requires a Power BI Pro or Premium Per User license, or assignment to a Premium capacity enabling creation).
    - Your tenant admin has limited who can create new workspaces (a security group restriction).
    - You're in Power BI Desktop instead of the browser service.
    - A preview or updated navigation layout is hiding the **Create** button; try selecting **Workspaces** first to reveal **New workspace**, or look for a **+ New** button.
    - Your browser session is stale (try a hard refresh or sign out/in).

    What to do:

    - Verify your license (check the account menu for trial or Pro / PPU status).
    - Ask a Power BI admin if workspace creation is restricted and request to be added to the allowed security group.
    - Confirm you are at https://app.powerbi.com in a supported browser and not inside an embedded view.
2. Give the workspace a unique name. If the name isn't available, edit it to come up with a name that's unique.

    When you create an app from the workspace, by default it will have the same name and icon as the workspace. You can change both when you create the app.
3. Here are some optional settings for your workspace. They're explained in more detail in the Workspace settings section later in this article:

    - Upload a **Workspace image**. Files can be .png or .jpg format. File size must be less than 45 KB.
    - (Semantic models and dataflows are added later through Get data; no setting needed here.)
    - Specify a Workspace OneDrive to use a Microsoft 365 Group file storage location (provided by SharePoint).
    - Add a Contact list, the names of people to contact for information about the workspace. By default, the workspace admins are the contacts.
    - Allow contributors to update the app for the workspace
    - Assign the workspace to a Premium capacity.
    - Connect the workspace to an Azure Data Lake Gen2 storage account (preview). Read about this functionality in the article [Configuring dataflow storage to use Azure Data Lake Gen 2](../transform-model/dataflows/dataflows-azure-data-lake-storage-integration#connect-to-an-azure-data-lake-gen-2-at-a-workspace-level).
4. Select **Save**.

    Power BI creates the workspace and opens it. You see it in the list of workspaces you're a member of.

## Workspace settings

To see these workspace settings, expand **Advanced** in the **Settings** pane.

### Create a contact list

You can specify which users receive notifications about issues occurring in the workspace. By default, the workspace admins receive notifications, but you can add others to the *contact list*. The contact list appears in the user interface (UI) to help users get help related to the workspace.

1. Access the **Contact list** setting in one of two ways:

    In the **Create a workspace** pane when you first create it.

    In the nav pane, select the arrow next to **Workspaces**, select **More options** (...) next to the workspace name, and then select **Workspace settings**. The **Settings** pane opens.

    ![Screenshot of the Workspace settings pane.](media/service-create-the-new-workspaces/power-bi-workspace-new-settings.png)
2. Under **Advanced**, **Contact list**, accept the default **Workspace admins**, or add your own list of **Specific users or groups**.

    ![Screenshot of the contact list configuration showing workspace contacts.](media/service-create-the-new-workspaces/power-bi-workspace-contacts.png)
3. Select **Save**.

### Set a workspace OneDrive

By using the Workspace OneDrive feature, you can configure a Microsoft 365 Group whose SharePoint document library is available to workspace users. First, create the Group *outside* of Power BI. One available method is from OneDrive. To learn more, see [Create a new shared library from OneDrive for work or school](https://support.microsoft.com/office/create-a-new-shared-library-from-onedrive-for-work-or-school-345c8599-05d8-4bf8-9355-2b5cfabe04d0).

Note

Your environment might restrict creating Microsoft 365 Groups, or it might disable the ability to create them from your OneDrive site. If this restriction is in place, contact your IT department.

Power BI doesn't synchronize permissions between users or groups with workspace access, and users or groups with Microsoft 365 Group membership. A best practice is to give [access to the workspace](service-give-access-new-workspaces) to the same Microsoft 365 Group whose file storage you configured. Then manage workspace access by managing membership of the Microsoft 365 Group.

1. Access the **Workspace OneDrive** setting in one of two ways:

    In the **Create a workspace** pane when you first create it.

    In the nav pane, select the arrow next to **Workspaces**, select **More options** (...) next to the workspace name, and then select **Workspace settings**. The **Settings** pane opens.

    ![Screenshot of the Workspace settings pane.](media/service-create-the-new-workspaces/power-bi-workspace-new-settings.png)
2. Under **Advanced** &gt; **Workspace OneDrive**, type the name of the Microsoft 365 group that you created earlier. Type just the name, not the URL. Power BI automatically picks up the OneDrive for the group.

    ![Screenshot of specifying a OneDrive location for a workspace.](media/service-create-the-new-workspaces/power-bi-new-workspace-onedrive.png)
3. Select **Save**.

### Access the workspace OneDrive location

After you configure the OneDrive location, access it the same way you access other data sources in the Power BI service.

1. In the nav pane, select **Data hub**, and then enter the OneDrive location in the **Filter** box.

    [![Screenshot of Data hub, get files.](media/service-create-the-new-workspaces/power-bi-get-data-files.png)](media/service-create-the-new-workspaces/power-bi-get-data-files.png#lightbox)

    Power BI automatically detects the workspace OneDrive, so it appears under **Location**. It might take some time for the workspace OneDrive to appear on the **Data hub** page after you configure it.
2. Select the semantic model.

### Allow contributors to update the app

You can create and publish *apps* from a workspace. Each workspace can hold the content for an associated *app*, a collection of dashboards, reports, and semantic models which you can distribute to others in your organization. Read more about [publishing apps from workspaces](service-create-distribute-apps).

By default, only workspace Admins and Members can create, publish, and update the app for the workspace. The **Allow contributors to update the app for this workspace** setting lets workspace Admins delegate the ability to update the app for the workspace to users with the workspace Contributor role. Read more about the different [roles in workspaces](service-roles-new-workspaces).

1. Access the **Allow contributors to update the app** setting in one of two ways:

    In the **Create a workspace** pane when you first create it.

    In the nav pane, select the arrow next to **Workspaces**, select **More options** (...) next to the workspace name, and then select **Workspace settings**. The **Settings** pane opens.

    ![Screenshot of the Workspace settings pane.](media/service-create-the-new-workspaces/power-bi-workspace-new-settings.png)
2. In **Workspace settings**, go to **Power BI** &gt; **General** &gt; **Secure update**, then enable **Allow contributors to update the app for this workspace**. (If your tenant still shows the legacy layout, it appears under **Advanced** &gt; **Security settings**.)

When these features are enabled, contributors can:

- Update app metadata such as name, icon, description, support site, and color.
- Add or remove items included in the app, like adding reports or semantic models.
- Change the visibility of the items for all the audience groups in the audience tab.

However, contributors can't:

- Create or publish the app for the first time.
- Add users to the app or change who has permission to the app.
- Enable or disable automatic installation of app for app users.
- Enable or disable advance settings under Manage audience access pane. These settings include share and build permissions for the semantic models in the audience groups.
- Allow or prevent app consumers saving a copy of reports included in the app.

## Premium capacity settings

On the **Premium** tab in the **Settings** pane, choose settings related to Premium capacities.

1. Set **Premium capacity** to **On**.

    ![Screenshot of turning Premium capacity on for a workspace.](media/service-create-the-new-workspaces/power-bi-workspace-premium.png)
2. Choose either Premium capacity or **Premium Per User**. Read more about [Premium Per User](/en-us/fabric/enterprise/powerbi/service-premium-per-user-faq).

    ![Screenshot of Choose Premium or Premium Per User.](media/service-create-the-new-workspaces/power-bi-workspace-premium-per-user.png)
3. Choose **Default storage limit**. Read more about [enabling large semantic models](/en-us/fabric/enterprise/powerbi/service-premium-large-models#enable-large-semantic-models).

## Give users access to your workspace

After you create the workspace, add other users to *roles* in the workspace so you can collaborate with them. See these articles for more information:

- [Give users access to a workspace](service-give-access-new-workspaces)
- [Roles in workspaces in Power BI](service-roles-new-workspaces)

## Pin workspaces

Quickly access your favorite workspaces by pinning them to the top of the workspace flyout list.

1. Open the workspace flyout from the nav pane and hover over the workspace you want to pin. Select the **Pin to top** icon.

    ![Screenshot of pinning a workspace to the top.](media/service-create-the-new-workspaces/pin-workspace.png)
2. The workspace is added in the **Pinned** list.

    ![Screenshot of the pinned workspaces list.](media/service-create-the-new-workspaces/pinned-list.png)
3. To unpin a workspace, select the unpin button. The workspace is unpinned.

    ![Screenshot of unpinning a workspace.](media/service-create-the-new-workspaces/unpin-workspace.png)

## Delete a workspace

To delete a workspace, you must have the Admin role for that workspace.

1. Open the workspace, and then select **Workspace settings** (the gear icon).
2. In the **Settings** pane, scroll to the bottom and select **Remove this workspace**.
3. Select **Delete** to confirm.

Note

Deleting a workspace permanently removes all of its content, including dashboards, reports, semantic models, and dataflows. You can't undo this action.
