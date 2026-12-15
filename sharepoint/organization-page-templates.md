---
source: https://learn.microsoft.com/sharepoint/organization-page-templates
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "e25twhTfJ2vq84lzB48sXrkvQrY="
last_modified: Fri, 04 Dec 2026 19:20:03 GMT
learn_updated_at: 2026-12-03T07:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/organization-page-templates
sha256: 0daac825f47e9020c8e740ff96a1d7175a5b622484d80e9407436992b789fcee
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create and manage organization page templates in SharePoint - SharePoint in Microsoft 365

Organization page templates provide reusable, approved starting points for page creation across sites in your organization.

Brand center site editors create, manage, and publish organization page templates in the SharePoint site associated with your brand center. Published templates appear in the **From your organization** section of the SharePoint Templates gallery for authors who have access.

[![Screenshot of published organization page templates in the From your organization section of the SharePoint Templates gallery.](sharepointonline/media/organization-page-templates/organization-template-gallery.png)](sharepointonline/media/organization-page-templates/organization-template-gallery.png#lightbox)

Note

Organization page templates are currently rolling out and might not yet be available for your organization.

## Create and publish an organization page template

Note

To create organization page templates, your administrator must first [enable the SharePoint brand center](brand-center-overview#setting-up-the-brand-center).

1. Open the SharePoint site associated with your brand center, and create or edit the page that you want to use as a template.
2. Add the layout, web parts, and reusable content that authors need.
3. Open the menu next to **Save and exit**, and select **Save as template**.
4. In the **Save this page as a template** dialog, select **Organization page template**, and then select **Save**. Choose **Site page template** instead if the template is intended only for the brand center site.

    [![Screenshot of the Save as template menu option and the Organization page template option in the Save this page as a template dialog.](sharepointonline/media/organization-page-templates/organization-template-save.png)](sharepointonline/media/organization-page-templates/organization-template-save.png#lightbox)
5. Open the saved organization page template and review its content. **Publish** it when it's ready for use so authors with access can discover and use it in the Templates gallery.

If your organization requires approval before publishing templates, configure page approval in the **Site Pages** library of the SharePoint site associated with your brand center. Approval is configured for the library, not for individual templates, and uses SharePoint's existing page approval process. Learn more in [Approval flow for modern pages](https://support.microsoft.com/sharepoint/sites-pages/approval-flow-for-modern-pages).

## Manage organization page templates

In the brand center app, open the SharePoint branding experience, and then go to the **Organization page templates** section:

- Select **New template** to start creating a template in the associated brand center site.
- Select **See all templates** to open the template collection in the associated brand center site.

[![Screenshot of the Organization page templates section in the brand center app, showing New template and See all templates.](sharepointonline/media/organization-page-templates/organization-template-management.png)](sharepointonline/media/organization-page-templates/organization-template-management.png#lightbox)

Organization page templates are stored in the **Organization Templates** folder in the brand center site's **Site Pages** library.

**Edit:** To edit an organization page template, open it from the **Organization Templates** folder and select **Edit**. Save your changes, and publish the updated template when it's ready. Updating a template doesn't change pages that authors previously created from it.

**Delete:** To delete an organization page template, select it from the **Organization Templates** folder, right-click the template, and select **Delete**.

## Use organization page templates across geographies

Organization page templates support [Microsoft 365 Multi-Geo](/en-us/microsoft-365/enterprise/microsoft-365-multi-geo). Create and manage templates in the brand center in your tenant's primary geography. Authors with access can use published templates to create pages on sites in other geographies.

### Web part compatibility and known limitations

Some web parts might not display as expected in the preview or on pages created from a template in another geography. For custom web parts, make sure the required components are available in both the brand center site and the sites where authors use the templates.

Before making a template broadly available, test its preview and create a page from it in the intended geographies. Review the resulting page's content and links, and update any site-specific configuration before publishing.

## Related information

- [SharePoint brand center](brand-center-overview)
- [Page templates in SharePoint](https://support.microsoft.com/en-us/sharepoint/sites-pages/page-templates-in-sharepoint#choose-a-template)
