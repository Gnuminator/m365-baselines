---
source: https://learn.microsoft.com/sharepoint/sites/custom-branding-in-suite-bar
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "o5AG8GBEP546gF3DsqXSjNHGcEA="
last_modified: Fri, 04 Dec 2026 19:28:16 GMT
learn_updated_at: 2024-03-12T17:06:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/sites/custom-branding-in-suite-bar
sha256: c011027b04f52c5dc6808eadfd888110782f2b70217c6b2d749d5410018b45b0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Custom branding in Suite Navigation Bar - SharePoint Server

**APPLIES TO:**![no-img-13](../sharepointserver/media/no.png)2013 ![no-img-16](../sharepointserver/media/no.png)2016 ![no-img-19](../sharepointserver/media/no.png)2019 ![yes-img-se](../sharepointserver/media/yes.png)Subscription Edition ![no-img-sop](../sharepointserver/media/no.png)SharePoint in Microsoft 365

This article describes the "Custom branding in Suite Navigation Bar" feature, which is one of the new features introduced in the SharePoint Server Subscription Edition Version 23H2 feature update.

Note

Custom branding in the Suite Navigation Bar was first introduced in SharePoint Server Subscription Edition Version 23H2, but it was initially available only for SharePoint farms in Early release. Starting with SharePoint Server Subscription Edition Version 24H1, it's available regardless of whether your SharePoint farm is in Early release or Standard release.

## Custom branding in the Suite Navigation Bar

The SharePoint Server modern UX provides a powerful yet intuitive user interface that scales from desktop to mobile devices. However, the architecture of the modern UX limited the opportunities for organizations to apply custom branding to the Suite Navigation Bar, which is the global navigation bar that provides access to the App Launcher, contextual settings menu, and user welcome control in SharePoint sites.

SharePoint Server Subscription Edition Version 23H2 introduces the ability for organizations to apply custom branding in the Suite Bar to better align with their branding standards. SharePoint farm administrators can specify and update the following attributes of the Suite Navigation Bar:

- **SuiteNavAllowOverwrite**: Determines whether the Suite Navigation Bar settings of the web application can be overridden at the site-collection level. The default value is **false**, meaning any attempt to customize the Suite Navigation Bar at the site collection-level will be ignored. When this attribute's value is set to **true**, the web application-level Suite Navigation Bar settings apply to all site collections, except those collections to which explicit customizations have been made.
- **SuiteNavBrandingText**: Specifies the branding text of the Suite Navigation Bar.
- **SuiteNavBrandingLogoUrl**: Specifies a URL location that points to your logo. Ensure that the logo is from within the web application. The logo can be in the BMP, JPG, JPE, JPEG, PNG, GIF, or SVG format.
- **SuiteNavBrandingLogoTitle**: Specifies the title of your logo.
- **SuiteNavBrandingLogoNavigationUrl**: Specifies the URL to which users will navigate when they select the branding text or the logo.
- **SuiteBarBackground**: Sets a color to use for the background of the Suite Navigation Bar. The Suite Navigation Bar appears at the top on every page of your web application. The color value should be in the form #AARRGGBB, #RRGGBB, or #RGB as hex values.
- **SuiteBarText**: Sets a color to use for the text and icons on the Suite Navigation Bar.
- **SuiteNavAccentColor**: Sets a color to use for the background color of buttons on the Suite Navigation Bar when you hover on them.

### Example 1

1. Enable a web application to allow custom branding by setting the **SuiteNavAllowCustom** web application-level property to **true**. This property must be set to **true** for any of the other properties to take effect.

    ```PowerShell
       $webapp = Get-SPWebApplication http://spwfe
       $webapp.SuiteNavAllowCustom = $true
       $webapp.Update()
    ```
2. Set all the options, as shown in the following command-syntax example:

    ```PowerShell
       $webapp.SuiteNavBrandingText = "Suite Bar Branding"
       $webapp.SuiteNavBrandingLogoUrl = "http://spwfe/Photos/IMG_5004-1-scaled.jpg"
       $webapp.SuiteNavBrandingLogoTitle = "Logo Branding"
       $webapp.SuiteNavBrandingLogoNavigationUrl = "https://www.microsoft.com/"
       $webapp.SuiteBarBackground = '#eed5b7'
       $webapp.SuiteNavAccentColor = '#7fffd4'
       $webapp.SuiteBarText = '#000000'
       $webapp.update()
    ```

### Example 2

1. Allow the custom branding by running the following command-syntax:

    ```PowerShell
       $webapp = Get-SPWebApplication http://spwfe
       $webapp.SuiteNavAllowCustom = $true
       $webapp.Update()
    ```
2. Set all the options by running the following command-syntax:

    ```PowerShell
       $webapp.SuiteNavBrandingText = "Contoso Bass Adventures"
       $webapp.SuiteNavBrandingLogoUrl = "http://spwfe/Photos/bass-illustration.svg"
       $webapp.SuiteNavBrandingLogoTitle = "Contoso Logo"
       $webapp.SuiteNavBrandingLogoNavigationUrl = "https://www.contoso.com/"
       $webapp.SuiteBarBackground = '#999966'
       $webapp.SuiteNavAccentColor = '#006600'
       $webapp.SuiteBarText = '#000000'
       $webapp.update()
    ```

    [![Screenshot that shows the site page after the custom branding feature has been applied.](../sharepointserver/media/apply-custom-branding.png)](../sharepointserver/media/apply-custom-branding.png#lightbox)
