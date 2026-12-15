---
source: https://learn.microsoft.com/sharepoint/restricted-sharepoint-search-admin-scripts
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "VIaheX5mNRnr1H0E1ZJymg5mlYI="
last_modified: Fri, 04 Dec 2026 19:27:54 GMT
learn_updated_at: 2026-08-18T21:45:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/restricted-sharepoint-search-admin-scripts
sha256: 1ec2cb7ea9c7bdb5c9a5a11539572fad17cb31effeb338b9dd05252c33e72694
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Restricted SharePoint Search Admin PowerShell Scripts - SharePoint in Microsoft 365

Important

Restricted SharePoint Search is retiring. Starting July 31, 2026, new enablement is blocked. Use comprehensive data controls such as [Restricted Content Discovery](/en-us/sharepoint/restricted-content-discovery) (RCD) for content discoverability.

[Restricted SharePoint Search](/en-us/sharepoint/restricted-sharepoint-search) is designed for customers of Microsoft Copilot Chat and agentic experiences. It's designed as a short-term solution to allow time for your organization's administrators to thoroughly review and audit site and file permissions, but it's not intended or scalable for long-term use. Comprehensive data security solutions are available, including [SharePoint Advanced Management](/en-us/sharepoint/advanced-management) and [Microsoft Purview](/en-us/purview/ai-microsoft-purview).

## How to enable and manage restricted SharePoint Search by using PowerShell scripts

By default, Restricted SharePoint Search isn't enabled. To enable and set up restricted SharePoint Search, you need to have at least the permissions of a [SharePoint Administrator](/en-us/sharepoint/sharepoint-admin-role) in Microsoft 365. Depending on the scenario, some actions you need to take are:

- Get the current mode of restricted Search
- Enable and disable restricted Search
- Add sites to the allowed list by providing URL
- Remove sites from the allowed list by providing URL
- Get the existing list of URLs that are added in allow list

This article covers how to use admin scripts in PowerShell for these actions.

## Before you begin

You must be a [SharePoint Administrator](/en-us/sharepoint/sharepoint-admin-role) or have equivalent permissions in Microsoft 365 to run the PowerShell admin scripts.

See [Prerequisites for SharePoint Advanced Management](sharepoint-advanced-management-prerequisites).

