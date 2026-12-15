---
source: https://learn.microsoft.com/entra/identity/app-proxy/application-proxy-integrate-with-tableau
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "OCvNzl3F4lSpR4N5yo32yjsBJPs="
last_modified: Sat, 05 Dec 2026 09:52:43 GMT
learn_updated_at: 2026-03-25T17:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/app-proxy/application-proxy-integrate-with-tableau
sha256: 4f97bdf9bf88fd02d468b35ea85ca4cdf1341041a6bb9c5936c49959b33f55f6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra application proxy and Tableau - Microsoft Entra ID

## Overview

Microsoft and Tableau worked together so you can use application proxy to provide remote access for your Tableau deployment.

## Prerequisites

- Configure [Tableau](https://help.tableau.com/current/server/en-us/proxy.htm#azure).
- Install a [private network connector](application-proxy-add-on-premises-application).

## Enabling application proxy for Tableau

Application proxy supports the OAuth 2.0 Grant Flow, which is required for Tableau to work properly. This means that there are no longer any special steps required to enable this application, other than configuring it by following the publishing steps.

## Publish your applications in Microsoft Entra

To publish Tableau, you need to publish an application in the Microsoft Entra admin center.

- Steps 1 through 8 are detailed in the application proxy tutorial. For more information, see [Publish applications using Microsoft Entra application proxy](application-proxy-add-on-premises-application).
- Information about how to find Tableau values for the application proxy fields, see the Tableau documentation.

**To publish your app**:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least an [Application Administrator](../role-based-access-control/permissions-reference#application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps**.
3. Select **New application** at the top of the page.
4. Select **On-premises application**.
5. Fill out the required fields with information about the new app.
    - **Internal URL**: This application should have an internal URL that is the Tableau URL itself. For example, `https://adventure-works.tableau.com`.
    - **Pre-authentication method**: Microsoft Entra ID (recommended but not required).
6. Select **Add** at the top of the page. Your application is added, and the quick start menu opens.
7. In the quick start menu, select **Assign a user for testing**, and add at least one user to the application. Make sure this test account has access to the on-premises application.
8. Select **Assign** to save the test user assignment.
9. (Optional) On the app management page, select **Single sign-on**. Choose **Integrated Windows Authentication** from the drop-down menu, and fill out the required fields based on your Tableau configuration. Select **Save**.

## Testing

Your application is now ready to test. Access the external URL you used to publish Tableau, and sign in as a user assigned to both applications.
