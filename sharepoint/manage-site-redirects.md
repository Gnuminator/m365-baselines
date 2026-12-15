---
source: https://learn.microsoft.com/sharepoint/manage-site-redirects
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "4ucXqfOq0RvsEaVyA9mF7eeVAlI="
last_modified: Fri, 04 Dec 2026 16:28:36 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/manage-site-redirects
sha256: dd73d110d72620d307c4ae27115a4270514b84fbd6e5252042e731ef9dc96516
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage site redirects - SharePoint in Microsoft 365

When you [change a SharePoint site address](change-site-address), such as [moving a site to a different geo location](/en-us/office365/enterprise/move-sharepoint-between-geo-locations), or [swapping a site](modern-root-site#replace-your-root-site), we automatically create redirects to ensure that prior URLs continue to work. These redirects are sites that use a special site template at the prior site URL.

For example, if you changed a site address from https://contoso.sharepoint.com/sites/*OldSiteName* to https://contoso.sharepoint.com/sites/*NewSiteName*, or if you moved a site from https://*contoso*.sharepoint.com/sites/SiteName to https://*contosoEUR*.sharepoint.com/sites/SiteName, we place a redirect (Template type REDIRECTSITE#0) at the old URL. This redirect contains special headers and logic to redirect your browser requests to the new site.

In some cases, you might want to free up the old URL to use it for a new site. To free up the old URL, you need to delete the redirect.

Note

After you delete a redirect, any request to that URL won't get redirected. This means that any bookmarks, links, or Shared With Me references aren't routed to the new URL.

## How do I remove a redirect?

1. [Download the latest SharePoint Online Management Shell](https://go.microsoft.com/fwlink/p/?LinkId=255251).

    Note

    If you installed a previous version of the SharePoint Online Management Shell, go to Add or remove programs and uninstall "SharePoint Online Management Shell."
2. Connect to SharePoint as a [Global Administrator or SharePoint Administrator](sharepoint-admin-role) in Microsoft 365. To learn how, see [Getting started with SharePoint Online Management Shell](/en-us/powershell/sharepoint/sharepoint-online/connect-sharepoint-online).
3. Run the following command:

    ```PowerShell
    Remove-SPOSite -Identity https://contoso.sharepoint.com/sites/OldSiteName
    ```

    Note

    If you get an error message "The operation is not supported for the site," make sure a retention policy isn't applied to the old or new URL for the site. You might need to remove the retention policy to delete the redirect.
4. When prompted, confirm that you want to delete the redirect.

You can confirm that the redirect is deleted by browsing to the URL. It should return a 404 error. You can also run `Get-SPOSite -Identity https://contoso.sharepoint.com/sites/OldSiteName`. It returns "we cannot get the site."

Note

You might need to clear your browser history and cache before browsing to the URL. Otherwise, it may take longer for the redirect site deletion to reflect, depending on individual browser settings.

## How do I get a list of all redirect sites?

To get a list of all redirect sites, run the following command:

```PowerShell
Get-SPOSite -Template REDIRECTSITE
```
