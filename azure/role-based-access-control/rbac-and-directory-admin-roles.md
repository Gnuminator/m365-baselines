---
source: https://learn.microsoft.com/azure/role-based-access-control/rbac-and-directory-admin-roles
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "QAyf69g6NI2t7NfybZVwyck+eic="
last_modified: Wed, 09 Dec 2026 23:31:57 GMT
learn_updated_at: 2026-11-26T06:13:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/role-based-access-control/rbac-and-directory-admin-roles
sha256: 648d44b319bb5193af257c9af55e164c1a3864f298675767fb7c2517cd917eca
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure roles, Microsoft Entra roles, and classic subscription administrator roles

If you're new to Azure, you may find it a little challenging to understand all the different roles in Azure. This article helps explain the following roles and when you would use each:

- Azure roles
- Microsoft Entra roles
- Classic subscription administrator roles

## How the roles are related

To better understand roles in Azure, it helps to know some of the history. When Azure was initially released, access to resources was managed with just three administrator roles: Account Administrator, Service Administrator, and Co-Administrator. Later, Azure role-based access control (Azure RBAC) was added. Azure RBAC is a newer authorization system that provides fine-grained access management to Azure resources. Azure RBAC includes many built-in roles, can be assigned at different scopes, and allows you to create your own custom roles. To manage resources in Microsoft Entra ID, such as users, groups, and domains, there are several Microsoft Entra roles.

The following diagram is a high-level view of how the Azure roles, Microsoft Entra roles, and classic subscription administrator roles are related.

