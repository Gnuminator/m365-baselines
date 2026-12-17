---
source: https://learn.microsoft.com/power-bi/collaborate-share/service-new-workspaces
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "so6tswc5tGTqqMjJWqvt5MwJ7/U="
last_modified: Fri, 04 Dec 2026 09:32:11 GMT
learn_updated_at: 2026-11-20T22:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-new-workspaces
sha256: 0c3725dea89e315a3579512597aef1cfa251baba9b6d5c72f03cdd3605a61da5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Workspaces in Power BI - Power BI

*Workspaces* let you collaborate with colleagues to build collections of dashboards, reports, semantic models, and paginated reports. This article explains workspaces, access management, and how to create and distribute apps.

To create one, see [Create a workspace](service-create-the-new-workspaces).

![Screenshot of a Power BI workspace listing sample content.](media/service-new-workspaces/power-bi-workspace-opportunity.png)

## Working with workspaces

Use these tips to work with workspaces:

- **Granular workspace roles**: Use for flexible permissions management in the workspaces: Admin, Member, Contributor, and Viewer. Read more about workspace roles in this article.
- **Contact list**: Specify who receives notifications about workspace activity. Read more about workspace contact lists in this article.
- **Create template apps**: You can create *template apps* in workspaces. Template apps are apps that you can distribute to customers outside of your organization. Those customers can then connect to their own data with your template app. Learn more about [template apps](service-template-apps-overview).
- **Share semantic models**: You can share semantic models between workspaces. Read more about [shared semantic models](../connect-data/service-datasets-across-workspaces).

The following sections explain each feature.

## Workspace contact list

The **Contact list** feature allows you to specify which users receive notifications about issues occurring in the workspace. By default, any user or group specified as a workspace admin in the workspace is notified. You can add to that list. Users or groups in the contact list are also listed in the user interface (UI) of the workspaces, so workspace end-users know whom to contact.

Learn how to [create the workspace contact list](service-create-the-new-workspaces#create-a-contact-list).

## Microsoft 365 and OneDrive

Power BI doesn't create a Microsoft 365 group behind the scenes when you create a workspace. All workspace administration is in Power BI. Still, you might find it useful to have a OneDrive associated with the workspace.

- **Manage user access** to content through a Microsoft 365 group. Add the group to the workspace access list.

    Power BI doesn't sync Microsoft 365 group membership with workspace permissions. To align them, manage workspace access by using the same Microsoft 365 group whose file storage you set in this setting.
- **Store Power BI content in OneDrive for work or school**. With the Workspace OneDrive feature, set a Microsoft 365 group whose SharePoint Document Library storage is available to workspace users. Create the group outside Power BI.

    Learn how to [set the workspace OneDrive](service-create-the-new-workspaces#set-a-workspace-onedrive).

Note

Power BI lists all Microsoft 365 groups you're a member of in the workspaces list.

## Roles and licenses

Roles help you manage access in workspaces so teams can collaborate. Grant access by assigning groups or individuals to a role: Admin, Member, Contributor, or Viewer.

- Use the Viewer role for read-only access to workspace content.
- For the full role matrix, licensing behavior, Build permission guidance, and row-level security guidance, see [Roles in workspaces](service-roles-new-workspaces).

You can assign Active Directory security groups, distribution lists, or Microsoft 365 groups to workspace roles to simplify access management.

## Administer and audit workspaces

Manage workspaces in the Power BI admin portal. Power BI admins decide who can create workspaces and distribute apps. Learn how to control who can create workspaces in [Workspace settings](/en-us/fabric/admin/portal-workspace#create-workspaces).

Admins can view the state of all workspaces in their organization. They can manage, recover, and delete workspaces. Learn how to manage workspaces in the [Admin portal](../admin/service-admin-portal-workspaces).

### Auditing

Power BI audits these workspace activities.

| Friendly name | Operation name |
| --- | --- |
| Created Power BI folder | CreateFolder |
| Deleted Power BI folder | DeleteFolder |
| Updated Power BI folder | UpdateFolder |
| Updated Power BI folder access | UpdateFolderAccess |

Learn more in [Power BI auditing](../admin/service-admin-auditing).

## Considerations and limitations

Limitations:

- A workspace can have up to 1,000 semantic models and reports.
- Power BI Publisher for Excel isn't supported.
- Some special characters in workspace names aren't supported over an XMLA endpoint. Encode them in the URL (for example, encode **/** as **%2F**).
- The semantic model can show minor differences in the owner's display name because it assumes a single owner for operations like setting credentials.
