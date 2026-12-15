---
source: https://learn.microsoft.com/sharepoint/shareable-links-anyone-specific-people-organization
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "7tz1PBfXymsDj42Pry9Pki1zFjk="
last_modified: Wed, 09 Dec 2026 01:11:37 GMT
learn_updated_at: 2026-12-09T01:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/shareable-links-anyone-specific-people-organization
sha256: 5f7c16b5a5e0144124464477dc8e811dfa152e40a6d90614a30a636fb022c5a6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How shareable links work in OneDrive and SharePoint in Microsoft 365 - SharePoint in Microsoft 365

Sharing links determine who can open a file or folder when they receive its link and what they can do with the item. In OneDrive and SharePoint, each item has one **hero link**. A hero link allows users to share a single link for an item, then change the audience and permissions for that link without needing to create a new URL.

## Sharing with direct access and links

Users can share an item with specific people or security groups through **Add people**. This action grants direct access to the item. The item can appear in search results and is accessible through Copilot for selected users and security group members, subject to their permissions.

To share beyond a named set of recipients, users can change who the hero link works for under **File link settings**. A item has one hero link. Two people copying the hero link from the same item get the same link. Links shared by email or copied from the browser address bar work the same way for access, although the URLs might look different.

## Hero link audience scope

The audience *scope* determines who can use the hero link. Available scopes depend on the organization's sharing policies.

### Only people added to the file have access

At this scope, the link works for people who already have access, such as through a direct permission, a group, or the parent folder or site. It grants no additional access.

This scope is the usual starting point. The default can differ based on site settings and the parent folder.

### Anyone with the link

Anyone who receives the link can use it without signing in, including people outside the organization. Anyone can forward the link, and anonymous use can't be audited to a named user.

[![Screenshot of a diagram showing how an Anyone with the link sharing link can be passed from user to user.](sharepointonline/media/dmc-sharepointsharinglinks-anyone.png)](sharepointonline/media/dmc-sharepointsharinglinks-anyone.png#lightbox)

Selecting this scope doesn't make the content globally searchable or accessible through Copilot, or grant access to everyone. A person must receive and redeem the link by selecting it before the shared content becomes searchable for them.

### People in your organization with the link

The link works for people who sign in as members of your Microsoft 365 directory. They can forward it to other members, but it doesn't work for guests or people outside the organization.

[![Screenshot of a diagram showing how a People in your organization with the link sharing link can be passed from user to user inside the company.](sharepointonline/media/dmc-sharepointsharinglinks-peopleinyourorganization.png)](sharepointonline/media/dmc-sharepointsharinglinks-peopleinyourorganization.png#lightbox)

Selecting this scope doesn't grant organization-wide access or make the item available in search or Copilot for everyone in the organization. Access through the link is established when a recipient redeems it. Microsoft 365 experiences such as SharePoint, OneDrive, Outlook, or Microsoft Teams might redeem the link automatically for recipients.

## Link permissions and changes to access

While scope determines who can use the link, *permission* determines what they can do with the shared item. For a link with organization or anyone scope, users can choose **Can edit**, **Can view**, **Can't download**, or **Can review** (for supported file types). The same permission options are available for direct access.

**Can view** is the default when a user first allows access to an item through the hero link. Administrators can't configure a different default permission for the hero link. At **Only people added to the file have access**, no link permission is in effect because the link grants no access of its own.

Changing the scope or permission doesn't create a new URL. The change applies to links already sent, so narrowing the scope limits who can use those links.

A user's effective access is the highest permission granted by any source: direct access, a group, the parent folder or site, the hero link, or another sharing link. For example, a user with **Can edit** direct access can still edit the item when the hero link grants **Can view**. Reducing access requires changing each source that grants a higher permission.

## Default scope and folder settings

In SharePoint PowerShell, set the default audience scope for the hero link, referred to as the *main link*, with `DefaultMainLinkScope` on a site. For syntax and supported values, see [Set-SPOSite](/en-us/powershell/module/sharepoint-online/set-sposite).

A file inherits its folder's hero link settings until the file's own hero link is explicitly set or changed. After that, the file's hero link settings are independent.

Folder sharing also grants permissions to all files and subfolders inside the folder that the sharer has access to. Owners can block those automatic permission updates for an item. This setting is separate from setting that item's hero link audience.

## Additional sharing links

Users can create extra links for specific needs, such as setting an expiration date or a password. They can name these links to identify the task or audience. The sharing dialog lists them under **Other links**, along with links inherited from a parent folder.

Extra links can work for people in the organization, anyone with the link, or **Specific people**, which limits the link to named recipients inside or outside the organization. Available options depend on the organization's sharing policies.

Each extra link has its own audience and permission settings. Users can choose **Can edit**, **Can view**, **Can't download**, or **Can review**, where supported for the item and link type. Changing the hero link doesn't change or remove extra links.

Note

Links created before the hero link sharing experience continue to work and appear under **Other links**.

### Expiration of People in your organization links

These expiration policies apply only to additional sharing links listed under **Other links**. They don't apply to the hero link.

Administrators can configure expiration policies for *People in your organization* sharing links in SharePoint and OneDrive. When administrators enable an expiration policy, new links get an expiration date and stop working after that date.

Enabling an expiration policy doesn't automatically modify existing *People in your organization* links. However, when someone accesses an existing link after the policy takes effect, SharePoint or OneDrive evaluates the link against the configured expiration limit using its original creation date. If the link exceeds the allowed age, SharePoint or OneDrive treats it as expired, and users can no longer use it to access the content.

Expiration affects only the sharing link. It doesn't delete the file or folder, and users who have access through other permissions can continue to access the content.

### Specific-recipient sharing links

For the **Specific people** sharing link, the user sharing an item enters the names or email addresses of the intended recipients. Recipients must authenticate as a specified person in the link. Forwarding it doesn't grant access to someone else, and the link can be removed to stop sharing through that link.

Teams and Outlook might show **People in this chat** or **People in this email**. These are specific-people links scoped to the recipients in that chat or email, not to everyone in the organization.

For users and security group members added to a specific-recipient link, the item can appear in search results and be accessible through Copilot, subject to their permissions. For files in a Microsoft Teams shared channel site, you can send these links only to people in the channel.