[![Diagram of the different roles in Azure.](media/rbac-and-directory-admin-roles/rbac-admin-roles.png)](media/rbac-and-directory-admin-roles/rbac-admin-roles.png#lightbox)

## Azure roles

[Azure RBAC](overview) is an authorization system built on [Azure Resource Manager](../azure-resource-manager/management/overview) that provides fine-grained access management to Azure resources, such as compute and storage. Azure RBAC includes over 100 built-in roles. There are five fundamental Azure roles. The first three apply to all resource types:

| Azure role | Permissions | Notes |
| --- | --- | --- |
| [Owner](built-in-roles#owner) | - Grants full access to manage all resources<br>- Assign roles in Azure RBAC | The Service Administrator and Co-Administrators are assigned the Owner role at the subscription scope Applies to all resource types. |
| [Contributor](built-in-roles#contributor) | - Grants full access to manage all resources<br>- Can't assign roles in Azure RBAC<br>- Can't manage assignments in Azure Blueprints or share image galleries | Applies to all resource types. |
| [Reader](built-in-roles#reader) | - View Azure resources | Applies to all resource types. |
| [Role Based Access Control Administrator](built-in-roles#role-based-access-control-administrator) | - Manage user access to Azure resources<br>- Assign roles in Azure RBAC<br>- Assign themselves or others the Owner role<br>- Can't manage access using other ways, such as Azure Policy |  |
| [User Access Administrator](built-in-roles#user-access-administrator) | - Manage user access to Azure resources<br>- Assign roles in Azure RBAC<br>- Assign themselves or others the Owner role |  |

The rest of the built-in roles allow management of specific Azure resources. For example, the [Virtual Machine Contributor](built-in-roles#virtual-machine-contributor) role allows the user to create and manage virtual machines. For a list of all the built-in roles, see [Azure built-in roles](built-in-roles).

Only the Azure portal and the Azure Resource Manager APIs support Azure RBAC. Users, groups, and applications that are assigned Azure roles can't use the [Azure classic deployment model APIs](../azure-resource-manager/management/deployment-models).

In the Azure portal, role assignments using Azure RBAC appear on the **Access control (IAM)** page. This page can be found throughout the portal, such as management groups, subscriptions, resource groups, and various resources.

[![Screenshot of Access control (IAM) page in the Azure portal.](media/shared/sub-role-assignments.png)](media/shared/sub-role-assignments.png#lightbox)

When you click the **Roles** tab, you'll see the list of built-in and custom roles.

[![Screenshot of built-in roles in the Azure portal.](media/shared/roles-list.png)](media/shared/roles-list.png#lightbox)

For more information, see [Assign Azure roles using the Azure portal](/en-us/azure/role-based-access-control/role-assignments-portal).

## Microsoft Entra roles

[Microsoft Entra roles](../active-directory/roles/custom-overview) are used to manage Microsoft Entra resources in a directory such as create or edit users, assign administrative roles to others, reset user passwords, manage user licenses, and manage domains. The following table describes a few of the more important Microsoft Entra roles.

| Microsoft Entra role | Permissions | Notes |
| --- | --- | --- |
| [Global Administrator](../active-directory/roles/permissions-reference#global-administrator) | - Manage access to all administrative features in Microsoft Entra ID, as well as services that federate to Microsoft Entra ID<br>- Assign administrator roles to others<br>- Reset the password for any user and all other administrators | The person who signs up for the Microsoft Entra tenant becomes a Global Administrator. |
| [User Administrator](../active-directory/roles/permissions-reference#user-administrator) | - Create and manage all aspects of users and groups<br>- Manage support tickets<br>- Monitor service health<br>- Change passwords for users, Helpdesk administrators, and other User Administrators |  |
| [Billing Administrator](../active-directory/roles/permissions-reference#billing-administrator) | - Make purchases<br>- Manage subscriptions<br>- Manage support tickets<br>- Monitors service health |  |

In the Azure portal, you can see the list of Microsoft Entra roles on the **Roles and administrators** page. For a list of all the Microsoft Entra roles, see [Administrator role permissions in Microsoft Entra ID](../active-directory/roles/permissions-reference).

[![Screenshot of Microsoft Entra roles in the Azure portal.](media/rbac-and-directory-admin-roles/directory-admin-roles.png)](media/rbac-and-directory-admin-roles/directory-admin-roles.png#lightbox)

## Differences between Azure roles and Microsoft Entra roles

At a high level, Azure roles control permissions to manage Azure resources, while Microsoft Entra roles control permissions to manage Microsoft Entra resources. The following table compares some of the differences.

| Azure roles | Microsoft Entra roles |
| --- | --- |
| Manage access to Azure resources | Manage access to Microsoft Entra resources |
| Supports custom roles | Supports custom roles |
| Scope can be specified at multiple levels (management group, subscription, resource group, resource) | [Scope](../active-directory/roles/custom-overview#scope) can be specified at the tenant level (organization-wide), administrative unit, or on an individual object (for example, a specific application) |
| Role information can be accessed in Azure portal, Azure CLI, Azure PowerShell, Azure Resource Manager templates, REST API | Role information can be accessed in the Azure portal, Microsoft Entra admin center, Microsoft 365 admin center, Microsoft Graph, Microsoft Graph PowerShell |

### Do Azure roles and Microsoft Entra roles overlap?

By default, Azure roles and Microsoft Entra roles don't span Azure and Microsoft Entra ID. However, if a Global Administrator elevates their access by choosing the **Access management for Azure resources** switch in the Azure portal, the Global Administrator will be granted the [User Access Administrator](built-in-roles#user-access-administrator) role (an Azure role) on all subscriptions for a particular tenant. The User Access Administrator role enables the user to grant other users access to Azure resources. This switch can be helpful to regain access to a subscription. For more information, see [Elevate access to manage all Azure subscriptions and management groups](elevate-access-global-admin).

Several Microsoft Entra roles span Microsoft Entra ID and Microsoft 365, such as the Global Administrator and User Administrator roles. For example, if you're a member of the Global Administrator role, you have global administrator capabilities in Microsoft Entra ID and Microsoft 365, such as making changes to Microsoft Exchange and Microsoft SharePoint. However, by default, the Global Administrator doesn't have access to Azure resources.

[![Diagram that shows Azure RBAC versus Microsoft Entra roles.](media/rbac-and-directory-admin-roles/azure-roles-entra-roles.png)](media/rbac-and-directory-admin-roles/azure-roles-entra-roles.png#lightbox)

## Classic subscription administrator roles

Important

As of **August 31, 2024**, Azure classic administrator roles (along with Azure classic resources and Azure Service Manager) are retired and no longer supported. Starting in **December 2025**, Azure automatically assigned the Owner role at subscription scope to users in the public cloud who were still assigned the Co-Administrator or Service Administrator role. As of **May 2026**, classic administrator roles are fully retired and you must assign roles in [Azure role-based access control (RBAC)](/en-us/azure/role-based-access-control/built-in-roles) to manage access.

For more information, see [Azure classic subscription administrators](/en-us/azure/role-based-access-control/classic-administrators).

Account Administrator, Service Administrator, and Co-Administrator are the three classic subscription administrator roles in Azure. Classic subscription administrators had full access to the Azure subscription. They could manage resources using the Azure portal, Azure Resource Manager APIs, and the classic deployment model APIs. The account that is used to sign up for Azure is automatically set as both the Account Administrator and Service Administrator. Then, additional Co-Administrators could be added. The Service Administrator and the Co-Administrators had the equivalent access of users who have been assigned the Owner role (an Azure role) at the subscription scope. The following table describes the differences between these three classic subscription administrative roles.

| Classic subscription administrator | Limit | Permissions | Notes |
| --- | --- | --- | --- |
| Account Administrator | 1 per Azure account | - Can access the [Azure portal](https://portal.azure.com/#blade/Microsoft_Azure_Billing/SubscriptionsBlade) and manage billing<br>- Manage billing for all subscriptions in the account<br>- Create new subscriptions<br>- Cancel subscriptions<br>- Change the billing for a subscription<br>- Change the Service Administrator<br>- Can't cancel subscriptions unless they have the Service Administrator or subscription Owner role | Conceptually, the billing owner of the subscription. |
| Service Administrator | 1 per Azure subscription | - Manage services in the [Azure portal](https://portal.azure.com)<br>- Cancel the subscription<br>- Assign users to the Co-Administrator role | By default, for a new subscription, the Account Administrator is also the Service Administrator. The Service Administrator has the equivalent access of a user who is assigned the Owner role at the subscription scope. The Service Administrator has full access to the Azure portal. |
| Co-Administrator | 200 per subscription | - Same access privileges as the Service Administrator, but can’t change the association of subscriptions to Microsoft Entra directories<br>- Assign users to the Co-Administrator role, but can't change the Service Administrator | The Co-Administrator has the equivalent access of a user who is assigned the Owner role at the subscription scope. |

For more information, see [Azure classic subscription administrators](classic-administrators).

### Azure account and Azure subscriptions

An Azure account is used to establish a billing relationship. An Azure account is a user identity, one or more Azure subscriptions, and an associated set of Azure resources. The person who creates the account is the Account Administrator for all subscriptions created in that account. That person is also the default Service Administrator for the subscription.

Azure subscriptions help you organize access to Azure resources. They also help you control how resource usage is reported, billed, and paid for. Each subscription can have a different billing and payment setup, so you can have different subscriptions and different plans by office, department, project, and so on. Most services belong to a subscription, and the subscription ID may be required for programmatic operations.

Each subscription is associated with a Microsoft Entra directory. To find the directory the subscription is associated with, open **Subscriptions** in the Azure portal and then select a subscription to see the directory.

Accounts and subscriptions are managed in the [Azure portal](https://portal.azure.com/#blade/Microsoft_Azure_Billing/SubscriptionsBlade).
