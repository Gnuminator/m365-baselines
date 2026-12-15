---
source: https://learn.microsoft.com/entra/identity/app-proxy/application-proxy-integrate-with-teams
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "/Y2HgsXJiO2WhA4gG6pHa4yxB7U="
last_modified: Sat, 05 Dec 2026 09:01:18 GMT
learn_updated_at: 2026-03-25T17:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/app-proxy/application-proxy-integrate-with-teams
sha256: fdd794e20a989cf3730744e4af1ab765a1d2edd5a067476ca16adb9a9cdb2e27
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Access Microsoft Entra application proxy apps in Teams - Microsoft Entra ID

## Overview

Microsoft Entra application proxy gives you single sign-on to on-premises applications no matter where you are. Microsoft Teams streamlines your collaborative efforts in one place. Integrating the two together means that your users can be productive with their teammates in any situation.

Your users can add cloud apps to their Teams channels [using tabs](https://support.microsoft.com/office/use-a-tab-in-a-channel-or-chat-in-microsoft-teams-83d0514f-2134-4db5-80f2-e9b43e111d57), but what about the SharePoint sites or planning tool that are hosted on-premises? Application proxy is the solution. They can add apps published through application proxy to their channels using the same external URLs they always use to access their apps remotely. And because application proxy authenticates through Microsoft Entra ID, your users get a single sign-on experience.

## Install the private network connector and publish your app

If you haven't already, [configure application proxy for your tenant and install the connector](application-proxy-add-on-premises-application). Then, publish your on-premises application for remote access. Make note of the external URL because you use it to add the app to Teams.

If you already have your apps published but don't remember their external URLs, look them up in the [Microsoft Entra admin center](https://entra.microsoft.com). Sign in, then browse to **Entra ID** &gt; **Enterprise apps** &gt; select your app &gt; **Application proxy**.

## Add your app to Teams

Let users know they add it as a tab directly in their Teams channels. The app is available for everyone in the team to use.

1. Navigate to the Teams channel where you want to add this app and select **+** to add a tab.
2. Select **Website** from the tab options.
3. Give the tab a name and set the URL to the application proxy external URL.

Once one member of a team adds the tab, it shows up for everyone in the channel. Any users who have access to the app get single sign-on access with the credentials they use for Microsoft Teams. Any users who don't have access to the app can see the tab in Teams, but are blocked until you give them permissions to the on-premises app and the Microsoft Entra admin center published version of the app.
