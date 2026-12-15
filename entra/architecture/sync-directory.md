---
source: https://learn.microsoft.com/entra/architecture/sync-directory
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "VdmmEimij7yPy3xYTJtOybxMtdE="
last_modified: Sat, 05 Dec 2026 09:50:01 GMT
learn_updated_at: 2026-02-26T06:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/architecture/sync-directory
sha256: 8e8df8230fcd2289e084bd9fbc2b81f88e722b081589c68d64c497bad9199567
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Directory synchronization with Microsoft Entra ID - Microsoft Entra

Many organizations have a hybrid infrastructure that encompasses both on-premises and cloud components. Synchronizing users' identities between local and cloud directories lets users access resources with a single set of credentials.

Synchronization is the process of

- creating an object based on certain conditions,
- keeping the object updated, and
- removing the object when conditions are no longer met.

On-premises provisioning involves provisioning from on-premises sources (such as Active Directory) to Microsoft Entra ID.

## When to use directory synchronization

Use directory synchronization when you need to synchronize identity data from your on premises Active Directory environments to Microsoft Entra ID as illustrated in the following diagram.

![architectural diagram](media/authentication-patterns/dir-sync-auth.png)

## System components

- **Microsoft Entra ID**: Synchronizes identity information from organization's on premises directory via Microsoft Entra Connect.
- **Microsoft Entra Connect**: A tool for connecting on premises identity infrastructures to Microsoft Entra ID. The wizard and guided experiences help you to deploy and configure prerequisites and components required for the connection (including sync and sign on from Active Directories to Microsoft Entra ID).
- **Active Directory**: Active Directory is a directory service that is included in most Windows Server operating systems. Servers that run Active Directory Domain Services (AD DS) are called domain controllers. They authenticate and authorize all users and computers in the domain.

Microsoft designed [Microsoft Entra Connect cloud sync](../identity/hybrid/cloud-sync/what-is-cloud-sync) to meet and accomplish your hybrid identity goals for synchronization of users, groups, and contacts to Microsoft Entra ID. Microsoft Entra Connect cloud sync uses the Microsoft Entra cloud provisioning agent instead of the Microsoft Entra Connect application.

## Implement directory synchronization with Microsoft Entra ID

Explore the following resources to learn more about directory synchronization with Microsoft Entra ID.

- [What is identity provisioning with Microsoft Entra ID?](../identity/hybrid/what-is-provisioning)Provisioning is the process of creating an object based on certain conditions, keeping the object up-to-date and deleting the object when conditions are no longer met. On-premises provisioning involves provisioning from on premises sources (like Active Directory) to Microsoft Entra ID.
- [Hybrid Identity: Directory integration tools comparison](../identity/hybrid/) describes differences between Microsoft Entra Connect Sync and Microsoft Entra Connect cloud provisioning.
- [Microsoft Entra Connect and Microsoft Entra Connect Health installation roadmap](../identity/hybrid/connect/how-to-connect-install-roadmap) provides detailed installation and configuration steps.
