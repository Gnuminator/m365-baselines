---
source: https://learn.microsoft.com/office365/customlearning/custom_setupoptions
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "bdLeOTPonGfCuQhIUGZSGUNxl3E="
last_modified: Sat, 05 Dec 2026 08:34:00 GMT
learn_updated_at: 2025-06-26T20:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/office365/customlearning/custom_setupoptions
sha256: d531100cb1b190c9dd5be39393e0ac9ff4555941ffd856deb55421aca63ad8d4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Setup option for learning pathways

With the release of multilingual features for SharePoint Online communications sites, learning pathways now offers support for multiple languages in the latest version, v4.

## Install scenarios

### Scenario 1: We don't need multilingual support

Good news, v4 works just fine for you even if you don't enable the multilingual pages feature in your site collection. By upgrading, you get a couple of updates that might be useful to you like an image selector UI for choosing the image for a custom playlist and the addition of a UI for changing the default image to a custom sub category. In addition, some other small fixes are made to the viewer web part. Check out the upgrade instructions outlined in the [Updating the Solution](https://github.com/pnp/custom-learning-office-365/blob/main/README.md#Updating-the-solution).

### Scenario 2: We need multilingual support, and the default language of the site collection is our default language

Good news, v4 will support you enabling the multilingual pages feature in your site collection! For the best experience, follow these steps for upgrading the solution:

1. Navigate to your Microsoft 365 learning pathways main site collection, this is the one with the CustomLearningAdmin.aspx page in the site pages library.
2. Enable multilingual publishing feature in your existing Microsoft 365 learning pathways site. For more information, see the following instructions: [Create multilingual communication sites, pages, and news](https://support.office.com/en-us/article/create-multilingual-communication-sites-pages-and-news-2bb7d610-5453-41c6-a0e8-6f40b3ed750c). You only need to enable the languages you want to support. Be careful so as **NOT** to enable languages that the solution isn't supporting. If you do, your users will end up with a partial experience where the menus and Microsoft provided content is displayed in the default language and your custom content is shown in the unsupported language, assuming the user has that language selected as their default. A full list of languages supported by learning pathways can be found at [Overview of multilingual support for learning pathways](custom_overview_ml).
3. Follow the instructions for [Updating the Solution](https://github.com/pnp/custom-learning-office-365/blob/main/README.md#Updating-the-solution), which will install version 4.x.x of Microsoft 365 learning pathways solution.
4. Navigate to the CustomLearningAdmin.aspx page in the site pages library of your Microsoft 365 learning pathways site collection, which initiates the upgrade process. Version 4.x includes a new upgrade experience that logs every upgrade step that is being processed. The upgrade process can be run again at any time by adding `?forceUpdate=v3` to the end of the admin page url. The `v3` value indicates what version of learning pathways you're upgrading from. For example: `https://contoso.sharepoint.com/sites/M365LP/SitePages/CustomLearningAdmin.aspx?forceUpdate=v3`.

### Scenario 3: We need multilingual support and the default language of the site collection is NOT our default language

Good news and bad news. The good news is that v4 will support your scenario; the bad news is that you can't change the default language of a site collection AFTER it is created. If you have no custom content, your path forward is fairly simple:

#### Creating a new Microsoft 365 learning pathways site - No custom content

1. Create a new site collection, making sure to choose the default language for your site collection based on the default language for your learning content (referred to as /NewLP).
2. Enable multilingual publishing feature in your /NewLP site. For more information, see the following instructions: [Create multilingual communication sites, pages, and news](https://support.office.com/en-us/article/create-multilingual-communication-sites-pages-and-news-2bb7d610-5453-41c6-a0e8-6f40b3ed750c). You only need to enable the languages you want to support. Be careful so as **NOT** to enable languages that the solution isn't supporting. If you do, your users will end up with a partial experience where the menus and Microsoft provided content is displayed in the default language and your custom content is shown in the unsupported language, assuming the user has that language selected as their default. A full list of languages supported by learning pathways can be found at [Overview of multilingual support for learning pathways](custom_overview_ml).
3. Install the new ***customlearning.sppkg*** file following the upgrade instructions outlined in [Updating the Solution](https://github.com/pnp/custom-learning-office-365/blob/main/README.md#Updating-the-solution).
4. Run the `M365lpConfiguration.ps1` PowerShell script making sure to pass in the /NewLP site as the site collection.
    Note

    You need site collection admin access to the App Catalog site and the /NewLP site to run this script successfully.
5. Assuming the PowerShell script completed successfully, you should be able to navigate to the ***/NewLP/site pages/CustomLearningAdmin.aspx*** page, which initiates the upgrade process. Version 4 includes a new upgrade experience, which logs every upgrade step that is being processed. The upgrade process can be run again at any time by adding `?forceUpdate=v3` to the end of the admin page url. The `v3` value indicates what version of learning pathways you're upgrading from. For example: `https://contoso.sharepoint.com/sites/M365LP/SitePages/CustomLearningAdmin.aspx?forceUpdate=v3`.

Note

If you no longer need the old learning pathways site, once the new site's admin page ***CustomLearningAdmin.aspx*** is working correctly, it can be deleted.

#### Creating a new Microsoft 365 learning pathways site - Custom playlists and assets

After you reestablish your learning pathways site by following the steps above, you need to work to move the contents of your CustomPlaylists list and your CustomAssets list. You can also, optionally, move the actual custom pages that make up your custom assets if they live in the existing learning pathways site, and your intent is to delete them.

The difficulty of this task is that for all the items in the CustomPlaylists list, the ID of the list item in the CustomAssets list is buried in the `JSONData` field of each playlist list item. Therefore, simply moving the contents of the CustomPlaylists list from one site to the other won't be sufficient. Further, the CustomAssets list contains the absolute URL to the custom asset's page in the `JSONData` field of the list item. If the assets aren't moved and the site isn't renamed (thus changing the absolute URL to the asset's page) then this can remain. However, if either of those things happen, you'll need to manually correct the entries.

Given the complexity of this type of migration, we suggest you consider enlisting one of our learning pathways partners to assist you in making this transition.
