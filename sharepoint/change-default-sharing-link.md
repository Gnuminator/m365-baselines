---
source: https://learn.microsoft.com/sharepoint/change-default-sharing-link
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "a6hNvUfyZ+NDpNvwc5pLdBiNSPU="
last_modified: Fri, 04 Dec 2026 04:36:33 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/change-default-sharing-link
sha256: 83f0f5856acb45063df7bdb962e67fbf848e20b00f52449c8123c71b00079670
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Change the default sharing link for a site - SharePoint in Microsoft 365

In Microsoft SharePoint, users can share files and folders by sending a link. They should select a link type based on the people to whom they want to give permission. The following link types are available:

- Anyone with the link (previously called "anonymous access" or "shareable")
- People in your organization with the link
- People with existing access
- Specific people

    ![Screenshot of Link settings.](sharepointonline/media/link-settings.png)

As a [SharePoint Administrator](sharepoint-admin-role), you might want to enable users to send "Anyone" links, but you might not want this type of link to be the default when users select to share files and folders. Set the default type of link to something more restrictive, while still allowing users to select other types of links as needed. Change this setting at the organization level and at the site (previously called "site collection") level.

Note

The default sharing link setting applies only to libraries that use the new experience. This setting doesn't affect Outlook Web App, Outlook 2016, or Office clients prior to Office 2016.

For info about changing this setting at the organization level, see [External sharing settings](turn-external-sharing-on-or-off) .

## How do I change the default link type for a site?

1. Go to [**Active sites** in the SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185220), and sign in with an account that has [admin permissions](/en-us/sharepoint/sharepoint-admin-role) for your organization.

    Note

    If you have Office 365 operated by 21Vianet (China), [sign in to the Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=850627), then browse to the SharePoint admin center and open the Active sites page.
2. In the left column, select a site.
3. Select **Sharing** on the command bar.
4. Under **Default sharing link type**, clear the **Same as organization-level setting** checkbox.

    ![Screenshot of site-level default sharing link settings](sharepointonline/media/link-settings.png)
5. Choose the default sharing link setting that you want to use for this site, and then select **Save**.

    Note

    To change the default link type for a Teams private or shared channel site, you must use the [Set-SPOSite](/en-us/powershell/module/sharepoint-online/set-sposite) PowerShell cmdlet.

## How do I change the default sharing link permission for a site?

1. Following the steps 1-3 in the preceding section, under **Default link permission**, clear the **Same as organization-level setting** checkbox.
2. Choose the default sharing link permission that you want to use for this site, and then select **Save**.

## Can I use a sensitivity label to configure the default sharing link settings?

If you use [sensitivity labels](/en-us/microsoft-365/compliance/sensitivity-labels) to classify and protect your SharePoint sites, you can also configure the default sharing link type and sharing link permissions for a site and individual documents by using a sensitivity label.

For more information about this scenario, see [Use sensitivity labels to configure the default sharing link type for sites and documents in SharePoint and OneDrive](/en-us/microsoft-365/compliance/sensitivity-labels-default-sharing-link).
