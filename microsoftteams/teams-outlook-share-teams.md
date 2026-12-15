---
source: https://learn.microsoft.com/microsoftteams/teams-outlook-share-teams
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "CuAgqnW2oMTJqGJTY1WPS3VmMfM="
last_modified: Wed, 09 Dec 2026 17:23:24 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/teams-outlook-share-teams
sha256: 45c3a43ac45906539870404f968b67ba2e103aa381905a46bd6c58e3fbad2024
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Share to Teams - Microsoft Teams

Share to Teams from Outlook (Share to Teams) enables users to share emails, including attachments, from Outlook to any chat or channel in Teams.

## Outlook add-in for Share to Teams

The Share to Teams feature requires an add-in for Outlook. This add-in is installed automatically whenever a user logs on to either the Teams Web app or the Teams desktop client.

Note

Be sure to review [Add-ins for Outlook in Exchange Online](/en-us/exchange/clients-and-mobile-in-exchange-online/add-ins-for-outlook/add-ins-for-outlook) and [Client Access Rules in Exchange Online](/en-us/exchange/clients-and-mobile-in-exchange-online/client-access-rules/client-access-rules) to make sure your add-ins for Outlook function correctly. Also, disabling connected experiences can prevent add-ins for Outlook from working properly. See [Connected experiences in Office](https://support.microsoft.com/topic/connected-experiences-in-office-8d2c04f7-6428-4e6e-ac58-5828d4da5b7c) for more information. Shared mailboxes are not supported by the add-in.

Share to Teams uses the same transport mechanism as when a user emails a channel. For sharing to chats, emails (including email attachments) are copied to the sender's OneDrive. For sharing to channels, emails and attachments are copied to the **Email messages** folder in SharePoint.

The Outlook add-in for Share to Teams uses requirement set 1.7, as detailed in [Outlook add-ins documentation](/en-us/exchange/clients-and-mobile-in-exchange-online/add-ins-for-outlook/add-ins-for-outlook) and [Outlook add-in API requirement set 1.7](/en-us/javascript/api/requirement-sets/outlook/requirement-set-1.7/outlook-requirement-set-1.7), which include details on Outlook add-ins, environment requirements for Outlook add-ins, and the specific Outlook clients that are supported with requirement set 1.7.

Note

Share to Teams isn't available for Government Community Cloud (GCC) High and Department of Defense (DOD) environments.

## Enabling or disabling Share to Teams

The Outlook add-in for Share to Teams can be selectively disabled or enabled on a per-user basis using the following PowerShell cmdlets.

Note

Disabling the add-in is only possible after the add-in has been installed. If you would like to enforce disabling for all users in your tenant, run a script periodically.

To disable the add-in for Outlook used by Share to Teams, run the [cmdlet found here](/en-us/powershell/module/exchange/disable-app).

To enable the add-in for Outlook used by Share to Teams, run the [cmdlet found here](/en-us/powershell/module/exchange/enable-app).

## Browsers and Single Sign-on

Share to Teams, in both Outlook on the web and Outlook desktop clients, relies on a browser WebView. See [Browsers used by Office Add-ins](/en-us/office/dev/add-ins/concepts/browsers-used-by-office-web-add-ins) for details on which clients use which specific browsers.

Important

Share to Teams requires both third-party cookies and local storage access to be enabled for users' browsers.

Share to Teams uses Single Sign-on (SSO), which means users don't need to provide their credentials when using the add-in via Share to Teams. SSO for Outlook on the web supports https://outlook.office365.com/owa/extSSO.aspx and https://outlook.office.com/owa/extSSO.aspx reply URLs by default. For vanity domains, administrators need to add the appropriate Microsoft Entra ID reply URL.
