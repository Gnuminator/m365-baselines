---
source: https://learn.microsoft.com/windows-365/business/remotely-manage-business-cloud-pcs
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "NfQBVeR4MJc9/1Glvkj8TsGgYYw="
last_modified: Sat, 05 Dec 2026 08:15:52 GMT
learn_updated_at: 2026-09-18T17:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/business/remotely-manage-business-cloud-pcs
sha256: b49603bec17320dd87f2e1605952aed27650a7a8e3cf5468b08dc07623fcb774
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Remotely manage Windows 365 Business Cloud PCs

You can remotely manage Windows 365 Business Cloud PCs by using the Microsoft 365 admin center or windows365.microsoft.com. Each supports several remote management actions.

## Permissions

To use these remote actions, you must have the appropriate Microsoft Entra role-based access roles.

| Admin actions | Roles required for windows365.microsoft.com | Roles required for Microsoft 365 admin center |
| --- | --- | --- |
| Windows 365 Business remote management actions (like reset, restart, and so on) | [Windows 365 Administrator](/en-us/azure/active-directory/roles/permissions-reference#windows-365-administrator) | [Windows 365 Administrator](/en-us/azure/active-directory/roles/permissions-reference#windows-365-administrator) and [Global Reader](/en-us/azure/active-directory/roles/permissions-reference#global-reader) (this grants access to the admin center) |
| License administration (assignment and removal of licenses from a user) | [Windows 365 Administrator](/en-us/azure/active-directory/roles/permissions-reference#windows-365-administrator) and [License Administrator](/en-us/azure/active-directory/roles/permissions-reference#license-administrator) | [License Administrator](/en-us/azure/active-directory/roles/permissions-reference#license-administrator) |

## Remotely manage Cloud PCs on windows365.microsoft.com

1. Sign in to https://windows365.microsoft.com.
2. Select **Your organization’s Cloud PCs**.
3. Select the user whose Cloud PC you want to manage.
4. Select **Devices**.
5. Select the Cloud PC you want to manage.
6. Select the action that you want to perform.

## Remotely manage Cloud PCs by using the Microsoft 365 admin center simplified view

1. Sign in to [Microsoft 365 admin center](https://admin.microsoft.com).
2. Select the user whose Cloud PC you want to manage.
3. Select **Devices**.
4. Select the Cloud PC you want to manage.
5. Select the action that you want to perform.

## Remotely manage Cloud PCs by using the Microsoft 365 admin center

1. Sign in to [Microsoft 365 admin center](https://admin.microsoft.com).
2. In the left navigation, select **Users** -&gt; **Active users**.
3. Select the user whose Cloud PC you want to manage.
4. Select **Devices**.
5. Select the Cloud PC you want to manage.
6. Select the action that you want to perform.

## Remote management actions

The following remote actions are supported on windows365.microsoft.com and the Microsoft 365 admin center:

**Change account type**: Change the role of a user on their Cloud PC. Options include Standard User and Local Administrator. For the role change to take effect, the user must sign out of Windows on their Cloud PC and sign back in. Alternatively, the admin can remotely restart the Cloud PC, but the user may lose any unsaved data.

**Rename**: Change the Cloud PC name that users see on windows365.microsoft.com.

**Reset**: If a user is having trouble with their Cloud PC, admins can reset the Cloud PC for them. This action:

- Reinstalls Windows (with the option to choose between Windows 11 and Windows 10).
- Removes all apps and locally stored files.
- Removes changes made to settings.

For Windows 365 Business users, it’s not possible to upgrade their Windows 10 Cloud PC to Windows 11 and retain their data and settings. Instead, to upgrade them to a Windows 11 Cloud PC, you must use the **Reset** remote action and choose Windows 11. Reset is a destructive action that removes all the user's data and settings from their Cloud PC.

**Resize**: The Resize remote action, which preserves user and disk data, lets you:

- Upgrade and downgrade the RAM and CPU, and upgrade the storage size of a Cloud PC. The storage size of a Cloud PC cannot be downgraded.
- These operations don't require reprovisioning of the Cloud PC.

You might consider resizing a Cloud PC when a user needs:

- Higher RAM and VCPU cores to run CPU intensive applications.
- More disk space for file storing.

Resizing automatically disconnects the user from their session and any unsaved work might be lost. Therefore, it's best to coordinate any resizing with the user before you begin. Contact your end users and have them save their work and sign out before you begin resizing.

**Restart**: Restart a user’s Cloud PC on their behalf.

**Deprovision**: When a Windows 365 Business license is removed or expires, the user’s Cloud PC enters a grace period before it’s permanently deleted. During this time, administrators can either restore access by reassigning the license or immediately deprovision the Cloud PC by ending the grace period in the Microsoft 365 admin center.

## Grant remote action permissions to another user

If you want to grant remote action permissions to another user, you can assign the Windows 365 Administrator role to them. This role is scoped to performing actions that can alter the state of a Cloud PC. This role can't manage users, licenses, or billing.

To assign a Windows 365 Administrator role to a user:

1. Sign in to https://windows365.microsoft.com.
2. Select **Your organization’s Cloud PCs**.
3. Select the user whose Cloud PC you want to manage.
4. Select **Manage roles** &gt; **Admin center access** &gt; **Show all by category**.
5. Scroll down to the **Devices** section.
6. Select **Windows 365 Administrator** &gt; **Save changes**.

You can also assign the Windows 365 Administrator role through the Microsoft 365 Admin Center and Microsoft Entra ID.
