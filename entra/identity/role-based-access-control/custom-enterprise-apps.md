---
source: https://learn.microsoft.com/entra/identity/role-based-access-control/custom-enterprise-apps
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "OZSB8PQPDSFr41IjyXH3X7GrpsQ="
last_modified: Sat, 05 Dec 2026 09:53:44 GMT
learn_updated_at: 2026-02-19T23:10:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/custom-enterprise-apps
sha256: 2fd8fd2e24310e1c124df80a69617b49232b38e7687f0b0391cee2b585911320
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create custom roles to manage enterprise apps in Microsoft Entra ID - Microsoft Entra ID

This article explains how to create a custom role with permissions to manage enterprise app assignments for users and groups in Microsoft Entra ID. For the elements of roles assignments and the meaning of terms such as subtype, permission, and property set, see the [custom roles overview](custom-overview).

## Prerequisites

- Microsoft Entra ID P1 or P2 license
- Privileged Role Administrator
- [Microsoft Graph PowerShell](/en-us/powershell/microsoftgraph/installation) module when using PowerShell
- Admin consent when using Graph explorer for Microsoft Graph API

For more information, see [Prerequisites to use PowerShell or Graph Explorer](prerequisites).

## Enterprise app role permissions

There are two enterprise app permissions discussed in this article. All examples use the update permission.

- To read the user and group assignments at scope, grant the `microsoft.directory/servicePrincipals/appRoleAssignedTo/read` permission
- To manage the user and group assignments at scope, grant the `microsoft.directory/servicePrincipals/appRoleAssignedTo/update` permission

Granting the update permission results in the assignee being able to manage assignments of users and groups to enterprise apps. The scope of user and/or group assignments can be granted for a single application or granted for all applications. If granted at an organization-wide level, the assignee can manage assignments for all applications. If made at an application level, the assignee can manage assignments for only the specified application.

Granting the update permission is done in two steps:

1. Create a custom role with permission `microsoft.directory/servicePrincipals/appRoleAssignedTo/update`
2. Grant users or groups permissions to manage user and group assignments to enterprise apps. This is when you can set the scope to the organization-wide level or to a single application.

# [Admin center](#tab/admin-center)
### Create a new custom role

In the Microsoft Entra Admin Center, you can create and manage custom roles to control access and permissions for enterprise apps.

Note

