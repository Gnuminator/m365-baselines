---
source: https://learn.microsoft.com/microsoft-365/places/what-is-places/set-up-your-account-places-admin
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "nKCTLg189fizDbXTovl2hc2kNvs="
last_modified: Sat, 05 Dec 2026 08:33:41 GMT
learn_updated_at: 2026-08-18T17:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/places/what-is-places/set-up-your-account-places-admin
sha256: d1115975a08e08fcb43199acafc2310cc651ba0ffb75f846783e1d945086cf0e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up your account as a Places Admin - Microsoft Places

## Prerequisites

You need a Places Administrator Exchange Role assigned from the M365 Admin Center.

## Tools

You need **PowerShell 7** version 7.4.0 or later. You can't use Windows PowerShell to manage Microsoft Places. Go to [Installing PowerShell](/en-us/powershell/scripting/install/installing-powershell) to download the latest version of PowerShell.

You also need the following PowerShell modules:

- [Exchange Online](/en-us/powershell/exchange/exchange-online-powershell-v2)
- [Microsoft Teams](/en-us/microsoftteams/teams-powershell-install)
- Microsoft Places

Verify that you have the latest **MicrosoftPlaces** PowerShell module installed. Use the following command to install or update it:

```powershell
Install-Module -Name MicrosoftPlaces -Force
```

## Permissions

Places supports three built-in roles: Places Administrator, Places Building Administrator, and Places Desk Administrator. For a detailed overview of each role, refer to [Enable others as Places administrators](/en-us/microsoft-365/places/day-to-day-admin/enable-others-as-places-admins).

You need two Exchange Online management roles: **TenantPlacesManagement** (to manage Places) and **MailRecipient** (to manage users and mailboxes).

Alternatively, the [Exchange administrator role](/en-us/microsoft-365/admin/add-users/about-exchange-online-admin-role) has the necessary permissions to manage mail recipient objects, and accounts with the Exchange administrator role often also have the **TenantPlacesManagement** role assigned.

If your account doesn't have the **TenantPlacesManagement** role assigned, you can assign it using PowerShell:

```powershell
New-ManagementRoleAssignment -Role TenantPlacesManagement -User <UPN>
```

Another option is to create a new role group called **Microsoft Places Management**, grant the **TenantPlacesManagement** and **MailRecipient** roles to it, and then assign users to the new role group.

You can also use the Organization Management role group, but users in this group are overprivileged for managing Places.
