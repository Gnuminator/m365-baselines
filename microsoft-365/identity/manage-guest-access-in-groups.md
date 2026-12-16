---
source: https://learn.microsoft.com/microsoft-365/identity/manage-guest-access-in-groups
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "mpoJzeGh0PAx4Ftw/VbiplyRPng="
last_modified: Tue, 15 Dec 2026 18:51:56 GMT
learn_updated_at: 2026-12-15T17:18:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/identity/manage-guest-access-in-groups?view=o365-worldwide
sha256: c6e706c4adee331684f7fc737ac1a4a67521ef815450501f0818b0d50f2ec91e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage guest access in Microsoft 365 groups

By default, guest access for Microsoft 365 groups is turned on for your organization. Administrators can control whether to allow guest access to groups for the whole organization or for individual groups.

When it's turned on, group members can invite guests to a Microsoft 365 group through Outlook on the web. The group owner receives the invitations for approval.

Once approved, the guest is added to the directory and the group.

Note

Viva Engage Enterprise networks that are in Native Mode or within the [EU Geo](/en-us/viva/engage/manage-security-and-compliance/manage-data-compliance) don't support network guests. Microsoft 365 Connected Viva Engage groups don't currently support guest access, but you can create nonconnected, external groups in your Viva Engage network. See [Create and manage external groups in Viva Engage](/en-us/viva/engage/work-with-external-users/create-and-manage-external-groups) for instructions.

Guest access in groups is often used as part of a broader scenario that includes SharePoint or Teams. These services have their own guest sharing settings. For complete instructions for setting up guest sharing across groups, SharePoint, and Teams, see:

- [Collaborate with guests in a site](/en-us/previous-versions/microsoft-365/solutions/collaborate-in-site)
- [Collaborate with guests in a team](/en-us/previous-versions/microsoft-365/solutions/collaborate-as-team)

## Manage groups guest access

To enable or disable guest access in groups, use the [Groups](https://go.microsoft.com/fwlink/p/?linkid=2052855) settings.

1. In the [Microsoft 365 admin center](https://admin.microsoft.com), go to **Show all** &gt; **Settings** &gt; **Org settings**. On the [Services](https://go.microsoft.com/fwlink/p/?linkid=2053743) tab, select **Microsoft 365 Groups**.
2. On **Microsoft 365 Groups**, choose whether you want to let people outside your organization access group resources or let group owners add people outside your organization to groups.

## Add guests to a Microsoft 365 group in the admin center

If the guest already exists in your directory, you can add them to your groups from the [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=2052855). You must [manage groups with dynamic membership in Microsoft Entra ID](/en-us/azure/active-directory/enterprise-users/groups-create-rule).

1. In the admin center, go to **Teams & groups** &gt; [Active teams & groups](https://go.microsoft.com/fwlink/p/?linkid=2052855).
2. Select the group you want to add the guest to and select **Membership** &gt; **Members**.
3. Select **Add members** and choose the name of the guest you want to add.
4. Select **Save**.

To add a guest to the directory directly, you can [Add Microsoft Entra B2B collaboration users in the Azure portal](/en-us/azure/active-directory/b2b/add-users-administrator).

To edit any of a guest's information, you can [Add or update a user's profile information using Microsoft Entra ID](/en-us/azure/active-directory/fundamentals/active-directory-users-profile-azure-portal).

## Remove a guest

When you're done collaborating with a guest, remove them so they no longer have access to your organization.

1. In the [Microsoft 365 admin center](https://admin.microsoft.com), expand **Users** and select [Guest users](https://go.microsoft.com/fwlink/p/?linkid=2074830).
2. On the **Guest users** page, choose the user you want to remove and then choose **Delete a user**.

To remove users in the Microsoft Entra admin center, see [remove a guest and resources](/en-us/azure/active-directory/b2b/b2b-quickstart-add-guest-users-portal#clean-up-resources).