Custom roles are created and managed at an organization-wide level and are available only from the organization's Overview page.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Privileged Role Administrator](permissions-reference#privileged-role-administrator).
2. Browse to **Entra ID** &gt; **Roles & admins**.
3. Select **New custom role**.

    [![Screenshot of Roles and administrators page in Microsoft Entra admin center.](../../media/common/entra-roles-admins.png)](../../media/common/entra-roles-admins.png#lightbox)
4. On the **Basics** tab, provide "Manage user and group assignments" for the name of the role and "Grant permissions to manage user and group assignments" for the role description, then select **Next**.

    [![Screenshot of Basics tab to provide a name and description for the custom role.](media/custom-enterprise-apps/role-name-and-description.png)](media/custom-enterprise-apps/role-name-and-description.png#lightbox)
5. On the **Permissions** tab, enter "microsoft.directory/servicePrincipals/appRoleAssignedTo/update" in the search box, select the checkboxes next to the desired permissions, then select **Next**.

    [![Screenshot of Permissions tab to add the permissions to the custom role.](media/custom-enterprise-apps/role-custom-permissions.png)](media/custom-enterprise-apps/role-custom-permissions.png#lightbox)
6. On the **Review + create** tab, review the permissions and select **Create**.

    [![Screenshot of Review + create tab to create the custom role.](media/custom-enterprise-apps/role-custom-create.png)](media/custom-enterprise-apps/role-custom-create.png#lightbox)

### Assign the role to a user using the Microsoft Entra admin center

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Privileged Role Administrator](permissions-reference#privileged-role-administrator).
2. Browse to **Entra ID** &gt; **Roles & admins**.
3. Select the **Manage user and group assignments** role.

    [![Screenshot of Roles and administrators page to search for the custom role.](media/custom-enterprise-apps/select-custom-role.png)](media/custom-enterprise-apps/select-custom-role.png#lightbox)
4. Select **Add assignment**, select the desired user, and then click **Select** to add role assignment to the user.

    [![Screenshot of Add assignment page to assign the custom role to a user.](media/custom-enterprise-apps/assign-user-to-role.png)](media/custom-enterprise-apps/assign-user-to-role.png#lightbox)

#### Assignment tips

- To grant permissions to assignees to manage users and group access for all enterprise apps organization-wide, start from the organization-wide **Roles and Administrators** list on the Microsoft Entra ID **Overview** page for your organization.
- To grant permissions to assignees to manage users and group access for a specific enterprise app, go to that app in Microsoft Entra ID and open in the **Roles and Administrators** list for that app. Select the new custom role and complete the user or group assignment. The assignees can manage users and group access only for the specific app.
- To test your custom role assignment, sign in as the assignee and open an application’s **Users and groups** page to verify that the **Add user** option is enabled.

    [![Screenshot of Users and groups page to verify the user permissions.](media/custom-enterprise-apps/verify-user-permissions.png)](media/custom-enterprise-apps/verify-user-permissions.png#lightbox)

# [PowerShell](#tab/ms-powershell)
For more detail, see [Create a custom role in Microsoft Entra ID](custom-create) and [Assign Microsoft Entra roles](manage-roles-portal).

### Create a custom role

Create a new role using the following PowerShell script:

```PowerShell
# Basic role information
$description = "Can manage user and group assignments for Applications"
$displayName = "Manage user and group assignments"
$templateId = (New-Guid).Guid

# Set of permissions to grant
$allowedResourceAction = @("microsoft.directory/servicePrincipals/appRoleAssignedTo/update")
$rolePermission = @{'allowedResourceActions'= $allowedResourceAction}
$rolePermissions = $rolePermission

# Create new custom admin role
$customRole = New-MgRoleManagementDirectoryRoleDefinition -Description $description `
   -DisplayName $displayName -RolePermissions $rolePermissions -TemplateId $templateId -IsEnabled
```

### Assign the custom role

Assign the role using this PowerShell script.

```powershell
# Get the user and role definition you want to link
$user =  Get-MgUser -Filter "userPrincipalName eq 'chandra@example.com'"
$roleDefinition = Get-MgRoleManagementDirectoryRoleDefinition -Filter "displayName eq 'Manage user and group assignments'"

# Get app registration and construct scope for assignment.
$appRegistration = Get-MgApplication -Filter "displayName eq 'My Filter Photos'"
$directoryScope = '/' + $appRegistration.Id

# Create a scoped role assignment
$roleAssignment = New-MgRoleManagementDirectoryRoleAssignment -DirectoryScopeId $directoryScope `
   -PrincipalId $user.Id -RoleDefinitionId $roleDefinition.Id
```

# [Graph API](#tab/ms-graph)
Use the [Create unifiedRoleDefinition](/en-us/graph/api/rbacapplication-post-roledefinitions) API to create a custom role. For more information, see [Create a custom role in Microsoft Entra ID](custom-create) and [Assign Microsoft Entra roles](manage-roles-portal).

```http
POST https://graph.microsoft.com/v1.0/roleManagement/directory/roleDefinitions

{
    "description": "Can manage user and group assignments for Applications.",
    "displayName": "Manage user and group assignments",
    "isEnabled": true,
    "rolePermissions":
    [
        {
            "allowedResourceActions":
            [
                "microsoft.directory/servicePrincipals/appRoleAssignedTo/update"
            ]
        }
    ],
    "templateId": "<PROVIDE NEW GUID HERE>",
    "version": "1"
}
```

### Assign the custom role using the Microsoft Graph API

Use the [Create unifiedRoleAssignment](/en-us/graph/api/rbacapplication-post-roleassignments) API to assign the custom role. The role assignment combines a security principal ID (which can be a user or service principal), a role definition ID, and a Microsoft Entra resource scope. For more information on the elements of a role assignment, see the [custom roles overview](custom-overview)

```http
POST https://graph.microsoft.com/v1.0/roleManagement/directory/roleAssignments

{
    "@odata.type": "#microsoft.graph.unifiedRoleAssignment",
    "principalId": "<PROVIDE OBJECTID OF USER TO ASSIGN HERE>",
    "roleDefinitionId": "<PROVIDE OBJECTID OF ROLE DEFINITION HERE>",
    "directoryScopeId": "/"
}
```

---
