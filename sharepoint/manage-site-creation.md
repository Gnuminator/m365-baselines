---
source: https://learn.microsoft.com/sharepoint/manage-site-creation
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ciVb4euYgT4nLQAwOlsfDAMoSek="
last_modified: Fri, 04 Dec 2026 03:05:34 GMT
learn_updated_at: 2026-10-28T01:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/manage-site-creation
sha256: 35b60680528debb0850bacbef40358a4bd61e3ce9a7f15303de43174cd0fa6f3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage site creation in SharePoint - SharePoint in Microsoft 365

As a [SharePoint Administrator](/en-us/sharepoint/sharepoint-admin-role) and [above](/en-us/microsoft-365/admin/add-users/about-admin-roles) in Microsoft 365, you can let your users create and manage their own SharePoint sites. You can decide what kind of sites they can create and where they can create them. By default, users can create communication sites and [Microsoft 365 group-connected team sites](https://support.office.com/article/b565caa1-5c40-40ef-9915-60fdb2d97fa2).

Note

Disabling site creation for users doesn't remove their ability to create Microsoft 365 groups or resources, such as Microsoft Teams, that rely on a group. When a Microsoft 365 group is created, a SharePoint site is also created. To restrict creation of Microsoft 365 groups and the resources that rely on groups, see [Manage who can create Microsoft 365 Groups](/en-us/office365/admin/create-groups/manage-creation-of-groups).

## Manage site creation in the new SharePoint admin center

1. Go to **Settings** in the [SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185072), and sign in with an account that has [admin permissions](sharepoint-admin-role) for your organization.

    Note

    If you have Office 365 operated by 21Vianet (China), [sign in to the Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=850627), go to the SharePoint admin center, and then open the **Settings** page.
2. Select **Site creation**. The **Site creation** page appears:

    [![Screenshot of the Site creation page in the SharePoint admin center.](sharepointonline/media/site-creation-screen.png)](sharepointonline/media/site-creation-screen.png#lightbox)

    - To allow users to create sites, select **Allow** under **Control site creation from tools**. This setting controls whether users can create sites from SharePoint, OneDrive, the PnP PowerShell cmdlet, and the REST API. This setting doesn't affect whether users can create teams or Microsoft 365 groups and their connected sites.
    - To prevent users from creating a site with SharePoint built-in experience, do one of the following:

        - Add the destination URL by selecting **Redirect users to an organization approved request page** to your organization custom site provisioning flow
        - Select **Turn off the built-in SharePoint experience** under **Choose the SharePoint site creation experience**.

    Note

    Even if you clear these checkboxes, users might be able to create Microsoft 365 groups from other places in Microsoft 365. Each group always comes with a team site. [Learn how to manage who can create Microsoft 365 groups](/en-us/office365/admin/create-groups/manage-creation-of-groups).
3. Under /sites or /teams, select to create Microsoft 365 group-connected team sites, and then select the default time zone and storage limit for new sites.
4. Select **Save**.

## Manage detailed site and subsite creation settings in the classic SharePoint admin center

Admins in the [SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185219) can choose to turn on or off subsite creation across sites or enable it for classic sites only. When you turn off subsite creation, the subsite option doesn't appear in the command bar, including in classic sites. Users also can't create new subsites directly through a URL or API.

Note

For information about classifying Microsoft 365 groups, see [Manage Microsoft 365 Groups with PowerShell](/en-us/office365/enterprise/manage-office-365-groups-with-powershell).

1. In the left pane of the new SharePoint admin center, select [**Settings**](https://go.microsoft.com/fwlink/?linkid=2185072). At the bottom of the page, select **classic settings page**.
2. Under **Site Creation**, select to show or hide the **Create site** command.

    [![Screenshot of Site creation settings in the classic SharePoint admin center.](sharepointonline/media/classic-site-creation-settings.png)](sharepointonline/media/classic-site-creation-settings.png#lightbox)

    - If you choose **Disable subsite creation for all sites**, it hides the subsite creation command (including classic) and prevents users from creating new subsites through a URL or API.
    - If you choose **Enable subsite creation for classic sites only**, users can create new subsites for classic sites.
    - If you choose **Enable subsite creation for all sites**, users can create new subsites from any SharePoint site.
3. Select **OK** when you're done.

Note

Creating a subsite in OneDrive isn't supported. Trying results in the following error: *New subsites aren't available in this site. Create a new site instead.*

Tip

Instead of using subsites, we recommend using hub sites. [SharePoint hub sites](https://support.microsoft.com/office/what-is-a-sharepoint-hub-site-fe26ae84-14b7-45b6-a6d1-948b3966427f) allow you to group similar articles and content together using modern architecture design. Plan to [create hub sites.](create-hub-site)
