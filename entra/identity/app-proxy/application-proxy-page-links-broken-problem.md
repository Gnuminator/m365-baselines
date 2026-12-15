---
source: https://learn.microsoft.com/entra/identity/app-proxy/application-proxy-page-links-broken-problem
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "bi4QK2gJWYscw60aRjxG92wO+vE="
last_modified: Sat, 05 Dec 2026 09:52:43 GMT
learn_updated_at: 2026-03-25T05:05:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/app-proxy/application-proxy-page-links-broken-problem
sha256: 3a940cb9a1a1ad6f51ac61f3ec1fde38d28ecde4ab0b11722dac595ae7026ddb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Broken links in an application - Microsoft Entra ID

## Overview

This article describes why broken links might occur in your Microsoft Entra application proxy application and resolution options.

After you publish an application proxy app, by default, the only links that work in the app are links to destinations that are located in the published root URL.

If a link in the app doesn't work, the likely cause is that the link goes to a destination that is outside the published root URL.

*What causes broken links in my app?* When an app user selects a link in an application, application proxy tries to resolve the URL as either an internal URL within the same application or as an externally available URL. If the link points to an internal URL that isn't in the same application, the link doesn't fit in either of these buckets. The result is a "not found" error.

## Resolve broken links

You have three options to resolve this issue. The choices are listed in increasing complexity.

1. Make sure that the internal URL is a root that contains all the relevant links for the application. The root lets all links resolve as content published within the same application.

    If you change the internal URL but don’t want to change the landing page for users, change the home page URL to the previously published internal URL. Go to **Microsoft Entra ID** &gt; **App Registrations** and select the **Branding** for the application. In the branding section, set **Home Page URL** to the original published landing page URL.

    Important

    To make this change, a user must have permissions to modify application objects in Microsoft Entra ID. The user must be assigned the [Application Administrator](../role-based-access-control/delegate-app-roles#assign-built-in-application-administrator-roles) role.
2. If your applications use fully qualified domain names (FQDNs), use [custom domains](how-to-configure-custom-domain) to publish your applications. When you use the custom domains feature, you can use the same URL both internally and externally.

    This option ensures that the links in your application are externally accessible through application proxy because the application links to internal URLs are also recognized externally. All links still need to belong to a published application. However, with this option, the links don't need to belong to the same application and can belong to multiple applications.
3. If neither of these options are feasible, there are multiple options to set up inline link translation. These options include using the Intune Managed Browser, the My Apps extension, or the link translation setting on your application.

    For more information about each of these options and how to enable them, see [Redirect hardcoded links for apps published with Microsoft Entra application proxy](application-proxy-configure-hard-coded-link-translation).
