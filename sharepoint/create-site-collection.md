---
source: https://learn.microsoft.com/sharepoint/create-site-collection
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "rT//itRi/dhWLW+yUngZJYO7GxM="
last_modified: Fri, 04 Dec 2026 03:00:06 GMT
learn_updated_at: 2026-07-06T06:56:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/create-site-collection
sha256: 846dd02d084aabf67c4115b61b407adc44e270149790f96bc68b18c8f4e17f50
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create a site - SharePoint in Microsoft 365

This article explains how users with at least [SharePoint Administrator](sharepoint-admin-role) permissions in Microsoft 365 can create sites (formerly known as "site collections") in the [SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185219). To learn about creating sites and managing users and groups using Microsoft PowerShell, see [Create SharePoint sites and add users with PowerShell](/en-us/microsoft-365/enterprise/create-sharepoint-sites-and-add-users-with-powershell).

For info about creating site collections in SharePoint Server, see [Create a site collection in SharePoint Server](sites/create-a-site-collection).

## Create a team site or communication site

1. Go to [**Active sites** in the SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185220), and sign in with an account that has [admin permissions](sharepoint-admin-role) for your organization.

Note

If you have Office 365 operated by 21Vianet (China), [sign in to the Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=850627), then browse to the SharePoint admin center and open the Active sites page.

1. Select **Create**.

    ![The Create button on the Active sites page.](sharepointonline/media/create-site-button.png)

    Tip

    If you go to **Resources** &gt; **Sites** in the Microsoft 365 admin center and select **Add a site**, it opens [**Active sites** in the SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185220) in a new tab, and opens the Create a site panel.
2. Select **Team site** (to create a Microsoft 365 group-connected team site), **Communication site**, or **Browse more sites**.

    ![The Create a site panel.](sharepointonline/media/new-site-creation-admin.png)
3. Browse and select a template. Select **Use template**.
4. Follow the steps to specify a site name, owner, language, and other settings. When you're done, select **Create site**.

    Note

    If you enter a site name and another site already exists at the default address for that name, the site address is automatically changed to an available address. For example, if you enter "Marketing" as the site name, and you already have a site at /sites/marketing, you'll receive a warning ***This site address is available with modification*** and will be offered a new URL automatically at /sites/marketing2. If you want to reuse the URL "marketing" for the new site, you need to [permanently delete the existing site](delete-site-collection#permanently-delete-a-site) or [delete the redirect at that address](manage-site-redirects).

## Create a classic site

We recommend using the new site templates for all your new sites. However, if you need to create a site that uses a classic template, you can do so using the following steps:

1. Go to [**Active sites** in the SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185220), and select **Create**.

    ![The Create button on the Active sites page.](sharepointonline/media/create-site-button.png)
2. At the bottom of the panel, select **Brose more sites**.

    ![Image of the site creation panel with admin controls highlighted.](sharepointonline/media/new-site-admin-bottom.png)
3. Under **Choose a template**, select **More templates**.

    ![More templates in the Choose a template list.](sharepointonline/media/create-site-classic-template.png)

    - In the **Title** box, enter a name for the site.
    - In the **Web Site Address** drop-down lists, select a domain name and a URL path—either **/sites/** or \*\*/teams/—and then type a URL name for the site.
    - In the **Template Selection** section, in the **Select a language** drop-down list, select a language for the site. You can enable the SharePoint multiple language interface on your sites, but the primary language for the site remains the one you select here.

        Note

        It's important to select the appropriate language for the site, because once it's set, it can't be changed. After creating a site, verify the locale and regional settings are accurate. (For example, a site created for Chinese will have its locale set to China.)
    - In the **Template Selection** section, under **Select a template**, select the template that most closely describes the purpose of your site.

        Tip

        For more information about the classic templates, see [Using templates to create different kinds of SharePoint sites](https://support.office.com/article/449eccec-ff99-4cf3-b62e-dcfee37e8da4).
    - In the **Time Zone** box, select the time zone that's appropriate for the location of the site.
    - In the **Administrator** box, enter the user name of the person you want to be the site administrator. You can also use the **Check Names** or **Browse** button to find a user to make site administrator.
    - In the **Storage Quota** box, enter the number of megabytes (MB) you want to allocate to this site. Don't exceed the available amount that is displayed next to the box.
    - In the **Server Resource Quota** box, accept the resource quota default. This setting no longer affects the resource amounts available for the site.
4. Select **OK**.
