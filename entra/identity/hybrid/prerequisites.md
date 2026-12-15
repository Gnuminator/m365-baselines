---
source: https://learn.microsoft.com/entra/identity/hybrid/prerequisites
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "kiTEzwido624dUq21wJpomhg8FY="
last_modified: Sat, 05 Dec 2026 09:54:24 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/prerequisites
sha256: 07e4fccd5c19a3a5d1b01db3b96dfce439dc39adef00f105c8aabd53bab8fa82
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Prerequisites for integrating with Active Directory - Microsoft Entra ID

The following document provides the prerequisites for integrating with Active Directory.

## Cloud sync

### Hardware and software

| Requirement | Description and more requirements |
| --- | --- |
| Windows Server 2022, Windows Server 2019, or Windows Server 2016 | • 4-GB RAM or more• .NET 4.7.1 runtime or greater • domain-joined • PowerShell execution policy set to **Undefined** or **RemoteSigned** • TLS 1.2 enabled |
| Active Directory | • On-premises AD that has a forest functional level 2003 or higher |
| Microsoft Entra tenant | • A tenant in Azure that's used to synchronize from on-premises |

For more information on the cloud sync prerequisites, see [Cloud sync prerequisites](cloud-sync/how-to-prerequisites).

### Accounts

| Requirement | Description and more requirements |
| --- | --- |
| Domain/Enterprise administrator | Required to install the agent on the server and create the gMSA service account. |
| Hybrid Identity Administrator | Required to configure cloud sync. This account can't be a guest account. |
| gMSA service account | Required to run the agent. |

For more information on the cloud sync accounts, and how to set up a custom gMSA account, see [Cloud sync prerequisites](cloud-sync/how-to-prerequisites).

## Microsoft Entra Connect

### Hardware and software

| Requirement | Description and more requirements |
| --- | --- |
| Windows Server 2022, Windows Server 2019, and Windows Server 2016 | • 4-GB RAM or more• .NET 4.6.2 runtime or greater • domain-joined • PowerShell execution policy set to **RemoteSigned** • TLS 1.2 enabled • if federation is being used, the AD FS severs must be Windows Server 2012 R2 or higher and TLS/SSL certificates must be configured. |
| Active Directory | • On-premises AD that has a forest functional level 2003 or higher • a writeable domain controller |
| Microsoft Entra tenant | • A tenant in Azure used to synchronize from on-premises |
| SQL Server | Microsoft Entra Connect requires a SQL Server database to store identity data. By default, a SQL Server 2019 Express LocalDB (a light version of SQL Server Express) is installed. For more information on using a SQL server, see [Microsoft Entra Connect SQL server requirements](connect/how-to-connect-install-prerequisites#sql-server-used-by-azure-ad-connect) |

For more information on the cloud sync prerequisites, see [Microsoft Entra Connect prerequisites](connect/how-to-connect-install-prerequisites).

### Accounts

| Requirement | Description and more requirements |
| --- | --- |
| Enterprise administrator | Required to install Microsoft Entra Connect. |
| Hybrid Identity Administrator | Required to configure cloud sync. This account can't be a guest account. This account must be a school or organization account and can't be a Microsoft account. |
| Custom settings | If you use the custom settings installation path, you have more options. You can specify the following information: • [AD DS Connector account](connect/reference-connect-accounts-permissions) • [ADSync Service account](connect/reference-connect-accounts-permissions) • [Microsoft Entra Connector account](connect/reference-connect-accounts-permissions). For more information, see [Custom installation settings](connect/reference-connect-accounts-permissions#custom-settings). |

For more information on the Microsoft Entra Connect accounts, see [Microsoft Entra Connect: Accounts and permissions](connect/reference-connect-accounts-permissions).
