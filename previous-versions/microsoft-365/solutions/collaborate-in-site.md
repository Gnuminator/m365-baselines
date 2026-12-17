---
source: https://learn.microsoft.com/previous-versions/microsoft-365/solutions/collaborate-in-site
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "hqvrWFOc1ZWLldCHyoXzp0hSbBk="
last_modified: Fri, 04 Dec 2026 05:53:20 GMT
learn_updated_at: 2026-03-13T21:13:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/previous-versions/microsoft-365/solutions/collaborate-in-site
sha256: d182348d485794993abd0b38a7470efd0a4dacbc3c8233b0b3badc407ef8bb44
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Collaborate with guests in a site (IT Admins)

If you need to collaborate with guests across documents, data, and lists, you can use a SharePoint site. Modern SharePoint sites are connected to Microsoft 365 Groups and can manage the site membership and provide additional collaboration tools such as a shared mailbox and a calendar.

In this article, we'll walk through the Microsoft 365 configuration steps necessary to set up a SharePoint site for collaboration with guests.

## Video demonstration

This video shows the configuration steps described in this document.

## Microsoft Entra External ID external collaboration settings

Sharing in Microsoft 365 is governed at its highest level by the [external collaboration settings in Microsoft Entra External ID](/en-us/azure/active-directory/external-identities/delegate-invitations). If guest sharing is disabled or restricted in Microsoft Entra External ID, this setting overrides any sharing settings that you configure in Microsoft 365.

Check the external collaboration settings to ensure that sharing with guests isn't blocked.

![Screenshot of Microsoft Entra External collaboration Settings page.](../media/azure-ad-organizational-relationships-settings.png)

To set external collaboration settings

1. Sign in to Microsoft Entra External ID at https://entra.microsoft.com/.
2. In the left navigation pane, expand **External identities**.
3. Select **External collaboration settings**.
4. Ensure that either **Member users and users assigned to specific admin roles can invite guest users including guests with member permissions** or **Anyone in the organization can invite guest users including guests and non-admins** is selected.
5. If you made changes, select **Save**.

Note the settings in the **Collaboration restrictions** section. Make sure that the domains of the guests that you want to collaborate with aren't blocked.

If you work with guests from multiple organizations, you might want to restrict their ability to access directory data. This prevents them from seeing who else is a guest in the directory. To do this, under **Guest user access restrictions**, select **Guest users have limited access to properties and membership of directory objects settings** or **Guest user access is restricted to properties and memberships of their own directory objects**.

## Microsoft 365 Groups guest settings

Modern SharePoint sites use Microsoft 365 Groups to control site access. The Microsoft 365 Groups guest settings must be turned on in order for guest access in SharePoint sites to work.

![Screenshot of Microsoft 365 Groups guest settings in  Microsoft 365 admin center.](../media/office-365-groups-guest-settings.png)

To set Microsoft 365 Groups guest settings

1. In the Microsoft 365 admin center, in the left navigation pane, expand **Settings**.
2. Select **Org settings**.
3. In the list, select **Microsoft 365 Groups**.
4. Ensure that the **Let group owners add people outside your organization to Microsoft 365 Groups as guests** and **Let guest group members access group content** check boxes are both checked.
5. If you made changes, select **Save changes**.

## SharePoint organization-level sharing settings

In order for guests to have access to SharePoint sites, the SharePoint organization-level sharing settings must allow for sharing with guests.

The organization-level settings determine the settings that are available for individual sites. Site settings can't be more permissive than the organization-level settings.

If you want to allow unauthenticated file and folder sharing, choose **Anyone**. If you want to ensure that all people outside your organization have to authenticate, choose **New and existing guests**. Choose the most permissive setting that's needed by any site in your organization.

![Screenshot of SharePoint organization-level sharing settings.](../media/sharepoint-organization-external-sharing-controls.png)

To set SharePoint organization-level sharing settings

1. In the SharePoint admin center, in the left navigation pane, under **Policies**, select [**Sharing**](https://go.microsoft.com/fwlink/?linkid=2185222).
2. Ensure that external sharing for SharePoint is set to **Anyone** or **New and existing guests**.
3. If you made changes, select **Save**.

## Create a site

The next step is to create the site that you plan to use for collaborating with guests.

To create a site

1. In the SharePoint admin center, under **Sites**, select [**Active sites**](https://go.microsoft.com/fwlink/?linkid=2185220).
2. Select **Create**.
3. Select **Team site**.
4. Type a site name and enter a name for the Group owner (site owner).
5. Under **Advanced settings**, choose if you want this site to be a public or private one.
6. Select **Next**.
7. Select **Finish**.

We'll invite users later. Next, it's important to check the site-level sharing settings for this site.

## SharePoint site-level sharing settings

Check the site-level sharing settings to make sure that they allow the type of access that you want for this site. For example, if you set the organization-level settings to **Anyone**, but you want all guests to authenticate for this site, then make sure the site-level sharing settings are set to **New and existing guests**.

Note that the site can't be shared with unauthenticated people (**Anyone** setting), but individual files and folders can.

You can also use [sensitivity labels to control external sharing settings for SharePoint sites](/en-us/purview/sensitivity-labels-teams-groups-sites).

![Screenshot of SharePoint site external sharing settings.](../media/sharepoint-site-external-sharing-settings.png)

To set site-level sharing settings

1. In the SharePoint admin center, in the left navigation pane, expand **Sites** and select [**Active sites**](https://go.microsoft.com/fwlink/?linkid=2185220).
2. Select the site for the team that you just created.
3. On the **Settings** tab, select **More sharing settings**.
4. Ensure that sharing is set to **Anyone** or **New and existing guests**.
5. If you made changes, select **Save**.

## Invite users

Guest sharing settings are now configured, so you can start adding internal users and guests to your site. Site access is controlled through the associated Microsoft 365 group, so we'll be adding users there.

To invite internal users to a group

1. Navigate to the site where you want to add users.
2. Select **Members** link in the upper right, which denotes the member count.
3. Select **Add members**.
4. Type the names or email addresses of the users that you want to invite to the site, and then select **Save**.

Guests can't be added to the Microsoft 365 group from the site. For information about how to add guest to a group, see [Adding guests to Microsoft 365 Groups](https://support.microsoft.com/office/bfc7a840-868f-4fd6-a390-f347bf51aff6).
