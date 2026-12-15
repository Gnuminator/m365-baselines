---
source: https://learn.microsoft.com/sharepoint/sites/create-a-site-collection
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "5p3hmf/wZjEpdhgODxGzT9OtTPI="
last_modified: Fri, 04 Dec 2026 19:28:16 GMT
learn_updated_at: 2025-03-31T15:48:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/sites/create-a-site-collection
sha256: f6c1d72e05e5dd2098b1e117d6c3e5231074bfb276037ff87a599151086a41c8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create a site collection in SharePoint Server - SharePoint Server

**APPLIES TO:**![yes-img-13](../sharepointserver/media/yes.png)2013 ![yes-img-16](../sharepointserver/media/yes.png)2016 ![yes-img-19](../sharepointserver/media/yes.png)2019 ![yes-img-se](../sharepointserver/media/yes.png)Subscription Edition ![no-img-sop](../sharepointserver/media/no.png)SharePoint in Microsoft 365

A site collection is a grouping of websites under a common top-level site that have the same owner and share administration settings, for example, permissions. When you create a site collection, a top-level site is automatically created in the site collection. You can then create one or more subsites below the top-level site. For info about creating site collections in SharePoint, see [Create a site collection](../create-site-collection).

## Before you begin

Before you create a site collection, ensure that the following prerequisites are available:

- A web application in which to create the site collection.
- A quota template, if you plan to define values that specify how much data can be stored in a site collection and the storage size that triggers an email alert to the site collection administrator. For more information, see [Create, edit, and delete quota templates in SharePoint Server](create-edit-and-delete-quota-templates).
- A custom managed wildcard path, if you plan to create the site collection somewhere other than under the root (/) directory or the /sites/ directory. For more information, see [Define managed paths in SharePoint Server](../administration/define-managed-paths).

## Create a site collection by using Central Administration

You typically use the SharePoint Central Administration website to create a site collection in a stand-alone deployment.

**To create a site collection by using Central Administration**

1. Verify that you have the following administrative credentials:

    - To create a site collection, you must be a member of the Farm Administrators SharePoint group on the computer that is running the SharePoint Central Administration website.
2. Open Central Administration and in the **Application Management** section, click **Create site collections**.
3. On the **Create Site Collection** page, in the **Web Application** section, if the web application in which you want to create the site collection is not selected, on the **Web Application** menu, click **Change Web Application**, and then click the web application in which you want to create the site collection.
4. In the **Title and Description** section, type the title and description for the site collection.
5. In the **Web Site Address** section, select the path to use for your URL (for example, a wildcard inclusion path such as /sites/, or the root directory (/).

    If you select a wildcard inclusion path, you must also type the site name to use in your site's URL.
6. In the **Template Selection** section, in the **Select a template** list, choose the tab you want for the site collection ( **Collaboration**, **Enterprise**, or **Publishing**), and then select the template that you want to use for the top-level site in the site collection. You can also click the **Custom** tab to create an empty site and apply a template later.

    A description for the template that you select appears below the list of templates.
7. In the **Primary Site Collection Administrator** section, type the user name (in the form DOMAIN\username) for the user who will be the site collection administrator.
8. In the **Secondary Site Collection Administrator** section, type the user name for the secondary administrator of the site collection.

    Assigning a secondary site collection administrator is a best practice to ensure that someone can manage the site collection when a primary site collection administrator is not available.
9. If you are using quotas to manage storage for site collections, in the **Quota Template** section, click a template in the **Select a quota template** list and then click **OK**.

## Create a site collection by using Microsoft PowerShell

You typically use Microsoft PowerShell to create a site collection when you want to automate the task, which is common in enterprises.

**To create a site collection by using PowerShell**

1. Verify that you have the following memberships:

    - **securityadmin** fixed server role on the SQL Server instance.
    - **db\_owner** fixed database role on all databases that are to be updated.
    - local Administrators group on the server on which you are running the PowerShell cmdlets.
2. Open the SharePoint Management Shell.
3. At the command prompt, type the following commands:

    ```powershell
    Get-SPWebTemplate
    ```

    ```powershell
    $template = Get-SPWebTemplate "STS#0"
    ```

    ```powershell
    New-SPSite -Url "<URL for the new site collection>" -OwnerAlias "<domain\user>" -Template $template
    ```

    This example retrieves a list of all available site templates and then creates a site collection by using the Team Site template. For more information, see [New-SPSite](/en-us/powershell/module/sharepoint-server/New-SPSite?view=sharepoint-ps&amp;preserve-view=true) and [Get-SPWebTemplate](/en-us/powershell/module/sharepoint-server/Get-SPWebTemplate?view=sharepoint-ps&amp;preserve-view=true).

    We recommend that you use Microsoft PowerShell when performing command-line administrative tasks. The Stsadm command-line tool has been deprecated, but is included to support compatibility with previous product versions.
