---
source: https://learn.microsoft.com/defender-cloud-apps/working-with-app-page
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "G8lR4lboo72AkycYwWJ8ClgQwJ8="
last_modified: Mon, 14 Dec 2026 13:38:12 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-cloud-apps/working-with-app-page
sha256: 43887538b57db28368f66cc7e9ea784caee136467285559ac451b0d47123a976
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Working with the app page - Microsoft Defender for Cloud Apps

Cloud applications have become pivotal entities inside organizations, increasing productivity and enabling remote work. As adoption of these applications rises, Security and Compliance admins must deal with the risks that usage of cloud applications might expose the organization to.

Shadow IT, whether across pure web apps, or daily added OAuth apps, is a significant concern and requires a dedicated experience to handle such types of entities in the organization.

An admin should be able to get all risk and usage-related information about applications in use to make the best decision for the organization.

The app experience in Microsoft Defender for Cloud Apps provides the necessary high-level overview of an app's usage in the organization, combined with the risk that the app potentially exposes the organization to. Allowing a single experience to review all apps' shadow usage and risk enable the admin to make rapid, in-context decisions about the app's usage in the organization.

The experience covers both Discovered apps as part of the pure Shadow IT discovery capabilities of Defender for Cloud Apps and any discovered OAuth apps as part of its OAuth app discovery for Microsoft 365 apps.

## Discovered cloud apps

Here you can review an app's high-level usage stats, understand top entities using the app in your organization, identify usage trends and review the potential risk the poses for your organization.

![Overview tab on Apps page.](media/apps-overview-tab.png)

Continue investigating the app's risk by getting familiar with more than 90 risk indicators that affect the [app's risk](risk-score) in the **Info** tab.

![Info tab on Apps page.](media/apps-info-tab.png)

Take a deep dive into the app's usage trends to identify usage spikes, top entities across various dimensions like data uploads, transactions, total traffic and so on.

Continue investigating by viewing the top 100 users, source IPs, and devices (when [Defender for Endpoint integration](mde-integration) is enabled) to be able to continue the investigation in an additional entity context.

![Cloud Apps Usage tab on Apps page.](media/apps-usage-tab.png)

![Investigate users in Cloud Apps Usage tab on Apps page.](media/apps-usage-tab-users.png)

![Investigate devices in Cloud Apps Usage tab on Apps page.](media/apps-usage-tab-devices.png)

After analyzing the risk versus the usage of the application, an admin can decide which app controls should be applied to this application using the app actions. Admins can control cloud applications by:

- Tagging the app with built-in tags to enforce further access control on the network layer (endpoints or integrated 3rd party network appliances). For more information, see [Govern discovered apps](governance-discovery).
- On-boarding the app to Microsoft Entra ID to manage logins and govern users when applicable. For more information, see [Add an application to your tenant](/en-us/azure/active-directory/manage-apps/add-application-portal).
- Using Conditional Access app controls to monitor and control user sessions, prevent risky actions, and avert potential data exfiltration. For more information, see [Protect apps with Microsoft Defender for Cloud Apps Conditional Access app control](proxy-intro-aad).
- Connecting the app via the app connectors in Defender for Cloud Apps when applicable. For more information, see [Connect apps](enable-instant-visibility-protection-and-governance-actions-for-your-apps).

## Discovered OAuth apps

Discover and review an OAuth app's privilege levels, amount and types of permissions granted, consented users across the organization, and trends of the app's consents and audited activities across organizational assets.

![OAuth app details on Apps page.](media/apps-oauth-app-details.png)

Drill down to get more metadata about the OAuth app, pivot to investigate app activities and app consents, and decide whether this app should continue to have access to organizational assets or should be banned by using the app actions.

![OAuth app info and usage on Apps page.](media/apps-oauth-app-info-usage.png)

## Client app context (preview)

Note

This is a preview capability and does not guarantee full mapping across Cloud and Client apps. If a known client app was not mapped to discovered cloud apps, [contact support](support-and-ts). Client app context is available only for discovered cloud apps. To view the full list of discovered client apps in the organization, visit [Threat vulnerability management in Microsoft Defender for Endpoint](/en-us/microsoft-365/security/defender-endpoint/next-gen-threat-and-vuln-mgt).

For customers using Microsoft Defender for Endpoint's Threat vulnerability management solution, a client app context will be available as part of the experience to better understand the full usage context of the app in the organization. For example, if the WhatsApp web app was discovered and WhatsApp clients are being installed across the organization, the information about the WhatsApp client installation and version weaknesses will appear in the cloud app's overview tab.
