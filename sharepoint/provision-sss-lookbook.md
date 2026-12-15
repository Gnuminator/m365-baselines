---
source: https://learn.microsoft.com/sharepoint/provision-sss-lookbook
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "X3Di1SsynZjpoaEgdPIdCIKLOzk="
last_modified: Fri, 04 Dec 2026 19:27:51 GMT
learn_updated_at: 2026-07-06T06:56:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/provision-sss-lookbook
sha256: 0357406eed2bb1c139b2d7f128b29c1a9ad511e1e4fdd1381ae2175a2b26d04a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Provision the SharePoint Success Site from SharePoint Look Book - SharePoint in Microsoft 365

Important

Look book is currently unavailable. See [Applying PnP Templates to SharePoint Sites](/en-us/sharepoint/dev/solution-guidance/applying-pnp-templates).

You can provision the SharePoint Success Site after you confirm that you *and* your tenant meet the following [prerequisites](provision-sss#meet-the-requirements):

- You're using Global Administrator credentials.
- Your tenant has the App Catalog installed.
- You're an administrator of the App Catalog.
- Your tenant is provisioned with Microsoft 365 learning pathways version 4.0 or later.

Important

Microsoft recommends that you use roles with the fewest permissions. Using lower permissioned accounts helps improve security for your organization. Global Administrator is a highly privileged role that should be limited to emergency scenarios when you can't use an existing role.

## Start provisioning from the SharePoint Look Book

If your tenant is already provisioned with Microsoft 365 learning pathways version 4.0 *or later*, you can provision the SharePoint Success Site from the [SharePoint Look Book](https://adoption.microsoft.com/sharepoint-look-book).

If you aren't sure what version of Microsoft 365 learning pathways is installed on your tenant, review the [prerequisites](provision-sss#meet-the-requirements). Then provision the SharePoint Success Site.

1. Navigate to the [custom PnP site templates](/en-us/sharepoint/dev/solution-guidance/applying-pnp-templates#available-templates) and select the template you need.
2. To provision the template, see [Provisioning a template](/en-us/sharepoint/dev/solution-guidance/applying-pnp-templates#provisioning-a-template).
3. Then, go to your tenant's learning pathways site.
4. Select **Home** &gt; **Learning pathways administration**.

    ![Image of the Microsoft 365 learning pathways admin page. The &quot;Learning pathways administration&quot; menu item is highlighted.](sharepointonline/media/sss-sss-admin.png)
5. Select the **More actions** (...) button, and then select **Add to Content Pack**.
6. Select **SharePoint Success Site**.

    ![Image of the content pack in the Microsoft 365 learning pathways admin page. The &quot;SharePoint Success Site&quot; selection is highlighted.](sharepointonline/media/sss-content-pack.png)
7. Go back to the Microsoft 365 learning pathways administration page.
8. Select **Complete**, as the following image shows:

    ![Image of the Microsoft 365 learning pathways solution Complete button.](sharepointonline/media/sss-m365lp-confirm2.png)

    Important

    Make sure to select **Complete** to finish the provisioning process.
9. To confirm that the SharePoint Success Site is successfully provisioned, go to the site, and then select **Get Started** &gt; **Plan your site**. You should see the web part on the page, as the following image shows:

    ![Image of the SharePoint Success Site landing page, named Plan your site.](sharepointonline/media/sss-content-landing.png)

In the next section, you'll add site owners to the Microsoft 365 learning pathways administration page and the SharePoint Success Site. This setting grants privileges to [customize the site and content](customize-sss).

## Add site owners

Assign a few site owners to grant administrative privileges to customize the site and training content. To hide, show, or enable playlists, users need site-owner permissions or site-member permissions to the Microsoft 365 learning pathways site. To edit the look, navigation, and site content, users need site-owner permissions or site-member permissions to the SharePoint Success Site.

To add owners or members to both sites:

1. On the site, select **Settings** &gt; **Site permissions**.
2. Select **Advanced Permission Settings**.
3. Select **Site owners** or **Site members**.
4. Select **New** &gt; **Add users to this group**. Then add the people who should be site owners or site members.
5. In the sharing message, include a link to **Explore the site**. Then select **Share**.

## Site provisioning help

- For provisioning help, see [troubleshooting](/en-us/office365/customlearning/feedback).
- See Microsoft 365 learning pathways [FAQs](/en-us/office365/customlearning/faq).
- Share your [feedback](https://github.com/pnp/custom-learning-office-365/issues) with us.

## Frequently asked questions

**Can I provision from the Microsoft 365 learning pathways admin page?**

Answer: Yes. Follow the guidance in [Provision the SharePoint Success Site to your tenant from the learning pathways administrative page](provision-sss#provision-the-sharepoint-success-site-1).

**Who has permission to provision the SharePoint Success Site?**

Answer: The Global Administrator (formerly called the tenant admin).

**Who has permission to customize the site template?**

Answer: A user who has [SharePoint site owner](/en-us/sharepoint/site-permissions#site-owners) and [above](/en-us/sharepoint/site-permissions).

**Who can create custom playlists and hide or show content in Microsoft 365 learning pathways?**

Answer: A user who has [SharePoint site owner](/en-us/sharepoint/site-permissions#site-owners) and [above](/en-us/sharepoint/site-permissions) permissions for Microsoft 365 learning pathways.

**Who has permissions to use the SharePoint Success Site as a user?**

Answer: Users who have Microsoft 365 user permissions, SharePoint Site visitor permissions, or higher permissions.
