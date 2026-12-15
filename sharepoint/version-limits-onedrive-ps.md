---
source: https://learn.microsoft.com/sharepoint/version-limits-onedrive-ps
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "pUSWBJQ9KJPDzwX5CRc+TuqaXcc="
last_modified: Fri, 04 Dec 2026 19:28:51 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/version-limits-onedrive-ps
sha256: 91066cddac89d5454f4e78961535fd84c5b3da62d713046b0828e2a062600187
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set version limits on OneDrive using PowerShell - SharePoint in Microsoft 365

By default, organization version history settings are applied to all new OneDrive accounts. As a SharePoint admin in Microsoft 365, you can set the version limits on OneDrive storage for a specific user.

Follow these steps to manage Version history limits for a site by using PowerShell.

1. [Download the latest SharePoint Online Management Shell](https://go.microsoft.com/fwlink/p/?LinkId=255251).

    Note

    If you installed a previous version of the SharePoint Online Management Shell, go to Add or remove programs and uninstall **SharePoint Online Management Shell**.
2. Connect to SharePoint as a [SharePoint Administrator](/en-us/sharepoint/sharepoint-admin-role) in Microsoft 365. To learn how, see [Getting started with SharePoint Online Management Shell](/en-us/powershell/sharepoint/sharepoint-online/connect-sharepoint-online).
3. Run one of the following commands to manage Version history limits for a specific user:

| **Action** | **PowerShell Command** |
| --- | --- |
| View the version history limits set for a user | Get-SPOSite -Identity $siteUrl | fl Url, EnableAutoExpirationVersionTrim, ExpireVersionsAfterDays, MajorVersionLimit |
| Set automatic Version history limits for a user | `Set-SPOSite -Identity $siteUrl -EnableAutoExpirationVersionTrim $true` |
| Set manual limits with count and time parameters for a user | `Set-SPOSite -Identity $siteUrl` `-EnableAutoExpirationVersionTrim $false` `-MajorVersionLimit <delete major versions exceeding limit>` `-MajorWithMinorVersionsLimit <number of major versions for which all minor versions will be kept>` `-ExpireVersionsAfterDays <delete versions exceeding time limit set in days>` |
| Set manual limits with count with no expiration limit for a user | To set manual limits with count limits set the `-ExpireVersionsAfterDays parameter` to 0: `Set-SPOSite -Identity $siteUrl` `-EnableAutoExpirationVersionTrim $false` `-MajorVersionLimit  <delete major versions exceeding limit>` `-MajorWithMinorVersionsLimit <number of major versions for which all minor versions will be kept>` `-ExpireVersionsAfterDays 0` |
| Clear the existing Version history limits for a user **Note:** Clearing a setting for a user applies to new versions created on files stored on the user’s OneDrive account and doesn't trim existing versions. | `Remove-SPOSiteVersionPolicyJob -Identity $siteUrl` |

## Learn More

[Change a specific user's OneDrive storage space](change-user-storage)
