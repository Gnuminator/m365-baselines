---
source: https://learn.microsoft.com/entra/id-governance/manage-workflow-properties
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "GgSlS8FB50T7Ef0FB7oAjkbc3ek="
last_modified: Sat, 05 Dec 2026 09:51:17 GMT
learn_updated_at: 2026-04-09T05:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/manage-workflow-properties
sha256: c880115380fedffdf1a5b95a5b5c6b2e8bacf9adda0edefeb2229651cc1251f0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage workflow properties - Microsoft Entra ID Governance

Managing workflows can be accomplished in one of two ways:

- Updating the basic properties of a workflow without creating a new version of it
- Creating a new version of the updated workflow

You can update the following basic information without creating a new workflow.

- display name
- description
- [Administrative Unit Scope](manage-delegate-workflow)
- whether or not it's enabled
- whether or not workflow schedule is enabled
- task name
- task description

If you change any other parameters, a new version is required to be created as outlined in the [Managing workflow versions](manage-workflow-tasks) article.

If done via the Microsoft Entra admin center, the new version is created automatically. If done using Microsoft Graph, you must manually create a new version of the workflow. For more information, see Edit the properties of a workflow using Microsoft Graph.

## Edit the properties of a workflow using the Microsoft Entra admin center

To edit the properties of a workflow using the Microsoft Entra admin center, you do the following steps:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Lifecycle Workflows Administrator](../identity/role-based-access-control/permissions-reference#lifecycle-workflows-administrator).
2. Browse to **ID Governance** &gt; **Lifecycle workflows** &gt; **workflows**.
3. Here you see a list of all of your current workflows. Select the workflow that you want to edit.

    ![Screenshot of the workflow list.](media/manage-workflow-properties/manage-list.png)
4. To change the display name, description, or the Administrative unit scope, select **Properties**.

    ![Screenshot of the basic properties screen.](media/manage-workflow-properties/manage-properties.png)
5. Update the desired properties.

Note

Display names cannot be the same as other existing workflows. They must have their own unique name.

1. Select **save**.

## Edit the properties of a workflow using Microsoft Graph

To update a workflow via API using Microsoft Graph, see: [Update workflow](/en-us/graph/api/identitygovernance-workflow-update)
