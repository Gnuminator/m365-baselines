---
source: https://learn.microsoft.com/sharepoint/configure-sharepoint-store-settings
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "V1HCy0Lqi3Djb7nIogtynbGBUfg="
last_modified: Fri, 04 Dec 2026 19:27:06 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/configure-sharepoint-store-settings
sha256: 71a785d6470f8839791afc2b8acb133750bfd3e1dcce983bd925a997c577e8b9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure settings for the SharePoint Store - SharePoint in Microsoft 365

The [SharePoint Store](https://appsource.microsoft.com/marketplace/apps?product=sharepoint) is a public marketplace that offers apps for Microsoft 365, as well as Dynamics 365 and Power Platform. Site users can access the SharePoint Store directly from a SharePoint site to browse for and add third-party apps. If a SharePoint environment has been configured to prevent users from getting apps from the SharePoint Store, users can still browse for and request apps. These requests are added to the App Requests list in the SharePoint admin center.

## Specify whether users can get apps from the SharePoint Store

By default, SharePoint is configured to allow users to get or request apps from the SharePoint Store. The option to change this setting will not be enabled if you have not yet created an Apps site. For information about how to create an Apps site, see [Use the Apps site to make custom business apps available for your SharePoint environment](use-app-catalog).

Even if you choose not to allow users to add apps from the SharePoint Store, they will still be able to browse the SharePoint Store and request apps.

1. Go to the [More features page of the SharePoint admin center](https://admin.microsoft.com/sharepoint?page=classicfeatures&amp;modern=true), and sign in with an account that has [admin permissions](sharepoint-admin-role) for your organization.

    Note

    If you have Office 365 operated by 21Vianet (China), [sign in to the Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=850627), then browse to the SharePoint admin center and open the More features page.
2. Under **Apps**, select **Open**, and then select **More features**.
3. Select **Configure store settings**.
4. Next to **App Purchases**, do one of the following:

    - If you want users to be able to add apps, select **Yes**.
    - If you do not want users to be able to get third-party apps, select **No**.

## Specify whether to allow apps for Office to start in documents

Documents stored on sites may contain apps for Office from several sources. You can specify whether or not you want to allow these apps to work when documents are opened in the browser.

1. Go to the [More features page of the SharePoint admin center](https://admin.microsoft.com/sharepoint?page=classicfeatures&amp;modern=true), and sign in with an account that has [admin permissions](sharepoint-admin-role) for your organization.

    Note

    If you have Office 365 operated by 21Vianet (China), [sign in to the Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=850627), then browse to the SharePoint admin center and open the More features page.
2. Under **Apps**, select **Open**, and then select **More features**.
3. Select **Configure store settings**.
4. Next to **Apps for Office from the Store**, do one of the following:

    - If you want to allow apps for Office to start when documents are opened in the browser, select **Yes**.
    - If you do not want to allow apps for Office to start when documents are opened in the browser, select **No**.
