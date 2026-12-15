---
source: https://learn.microsoft.com/entra/architecture/sync-ldap
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "YzzE5gVZj5urukzAliNts+p5iTw="
last_modified: Sat, 05 Dec 2026 09:50:02 GMT
learn_updated_at: 2026-02-26T06:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/architecture/sync-ldap
sha256: 9f953ec4d97261590196a7ce438ae773583dcb69d2d058ef044fe19828a31b53
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# LDAP synchronization with Microsoft Entra ID - Microsoft Entra

Lightweight Directory Access Protocol (LDAP) is a directory service protocol that runs on the TCP/IP stack. It provides a mechanism that you can use to connect to, search, and modify internet directories. Based on a client-server model, the LDAP directory service enables access to an existing directory.

Many companies depend on on-premises LDAP servers to store users and groups for their critical business apps.

Microsoft Entra ID can replace LDAP synchronization with Microsoft Entra Connect. The Microsoft Entra Connect synchronization service performs all operations related to synchronizing identity data between you're on premises environments and Microsoft Entra ID.

## When to use LDAP synchronization

Use LDAP synchronization when you need to synchronize identity data between your on premises LDAP v3 directories and Microsoft Entra ID as illustrated in the following diagram.

![architectural diagram](media/authentication-patterns/ldap-sync.png)

## System components

- **Microsoft Entra ID**: Microsoft Entra ID synchronizes identity information (users, groups) from organization's on-premises LDAP directories via Microsoft Entra Connect.
- **Microsoft Entra Connect**: is a tool for connecting on premises identity infrastructures to Microsoft Entra ID. The wizard and guided experiences help to deploy and configure prerequisites and components required for the connection.
- **Custom Connector**: A Generic LDAP Connector enables you to integrate the Microsoft Entra Connect synchronization service with an LDAP v3 server. It sits on Microsoft Entra Connect.
- **Active Directory**: Active Directory is a directory service included in most Windows Server operating systems. Servers that run Active Directory Services, referred to as domain controllers, authenticate and authorize all users and computers in a Windows domain.
- **LDAP v3 server**: LDAP protocol-compliant directory storing corporate users and passwords used for directory services authentication.

## Implement LDAP synchronization with Microsoft Entra ID

Explore the following resources to learn more about LDAP synchronization with Microsoft Entra ID.

- [Hybrid Identity: Directory integration tools comparison](../identity/hybrid/) describes differences between Microsoft Entra Connect Sync and Microsoft Entra Connect cloud provisioning.
- [Microsoft Entra Connect and Microsoft Entra Connect Health installation roadmap](../identity/hybrid/connect/how-to-connect-install-roadmap) provides detailed installation and configuration steps.
- The [Generic LDAP Connector](/en-us/microsoft-identity-manager/reference/microsoft-identity-manager-2016-connector-genericldap) enables you to integrate the synchronization service with an LDAP v3 server.

    Note

    Deploying the LDAP Connector requires an advanced configuration. Microsoft provides this connector with limited support. Configuring this connector requires familiarity with Microsoft Identity Manager and the specific LDAP directory.

    When you deploy this configuration in a production environment, collaborate with a partner such as Microsoft Consulting Services for help, guidance, and support.
