---
source: https://learn.microsoft.com/sharepoint/manage-search-center
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "BLV4S99XJO6JAoTOi+BSeg8zOm0="
last_modified: Fri, 04 Dec 2026 06:26:19 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/manage-search-center
sha256: d03a8ddadd9c746ec6f6deedda1933c25f8dc524ebef69e4fa59dd87af70e760
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage the Search Center in SharePoint - SharePoint in Microsoft 365

The Search Center is a classic search experience. The Search Center is a site or site collection that has a starting page where users enter search queries and a search results page where users can drill into and refine search results, or run a new query.

SharePoint offers two types of Search Centers: the **Basic** Search Center and the **Enterprise** Search Center. By default, SharePoint is set up with the Basic Search Center.

Both Search Centers search the same content and show the same search results. The main difference is that the Enterprise Search Center comes with the search verticals People, Conversations, and Videos. Search verticals are pages that are tailored for displaying search results that are filtered and formatted for a specific content type or class. Search verticals help users move quickly between such different types and classes of content. Also, as a search administrator you have more options for tailoring the look and feel of the Enterprise Search Center.

If your organization needs an enterprise-wide search experience, [evaluate first whether the modern search experience covers your needs](get-started-with-modern-search-experience). Modern search also comes with verticals, it doesn't require any set up, and the results are personal. [Learn about the modern search experience for users](https://support.office.com/article/b81ab573-ec9c-4aa9-a369-b3c630f878a7?).

If modern search doesn't cover you needs, you can [switch from the Basic Search Center to an Enterprise Search Center](switch-from-enterprise-search-center-to-basic).

## Search Center pages

These pages are located in the **Pages** library, and they contain predefined Web Parts that you can customize to improve the end user's search experience.

| Page | Description |
| --- | --- |
| default.aspx | The home page for Search Centers, and the page where users enter their queries. |
| results.aspx | The default search results page for the Search Centers.  If you have an Enterprise Search Center, this is also the search results page for the **Everything** search vertical. |
| peopleresults.aspx | If you have an Enterprise Search Center, this is the search results page for the **People** search vertical. |
| conversationresults.aspx | If you have an Enterprise Search Center, this is the search results page for the **Conversations** search vertical. |
| videoresults.aspx | If you have an Enterprise Search Center, this is the search results page for the **Videos** search vertical. |
| advanced.aspx | This is the search page where users can apply some restrictions to their search phrases — for example, they can limit the search to an exact phrase. |

As a [SharePoint Administrator](/en-us/sharepoint/sharepoint-admin-role) and [above](/en-us/microsoft-365/admin/add-users/about-admin-roles), you can also create your own search pages and add them to the Enterprise Search Center as search verticals, see [Add a search vertical to the Search Navigation Web Part](search-navigation-web-part#add-a-search-vertical-to-the-search-navigation-web-part).

## About the Web Parts used on Search Center pages

The Search Center pages contain the following predefined Web Parts: Search Box Web Part, Search Results Web Part, Search Navigation Web Part, and Refinement Web Part.

If you have an Enterprise Search Center, the Web Parts on the search result pages are by default set up the same way. The only difference is that the query in the **Search Results** Web Part is directed to different result sources for each search vertical page. For example, for the **People** search vertical page, the query in the **Search Results** Web Part is limited to the **Local People Results** result source. For the **Videos** search vertical page, the query in the **Search Results** Web Part is limited to the **Local Video Results**.

For information about how to customize the Search Center Web Parts, see the following articles:

- [Change settings for the Search Box Web Part](search-box-web-part)
- [Change settings for the Search Results Web Part](https://support.office.com/article/40ff85b3-bc5e-4230-b1dd-f088188e487e)
- [Change settings for the Search Navigation Web Part](search-navigation-web-part)
- [Change settings for the Refinement Web Part](refinement-web-part)
