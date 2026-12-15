---
source: https://learn.microsoft.com/entra/external-id/customers/reference-user-permissions
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "5fGWrUDiO7vBRoLQyy6XbkzGAVQ="
last_modified: Sat, 05 Dec 2026 09:50:18 GMT
learn_updated_at: 2026-11-17T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/external-id/customers/reference-user-permissions
sha256: 25c8f5ca35a585142d663ad23deeda8718043db0c90866af02e05aa33f824f82
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# User default permissions in external tenants - Microsoft Entra External ID

**Applies to**: ![Green circle with a white check mark symbol that indicates the following content applies to external tenants.](../media/common/applies-to-yes.png) External tenants ([learn more](/en-us/entra/external-id/tenant-configurations))

A Microsoft Entra tenant in an *external* configuration is used exclusively for [Microsoft Entra External ID](overview-customers-ciam) scenarios. An external tenant provides clear separation between your corporate workforce directory and your customer-facing app directory. By default, users created in your external tenant are restricted from accessing information about other users, groups, or devices in the external tenant. All users have default permissions unless you assign them an admin role.

To better understand the typical use cases for users in an external tenant, we can categorize them as follows:

- **External users** are consumers and business customers who use the apps registered in your external tenant. They typically retain default user permissions, meaning you don't assign them administrative roles. These users are usually created through self-service sign-up, but you can create them with the [Create new external user](../../fundamentals/how-to-create-delete-users#create-a-new-external-user) option in the Microsoft Entra admin center or with Microsoft Graph.
- **Internal users** are usually admins to whom you assign [Microsoft Entra roles](../../identity/role-based-access-control/permissions-reference). You can create internal users and assign roles using the [Create new user](../../fundamentals/how-to-create-delete-users#create-a-new-user) option in the admin center or with Microsoft Graph.
- **Invited users** are usually admins you invite to the external tenant and to whom you assign [Microsoft Entra roles](../../identity/role-based-access-control/permissions-reference). If they're not assigned a role, they have default user permissions. You can invite users and assign roles using the [Invite external user](../../fundamentals/how-to-create-delete-users#invite-an-external-user) option in the admin center or with Microsoft Graph.

When users are created in an external tenant, they all start with default permissions. However, you can assign [Microsoft Entra roles](../../identity/role-based-access-control/permissions-reference) to those users who need to perform administrative tasks within the external tenant.

## Default permissions

The following table describes the default permissions assigned to a user in an external tenant, including:

- Users who use self-service sign-up
- Users who are created by administrators
- Users who are invited

| **Area** | **Default user permissions** |
| --- | --- |
| Users and contacts | - Read and update their own profile through the app profile management experience<br>- Change their own password<br>- Sign in with a local or social account |
| Applications | - Access applications<br>- Revoke consent to applications |

App ownership is supported, but default permissions differ from workforce tenants. Owners, including invited users, should be assigned the Application Developer role to manage credentials and other properties of owned app registrations. The Application Administrator and Cloud Application Administrator roles provide broader application-management permissions, regardless of ownership. For users who need to manage only app registrations they own, Application Developer is the least-privileged built-in role.

## Microsoft Graph APIs and permissions

The following table indicates the API operations that enable customers to manage their profile information. The user ID or userPrincipalName is always the signed-in user's.

| User operation | API operation | Permissions required |
| --- | --- | --- |
| Read profile | [GET /me](/en-us/graph/api/user-get) or [GET /users/{id or userPrincipalName}](/en-us/graph/api/user-get) | User.Read |
| Update profile | [PATCH /me](/en-us/graph/api/user-update) or [PATCH /users/{id or userPrincipalName}](/en-us/graph/api/user-update) The following properties are updatable: city, country, displayName, givenName, jobTitle, postalCode, state, streetAddress, surname, and preferredLanguage | User.ReadWrite |
| Change password | [POST /me/changePassword](/en-us/graph/api/user-changepassword) | Directory.AccessAsUser.All |
