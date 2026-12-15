---
source: https://learn.microsoft.com/entra/identity/role-based-access-control/custom-create
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "Lt03X+zWcP0FPYMDltrhKyylKWk="
last_modified: Sat, 05 Dec 2026 09:54:45 GMT
learn_updated_at: 2026-06-28T07:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/custom-create
sha256: a2d5a20c2c683c90d39cb602d980917fd3644e78d43c7fe51a875e5992884464
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create a custom role in Microsoft Entra ID - Microsoft Entra ID

This article describes how to create a custom role to manage access to Microsoft Entra resources using the Microsoft Entra admin center, Microsoft Graph PowerShell, or Microsoft Graph API. If you want to instead create a custom role to manage access to Azure resources, see [Create or update Azure custom roles using the Azure portal](/en-us/azure/role-based-access-control/custom-roles-portal).

For the basics of custom roles, see the [custom roles overview](custom-overview). The role can be assigned either at the directory-level scope or an app registration resource scope only. For information about the maximum number of custom roles that can be created in a Microsoft Entra organization, see [Microsoft Entra service limits and restrictions](../users/directory-service-limits-restrictions).

Custom roles can only include permissions that are enabled for custom use. The available categories are [app registrations](custom-available-permissions), [enterprise applications](custom-enterprise-app-permissions), [consent](custom-consent-permissions), [devices](custom-device-permissions), [users](custom-user-permissions), and [groups](custom-group-permissions).

## Prerequisites

- Microsoft Entra ID P1 or P2 license
- Privileged Role Administrator
- [Microsoft Graph PowerShell](/en-us/powershell/microsoftgraph/installation) module when using PowerShell
- Admin consent when using Graph explorer for Microsoft Graph API

For more information, see [Prerequisites to use PowerShell or Graph Explorer](prerequisites).

# [Admin center](#tab/admin-center)
### Create a custom role

These steps describe how to create a custom role in the Microsoft Entra admin center to manage app registrations.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Privileged Role Administrator](permissions-reference#privileged-role-administrator).
2. Browse to **Entra ID** &gt; **Roles & admins**.
3. Select **New custom role**.

    [![Screenshot of Roles and administrators page in Microsoft Entra admin center.](../../media/common/entra-roles-admins.png)](../../media/common/entra-roles-admins.png#lightbox)
4. On the **Basics** tab, provide a name and description for the role.

    You can clone the baseline permissions from a custom role but you can't clone a built-in role.

    [![Screenshot of Basics tab to provide a name and description for a custom role.](media/custom-create/basics-tab.png)](media/custom-create/basics-tab.png#lightbox)
5. On the **Permissions** tab, select the permissions necessary to manage basic properties and credential properties of app registrations. For a detailed description of each permission, see [Application registration subtypes and permissions in Microsoft Entra ID](custom-available-permissions).

    1. First, enter "credentials" in the search bar and select the `microsoft.directory/applications/credentials/update` permission.

        [![Screenshot of Permissions tab to select the permissions for a custom role.](media/custom-create/permissions-tab.png)](media/custom-create/permissions-tab.png#lightbox)
    2. Next, enter "basic" in the search bar, select the `microsoft.directory/applications/basic/update` permission, and then click **Next**.
6. On the **Review + create** tab, review the permissions and select **Create**.

    Your custom role will show up in the list of available roles to assign.

# [PowerShell](#tab/ms-powershell)
### Sign in

Use the [Connect-MgGraph](/en-us/powershell/module/microsoft.graph.authentication/connect-mggraph) command to sign in to your tenant.

```PowerShell
Connect-MgGraph -Scopes "RoleManagement.ReadWrite.Directory"
```

### Create a custom role

Create a new role using the following PowerShell script:

```PowerShell
# Basic role information
$displayName = "Application Support Administrator"
$description = "Can manage basic aspects of application registrations."
$templateId = (New-Guid).Guid

# Set of permissions to grant
$rolePermissions = @{
    "allowedResourceActions" = @(
        "microsoft.directory/applications/basic/update",
        "microsoft.directory/applications/credentials/update"
    )
}

# Create new custom admin role
$customAdmin = New-MgRoleManagementDirectoryRoleDefinition -RolePermissions $rolePermissions `
    -DisplayName $displayName -Description $description -TemplateId $templateId -IsEnabled:$true
```

### Update a custom role

```powershell
# Update role definition
# This works for any writable property on role definition. You can replace display name with other
# valid properties.
Update-MgRoleManagementDirectoryRoleDefinition -UnifiedRoleDefinitionId c4e39bd9-1100-46d3-8c65-fb160da0071f `
   -DisplayName "Updated DisplayName"
```

### Delete a custom role

```powershell
# Delete role definition
Remove-MgRoleManagementDirectoryRoleDefinition -UnifiedRoleDefinitionId c4e39bd9-1100-46d3-8c65-fb160da0071f
```

# [Graph API](#tab/ms-graph)
### Create a custom role

Follow these steps:

1. Use the [Create unifiedRoleDefinition](/en-us/graph/api/rbacapplication-post-roledefinitions) API to create a custom role.

    ```HTTP
    POST https://graph.microsoft.com/v1.0/roleManagement/directory/roleDefinitions
    ```

    Body

    ```HTTP
    {
        "description": "Can manage basic aspects of application registrations.",
        "displayName": "Application Support Administrator",
        "isEnabled": true,
        "templateId": "<GUID>",
        "rolePermissions": [
            {
                "allowedResourceActions": [
                    "microsoft.directory/applications/basic/update",
                    "microsoft.directory/applications/credentials/update"
                ]
            }
        ]
    }
    ```

    Note

    The `"templateId": "GUID"` is an optional parameter that's sent in the body depending on the requirement. If you have a requirement to create multiple different custom roles with common parameters, it's best to create a template and define a `templateId` value. You can generate a `templateId` value beforehand by using the PowerShell cmdlet `(New-Guid).Guid`.
2. Use the [Create unifiedRoleAssignment](/en-us/graph/api/rbacapplication-post-roleassignments) API to assign the custom role.

    ```http
    POST https://graph.microsoft.com/v1.0/roleManagement/directory/roleAssignments
    ```

    Body

    ```http
    {
    "principalId":"<GUID OF USER>",
    "roleDefinitionId":"<GUID OF ROLE DEFINITION>",
    "directoryScopeId":"/<GUID OF APPLICATION REGISTRATION>"
    }
    ```

---
