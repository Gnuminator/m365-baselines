---
source: https://learn.microsoft.com/sharepoint/remove-search-results
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Y23b5mVd8vFaoyKyQkeBeVSpQxY="
last_modified: Fri, 04 Dec 2026 19:27:53 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/remove-search-results
sha256: f8bcab17d205d13e83a9b28c69fd5c6a9c9eed78339f491a697b16f142cf6e4f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Remove search results - SharePoint in Microsoft 365

As a user who has [SharePoint administrator](/en-us/sharepoint/site-permissions#site-admins) or [above](/en-us/sharepoint/site-permissions) permissions in Microsoft 365, you can temporarily remove items from search results with immediate effect. The items that you can remove can be documents or pages that you don't want users to see. An example of this could be a Word document containing an invitation to an event that has been canceled, but the organizer has not removed the document from the site yet. Removing a result removes it from both classic and modern search results.

Important

This is only a quick fix! Unless you delete the items or change the permissions of items manually, they will show up again in your search results after the next crawl.

1. Go to [**More features** in the SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185077), and sign in with an account that has [admin permissions](sharepoint-admin-role) for your organization.

    Note

    If you have Office 365 operated by 21Vianet (China), [sign in to the Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=850627), then browse to the SharePoint admin center and open the More features page.
2. Under **Search**, select **Open**.
3. On the **search administration** page, select **Remove Search Results**.
4. On the **Remove Search Results** page, in the **URLs to remove** box, enter the URLs that you want to remove from the search results, for example, `https://contoso.sharepoint.com/sites/site1`. URLs cannot contain a wildcard (\*) character. Enter one URL on each line.
5. Select **Remove Now**. The URLs are immediately removed from your search results.
