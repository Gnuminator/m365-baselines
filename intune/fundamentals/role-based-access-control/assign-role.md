---
source: https://learn.microsoft.com/intune/fundamentals/role-based-access-control/assign-role
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "jbAWiyWWathFaquEpiYMacoLR2E="
last_modified: Fri, 04 Dec 2026 09:27:53 GMT
learn_updated_at: 2026-07-01T22:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/fundamentals/role-based-access-control/assign-role
sha256: f49b0729cb2dc4922fea4c853c76fc5bbf5d07ef0b99e0bbe47a2145e3a9e7e3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Assign a role to an Intune administrator - Microsoft Intune

The information in this article can help you assign users Microsoft Intune [built-in](overview#built-in-roles) or [custom](create-custom-role) role-based access control (RBAC) roles to users who administer your Intune subscription. RBAC roles are assigned to groups, and not individual users.

Before you assign roles to groups, ensure you have sufficient groups for the different Intune administrative tasks, and review the membership of those groups. Each member of a group that is assigned an RBAC role receives the permissions granted by that role. Permissions from multiple groups are cumulative for a user and there are no options to deny specific permissions. However, you can [use Scope Tags with RBAC](scope-tags) to limit the scope of what different groups of individuals can view and manage.

Note

When an admin belongs to multiple role assignments that use different scope tags, Intune's default behavior merges permissions across those assignments. This can result in broader access than intended. To understand or change this behavior, see [Permission behavior across role assignments](scope-tags#permission-behavior-across-role-assignments).

Important

Microsoft advises against using accounts with Intune Administrator-level permissions for daily management when lesser-privileged roles suffice. However, Intune Administrator permissions are necessary during initial Intune setup for tasks such as:

- Add users to Intune who serve as your Intune administrators. *(See [Add users](../tenant-administration/add-users))*
- Create groups of users that share similar administrative duties. *(See [Add groups](../tenant-administration/add-groups))*
- Assign RBAC roles to groups of users, providing each group with only the permissions required to carry out their daily tasks. *(This article)*

After you complete these steps, switch to an account with only the permissions needed for ongoing administration to uphold the principle of least privilege.

## RBAC permissions required to assign roles

To manage RBAC roles and assignments in Intune, your account must have one of the following permission sets:

- The Intune built-in role of [**Intune Role Administrator**](overview#built-in-roles). *Least privileged built-in role*
- A custom role that includes the following permissions and actions:

    **Roles**:

    - Assign
    - Create
    - Delete
    - Read
    - Update

    **Organization**:

    - Read

Note

**Enhanced Security**: Multi Admin Approval now supports role-based access control. When this setting is on, a second administrator must approve changes to roles. These changes can include updates to role permissions, admin groups, or member group assignments. The change takes effect only after the approval. This dual authorization process helps protect your organization from unauthorized or accidental role-based access control changes. For more information, see [Use Multi Admin Approval in Intune](multi-admin-approval).

## Deploy Intune role assignments

Before you deploy Intune roles, be familiar with [About Intune role assignments](overview#about-intune-role-assignments) which provides details about several aspects of Intune role assignements.

1. Sign in to the Microsoft Intune admin center and go to **Tenant administration** &gt; **Roles** &gt; **All roles**.
2. On the **Intune roles - All roles** page, you can find all Intune roles that are available to assign in your Tenant. Each role has a *Type* that identifies it as either a Built-in Role provided by Intune or a Custom Intune role created by your organization.

    Select the role you want to assign and then select **Assignments** &gt; **+ Assign**.
3. On the **Basics** page, enter an **Name** and optional **Description**, and then select **Next**.
4. On the **Admin Groups** page, select **Add groups** and then choose a group that contains the users you want to assign the roles permissions to.

    Tip

    When you assign a role to a group, every member of that group receives the permissions granted by that role. Only assign roles to groups for which you know the membership, and which don't include users that shouldn't receive the administrative privileges provided by the role.

    Note

    If your tenant allows [unlicensed admins](../licensing#unlicensed-admin-access), Intune role assignments only apply to direct members of the assigned security group. Members of nested groups do not receive these assignments by default. However, if a user in a nested group has an Intune license, that user will receive the Intune role.

    Select **Next**.
5. On the **Scope (Groups)** page, add groups that contain only the users or devices that the members of the Admin Groups you selected in the previous step should be allowed to manage. Then, select **Next**.

    Note

    The *All users* and *All devices* groups are [Intune virtual groups](../tenant-administration/add-groups#the-intune-all-users-and-all-devices-groups), not Microsoft Entra security groups. Therefore, you can't use them as parents for Microsoft Entra security groups in Scope (Groups) assignments. To assign *All users* and *All devices* and specific Microsoft Entra security groups, add them separately. Otherwise, admins won't have access to specific Microsoft Entra user groups even if the role's Scope (Groups) is set to *All Users*.

    Nesting is supported for Microsoft Entra security groups.
6. On the **Scope (Tags)** page, choose tags where this role assignment is applied. Select **Next**.

    Note

    When you define scope groups and then assign a scope tag, admins can only target groups that are listed in the Scope (Groups) of the role assignment.
7. On the **Review + Create** page, when you're done, select **Create**.

    The new assignment is displayed in the list of assignments.
