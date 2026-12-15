---
source: https://learn.microsoft.com/sharepoint/manage-sites-in-new-admin-center
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "BQnG7oC4P/GFX0K1hp3qGZNr9yc="
last_modified: Fri, 04 Dec 2026 04:37:12 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/manage-sites-in-new-admin-center
sha256: c0fba4c63e0c600bf92a06a4a82c176079abd47dd8411950172c17e3206577eb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage sites in the SharePoint admin center - SharePoint in Microsoft 365

The [**Active sites** page](https://go.microsoft.com/fwlink/?linkid=2185220) of the SharePoint admin center lets you view the SharePoint sites in your organization, including communication sites, channel sites, and sites that belong to Microsoft 365 groups. It also lets you [sort and filter sites](customize-admin-center-site-list), search for a site, and create new sites. The Active sites page lists the root website for each site collection.

![Screenshot of Active sites page](sharepointonline/media/sharepoint-admin-center-active-site.png)

Tip

As a companion to this article, see our [Microsoft Sharepoint setup guide](https://go.microsoft.com/fwlink/?linkid=2273603) to review best practices and understand the deployment process from site creation to data migration. Features include protection labels, data loss prevention policies, and file activity auditing. For a customized experience based on your environment, you can access the [Set up SharePoint in Microsoft 365 guide](https://go.microsoft.com/fwlink/?linkid=2274437) in the Microsoft 365 admin center.

- Sites with these URLs aren't included for the Active sites page:

    | **URL** | **Description** |
    | --- | --- |
    | /sites/contentTypeHub | Content hub host |
    | /sites/CompliancePolicyCenter | Policy center |
    | /portal/hub | PointPublishing hub |
    | /search | Search site |
    | /personal/ | OneDrive sites |
- Sites with these templates aren't included for the Active sites page:

    | **ID** | **Name** | **Description** |
    | --- | --- | --- |
    | 3 | CENTRALADMIN# | Central admin site |
    | 16 | TENANTADMIN# | Tenant admin site |
    | 21 | SPSPERS# | SharePoint Portal Server personal space |
    | 54 | SPSMSITEHOST# | My Site host |
    | 65 | POINTPUBLISHINGHUB# | PointPublishing hub |
    | 66 | POINTPUBLISHINGPERSONAL#0 | Personal blog |
    | 67 | POINTPUBLISHINGTOPIC#0 | PointPublishing topic |
    | 69 | TEAMCHANNEL#0 | Microsoft Teams Channel Site |
    | 69 | TEAMCHANNEL#1 | Microsoft Teams Channel Site with feature optimization |
    | 70 | CSPCONTAINER# | CSP container |
    | 301 | REDIRECTSITE# | Redirect site |
    | 3500 | POLICYCTR# | Compliance policy center |
    | 6000 | REVIEWCTR# | Review center |
    | 10043 | FunSite# | SharePoint tenant fundamental site |
    | 30003 | TestSite# | Test site |

Note that you may see differences between the sites in the active sites list and those listed in the [SharePoint site usage report in the Microsoft 365 admin center](/en-us/microsoft-365/admin/activity-reports/sharepoint-site-usage-ww) because both the site templates and URLs listed above are included in the SharePoint site usage report.

For more info about tasks on the **Active sites** page, see:

- [Create a site](create-site-collection)
- [Register a site as a hub site](create-hub-site) and [Unregister a site as a hub site](remove-hub-site)
- [Change sharing settings for a site](change-external-sharing-site)
- [Delete a site](delete-site-collection)
- [Manage site storage limits](manage-site-collection-storage-limits)

## Add or remove site admins and group owners

For all site types except channel sites, you can add or remove site admins and change the primary admin. For group-connected team sites, you can also add and remove group owners. Note that if you remove a person as a primary admin, they will still be listed as an additional admin. For info about each role, see [About site permissions](site-permissions).

1. In the [SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185219), select **Sites** &gt; **Active sites** or browse to the [**Active sites** page](https://go.microsoft.com/fwlink/?linkid=2185220).
2. In the left column, select a site.
3. Select **Membership** on the command bar to open the details panel to update the permissions of the members.

    ![Screenshot of membership tab in details panel](sharepointonline/media/add-remove-site-members.png)
4. Add or remove people or change their role, and then select **Save**.

## Change a site's hub association

1. In the [SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185219), select **Sites** &gt; **Active sites** or browse to the [**Active sites** page](https://go.microsoft.com/fwlink/?linkid=2185220).
2. In the left column, select a site.
3. Select **Hub** on the command bar. The options that appear depend on whether the site you selected is registered as a hub site, or associated with a hub. The Hub menu lets you register a site as a hub site, associate it with a hub, change its hub association, and unregister it as a hub site. For more information, see [More info about hubs](planning-hub-sites).

## View site details

For more info about a site, select the site name or select anywhere on the site row except on the URL column to open the details panel. For channel sites, select the link in the **Channel sites** column and then select the site name.

![Screenshot of the General tab of the details panel](sharepointonline/media/site-details.png)

To view site activity including the number of files stored and storage usage, select the **Activity** tab. Activity information is not available for US Government GCC High and DoD customers.

To view site admins, owners, members, and visitors, select the **Membership** tab.

![Screenshot of Membership tab selection on details panel](sharepointonline/media/view-site-members.png)

For info about the roles in this panel, see [About site permissions](site-permissions).
