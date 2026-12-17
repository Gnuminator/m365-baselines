---
source: https://learn.microsoft.com/microsoft-365/identity/remove-licenses-from-user-accounts-with-microsoft-365-powershell
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "HOmgUJj3t4puRNR2MzLEg5TuC5w="
last_modified: Tue, 15 Dec 2026 18:55:10 GMT
learn_updated_at: 2026-12-15T17:18:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/identity/remove-licenses-from-user-accounts-with-microsoft-365-powershell?view=o365-worldwide
sha256: 41386b2fc1d8c5b0264f9dc89c2d9ca26ec25564653a34e4431f703b04e7b70d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Remove Microsoft 365 licenses from user accounts with PowerShell

*This article applies to both Microsoft 365 Enterprise and Office 365 Enterprise.*

Note

[Learn how to remove licenses from user accounts](/en-us/microsoft-365/admin/manage/assign-licenses-to-users) with the Microsoft 365 admin center. For a list of additional resources, see [Manage users and groups](/en-us/admin).

## Use the Microsoft Graph PowerShell SDK

First, [connect to your Microsoft 365 tenant](/en-us/powershell/microsoftgraph/get-started#authentication).

Assigning and removing licenses for a user requires the User.ReadWrite.All permission scope or one of the other permissions listed in the ['Assign license' Graph API reference page](/en-us/graph/api/user-assignlicense).

The Organization.Read.All permission scope is required to read the licenses available in the tenant.

```powershell
Connect-Graph -Scopes User.ReadWrite.All, Organization.Read.All
```

To view the licensing plan information in your organization, see the following articles:

- [View licenses and services with PowerShell](view-licenses-and-services-with-microsoft-365-powershell)
- [View account license and service details with PowerShell](view-account-license-and-service-details-with-microsoft-365-powershell)

### Removing licenses from user accounts

To remove licenses from an existing user account, use the following syntax:

```powershell
Set-MgUserLicense -UserId "<Account>" -RemoveLicenses @("<AccountSkuId1>") -AddLicenses @{}
```

This example removes the **SPE\_E5** (Microsoft 365 E5) licensing plan from the user **BelindaN@litwareinc.com**:

```powershell
$e5Sku = Get-MgSubscribedSku -All | Where SkuPartNumber -eq 'SPE_E5'
Set-MgUserLicense -UserId "belindan@litwareinc.com" -RemoveLicenses @($e5Sku.SkuId) -AddLicenses @{}
```

To remove all licenses from a group of existing licensed users, use the following syntax:

```powershell
$licensedUsers = Get-MgUser -Filter 'assignedLicenses/$count ne 0' `
    -ConsistencyLevel eventual -CountVariable licensedUserCount -All `
    -Select UserPrincipalName,DisplayName,AssignedLicenses

foreach($user in $licensedUsers)
{
    $licensesToRemove = $user.AssignedLicenses | Select -ExpandProperty SkuId
    $user = Set-MgUserLicense -UserId $user.UserPrincipalName -RemoveLicenses $licensesToRemove -AddLicenses @{}
}
```

To remove a specific license from a list of users in a `CSV` file, perform the following steps. This example removes the **SPE\_E5** (Microsoft 365 Enterprise E5) license from the user accounts defined in the `CSV` file C:\My Documents\Accounts.csv.

1. Create and save a CSV file to C:\My Documents\Accounts.csv that contains one account on each line under the `UserPrincipalName` header like this:

    ```powershell
    UserPrincipalName
    akol@contoso.com
    tjohnston@contoso.com
    kakers@contoso.com
    ```
2. Use the following command:

    ```powershell
    $usersList = Import-CSV -Path "C:\My Documents\Accounts.csv"
    $e5Sku = Get-MgSubscribedSku -All | Where SkuPartNumber -eq 'SPE_E5'
    foreach($user in $usersList) {
      Set-MgUserLicense -UserId $user.UserPrincipalName -RemoveLicenses @($e5Sku.SkuId) -AddLicenses @{}
    }
    ```

Another way to free up a license is by deleting the user account. For more information, see [Delete and restore user accounts with PowerShell](delete-and-restore-user-accounts-with-microsoft-365-powershell).
