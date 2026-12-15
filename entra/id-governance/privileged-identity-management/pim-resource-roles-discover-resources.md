---
source: https://learn.microsoft.com/entra/id-governance/privileged-identity-management/pim-resource-roles-discover-resources
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "t4XHP4jY9OwphslZlOsTrLGskMw="
last_modified: Sat, 05 Dec 2026 09:20:54 GMT
learn_updated_at: 2026-04-24T05:08:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-resource-roles-discover-resources
sha256: 9eb576ed04a46a6df864883cf963536d322fc83953bdcc7111b17b14a631a35d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Discover Azure resources to manage in PIM - Microsoft Entra ID Governance

## Overview

You can use Privileged Identity Management (PIM) in Microsoft Entra ID, to improve the protection of your Azure resources. This helps:

- Organizations that already use Privileged Identity Management to protect Microsoft Entra roles
- Management group and subscription owners who are trying to secure production resources

When you first set up Privileged Identity Management for Azure resources, you need to discover and select the resources you want to protect with Privileged Identity Management. When you discover resources through Privileged Identity Management, PIM creates the PIM service principal (MS-PIM) assigned as User Access Administrator on the resource. There's no limit to the number of resources that you can manage with Privileged Identity Management. However, start with your most critical production resources.

Note

PIM can now automatically manage Azure resources in a tenant with no onboarding required. The updated user experience uses the latest PIM ARM API, allowing for improved performance and granularity in choosing the correct scope you want to manage. The new experience is the default when you navigate to **Azure resources** in PIM. The steps in this article describe the legacy experience. To switch between the new and legacy experiences, use the banner link at the top of the Azure resources page.

## Required permissions

You can view and manage the management groups or subscriptions to which you have Microsoft.Authorization/roleAssignments/write permissions, such as User Access Administrator or Owner roles. If you aren't a subscription owner, but are a Global Administrator and don't see any Azure subscriptions or management groups to manage, then you can [elevate access to manage your resources](/en-us/azure/role-based-access-control/elevate-access-global-admin).

## Discover resources

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Privileged Role Administrator](../../identity/role-based-access-control/permissions-reference#privileged-role-administrator).
2. Browse to **ID Governance** &gt; **Privileged Identity Management** &gt; **Azure resources**.

    If it is your first time using Privileged Identity Management for Azure resources, you see a **Discover resources** page.

    ![Screenshot of the Discover resources pane with no resources listed for first time experience.](media/pim-resource-roles-discover-resources/discover-resources-first-run.png)

    If another administrator in your organization is already managing Azure resources in Privileged Identity Management, you see a list of the resources that are currently being managed.

    ![Screenshot of the Discover resources pane listing resources that are currently being managed.](media/pim-resource-roles-discover-resources/discover-resources.png)
3. Select **Discover resources** to launch the discovery experience.

    ![Screenshot showing the discovery pane lists resources that can be managed, such as subscriptions and management groups](media/pim-resource-roles-discover-resources/discovery-pane.png)
4. On the **Discovery** page, use **Resource state filter** and **Select resource type** to filter the management groups or subscriptions you have write permission to. It's probably easiest to start with **All** initially.

    You can search for and select management group or subscription resources to manage in Privileged Identity Management. When you manage a management group or a subscription in Privileged Identity Management, you can also manage its child resources.

    Note

    When you add a new child Azure resource to a PIM-managed management group, you can bring the child resource under management by searching for it in PIM.
5. Select any unmanaged resources that you want to manage.
6. Select **Manage resource** to start managing the selected resources. The PIM service principal (MS-PIM) is assigned as User Access Administrator on the resource.

    Note

    Once a management group or subscription is managed, it can't be unmanaged. This prevents another resource administrator from removing Privileged Identity Management settings.

    ![Discovery pane with a resource selected and the Manage resource option highlighted](media/pim-resource-roles-discover-resources/discovery-manage-resource.png)
7. If you see a message to confirm the onboarding of the selected resource for management, select **Yes**. PIM will then be configured to manage all the new and existing child objects under the resource.

    ![Screenshot showing a Message confirming to onboard the selected resources for management.](media/pim-resource-roles-discover-resources/discovery-manage-resource-message.png)
