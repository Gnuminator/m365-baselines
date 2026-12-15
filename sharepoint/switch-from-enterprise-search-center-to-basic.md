---
source: https://learn.microsoft.com/sharepoint/switch-from-enterprise-search-center-to-basic
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "aiG60BctoUwMS/DIICVaJFng9a0="
last_modified: Fri, 04 Dec 2026 19:28:22 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/switch-from-enterprise-search-center-to-basic
sha256: 3328e836487366f145b55363081c2659cdcb46ca1efd12fea348d6cdeb147b01
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Switch between an Enterprise Search Center and Basic in SharePoint - SharePoint in Microsoft 365

The Basic Search Center is a classic search experience. To offer your users a richer search experience, you can do one of the two things:

- Switch from a Basic Search Center to an Enterprise Search Center
- Rely on the modern search experience that SharePoint comes with. [Learn about differences between classic and modern search](differences-classic-modern-search) and [when to choose which search experience](get-started-with-modern-search-experience) for your organization.

If you're currently using the Enterprise Search Center, you can easily replace (swap) it with the Basic Search Center if needed. The swap results in your users seeing the classic search experience in their default search home page and default search results page. You can use the [Invoke-SPOSiteSwap](/en-us/powershell/module/sharepoint-online/invoke-spositeswap) PowerShell cmdlet to swap.

## How to use Invoke-SPOSiteSwap to swap your Search Center sites

1. [Download the latest SharePoint Online Management Shell](https://go.microsoft.com/fwlink/p/?LinkId=255251).

    Note

    If you installed a previous version of the SharePoint Online Management Shell, go to Add or remove programs and uninstall "SharePoint Online Management Shell."
2. Connect to SharePoint as a [SharePoint Administrator](/en-us/sharepoint/sharepoint-admin-role) or [above](/en-us/microsoft-365/admin/add-users/about-admin-roles) in Microsoft 365. To learn how, see [Getting started with SharePoint Online Management Shell](/en-us/powershell/sharepoint/sharepoint-online/connect-sharepoint-online).
3. Run the [Invoke-SPOSiteSwap](/en-us/powershell/module/sharepoint-online/invoke-spositeswap) cmdlet.

    ```PowerShell
    Invoke-SPOSiteSwap
      -SourceUrl <string>
      -TargetUrl <string>
      -ArchiveUrl <string>
    ```

| Parameter | Description |
| --- | --- |
| -SourceUrl | The site you want to promote. |
| -TargetUrl | The site you want to replace. |
| -ArchiveUrl | URL that the target site is archived to. |

Here's an example of how to use these parameters when swapping an existing Enterprise Search Center to Basic:

- **For your -SourceUrl**, you need the URL of your Basic Search Center site. The site must exist before running the cmdlet. For our example, we use &lt;spam&gt;&lt;spam&gt;https://contoso.sharepoint.com/sites/SiteSearch&lt;spam&gt;&lt;spam&gt;.

You can [create a Basic Search Center site](https://support.office.com/article/449eccec-ff99-4cf3-b62e-dcfee37e8da4) from an Enterprise site template.

- **For your -TargetUrl**, you need the URL of your Enterprise Search Center site that you want to replace. For our example, we use &lt;spam&gt;&lt;spam&gt;https://contoso.sharepoint.com/search&lt;spam&gt;&lt;spam&gt;.
- **For your -ArchiveUrl**, use a Url that doesn't currently exist at the location. Your Enterprise Search Center site is archived to this site location. For our example, we use &lt;spam&gt;&lt;spam&gt;https://contoso.sharepoint.com/sites/ArchivedEntSearch&lt;spam&gt;&lt;spam&gt;.

Here's how to use the examples in the Invoke-SPOSiteSwap cmdlet:

```PowerShell
Invoke-SPOSiteSwap -SourceUrl https://contoso.sharepoint.com/sites/SearchSite -TargetUrl https://contoso.sharepoint.com/search -ArchiveUrl https://contoso.sharepoint.com/sites/ArchivedEntSearch
```

Successfully running the cmdlet would result in:

- Basic Search is the default Search Center experience. When users go to &lt;spam&gt;&lt;spam&gt;https://contoso.sharepoint.com/search&lt;spam&gt;&lt;spam&gt;, they're now using the Basic Search Center.
- The Enterprise Search Center site is no longer available as the default Search Center experience.
