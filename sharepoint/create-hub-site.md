---
source: https://learn.microsoft.com/sharepoint/create-hub-site
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Xdyqkf29hZlnQ7nWbRMrhWjehMM="
last_modified: Fri, 04 Dec 2026 07:27:16 GMT
learn_updated_at: 2026-07-06T06:56:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/create-hub-site
sha256: add8fd2ae9119ff028fbc9e56371dde16560ac8ca259bcb788ef88203425ae4c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create a hub site in SharePoint - SharePoint in Microsoft 365

If you have the permissions of a [SharePoint Administrator](sharepoint-admin-role) or higher in Microsoft 365, you can transform any existing site into a hub site.

Note

We recommend selecting a communication site, or a team site that uses the new template. If you use a classic team site, the hub navigation appears only on modern pages, and hub site settings will only appear on modern pages. Sites that are already associated with another hub can't be converted to a hub site. You can create up to 2,000 hub sites for an organization. This applies to hub-to-hub associations as well. Any site labeled as a hub site counts against this limit. There's no limit on the number of sites that can be associated with a hub site. When users associate their sites with a hub, it doesn't impact the permissions of either the hub site or the associated sites. It's important to make sure all users you allow to associate sites to the hub have permission to the hub.

## Create a hub site in the new SharePoint admin center

1. Go to [**Active sites** in the SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185220), and sign in with an account that has [admin permissions](sharepoint-admin-role) for your organization.

Note

If you have Office 365 operated by 21Vianet (China), [sign in to the Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=850627), then browse to the SharePoint admin center and open the Active sites page.

1. Select the site, select **Hub** on the command bar, and then select **Register as hub site**.

    ![Registering a site as a hub site](sharepointonline/media/register-hub-site.png)

    Tip

    Using the Hub site menu, you can also associate a site with the hub site, change a site's association to a different hub site, or disassociate a site from a hub site.
2. Enter a display name for the hub site, and specify the individual users or security groups you want to allow to associate sites with the hub.

    ![The Register as hub site panel](sharepointonline/media/register-hub-site-panel.png)

    Important

    If you leave the **People who can associate sites with this hub** box empty, any user can associate their site with the hub. If you later want to change the hub site display name or the list of people who can associate sites with the hub, you need to use PowerShell or go to hub site settings on the hub site.
3. Select **Save**.
