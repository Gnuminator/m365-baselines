---
source: https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-sso
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "3bRkBASCYSLyULyL4QBltNE5X9k="
last_modified: Tue, 08 Dec 2026 09:46:09 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-sso
sha256: 6eabc20026a6cd3fe8a85085102ba59865d33dc8753c9bfd9f782036ff896d16
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra Connect: Seamless single sign-on - Microsoft Entra ID

## What is Microsoft Entra seamless single sign-on?

Microsoft Entra seamless single sign-on (Microsoft Entra seamless SSO) automatically signs users in when they are on their corporate devices connected to your corporate network. When enabled, users don't need to type in their passwords to sign in to Microsoft Entra ID, and usually, even type in their usernames. This feature provides your users easy access to your cloud-based applications without needing any additional on-premises components.

Seamless SSO can be combined with either the [Password Hash Synchronization](how-to-connect-password-hash-synchronization) or [Pass-through Authentication](how-to-connect-pta) sign-in methods. Seamless SSO is *not* applicable to Active Directory Federation Services (ADFS).

![Seamless single sign-on](media/how-to-connect-sso/sso1.png)

## SSO via primary refresh token vs. Seamless SSO

For Windows 10, Windows Server 2016, and later versions, it’s recommended to use SSO via primary refresh token (PRT). For Windows 7 and Windows 8.1, it’s recommended to use Seamless SSO. Seamless SSO needs the user's device to be domain-joined, but it isn't used on Windows 10 [Microsoft Entra joined devices](../../devices/concept-directory-join) or [Microsoft Entra hybrid joined devices](../../devices/concept-hybrid-join). SSO on Microsoft Entra joined, Microsoft Entra hybrid joined, and Microsoft Entra registered devices works based on the [Primary Refresh Token (PRT)](../../devices/concept-primary-refresh-token)

SSO via PRT works once devices are registered with Microsoft Entra ID for Microsoft Entra hybrid joined, Microsoft Entra joined or personal registered devices via Add Work or School Account. For more information on how SSO works with Windows 10 using PRT, see: [Primary Refresh Token (PRT) and Microsoft Entra ID](../../devices/concept-primary-refresh-token)

## Key benefits

- *Great user experience*
    - Users are automatically signed into both on-premises and cloud-based applications.
    - Users don't have to enter their passwords repeatedly.
- *Easy to deploy & administer*
    - No additional components needed on-premises to make this work.
    - Works with any method of cloud authentication - [Password Hash Synchronization](how-to-connect-password-hash-synchronization) or [Pass-through Authentication](how-to-connect-pta).
    - Can be rolled out to some or all your users using Group Policy.
    - Register non-Windows 10 devices with Microsoft Entra ID without the need for any AD FS infrastructure. This capability needs you to use version 2.1 or later of the [workplace-join client](https://www.microsoft.com/download/details.aspx?id=53554).

## Feature highlights

- Sign-in username can be either the on-premises default username (`userPrincipalName`) or another attribute configured in Microsoft Entra Connect (`Alternate ID`). Both use cases work because Seamless SSO uses the `securityIdentifier` claim in the Kerberos ticket to look up the corresponding user object in Microsoft Entra ID.
- Seamless SSO is an opportunistic feature. If it fails for any reason, the user sign-in experience goes back to its regular behavior - that is, the user needs to enter their password on the sign-in page.
- If an application (for example, `https://myapps.microsoft.com/contoso.com`) forwards a `domain_hint` (OpenID Connect) or `whr` (SAML) parameter - identifying your tenant, or `login_hint` parameter - identifying the user, in its Microsoft Entra sign-in request, users are automatically signed in without them entering usernames or passwords.
- Users also get a silent sign-on experience if an application (for example, `https://contoso.sharepoint.com`) sends sign-in requests to Microsoft Entra ID's endpoints set up as tenants - that is, `https://login.microsoftonline.com/contoso.com/<..>` or `https://login.microsoftonline.com/<tenant_ID>/<..>` - instead of Microsoft Entra ID's common endpoint - that is, `https://login.microsoftonline.com/common/<...>`.
- Sign out is supported. This allows users to choose another Microsoft Entra account to sign in with, instead of being automatically signed in using Seamless SSO automatically.
- Microsoft 365 Win32 clients (Outlook, Word, Excel, and others) with versions 16.0.8730.xxxx and above are supported using a non-interactive flow. For OneDrive, you have to activate the [OneDrive silent config feature](https://techcommunity.microsoft.com/t5/Microsoft-OneDrive-Blog/Previews-for-Silent-Sync-Account-Configuration-and-Bandwidth/ba-p/120894) for a silent sign-on experience.
- It can be enabled via Microsoft Entra Connect.
- It's a free feature, and you don't need any paid editions of Microsoft Entra ID to use it.
- It's supported on web browser-based clients and Office clients that support [modern authentication](/en-us/microsoft-365/enterprise/modern-auth-for-office-2013-and-2016) on platforms and browsers capable of Kerberos authentication:

| OS\Browser | Internet Explorer | Microsoft Edge\*\*\*\* | Google Chrome | Mozilla Firefox | Safari |
| --- | --- | --- | --- | --- | --- |
| Windows 10/11 | Yes\* | Yes | Yes | Yes\*\*\* | N/A |
| Windows 8.1 | Yes\* | Yes\*\*\*\* | Yes | Yes\*\*\* | N/A |
| Windows 8 | Yes\* | N/A | Yes | Yes\*\*\* | N/A |
| Windows Server 2012 R2 or above | Yes\*\* | Yes\*\*\*\* | Yes | Yes\*\*\* | N/A |
| Mac OS X | N/A | N/A | Yes\*\*\* | Yes\*\*\* | Yes\*\*\* |

Note

Microsoft Edge legacy is no longer supported

\*Requires Internet Explorer version 11 or later. ([Beginning August 17, 2021, Microsoft 365 apps and services won't support Internet Explorer 11](https://techcommunity.microsoft.com/t5/microsoft-365-blog/microsoft-365-apps-say-farewell-to-internet-explorer-11-and/ba-p/1591666).)

\*\*Requires Internet Explorer version 11 or later. Disable Enhanced Protected Mode.

\*\*\*Requires [additional configuration](how-to-connect-sso-quick-start#browser-considerations).

\*\*\*\*Microsoft Edge based on Chromium