Before you use the PowerShell scripts in this article, see [SharePoint Online PowerShell module requirements](sharepoint-advanced-management-prerequisites#sharepoint-online-powershell-module).

## Get the current mode of Restricted SharePoint Search

Restricted SharePoint Search is disabled by default. To verify this feature's current mode, you can run the following command:

```powershell
Get-SPOTenantRestrictedSearchMode
```

**Module**: [Microsoft.Online.SharePoint.PowerShell](/en-us/powershell/sharepoint/sharepoint-online/introduction-sharepoint-online-management-shell)

**Applies to:** SharePoint Online

**Syntax**

```powershell
Get-SPOTenantRestrictedSearchMode
```

**Example**

```powershell
Get-SPOTenantRestrictedSearchMode
```

This example lets the admin get the existing allowed list in the tenant. Result can be "Enabled" or "Disabled" based on the current setting.

## Enable or disable Restricted Search

Enable or disable the Restricted Search setting. The default is disabled. The first time you enable the setting, the allow list is empty. To enable or disable the Restricted SharePoint Search, run this command:

```powershell
Set-SPOTenantRestrictedSearchMode
```

**Module**: [Microsoft.Online.SharePoint.PowerShell](/en-us/powershell/sharepoint/sharepoint-online/introduction-sharepoint-online-management-shell)

Applies to: SharePoint Online

**Syntax**

```powershell
Set-SPOTenantRestrictedSearchMode
[-Mode] {Disabled | Enabled}
 [<CommonParameters>]
```

**Example 1**

```powershell
Set-SPOTenantRestrictedSearchMode -Mode Enabled
```

Note

Once enabled, any new sites are excluded unless you add them to the allow list.

Example 1 sets or enables the Restricted Tenant Search mode for the tenant.

**Example 2**

```powershell
Set-SPOTenantRestrictedSearchMode – Mode Disabled
```

Example 2 disables the Restricted Tenant Search mode for the tenant.

**Parameters**

`-Mode`

Sets the mode for the Restricted Tenant Search.

| Type | String |
| --- | --- |
| Position: | `0` |
| Default Value: | `Disabled` |
| Required: | `True` |
| Accept Pipeline input: | `False` |
| Accept wildcard characters: | `False` |

## Add sites to the allow list

When you enable Restricted SharePoint Search, add site URLs to the allow list in a string or CSV file by using this command:

```powershell
Add-SPOTenantRestrictedSearchAllowedList
```

**Module:** [Microsoft.Online.SharePoint.PowerShell](/en-us/powershell/sharepoint/sharepoint-online/introduction-sharepoint-online-management-shell)

**Applies to:** SharePoint Online

**Syntax**

```powershell
Add-SPOTenantRestrictedSearchAllowedList -SitesList <List[string]> [<CommonParameters>]
```

```powershell
Add-SPOTenantRestrictedSearchAllowedList -SitesListFileUrl <string> [-ContainsHeader <bool>]
 [<CommonParameters>]
```

**Example 1**

```powershell
Add-SPOTenantRestrictedSearchAllowedList -SitesList @("[https://contoso.sharepoint.com/sites/Marketing](https://contoso.sharepoint.com/sites/Marketing)", "[https://contoso.sharepoint.com/sites/Benefits](https://contoso.sharepoint.com/sites/Benefits)")
```

This example shows the admin how to add the sites to the allow list.

**Example 2**

```powershell
Add-SPOTenantRestrictedSearchAllowedList  -SitesListFileUrl C:\Users\admin\Downloads\UrlList.csv
```

Note

To generate a list of all your SharePoint site URLs, go to your SharePoint online admin center, go to **Active Sites**, and select **export**. The exported list includes classic sites as well. Remove any sites from this list that you don't want indexed. You can include up to 100 URLs.

This example shows the admin how to add the sites to the allow list by providing a CSV file. Add the list of site URLs in the URL column.

**Parameters**

`-SitesList`

Site list for allow list.

| Type | String |
| --- | --- |
| Position: | `0` |
| Default Value: | `None` |
| Required: | `True` |
| Accept Pipeline input: | `False` |
| Accept wildcard characters: | `False` |

`-SitesListFileURL`

File that has list of site URLs that you can add to an allow list when the tenant is set to Restricted Tenant Search Mode.

| Type | String |
| --- | --- |
| Position: | `0` |
| Default Value: | `None` |
| Required: | `True` |
| Accept Pipeline input: | `False` |
| Accept wildcard characters: | `False` |

## Remove sites from the allow list

Remove sites from the allow list by providing the site URL in a string or CSV file by using the following PowerShell command:

```powershell
Remove-SPOTenantRestrictedSearchAllowedList
```

**Module:** [Microsoft.Online.SharePoint.PowerShell](/en-us/powershell/sharepoint/sharepoint-online/introduction-sharepoint-online-management-shell)

**Applies to:** SharePoint Online

**Syntax**

```powershell
Remove-SPOTenantRestrictedSearchAllowedList -SitesList <List[string]> [<CommonParameters>]
```

```powershell
Remove-SPOTenantRestrictedSearchAllowedList -SitesListFileUrl <string> [-ContainsHeader <bool>]
 [<CommonParameters>]
```

**Example 1**

```powershell
Remove-SPOTenantRestrictedSearchAllowedList -SitesList @("[https://contoso.sharepoint.com/sites/Marketing](https://contoso.sharepoint.com/sites/Marketing)", "[https://contoso.sharepoint.com/sites/HR](https://contoso.sharepoint.com/sites/HR)")
```

Example 1 shows how the admin removes the sites from the allow list.

**Example 2**

```powershell
Remove-SPOTenantRestrictedSearchAllowedList -SitesListFileUrl C:\Users\admin\Downloads\UrlList.csv
```

Example 2 shows how the admin adds the sites to the allow list by providing a CSV file.

**Parameters**

`-SitesList`

Site list that you want to remove from the allow list.

| Type | String |
| --- | --- |
| Position: | `0` |
| Default Value: | `None` |
| Required: | `True` |
| Accept Pipeline input: | `False` |
| Accept wildcard characters: | `False` |

`-SitesListFileURL`

File that has list of sites that you can remove from an allow list when the tenant is set to Restricted Tenant Search Mode.

| Type | String |
| --- | --- |
| Position: | `0` |
| Default Value: | `None` |
| Required: | `True` |
| Accept Pipeline input: | `False` |
| Accept wildcard characters: | `False` |

## Get the existing list of URLs in the allow list

To get the existing list of URLs in the allow list, run the following PowerShell command:

```powershell
Get-SPOTenantRestrictedSearchAllowedList
```

**Module:** [Microsoft.Online.SharePoint.PowerShell](/en-us/powershell/sharepoint/sharepoint-online/introduction-sharepoint-online-management-shell)

**Applies to:** SharePoint Online

**Syntax**

```powershell
Get-SPOTenantRestrictedSearchAllowedList
```

**Example**

```powershell
Get-SPOTenantRestrictedSearchAllowedList
```

This example shows how the admin gets the existing allow list in the tenant.
