---
source: https://learn.microsoft.com/office365/customlearning/custom_update
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "R2estOEhsLJzdOZg03Bn1Yo5bQE="
last_modified: Sat, 05 Dec 2026 08:34:01 GMT
learn_updated_at: 2023-10-04T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/office365/customlearning/custom_update
sha256: 1800f860cdfcd1040029a551184a946a0a00797b3831759e43b035ae0af58489
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Update Microsoft 365 learning pathways

If you have an existing Learning Pathways site, you can update it for multilingual support. To update learning pathways to the multilingual 4.0 version, you upload the web part package, customlearning.sppkg, to the SharePoint tenant App Catalog. When you update learning pathways:

- Any previously created custom playlists and assets are maintained
- Settings to hide or show content are maintained
- The learning pathways SharePoint template is left unchanged
- The learning pathways site pages aren't translated. This work must be done manually

## Read the learning pathways multilingual overview

To learn about how multilingual support works for learning pathways, read the [Learning pathways multilingual overview](custom_overview).

## Prerequisites to update

Before updating learning pathways, the following prerequisite must be met:

- The person updating learning pathways must be a site collection owner of the tenant App Catalog. If the person provisioning learning pathways isn't a site collection owner of the App Catalog, [complete these instructions](addappadmin) and continue.

## Set language settings

Before updating learning pathways, set the site language settings. To enable multilingual support for the learning pathways site, you can set the **Enable pages and news to be translated into multiple languages** to **On**, and then add the languages you want to support for the site.

1. From the Learning Pathways site, select **Settings** from the top right, and then select **Site information**.
2. At the bottom of the site information pane, select **View all site settings**.
3. Under **Site Administration**, select **Language settings**.
4. Under **Enable pages and news to be translated into multiple languages**, set the toggle switch.

- For a multiligual site, slide the toggle to **On**, and then proceed to the Add Languages section.
- For an English-only site, slide the toggle to **Off**.

### Add languages

Learning pathways supports nine languages, you should add only the languages you need. In the examples used in this documentation, Italian will be added.

- Under **Add or remove site languages**, start typing a language name in **Select or type a language**, or choose a language from the dropdown. You can repeat this step to add multiple languages. You can add or remove languages from your site at any time by going back to this page.

### Assign translators

When defining Language settings for learning pathways, you can assign translators. Translators should have a foreign language profile set up. For more information about foreign language profiles, see [Create multilingual communication sites, pages, and news](https://support.office.com/article/2bb7d610-5453-41c6-a0e8-6f40b3ed750c).

- For a supported language, click **Select or type a translator** and then select a translator.

## Update the learning pathways web part package

In this step, you upload the learning pathways 4.0 web part to the SharePoint App Catalog, and then navigate to the learning pathways Administration page to start the update process.

### Upload the web part package

- For the most up-to-date information about updating the web part, see the [Learning pathways README](https://github.com/pnp/custom-learning-office-365#updating-the-solution).

### Next Steps

- Explore the [default content](custom_exploresite) provided in the site and web part.
- For more information about translating site pages, see [Translate site pages](custom_translate_page_ml).
