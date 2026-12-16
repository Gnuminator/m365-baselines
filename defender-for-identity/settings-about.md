---
source: https://learn.microsoft.com/defender-for-identity/settings-about
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "X1/Z/Uvbj2JygcVVPePhYsIRl0g="
last_modified: Sat, 05 Dec 2026 09:22:47 GMT
learn_updated_at: 2026-11-18T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-for-identity/settings-about
sha256: dca3228bdedc36de78706e9eeeffb6c7f1f1bbd573758c5268a597dd342848dd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# View Defender for Identity workspace details on the About page in Microsoft Defender XDR - Microsoft Defender for Identity

This article explains how to use the About page to collect important details about your Defender for Identity workspace in Microsoft Defender. Before you begin, make sure you meet the [Defender for Identity prerequisites](prerequisites).

## Information shown on the Defender for Identity About page

To access the About page, in [Microsoft Defender XDR](https://security.microsoft.com), go to **Settings** and then **Identities**. Under **General**, select **About**.

![About page.](media/settings-about-page.png)

The About page provides the following details:

- Sensor version: The latest software version available for sensor updates.
- Geolocation: The geographic location of the workspace where your data is stored.
- Workspace ID: The identifier of your workspace.
- Workspace name: The name of your workspace.
- Total licenses: The total number of Microsoft Defender for Identity licenses assigned to the tenant.
- Active identities during the past 28 days: The total number of on-premises identities that had activity detected by Microsoft Defender.

This information can help you troubleshoot issues and open support tickets. You can also find your workspace name here. You need the workspace name to configure your [proxy or firewall](configure-proxy#enable-access-to-defender-for-identity-service-urls-in-the-proxy-server).
