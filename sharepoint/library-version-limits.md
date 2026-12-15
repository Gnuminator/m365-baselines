---
source: https://learn.microsoft.com/sharepoint/library-version-limits
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "UXqkvmS9j0uF+m12mAlfNJBSpOk="
last_modified: Fri, 04 Dec 2026 02:39:47 GMT
learn_updated_at: 2026-06-23T22:52:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/library-version-limits
sha256: d70cef9f072d1c63e1379d6ba3f0c741c40e23c8bfa7d948eb876db28a62ae5d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set version limits for a document library - SharePoint in Microsoft 365

The default version history limits for new document libraries are set by either the organization-level limits or the site-level limits. If the site has its own version history limit, it means the site breaks inheritance from the organization. However, to meet specific content requirements, site admins can decide to [configure versioning for a library](https://support.microsoft.com/en-us/office/enable-and-configure-versioning-for-a-list-or-library-1555d642-23ee-446a-990a-bcab618c7a37).

Here's a summary of the expected behavior when document libraries version expiration or count limits are updated:

- **When library level version expiration setting is updated**, the new expiration limit is applied to newly created versions only. Take an example of a library with version expiration settings updated from **Never Expire** to **Expire after six months**. New version created is set to expire after six months with no impact on versions that is already created.
- **When library level count limits are updated**, if existing versions exceed the new count limit, then those versions are gradually trimmed when the file is updated. Consider a library where the version count limit is initially set to 500 versions but is later reduced to 300 versions. In this scenario, if there's a file with 500 versions, each time a user updates the file, the system gradually purges the oldest 20 versions with each new version creation until the total number of versions aligns with the updated limit of 300. It's crucial to note that when count limits are lowered, the process of version deletion occurs gradually, with up to 20 versions being removed for every new version created.

[![Screenshot of overwrite version history.](sharepointonline/media/version-history/overright-version-history-limits-document-library.png)](sharepointonline/media/version-history/overright-version-history-limits-document-library.png#lightbox)

## Manage version history limits for a library using PowerShell

Follow these steps to manage version history limits for a site by using PowerShell.

1. [Download the latest SharePoint Online Management Shell](https://go.microsoft.com/fwlink/p/?LinkId=255251).

    Note

    If you installed a previous version of the SharePoint Online Management Shell, go to Add or remove programs and uninstall **SharePoint Online Management Shell**.
2. Connect to SharePoint as a [SharePoint Administrator](/en-us/sharepoint/sharepoint-admin-role) in Microsoft 365. To learn how, see [Getting started with SharePoint Online Management Shell](/en-us/powershell/sharepoint/sharepoint-online/connect-sharepoint-online).
3. Run one of the following commands to manage version history limits on a library:

    | **Action** | **PowerShell Command** |
    | --- | --- |
    | View version history limits set on a library | `Get-SPOListVersionPolicy -Site $siteUrl -List $libName` |
    | Set Automatic version history limits on a library | To set the default version history limit to automatic: `Set-SPOListVersionPolicy -Site $siteUrl -List $libName -EnableAutoExpirationVersionTrim $true` Supply `-FileTypes` parameter with an array of file types to set their version history limit to automatic: `Set-SPOListVersionPolicy -Site $siteUrl -List $libName -EnableAutoExpirationVersionTrim $true -FileTypes @("file type 1", "file type 2")` |
    | Set Manual limits with count and time parameters on a library | To set Manual limits for default version history limit with count and time parameters: `Set-SPOListVersionPolicy -Site $siteUrl -List $libName` `-EnableAutoExpirationVersionTrim $false` `-MajorVersionLimit <delete major versions exceeding limit>` `-MajorWithMinorVersionsLimit <number of major versions for which all minor versions will be kept>` `-ExpireVersionsAfterDays <delete versions exceeding time limit set in days>` Supply `-FileTypes` parameter with an array of file types to set their version history limit to Manual limits with count and time parameters: `Set-SPOListVersionPolicy -Site $siteUrl -List $libName` `-EnableAutoExpirationVersionTrim $false` `-MajorVersionLimit <delete major versions exceeding limit>` `-ExpireVersionsAfterDays <delete versions exceeding time limit set in days>` `-FileTypes @("file type 1", "file type 2")` |
    | Set Manual limits with count with no expiration limit on a library | To set Manual limits for default version history limit with count parameter only: `Set-SPOListVersionPolicy -Site $siteUrl -List $libName` `-EnableAutoExpirationVersionTrim $false` `-MajorVersionLimit <delete major versions exceeding limit>` `-MajorWithMinorVersionsLimit <number of major versions for which all minor versions will be kept>` `-ExpireVersionsAfterDays 0` Supply `-FileTypes` parameter with an array of file types to set their version history limit to Manual limits with count parameter only: `Set-SPOListVersionPolicy -Site $siteUrl -List $libName` `-EnableAutoExpirationVersionTrim $false` `-MajorVersionLimit <delete major versions exceeding limit>` `-ExpireVersionsAfterDays 0` `-FileTypes @("file type 1", "file type 2")` |
    | Sync the library version history limits to its parent site | To fully sync the version history limits: `Set-SPOListVersionPolicy -Site $siteUrl -List $libName -Sync` Append `-ExcludeDefaultPolicy` to sync only the file type version history limits and exclude the default: `Set-SPOListVersionPolicy -Site $siteUrl -List $libName -Sync -ExcludeDefaultPolicy` Supply an array to the `-FileTypes` parameter to sync the select file type version history limits: `Set-SPOListVersionPolicy -Site $siteUrl -List $libName -Sync -FileTypes @("<file type 1>", "<file type 2>")` Supply an empty array to the `-FileTypes` parameter to sync only the default version history limits: `Set-SPOListVersionPolicy -Site $siteUrl -List $libName -Sync -FileTypes @()` |

## Learn More

For more information, check out the following resources:

- [File Type Version Limits](file-type-version-limits)
- View version history limits for a library using [Set-SPOListVersionPolicy](/en-us/powershell/module/sharepoint-online/get-spolistversionpolicy)
- Manage version history limits for a library using [Set-SPOListVersionPolicy](/en-us/powershell/module/sharepoint-online/set-spolistversionpolicy)
