---
source: https://learn.microsoft.com/entra/architecture/auth-password-based-sso
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "SHg3ipkhMiXYMkDH93RB4PeHpcQ="
last_modified: Sat, 05 Dec 2026 09:49:45 GMT
learn_updated_at: 2026-02-26T06:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/architecture/auth-password-based-sso
sha256: 25651e5674141de3771a8f0624b2a678e13201929933880a00d6c5d8950a6a99
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Password-based authentication with Microsoft Entra ID - Microsoft Entra

Password-based Single Sign-On (SSO) uses the existing authentication process for the application. When you enable password-based SSO, Microsoft Entra ID collects, encrypts, and securely stores user credentials in the directory. Microsoft Entra ID supplies the username and password to the application when the user attempts to sign in.

Choose password-based SSO when an application authenticates with a username and password instead of access tokens and headers. Password-based SSO supports any cloud-based application that has an HTML-based sign in page.

## Use when

You need to protect with pre-authentication and provide SSO through password vaulting to web apps.

![architectural diagram](media/authentication-patterns/password-based-sso-auth.png)

## Components of system

- **User:** Accesses formed-based application from either My Apps or by directly visiting the site.
- **Web browser:** The component that the user interacts with to access the external URL of the application. The user accesses the form-based application via the MyApps extension.
- **MyApps extension:** Identifies the configured password-based SSO application and supplies the credentials to the sign in form. The MyApps extension is installed on the web browser.
- **Microsoft Entra ID:** Authenticates the user.

## Implement password-based SSO with Microsoft Entra ID

- [What is password-based SSO](../identity/enterprise-apps/what-is-single-sign-on)
- [Configure password-based SSO for cloud applications](../identity/enterprise-apps/configure-password-single-sign-on-non-gallery-applications)
- [Configure password-based SSO for on-premises applications with Application Proxy](../identity/app-proxy/application-proxy-configure-single-sign-on-password-vaulting)
