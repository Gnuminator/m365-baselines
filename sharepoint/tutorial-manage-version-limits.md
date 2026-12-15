---
source: https://learn.microsoft.com/sharepoint/tutorial-manage-version-limits
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "T6m88teupyeYA97NSVj+I31Evwc="
last_modified: Fri, 04 Dec 2026 19:28:38 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/tutorial-manage-version-limits
sha256: 03f940caff401799147f7a2f9615d77f4bc8176018c8fbb1287166cea4c3a016
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Tutorial: Manage version history limits on a site, library, or OneDrive account - SharePoint in Microsoft 365

In this tutorial, you will learn how to manage the version history limits for a site, document library, or OneDrive account. You will learn how to:

- Set Version history limits settings on the site.
- Stop an in-progress settings update job.

## Before you begin

- Review your **organization’s recovery objectives** and **version storage use quota targets** along with the **site-specific version storage needs** to evaluate if a break of inheritance of version settings at site, library, or OneDrive account level is needed.
- If needed **run an impact analysis** with the desired setting, to understand the impact the new setting would have using current version storage usage patterns.
- For setting site level version limits, evaluate the scope of document libraries that should be updated. Depending on business need, you can choose one of the following:

    - Update new libraries only without impacting existing library settings.
    - Update existing libraries only and inherit organization default settings for new libraries.
    - Update both existing and all new libraries for consistent version storage at the site level.

## Set version limits for a site

You can set version limits on a site by running the [**Set-SPOSite**](/en-us/powershell/module/sharepoint-online/set-sposite) command to break inheritance from the organization version history limits.

- Use the `–ApplyToNewDocumentLibraries` parameter to apply the changes only to new libraries created in the site.
- Use the `–ApplyToExistingDocumentLibraries` to only update the Version history limits on existing libraries on a site. Any new library created inherits the default organization limits.

### Example: Apply automatic version history limits to all document libraries on a site

Run the following commands to **apply Automatic setting** to all document libraries on a site.

```PowerShell
Set-SPOSite -Identity https://contoso.sharepoint.com/sites/site1 -EnableAutoExpirationVersionTrim $true
```

### Example: Apply automatic version history limits to new document libraries on a site

In the following example, Automatic Version history limits are applied to all new document libraries created on the site. The settings on existing libraries will not be impacted.

```PowerShell
 Set-SPOSite -Identity https://contoso.sharepoint.com/sites/site1 -EnableAutoExpirationVersionTrim $true -ApplyToNewDocumentLibraries
```

### Example: Apply manual setting with count and time version history limits to existing libraries only on a site

In the following example, Version history limits of all existing libraries on a site are updated to Manual Version history limits.

```PowerShell
Set-SPOSite -Identity https://contoso.sharepoint.com/sites/site1 -EnableAutoExpirationVersionTrim $false -MajorVersionLimit 500 -ExpireVersionsAfterDays 30 -ApplyToExistingDocumentLibraries
```

## Cancel an in-progress request to update version history limits on existing libraries

If required, you can cancel the update job that is currently `<InProgress>` using the `Remove-SPOSiteVersionPolicyJob`.

Note

Cancelling the job doesn't revert the change for document libraries where the update is already processed.

In the example below, the in-progress job to update settings on site will be stopped.

```PowerShell
Remove-SPOSiteVersionPolicyJob -Identity https://contoso.sharepoint.com/sites/site1
```

## Learn More

- Track progress of version settings update request for existing document libraries on a site using [Get-SPOSiteVersionPolicyJobProgress](/en-us/powershell/module/sharepoint-online/get-spositeversionpolicyjobprogress).
- Cancel further processing of version settings update on existing document libraries on the site collection using [Remove-SPOSiteVersionPolicyJob](/en-us/powershell/module/sharepoint-online/remove-spositeversionpolicyjob).
