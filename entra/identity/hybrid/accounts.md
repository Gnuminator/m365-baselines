---
source: https://learn.microsoft.com/entra/identity/hybrid/accounts
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "gZ5KRtwqJWMrRsOKoS2cnz+Nby8="
last_modified: Sat, 05 Dec 2026 09:53:54 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/accounts
sha256: 8276b5eca6173664887f34ce96c8d8575a554f34150b5a672c68715cc20a527f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Accounts for integrating with Active Directory - Microsoft Entra ID

The following article describes the accounts that are required for each of the two synchronization tools. Use these sections as a reference when configuring and setting up your environment.

## Accounts for installing and running cloud sync

| Requirement | Description and more requirements |
| --- | --- |
| Domain/Enterprise administrator | Required to install the agent on the server and create the gMSA service account. |
| Hybrid Identity Administrator | Required to configure cloud sync. This account cannot be a guest account. |
| gMSA service account | Required to run the agent. |

For more information, on cloud sync accounts, and how to set up a custom gMSA account, see [Cloud sync prerequisites](cloud-sync/how-to-prerequisites).

## Accounts for installing and running Microsoft Entra Connect

Microsoft Entra Connect uses three accounts to *synchronize information* from on-premises Windows Server Active Directory (Windows Server AD) to Microsoft Entra ID:

| Requirement | Description and additional requirements |
| --- | --- |
| AD DS Connector account | Used to read and write information to Windows Server AD by using Active Directory Domain Services (AD DS). |
| ADSync service account | Used to run the sync service and access the SQL Server database. |
| Microsoft Entra Connector account | Used to write information to Microsoft Entra ID. |
| Local Administrator account | The administrator who is installing Microsoft Entra Connect and who has local Administrator permissions on the computer. |
| AD DS Enterprise Administrator account | Optionally used to create the required AD DS Connector account. |
| Hybrid Identity Administrator | Used to create the Microsoft Entra Connector account and to configure Microsoft Entra ID. You can view Hybrid Identity Administrator accounts in the [Microsoft Entra admin center](https://entra.microsoft.com). See [List Microsoft Entra role assignments](../role-based-access-control/view-assignments). |
| SQL SA account (optional) | Used to create the ADSync database when you use the full version of SQL Server. The instance of SQL Server can be local or remote to the Microsoft Entra Connect installation. This account can be the same account as the Enterprise Administrator account. |

For more information, on Microsoft Entra Connect accounts, and how to configure them, see [Accounts and permissions](connect/reference-connect-accounts-permissions).
