---
source: https://learn.microsoft.com/entra/identity/role-based-access-control/admin-units-members-remove
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "wwSVDQa57kA62qIfn4QJ7RCeb50="
last_modified: Sat, 05 Dec 2026 09:54:44 GMT
learn_updated_at: 2026-02-19T23:10:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/admin-units-members-remove
sha256: d9b6cce7a52d66d8a556b88a443c457c658612c160db366a52d5e232302d3c22
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Remove users, groups, or devices from an administrative unit - Microsoft Entra ID

When users, groups, or devices in an administrative unit no longer need access, you can remove them.

## Prerequisites

- Microsoft Entra ID P1 or P2 license for each administrative unit administrator
- Microsoft Entra ID Free licenses for administrative unit members
- Privileged Role Administrator
- [Microsoft Graph PowerShell](/en-us/powershell/microsoftgraph/installation) module when using PowerShell
- Admin consent when using Graph Explorer for Microsoft Graph API

For more information, see [Prerequisites to use PowerShell or Graph Explorer](prerequisites).

# [Admin center](#tab/admin-center)
You can remove users, groups, or devices from administrative units individually using the Microsoft Entra admin center. You can also remove users in a bulk operation.

### Remove a single user, group, or device from administrative units

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Privileged Role Administrator](permissions-reference#privileged-role-administrator).
2. Browse to **Entra ID**.
3. Browse to one of the following:

    - **Users** &gt; **All users**
    - **Groups** &gt; **All groups**
    - **Devices** &gt; **All devices**
4. Select the user, group, or device you want to remove from an administrative unit.
5. Select **Administrative units**.
6. Add check marks next to the administrative units you want to remove the user, group, or device from.
7. Select **Remove from administrative unit**.

    [![Screenshot of Devices and Administrative units page with Remove from administrative unit option.](media/admin-units-members-remove/device-admin-unit-remove.png)](media/admin-units-members-remove/device-admin-unit-remove.png#lightbox)

### Remove users, groups, or devices from a single administrative unit

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Privileged Role Administrator](permissions-reference#privileged-role-administrator).
2. Browse to **Entra ID** &gt; **Roles & admins** &gt; **Admin units**.
3. Select the administrative unit that you want to remove users, groups, or devices from.
4. Select one of the following:

    - **Users**
    - **Groups**
    - **Devices**
5. Add check marks next to the users, groups, or devices you want to remove.
6. Select **Remove member**, **Remove**, or **Remove device**.

    [![Screenshot showing a list of users in an administrative unit with check marks and a Remove member option.](media/admin-units-members-remove/admin-units-remove-user.png)](media/admin-units-members-remove/admin-units-remove-user.png#lightbox)

### Remove users from an administrative unit in a bulk operation

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Privileged Role Administrator](permissions-reference#privileged-role-administrator).
2. Browse to **Entra ID** &gt; **Roles & admins** &gt; **Admin units**.
3. Select the administrative unit that you want to remove users from.
4. Select **Users** &gt; **Bulk operations** &gt; **Bulk remove members**.

    [![Screenshot of Users page that shows the Bulk remove members link.](media/admin-units-members-remove/bulk-user-remove.png)](media/admin-units-members-remove/bulk-user-remove.png#lightbox)
5. In the **Bulk remove members** pane, download the comma-separated values (CSV) template.
6. Edit the downloaded CSV template with the list of users you want to remove.

    Add one user principal name (UPN) in each row. Don't remove the first two rows of the template.
7. Save your changes and upload the CSV file.
8. Select **Submit**.

# [PowerShell](#tab/ms-powershell)
Use the [Remove-MgDirectoryAdministrativeUnitMemberByRef](/en-us/powershell/module/microsoft.graph.identity.directorymanagement/remove-mgdirectoryadministrativeunitmemberbyref) command to remove users, groups, or devices from an administrative unit.

### Remove users from an administrative unit

```powershell
$adminUnitObj = Get-MgDirectoryAdministrativeUnit -Filter "DisplayName eq 'Test administrative unit 2'"
$userObj = Get-MgUser -Filter "UserPrincipalName eq 'bill@example.com'"
Remove-MgDirectoryAdministrativeUnitMemberByRef -AdministrativeUnitId $adminUnitObj.Id -DirectoryObjectId $userObj.Id
```

### Remove groups from an administrative unit

```powershell
$adminUnitObj = Get-MgDirectoryAdministrativeUnit -Filter "DisplayName eq 'Test administrative unit 2'"
$groupObj = Get-MgGroup -Filter "DisplayName eq 'TestGroup'"
Remove-MgDirectoryAdministrativeUnitMemberByRef -AdministrativeUnitId $adminUnitObj.Id -DirectoryObjectId $groupObj.Id
```

### Remove devices from an administrative unit

```powershell
Remove-MgDirectoryAdministrativeUnitMemberByRef -AdministrativeUnitId $adminUnitObj.Id -DirectoryObjectId $deviceObj.Id
```

# [Graph API](#tab/ms-graph)
Use the [Remove a member](/en-us/graph/api/administrativeunit-delete-members) API to remove users, groups, or devices from an administrative unit. For `{member-id}`, specify the user, group, or device ID.

```http
DELETE https://graph.microsoft.com/v1.0/directory/administrativeUnits/{admin-unit-id}/members/{member-id}/$ref
```

---
