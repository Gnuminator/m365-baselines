---
source: https://learn.microsoft.com/sharepoint/change-external-sharing-site
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "hZ/CJuyj2+q1WOQoMzlfcdcBa2c="
last_modified: Fri, 04 Dec 2026 03:02:08 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/change-external-sharing-site
sha256: 2ea597d26a67f4a2bec59f9301aea2ab87247ac410870609e138588c8f43b10a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Change the sharing settings for a site - SharePoint in Microsoft 365

You must be at least a [SharePoint Administrator](sharepoint-admin-role) in Microsoft 365 to change the sharing settings for a site. Site owners can't change these settings.

The steps in this article apply to team sites, communication sites, and classic sites. To learn how to change the external sharing setting for a user's OneDrive, see [Change the external sharing setting for a user's OneDrive](user-external-sharing-settings). For info about changing your organization-level settings, see [Manage sharing settings](turn-external-sharing-on-or-off). Guest sharing settings for Microsoft 365 Groups and Teams affect connected SharePoint sites.

For detailed information about how to set up guest access for a site, see [Collaborate with guests in a site](/en-us/Office365/Enterprise/collaborate-in-a-site).

Important

[Microsoft Entra external collaboration settings](/en-us/azure/active-directory/external-identities/external-collaboration-settings-configure) determine who can invite guests in your organization for site sharing (always) and file and folder sharing (if Azure B2B collaboration is enabled). Be sure to review Microsoft Entra guest access settings as part of your SharePoint and OneDrive sharing setup.

## How do I change the external sharing setting for a site?

To change the external sharing setting:

1. Go to [**Active sites** in the new SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185220), and sign in with an account that has [admin permissions](sharepoint-admin-role) for your organization.
2. In the left column, select a site. (For a channel site, select the link in the **Channel sites** column and then select the site.)
3. On the **Settings** tab, select **More sharing settings**.
4. Select an external sharing option (see the table in the next section).

    ![Changing the external sharing setting for a site](sharepointonline/media/external-sharing-site.png)
5. If you want to limit the sharing of this site by domain, select the **Limit sharing by domain** check box by expanding **Advanced settings for external sharing**, and add the domains that you want to allow or block.

    Important

    [Allowed or blocked domains in Microsoft Entra ID](/en-us/azure/active-directory/external-identities/allow-deny-list) also affect SharePoint and OneDrive site sharing (always) and file and folder sharing (if Azure B2B collaboration is enabled). Be sure to review Microsoft Entra collaboration restrictions as part of your SharePoint and OneDrive sharing setup.
6. If you want to change the guest access expiration setting for this site, clear the **Same as organization-level setting** check boxes and set the values that you want to use for this site.
7. If you want to change the default sharing link type or permissions for this site, clear the **Same as organization-level setting** check boxes and set the values that you want to use for this site. For more info, see [Change the default sharing link for a site](change-default-sharing-link).

    ![Changing the default sharing link settings](sharepointonline/media/default-sharing-link-settings.png)
8. Select **Save**.

## Which sharing option should I select?

| Select this option: | If you want to: |
| --- | --- |
| Anyone | Allow site owners and others with full control permission to share the site with people who authenticate. Allow site users to decide when sharing files and folders to require authentication or allow unauthenticated people to access the item. Anyone links to files and folders can be freely forwarded. |
| New and existing guests | Allow site owners and others with full control permission to share the site with people outside the organization. These people need to sign in and are added to the directory. Allow site users to share files and folders with people who aren't in the organization's directory. |
| Existing guests | Allow sharing with only people already in your directory. These users exist in your directory because they previously accepted sharing invitations or because they were [manually added](/en-us/azure/active-directory/b2b/b2b-quickstart-add-guest-users-portal). (These users have **#EXT#** in their user principal name.) |
| Only people in your organization | Prevent all site users from sharing any site content externally. |

The available settings depend on your organization-level setting. If you enable external sharing for a site and later turn it off for your organization, external sharing becomes unavailable at the site level and any shared links stop working. If you turn it back on for the organization, the site sharing setting returns to what it was before and the shared links resume working.

Note

You might have site content shared with a Microsoft 365 group that has guest members, and the group settings prevent guest members from accessing group resources. In this case, even if you turn on external sharing for the site, guests of the group might not be able to access site content. To enable or disable Microsoft 365 Group guest member access, see [Manage guest access in Microsoft 365 Groups](/en-us/microsoft-365/admin/create-groups/manage-guest-access-in-groups).

## What are the default site sharing settings?

The following table shows the default sharing setting for each site type.

| Site type | Default sharing setting |
| --- | --- |
| Classic | **Only people in your organization** |
| OneDrive | **Anyone** |
| Group-connected sites (including Teams) | **New and existing guests** if the Microsoft 365 Groups setting **Let group owners add people outside the organization to groups** is **On**; otherwise **Existing guests only** |
| Communication | **Only people in your organization** |
| Modern sites with no group (#STS3 TeamSite) | **Only people in your organization** |

Note

The root communication site (tenant-name.sharepoint.com) has a default sharing setting of **Anyone**.
