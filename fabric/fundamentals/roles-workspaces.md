---
source: https://learn.microsoft.com/fabric/fundamentals/roles-workspaces
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "bT74LS+dcOC48mc03P0wVcXVlEg="
last_modified: Wed, 16 Dec 2026 06:05:58 GMT
learn_updated_at: 2026-12-16T06:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/fabric/fundamentals/roles-workspaces
sha256: 376f4af761d86935af7dafd984060e47d92cf2bf1d0086fafd1ecd89dcde30a6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Roles in workspaces in Microsoft Fabric - Microsoft Fabric

Workspace roles let you manage who can do what in a Microsoft Fabric workspace. Microsoft Fabric workspaces sit on top of OneLake and divide the data lake into separate containers that can be secured independently. Workspace roles in Microsoft Fabric extend the Power BI workspace roles by associating new Microsoft Fabric capabilities such as data integration and data exploration with existing workspace roles. For more information on Power BI roles, see [Roles in workspaces in Power BI](/en-us/power-bi/collaborate-share/service-new-workspaces).

You can either assign roles to individuals or to security groups, Microsoft 365 groups, and distribution lists. To grant access to a workspace, assign those user groups or individuals to one of the workspace roles: Admin, Member, Contributor, or Viewer. Here's how to [give users access to workspaces](give-access-workspaces). Microsoft Entra ID service principals (app registrations) can also be assigned to workspace roles and inherit the same permissions as users for API-based operations in Fabric, including the Items REST API and the Job Scheduler API.

To create a new workspace, see [Create a workspace](create-workspaces).

Everyone in a user group gets the role that you assign. If someone is in several user groups, they get the highest level of permission that's provided by the roles that they're assigned. If you nest user groups and assign a role to a group, all the contained users have permissions.

Users in workspace roles have the following Microsoft Fabric capabilities, in addition to the existing Power BI capabilities associated with these roles.

## Microsoft Fabric workspace roles

| Capability | Admin | Member | Contributor | Viewer |
| --- | --- | --- | --- | --- |
| Update and delete the workspace. | ✅ |  |  |  |
| Add or remove people, including other admins. | ✅ |  |  |  |
| Add members or others with lower permissions. | ✅ | ✅ |  |  |
| Allow others to reshare items.^1^ | ✅ | ✅ |  |  |
| Create or modify database items. | ✅ | ✅ | ✅ |  |
| Create or modify database mirroring items. | ✅ | ✅ | ✅ |  |
| Create or modify warehouse items. | ✅ | ✅ | ✅ |  |
| Create workspace identity | ✅ |  |  |  |
| Connect workspace to a Git repository | ✅ |  |  |  |
| View and read content of pipelines, notebooks, Spark job definitions, ML models and experiments, and eventstreams. | ✅ | ✅ | ✅ | ✅ |
| View and read content of KQL databases, KQL query-sets, digital twin builder items, and real-time dashboards. | ✅ | ✅ | ✅ | ✅ |
| View and read content of event schema sets.^5^ | ✅ | ✅ | ✅ | ✅ |
| Connect to SQL analytics endpoint of Lakehouse or the Warehouse | ✅ | ✅ | ✅ | ✅ |
| Read Lakehouse and Data warehouse data and shortcuts^2^ with T-SQL through TDS endpoint (ReadData). | ✅ | ✅ | ✅ | ✅ |
| Read Lakehouse and Data warehouse data and shortcuts^2^ through OneLake APIs and Spark (ReadAll). | ✅ | ✅ | ✅ |  |
| Read Lakehouse data through Lakehouse explorer (ReadAll). | ✅ | ✅ | ✅ |  |
| Subscribe to OneLake events. | ✅ | ✅ | ✅ |  |
| Write or delete pipelines, notebooks, Spark job definitions, ML models, and experiments, and eventstreams. | ✅ | ✅ | ✅ |  |
| Write or delete Eventhouses^3^, KQL Querysets, Real-Time Dashboards, digital twin builder data, and schema and data of KQL Databases, Lakehouses, data warehouses, and shortcuts. | ✅ | ✅ | ✅ |  |
| Create, write, or delete event schema sets, and the schemas and event types they contain.^5^ | ✅ | ✅ | ✅ |  |
| Execute or cancel execution of notebooks, Spark job definitions, ML models, and experiments. | ✅ | ✅ | ✅ |  |
| Execute or cancel execution of pipelines. | ✅ | ✅ | ✅ |  |
| View execution output of pipelines, notebooks, ML models and experiments. | ✅ | ✅ | ✅ | ✅ |
| Schedule data refreshes via the on-premises gateway.^4^ | ✅ | ✅ | ✅ |  |
| Modify gateway connection settings.^4^ | ✅ | ✅ | ✅ |  |

^1^ Contributors and Viewers can also share items in a workspace, if they have Reshare permissions.

^2^ Other permissions are needed to read data from shortcut destination. Learn more about [shortcut security model.](../onelake/onelake-shortcuts?#types-of-shortcuts)

^3^ Other permissions are needed to perform certain operations on data in an Eventhouse. Learn more about the [hybrid role-based access control model](/en-us/kusto/access-control/role-based-access-control?view=microsoft-fabric&amp;preserve-view=true).

^4^ Keep in mind that you also need permissions on the gateway. Those permissions are managed elsewhere, independent of workspace roles and permissions.

^5^ Publishing and consuming business event data is governed separately by data access roles, not by workspace roles. Learn more about [managing data access for business events](../real-time-hub/business-events/manage-business-events-data-access).

Note

The Create/Modify and Write/Delete permissions for notebooks apply equally when using the Items REST API. Admin, Member, and Contributor can perform notebook CRUD operations via the API, while Viewer cannot. For Job Scheduler API execution, Admin, Member, and Contributor can start and cancel runs; all roles including Viewer can monitor run status and view execution output, including run metadata such as status and exit values returned by notebook runs.
