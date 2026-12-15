---
source: https://learn.microsoft.com/sharepoint/manage-authoritative-pages
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "TYWody3ezFhxU2BZUdqj3jMD4WY="
last_modified: Fri, 04 Dec 2026 19:27:43 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/manage-authoritative-pages
sha256: aec48f372bfa18f14f6af9f2d2c181a6d3296e07dd2b78297ddd181e3618b9f5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage authoritative pages - SharePoint in Microsoft 365

**APPLIES TO:**![yes-img-13](sharepointserver/media/yes.png)2013 ![yes-img-16](sharepointserver/media/yes.png)2016 ![yes-img-19](sharepointserver/media/yes.png)2019 ![yes-img-se](sharepointserver/media/yes.png)Subscription Edition ![no-img-sop](sharepointserver/media/no.png)SharePoint in Microsoft 365

As a [SharePoint Administrator](/en-us/sharepoint/sharepoint-admin-role) and [above](/en-us/microsoft-365/admin/add-users/about-admin-roles) in Microsoft 365, you can influence the pages or documents that should appear at the top of your list of search results by identifying high-quality pages, also known as authoritative pages. Authoritative pages link to the most relevant information. A typical example of an authoritative page could be the home page of your company portal.

Authoritative pages only work for **classic** search and only for web parts that use the **default** ranking model.

If you have specific knowledge of an area, you can influence the relative importance of pages by adding more levels of authoritative pages (second-level and third-level).

In the same way, you can also add non-authoritative pages. A typical example of a non-authoritative page could be the URL of a site that contains outdated information.

## Specify authoritative or non-authoritative pages

1. Go to [**More features** in the SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185077), and sign in with an account that has [admin permissions](sharepoint-admin-role) for your organization.

    Note

    If you have Office 365 operated by 21Vianet (China), [sign in to the Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=850627), then browse to the SharePoint admin center and open the More features page.
2. Under **Search**, select **Open**.
3. On the search administration page, select **Manage Authoritative Pages**.
4. In the **Authoritative Web Pages** section, in the **Most authoritative pages** box, enter the URLs of pages that are the most important. Separate the URLs with returns so that there is one URL per line.
5. In the **Second-level authoritative pages** box, enter the URLs of any pages that should be seen as second-level.
6. In the **Third-level authoritative pages** box, enter the URLs of any pages that should be seen as third-level.
7. In the **Non-authoritative Sites** section, in the **Sites to demote** box, enter the URLs of any sites that you want to be ranked lower than all of the other sites. Type one URL per line.

    Tip

    All URLs whose prefix matches the prefix of a URL in the **Sites to demote** box are demoted. Example: Entering http://archive/ demotes the rank of all URLs that begin with http://archive/.
8. Select **OK**.

## How results are ranked

Classic search uses the list of authoritative pages to calculate the ranking of results. Static rank determines the relative importance of a page. Static rank is calculated as the smallest number of clicks that it would take a user to navigate from an authoritative page to a document. The closer a document is to the most authoritative page, the higher the static rank of the page is.
