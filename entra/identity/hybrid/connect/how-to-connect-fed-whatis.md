---
source: https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-fed-whatis
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "gFXU3bOBjW9FM9OeNExbbJ7gmDw="
last_modified: Tue, 08 Dec 2026 19:52:45 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-fed-whatis
sha256: 2f4a280a72a190817dcb4cd8eb839f556e2f1db98b5685dae3bd011657e5cbe8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra Connect and federation - Microsoft Entra ID

Microsoft Entra Connect lets you configure federation with on-premises Active Directory Federation Services (AD FS) and Microsoft Entra ID. With federation sign-in, you can enable users to sign in to Microsoft Entra ID-based services with their on-premises passwords--and, while on the corporate network, without having to enter their passwords again. By using the federation option with AD FS, you can deploy a new installation of AD FS, or you can specify an existing installation in a Windows Server 2012 R2 farm.

This topic is the home for information on federation-related functionalities for Microsoft Entra Connect. It lists links to all related topics. For links to Microsoft Entra Connect, see [Integrating your on-premises identities with Microsoft Entra ID](../whatis-hybrid-identity).

## Microsoft Entra Connect: federation topics

| Topic | What it covers and when to read it |
| --- | --- |
| **Microsoft Entra Connect user sign-in options** |  |
| [Understand user sign-in options](plan-connect-user-signin) | Learn about various user sign-in options and how they affect the Azure sign-in user experience. |
| **Install AD FS by using Microsoft Entra Connect** |  |
| [Prerequisites](how-to-connect-install-custom#ad-fs-configuration-prerequisites) | See the prerequisites for a successful AD FS installation via Microsoft Entra Connect. |
| [Configure an AD FS farm](how-to-connect-install-custom#configuring-federation-with-ad-fs) | Install a new AD FS farm by using Microsoft Entra Connect. |
| [Federate with Microsoft Entra ID using alternate login ID](how-to-connect-fed-management#alternateid) | Configure federation using alternate login ID |
| **Modify the AD FS configuration** |  |
| [Repair the trust](how-to-connect-fed-management#repairthetrust) | Repair the current trust between on-premises AD FS and Microsoft 365/Azure. |
| [Add a new AD FS server](how-to-connect-fed-management#addadfsserver) | Expand an AD FS farm with an additional AD FS server after initial installation. |
| [Add a new AD FS WAP server](how-to-connect-fed-management#addwapserver) | Expand an AD FS farm with an additional Web Application Proxy (WAP) server after initial installation. |
| [Add a new federated domain](how-to-connect-fed-management#addfeddomain) | Add another domain to be federated with Microsoft Entra ID. |
| [Update the TLS/SSL certificate](how-to-connect-fed-ssl-update) | Update the TLS/SSL certificate for an AD FS farm. |
| [Renew federation certificates for Microsoft 365 and Microsoft Entra ID](how-to-connect-fed-o365-certs) | Renew your O365 certificate with Microsoft Entra ID. |
| **Other federation configuration** |  |
| [Federate multiple instances of Microsoft Entra ID with single instance of AD FS](how-to-connect-fed-single-adfs-multitenant-federation) | Federate multiple Microsoft Entra ID with single AD FS farm |
| [Add a custom company logo/illustration](how-to-connect-fed-management#customlogo) | Modify the sign-in experience by specifying the custom logo that is shown on the AD FS sign-in page. |
| [Add a sign-in description](how-to-connect-fed-management#addsignindescription) | Change the sign-in description on the AD FS sign-in page. |
| [Modify AD FS claim rules](how-to-connect-fed-management#modclaims) | Modify or add claim rules in AD FS that correspond to Microsoft Entra Connect Sync configuration. |
