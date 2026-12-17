---
source: https://learn.microsoft.com/microsoft-365/identity/configure-user-account-properties-with-microsoft-365-powershell
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "/uiUCIDHXODKXeNCaxeLyINdatE="
last_modified: Tue, 15 Dec 2026 18:54:43 GMT
learn_updated_at: 2026-12-15T17:18:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/identity/configure-user-account-properties-with-microsoft-365-powershell?view=o365-worldwide
sha256: 1d328f60dbc0ba6dd1f572a91f2355b6f8ba3ddd0d5b13627cfae7dd13fb1816
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Microsoft 365 user account properties with PowerShell

*This article applies to both Microsoft 365 Enterprise and Office 365 Enterprise.*

You can use the [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=2024339) to configure properties for the user accounts of your Microsoft 365 tenant. In PowerShell, you can also do this, plus some other things you can't do in the admin center.

## Configure Microsoft 365 user account properties with Microsoft Graph PowerShell

Note

The Azure Active Directory module is being replaced by the Microsoft Graph PowerShell SDK. You can use the Microsoft Graph PowerShell SDK to access all Microsoft Graph APIs. For more information, see [Get started with the Microsoft Graph PowerShell SDK](/en-us/powershell/microsoftgraph/get-started).

First, use a **Microsoft Entra DC admin** or **Cloud Application Admin** account to [connect to your Microsoft 365 tenant](../powershell/connect-to-microsoft-365-powershell). The cmdlets in this article require the permission scope **User.ReadWrite.All** or one of the other permissions listed in the ['List subscribedSkus' Graph API reference page](/en-us/graph/api/subscribedsku-list). Some commands in this article may require different permission scopes, in which case this will be noted in the relevant section.

```powershell
Connect-MgGraph -Scopes "User.ReadWrite.All"
```

### Change properties for a specific user account

You identify the account with the *-ObjectID* parameter and set or change specific properties by using additional parameters. Here's a list of the most common parameters:

- -Department "&lt;department name&gt;"
- -DisplayName "&lt;full user name&gt;"
- -FacsimilieTelephoneNumber "&lt;fax number&gt;"
- -GivenName "&lt;user first name&gt;"
- -Surname "&lt;user last name&gt;"
- -Mobile "&lt;mobile phone number&gt;"
- -JobTitle "&lt;job title&gt;"
- -PreferredLanguage "&lt;language&gt;"
- -StreetAddress "&lt;street address&gt;"
- -City "&lt;city name&gt;"
- -State "&lt;state name&gt;"
- -PostalCode "&lt;postal code&gt;"
- -Country "&lt;country name&gt;"
- -TelephoneNumber "&lt;office phone number&gt;"
- -UsageLocation "&lt;2-character country or region code&gt;"

    This is the ISO 3166-1 alpha-2 (A2) two-letter country or region code.

Note

Before you can assign licenses to a user account, you must assign a usage location.

To display the User Principal Name (UPN) for your user accounts, run the following command.

```powershell
Get-MgUser -All | Sort-Object UserPrincipalName | Select-Object UserPrincipalName | More
```

This command instructs PowerShell to:

1. Get all the information on the user accounts (**Get-MgUser**) and send it to the next command (**|**).
2. Sort the list of UPNs alphabetically (**Sort UserPrincipalName**) and send it to the next command (**|**).
3. Display just the UPN property for each account (**Select UserPrincipalName**).
4. Display them one screen at a time (**More**).

To display the UPN for an account based on its display name (first and last name), run the following commands. Fill in the *$userName* variable, and remove the &lt; and &gt; characters:

```powershell
$userName="<Display name>"
Write-Host (Get-MgUser -All | where {$_.DisplayName -eq $userName}).UserPrincipalName
```

This example displays the UPN for the user account that has the display name *Caleb Sills*.

```powershell
$userName="Caleb Sills"
Write-Host (Get-MgUser -All | where {$_.DisplayName -eq $userName}).UserPrincipalName
```

By using a *$upn* variable, you can make changes to individual accounts based on their display name. Here's an example that sets *Belinda Newman*'s usage location to France. But it specifies her display name rather than her UPN:

```powershell
$userName="Belinda Newman"
$upn=(Get-MgUser | where {$_.DisplayName -eq $userName}).UserPrincipalName
Update-MgUser -UserId $upn -UsageLocation "FR"
```

### Change properties for all user accounts

To change properties for all users, you can use a combination of the **Get-MgUser** and **Update-MgUser** cmdlets. The following example changes the usage location for all users to *France*:

```powershell
Get-MgUser | ForEach-Object { Update-MgUser -UserId $_.Id -UsageLocation "FR" }
```

This command instructs PowerShell to:

1. Get all of the information on the user accounts (**Get-MgUser**) and send it to the next command (**|**).
2. Set the user location to France (**Update-MgUser -UsageLocation FR**).

### Change properties for a specific set of user accounts

To change properties for a specific set of user accounts, you can use a combination of the **Get-MgUser**, **Where**, and **Update-MgUser** cmdlets. The following example changes the usage location for all the users in the Accounting department to *France*:

```powershell
Get-MgUser -Filter "department eq 'Accounting'" -All | ForEach-Object { Update-MgUser -UserId $_.Id -UsageLocation "FR" }
```

This command instructs PowerShell to:

1. Get all the information on the user accounts (**Get-MgUser**).
2. Filter the results to find all the user accounts that have their *Department* property set to "Accounting" (**-Filter "department eq 'Accounting'" -All**), and send the resulting information to the next command (**|**).
3. For each user, set the user location to France (**ForEach-Object { Update-MgUser -UserId $\_.Id -UsageLocation "FR" }**).
