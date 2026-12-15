---
source: https://learn.microsoft.com/sharepoint/sites/view-all-site-collections
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "mi74CSeY1vq7jexOJ8LxD6yoLsI="
last_modified: Fri, 04 Dec 2026 19:28:21 GMT
learn_updated_at: 2025-03-31T15:48:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/sites/view-all-site-collections
sha256: 54fd96a16a8d889e262045e3a4ab19ceed14d2d3e0b7cccc296a02dbd5cdc61f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# View all site collections in SharePoint Server - SharePoint Server

**APPLIES TO:**![yes-img-13](../sharepointserver/media/yes.png)2013 ![yes-img-16](../sharepointserver/media/yes.png)2016 ![yes-img-19](../sharepointserver/media/yes.png)2019 ![yes-img-se](../sharepointserver/media/yes.png)Subscription Edition ![no-img-sop](../sharepointserver/media/no.png)SharePoint in Microsoft 365

A site collection is a group of websites that have the same owner and share administrative settings, for example, permissions, and quotas. Site collections are created within a web application. When you create a site collection, a top-level site is automatically created in the site collection. You can then create one or more subsites below the top-level site. The entire structure of the top-level site and all its subsites is called a site collection.

Learn about [Managing sites in the new SharePoint admin center in Microsoft 365](../manage-sites-in-new-admin-center).

## View the site collections in a web application

Use the following procedures to view all the site collections in a web application.

### To view all site collections by using Central Administration

Refer to the following table in step 3.

| Item | Description |
| --- | --- |
| URL | The URL of the site collection. |
| Title | The current title for site collection. |
| Description | The current description for the site collection. |
| Primary administrator | The primary administrator for the site collection. |
| Email address | The email address for the primary administrator. |
| Database name | The content database that is used by the site collection. |

1. Verify that you have the following administrative credentials:

    To view all site collections, you must be a member of the Farm Administrators group on the computer that is running the SharePoint Central Administration website.
2. Open Central Administration. On the **Application Management** page, in the **Site Collections** section, click **View all site collections**.

    The **Site Collection List** page lists all the site collections in the web application.
3. To display more information about a site collection, in the **URL** column, click the site collection.

    The table just before this procedure appears on the right side of the page.
4. If you want to change the selected web application, click the **Web Application** box, and then click **Change Web Application**. Use the **Select Web Application** page to select another web application.

### To view all site collections by using Microsoft PowerShell

1. Verify that you meet the following minimum requirements: See [Add-SPShellAdmin](../administration/manage-permissions-for-a-web-application).
2. Open **SharePoint Management Shell**.
3. At the PowerShell command prompt, type the following command, and then press ENTER:

    ```powershell
    Get-SPWebApplication | Get-SPSite -Limit All | Format-Table -Property URL,ContentDatabase
    ```

    Note

    This command displays the URLs of all the web applications in a server farm and the site collections in each web application.

For more information, see [Get-SPWebApplication](/en-us/powershell/module/sharepoint-server/Get-SPWebApplication?view=sharepoint-ps&amp;preserve-view=true) and [Get-SPSite](/en-us/powershell/module/sharepoint-server/get-spsite?view=sharepoint-ps&amp;preserve-view=true).

We recommend that you use Microsoft PowerShell when performing command-line administrative tasks. The Stsadm command-line tool has been deprecated, but is included to support compatibility with previous product versions.
