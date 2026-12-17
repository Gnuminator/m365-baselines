---
source: https://learn.microsoft.com/microsoft-365/identity/set-up-directory-synchronization
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "vnpTXlcTSZ2bpFLHrSQwVncDnu4="
last_modified: Tue, 15 Dec 2026 18:55:10 GMT
learn_updated_at: 2026-12-15T17:18:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/identity/set-up-directory-synchronization?view=o365-worldwide
sha256: 00d65b9cfcfbac89a03b08eaf9b33b6a1815b4894bac8d8b4324151b6ef5e0be
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up directory synchronization for Microsoft 365

*This article applies to both Microsoft 365 Enterprise and Office 365 Enterprise.*

Microsoft 365 uses a Microsoft Entra tenant to store and manage identities for authentication and permissions to access cloud-based resources.

If you have an on-premises Active Directory Domain Services (AD DS) domain or forest, you can synchronize your AD DS user accounts, groups, and contacts with the Microsoft Entra tenant of your Microsoft 365 subscription. This is hybrid identity for Microsoft 365. Here are its components.

![Components of directory synchronization for Microsoft 365.](media/set-up-directory-synchronization/hybrid-identity.png)

Microsoft Entra Connect runs on an on-premises server and synchronizes your AD DS with the Microsoft Entra tenant. Along with directory synchronization, you can also specify these authentication options:

- Password hash synchronization (PHS)

    Microsoft Entra ID performs the authentication itself.
- Pass-through authentication (PTA)

    Microsoft Entra ID has AD DS perform the authentication.
- Federated authentication

    Microsoft Entra ID refers the client computer requesting authentication to another identity provider.

See [Hybrid identities](prepare-for-directory-synchronization) for more information.

## 1. Review prerequisites for Microsoft Entra Connect

You get a free Microsoft Entra subscription with your Microsoft 365 subscription. When you set up directory synchronization, you'll install Microsoft Entra Connect on one of your on-premises servers.

For Microsoft 365 you'll need to:

- Verify your on-premises domain. The Microsoft Entra Connect wizard guides you through this.
- Obtain the user names and passwords for the admin accounts of your Microsoft 365 tenant and AD DS.

For your on-premises server on which you install Microsoft Entra Connect, you'll need:

| **Server OS** | **Other software** |
| --- | --- |
| Windows Server 2012 R2 and later | - PowerShell is installed by default, no action is required.  - Net 4.5.1 and later releases are offered through Windows Update. Make sure you've installed the latest updates to Windows Server in the Control Panel. |
| Windows Server 2008 R2 with Service Pack 1 (SP1)\*\* or Windows Server 2012 | - The latest version of PowerShell is available in Windows Management Framework 4.0. Search for it on [Microsoft Download Center](https://go.microsoft.com/fwlink/p/?LinkId=717996).  - .NET 4.5.1 and later releases are available on [Microsoft Download Center](https://go.microsoft.com/fwlink/p/?LinkId=717996). |
| Windows Server 2008 | - The latest supported version of PowerShell is available in Windows Management Framework 3.0, available on [Microsoft Download Center](https://go.microsoft.com/fwlink/p/?LinkId=717996).  - .NET 4.5.1 and later releases are available on [Microsoft Download Center](https://go.microsoft.com/fwlink/p/?LinkId=717996). |

See [Prerequisites for Microsoft Entra Connect](/en-us/azure/active-directory/hybrid/how-to-connect-install-prerequisites) for the details of hardware, software, account and permissions requirements, SSL certificate requirements, and object limits for Microsoft Entra Connect.

You can also review the Microsoft Entra Connect [version release history](/en-us/azure/active-directory/hybrid/reference-connect-version-history) to see what is included and fixed in each release.

## 2. Install Microsoft Entra Connect and configure directory synchronization

Before you begin, make sure you have:

- The user name and password of a Microsoft 365 account with the Hybrid Identity Administrator role enabled
- The user name and password of an AD DS domain administrator
- Which authentication method (PHS, PTA, federated)
- Whether you want to use [Microsoft Entra seamless single sign-on (SSO)](/en-us/azure/active-directory/hybrid/how-to-connect-sso)

Follow these steps:

1. Sign in to the [Microsoft 365 admin center](https://admin.microsoft.com) (https://admin.microsoft.com) and choose **Users** &gt; **Active Users** on the left navigation.
2. On the **Active users** page, choose **More** (three dots) &gt; **Directory synchronization**.
3. On the **Microsoft Entra preparation** page, select the **Go to the Download center to get the Microsoft Entra Connect tool** link to get started.
4. Follow the steps in [Microsoft Entra Connect and Microsoft Entra Connect Health installation roadmap](/en-us/azure/active-directory/hybrid/how-to-connect-install-roadmap).

## 3. Finish setting up domains

Follow the steps in [Create DNS records for Microsoft 365 when you manage your DNS records](/en-us/office365/admin/get-help-with-domains/create-dns-records-at-any-dns-hosting-provider) to finish setting up your domains.
