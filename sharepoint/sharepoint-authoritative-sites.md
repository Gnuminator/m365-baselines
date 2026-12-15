---
source: https://learn.microsoft.com/sharepoint/sharepoint-authoritative-sites
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "kX5/Fu6s31LHX7uWmo985z1UhKE="
last_modified: Fri, 04 Dec 2026 19:28:12 GMT
learn_updated_at: 2026-08-26T23:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/sharepoint-authoritative-sites
sha256: e35ce3a2cba13ad7fbf65755072be837215e0e3e98ddaf64ca51940f496f57e1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# SharePoint Authoritative Sites in Copilot Search - SharePoint in Microsoft 365

Authoritative sites help administrators identify official, organization-managed SharePoint sources. When you mark a site as authoritative, Copilot Search experiences recognize its content as trusted.

For users, this recognition improves confidence in search results. Visual signals, such as the **From your organization** label, make trusted items easier to identify.

Important

In the current release, configure authoritative sites through PowerShell and CSOM APIs. The configuration supports site-level designation but doesn't support personal sites.

## Prerequisites

See [Prerequisites for SharePoint Advanced Management](sharepoint-advanced-management-prerequisites).

## Why use authoritative sites

Use authoritative sites to:

- Improve trust in Copilot Search by promoting verified organizational sources.
- Help users quickly identify official content.
- Reduce time spent validating whether content is reliable.
- Maintain centralized admin control over authoritative source designation.

## Configure authoritative sites with SharePoint Online Management Shell

Use SharePoint Online Management Shell when you want a straightforward admin workflow.

1. Install and import the module.
2. Connect to your SharePoint admin center.
3. Mark the site as authoritative.

```powershell
Install-Module -Name Microsoft.Online.SharePoint.PowerShell -Force
Import-Module -Name Microsoft.Online.SharePoint.PowerShell

Connect-SPOService -Url "https://<tenant>-admin.sharepoint.com"
Set-SPOSite -Identity "https://<tenant>.sharepoint.com/sites/<siteName>" -IsAuthoritative $true
```

## Configure authoritative sites with CSOM (advanced)

Use CSOM when you need automation or bulk operations.

Note

CSOM version 16.1.26914.12004 or later is required.

### Step 1: Install PnP PowerShell

```powershell
Install-Module PnP.PowerShell -Scope CurrentUser -Force
```

### Step 2: Register a Microsoft Entra ID app

Register an app for interactive authentication and copy the client ID from the output.

```powershell
$tenant = "<TenantName>.onmicrosoft.com"
Register-PnPEntraIDAppForInteractiveLogin -ApplicationName "PnP Interactive (SPO Admin)" -Tenant $tenant -SharePointDelegatePermissions "AllSites.FullControl" -SharePointApplicationPermissions "Sites.FullControl.All" -GraphDelegatePermissions "Sites.FullControl.All" -GraphApplicationPermissions "Sites.FullControl.All" -Interactive
$clientId = "<FROM ABOVE OUTPUT>"
```

### Step 3: Install SharePoint Online CSOM

```powershell
Install-Package Microsoft.SharePointOnline.CSOM -Source nuget.org -Scope CurrentUser
```

### Step 4: Load CSOM assemblies

```powershell
$dllPath = "C:\Users\<USER_NAME>\AppData\Local\PackageManagement\NuGet\Packages\Microsoft.SharePointOnline.CSOM.<VERSION>\lib\netstandard2.0"
Add-Type -Path "$dllPath\Microsoft.SharePoint.Client.dll"
Add-Type -Path "$dllPath\Microsoft.SharePoint.Client.Runtime.dll"
Add-Type -Path "$dllPath\Microsoft.Online.SharePoint.Client.Tenant.dll"
```

### Step 5: Connect to SharePoint Online

```powershell
$tenantDomain = "<TenantName>.onmicrosoft.com"
Connect-PnPOnline -Url "https://<TenantName>-admin.sharepoint.com" -ClientId $clientId -Tenant $tenantDomain -Interactive
```

### Step 6: Initialize tenant object and verify API availability

```powershell
$ctx = Get-PnPContext
$tenant = New-Object Microsoft.Online.SharePoint.TenantAdministration.Tenant($ctx)
$ctx.ExecuteQuery()

$tenant.GetType().GetMethod("GetAuthoritativeResources")
```

### CSOM operations

#### Get authoritative sites

```powershell
$authResources = $tenant.GetAuthoritativeResources()
$ctx.ExecuteQuery()
```

#### Mark a site as authoritative

```powershell
$siteId = [Guid]"<SiteId>"
$result = $tenant.SetResourceAsAuthoritative($siteId)
$ctx.ExecuteQuery()
$result.Value
```

#### Remove a site from authoritative sites

```powershell
$siteId = [Guid]"<SiteId>"
$result = $tenant.RemoveResourceAsAuthoritative($siteId)
$ctx.ExecuteQuery()
```

If the site is removed successfully, the response is empty. If the operation fails, PowerShell returns an exception.

#### Bulk mark sites as authoritative

```powershell
[System.Guid[]]$siteIds = @([Guid]"<SiteId1>", [Guid]"<SiteId2>", [Guid]"<SiteId3>")
$results = $tenant.BulkSetResourceAsAuthoritative($siteIds)
$ctx.ExecuteQuery()
$results
```

#### Bulk remove authoritative sites

```powershell
[System.Guid[]]$siteIds = @([Guid]"<SiteId1>", [Guid]"<SiteId2>", [Guid]"<SiteId3>")
$results = $tenant.BulkRemoveResourceAsAuthoritative($siteIds)
$ctx.Load($results)
$ctx.ExecuteQuery()
$results
```

## Lifecycle and maintenance

Maintain authoritative sites as a living set of trusted sources:

- Review the list regularly and remove outdated or no-longer-official sites.
- Validate behavior after site deletion or restore events.
- Plan for propagation time after updates.

## Limitations

- You can mark up to 100 sites as authoritative.
- Changes can take up to 72 hours to appear in supported experiences.
- Designation is currently site-level only.
- Multi-geo tenants manage authoritative site data per geo.
- Personal sites can't be marked as authoritative.

## Troubleshooting

If changes don't appear as expected, check the following items:

- **Licensing**: A Microsoft Copilot license is required. (See [Prerequisites for SharePoint Advanced Management](sharepoint-advanced-management-prerequisites).)
- **Feature availability**: Make sure the feature is enabled in your tenant.
- **Site eligibility**: Make sure the URL is valid and references a supported SharePoint site.
- **Timing**: Allow enough time for propagation (up to 72 hours).
