---
source: https://learn.microsoft.com/entra/identity/authentication/how-to-authentication-sms-supported-apps
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ZD9MUjYTIe0ja6V/jIce7wgEUaE="
last_modified: Sat, 05 Dec 2026 09:52:57 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-authentication-sms-supported-apps
sha256: 00ffe17fb9bb6e89a89bcc18c91ea55af65e5c5d35dee2468713d0fb29975fe8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# App support for SMS-based authentication in Microsoft Entra ID - Microsoft Entra ID

SMS-based authentication is available to Microsoft apps integrated with the Microsoft identity platform (Microsoft Entra ID). This article lists the web and mobile apps that support SMS-based authentication.

## Move to modern, phishing-resistant authentication

Important

Microsoft recommends phishing-resistant authentication methods for improved security. Consider migrating users to one of the following methods:

- [Passkeys (FIDO2)](concept-authentication-passkeys-fido2)
- [Windows Hello for Business](/en-us/windows/security/identity-protection/hello-for-business/hello-overview)
- [Certificate-based authentication](concept-certificate-based-authentication)

SMS-based authentication is available to Microsoft apps integrated with the Microsoft identity platform (Microsoft Entra ID). The table lists some of the web and mobile apps that support SMS-based authentication. If you would like to add or validate any app, [contact us](https://feedback.azure.com/d365community/forum/22920db1-ad25-ec11-b6e6-000d3a4f0789).

| App | Web/browser app | Native mobile app |
| --- | --- | --- |
| Office 365- Microsoft Online Services\* | ● |  |
| Microsoft One Note | ● |  |
| Microsoft Teams | ● | ● |
| Company portal | ● | ● |
| My Apps portal | ● | Not available |
| Microsoft Forms | ● | Not available |
| Microsoft Edge | ● |  |
| Microsoft Power BI | ● |  |
| Microsoft Stream | ● |  |
| Microsoft Power Apps | ● |  |
| Microsoft Azure | ● | ● |
| Azure Virtual Desktop | ● |  |

\**SMS sign-in isn't available for office applications, such as Word, Excel, etc., when accessed directly on the web, but is available when accessed through the [Office 365 web app](https://www.office.com)*

The above mentioned Microsoft apps support SMS sign-in is because they use the Microsoft Identity login (`https://login.microsoftonline.com/`), which allows users to enter phone number and SMS code.

## Unsupported Microsoft apps

Microsoft 365 desktop (Windows or Mac) apps and Microsoft 365 web apps (except MS One Note) that are accessed directly on the web don't support SMS sign-in. These apps use the Microsoft Office login (`https://office.live.com/start/*`) that requires a password to sign in. For the same reason, Microsoft Office mobile apps (except Microsoft Teams, Company portal, and Microsoft Azure) don't support SMS sign-in.

| Unsupported Microsoft apps | Examples |
| --- | --- |
| Native desktop Microsoft apps | Microsoft Teams, Microsoft 365 apps, Word, Excel, and so on. |
| Native mobile Microsoft apps (except Microsoft Teams, Company portal, and Microsoft Azure) | Outlook, Edge, Power BI, Stream, SharePoint, Power Apps, Word, and so on. |
| Microsoft 365 web apps (accessed directly on web) | [Outlook](https://outlook.live.com/owa/), [Word](https://office.live.com/start/Word.aspx), [Excel](https://office.live.com/start/Excel.aspx), [PowerPoint](https://office.live.com/start/PowerPoint.aspx) |

## Support for Non-Microsoft apps

To make Non-Microsoft apps compatible with the SMS sign-in feature:

- Integrate Non-Microsoft web apps with Microsoft Entra ID and use Microsoft Entra authentication. Use Security Assertion Markup Language [SAML](../enterprise-apps/add-application-portal-setup-sso) or OpenID Connect [OIDC](../enterprise-apps/add-application-portal-setup-oidc-sso) to integrate with Microsoft Entra SSO.
- Integrate Non-Microsoft on-premises apps with Microsoft Entra ID using [Microsoft Entra application proxy](../app-proxy/application-proxy-add-on-premises-application)
- Integrate Non-Microsoft client apps with [Microsoft identity platform](../../identity-platform/v2-overview) for authentication
    - [Sample app iOS](../../identity-platform/tutorial-v2-ios)
    - [Sample app Android](../../identity-platform/tutorial-v2-android)
