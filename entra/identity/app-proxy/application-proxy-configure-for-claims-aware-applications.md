---
source: https://learn.microsoft.com/entra/identity/app-proxy/application-proxy-configure-for-claims-aware-applications
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "byFvND8SvhaM7QVPk9iw8QWpPWg="
last_modified: Sat, 05 Dec 2026 09:52:41 GMT
learn_updated_at: 2026-03-26T05:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/app-proxy/application-proxy-configure-for-claims-aware-applications
sha256: f70d4687327f224ef00704e54711af9883908681ae2bca2a14c3ce731791ee36
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Claims-aware apps - Microsoft Entra application proxy - Microsoft Entra ID

## Overview

[Claims-aware apps](/en-us/previous-versions/windows/desktop/legacy/bb736227%28v=vs.85%29) perform a redirection to the Security Token Service (STS). The STS requests credentials from the user in exchange for a token and then redirects the user to the application. There are a few ways to enable application proxy to work with these redirects. Use this article to configure your deployment for claims-aware apps.

## Prerequisites

The STS that the claims-aware app redirects to must be available outside of your on-premises network. Expose it through a proxy or by allowing outside connections.

## Publish your application

1. Publish your application according to the instructions in [Publish applications with application proxy](application-proxy-add-on-premises-application).
2. Navigate to the application page in the portal and select **Single sign-on**.
3. If you chose **Microsoft Entra ID** as your **Preauthentication Method**, select **Microsoft Entra single sign-on disabled** as your **Internal Authentication Method**. If you chose **Passthrough** as your **Preauthentication Method**, you don't need to change anything.

## Configure Active Directory Federation Services

You can configure Active Directory Federation Services for claims-aware apps in one of two ways. The first is by using custom domains. The second is with WS-Federation.

### Option 1: Custom domains

If all the internal URLs for your applications are fully qualified domain names (FQDNs), then you can configure [custom domains](how-to-configure-custom-domain) for your applications. Use the custom domains to create external URLs that are the same as the internal URLs. When your external URLs match your internal URLs, then the STS redirections work whether your users are on-premises or remote.

### Option 2: WS-Federation

1. Open Active Directory Federation Services management.
2. Go to **Relying Party Trusts**, right-click on the app you're publishing with application proxy, and choose **Properties**.

    ![Relying Party Trusts right-click on app name.](media/application-proxy-configure-for-claims-aware-applications/appproxyrelyingpartytrust.png)
3. On the **Endpoints** tab, under **Endpoint type**, select **WS-Federation**.
4. Under **Trusted URL**, enter the URL you entered in the application proxy under **External URL** and select **OK**.

    ![Add an Endpoint - set Trusted URL value.](media/application-proxy-configure-for-claims-aware-applications/appproxyendpointtrustedurl.png)
