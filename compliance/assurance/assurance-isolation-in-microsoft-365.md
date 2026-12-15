---
source: https://learn.microsoft.com/compliance/assurance/assurance-isolation-in-microsoft-365
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ACz7PjkWP2nGKCS7qLgFMD19cDI="
last_modified: Sat, 05 Dec 2026 08:23:06 GMT
learn_updated_at: 2026-01-27T23:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-isolation-in-microsoft-365
sha256: 5d48fb673289d0ebaf1908c8f393a5303e28e024fcd0d835a31f4bac07a85af9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Isolation and Access Control in Microsoft 365 - Microsoft Service Assurance

Microsoft Entra ID and Microsoft 365 use a highly complex data model that includes tens of services, hundreds of entities, thousands of relationships, and tens of thousands of attributes. At a high level, Microsoft Entra ID and the service directories are the containers of tenants and recipients kept in sync using state-based replication protocols. In addition to the directory information held within Microsoft Entra ID, each of the service workloads has its own directory services infrastructure.

![Microsoft 365 tenant data sync.](../media/office-365-isolation-tenant-data-sync.png)

Within this model, there's no single source of directory data. Specific systems own individual pieces of data, but no single system holds all the data. Microsoft 365 services cooperate with Microsoft Entra ID in this data model. Microsoft Entra ID is the "system of truth" for shared data, which is typically small and static data used by every service. The federated model used within Microsoft 365 and Microsoft Entra ID provides the shared view of the data.

Microsoft 365 uses both physical storage and Azure cloud storage. Exchange Online (including Exchange Online Protection) uses its own storage for customer data. SharePoint uses both SQL Server storage and Azure Storage, hence the need for extra isolation of customer data at the storage level.

## Exchange Online

Exchange Online stores customer data within mailboxes. Mailboxes are hosted within Extensible Storage Engine (ESE) databases called mailbox databases. This storage includes user mailboxes, linked mailboxes, shared mailboxes, and public folder mailboxes.

User mailbox content includes:

- Emails and email attachments
- Calendaring and free/busy information
- Contacts
- Tasks
- Notes
- Groups
- Inference data

Each mailbox database within Exchange Online contains mailboxes from multiple tenants. An authorization code secures each mailbox, including within a tenancy. By default, only the assigned user has access to a mailbox. The access control list (ACL) that secures a mailbox contains an identity authenticated by Microsoft Entra ID at the tenant level. The mailboxes for each tenant are limited to identities authenticated against the tenant's authentication provider, which includes only users from that tenant. Content in tenant A isn't accessible by users in tenant B, unless tenant A explicitly approves access.

## SharePoint

SharePoint uses several independent mechanisms to provide data isolation. It stores objects as abstracted code within application databases. For example, when a user uploads a file to SharePoint, the file is disassembled, translated into application code, and stored in multiple tables across multiple databases.

If a user gains direct access to the storage containing the data, the content isn't interpretable to a human or any system other than SharePoint. These mechanisms include security access control and properties. All SharePoint resources are secured by the authorization code and role-based access control (RBAC) policy, including within a tenancy. The access control list (ACL) that secures a resource contains an identity authenticated at the tenant level. SharePoint data for a tenant is limited to identities authenticated by the authentication provider for the tenant.

In addition to the ACLs, a tenant-level property that specifies the authentication provider (which is the tenant-specific Microsoft Entra ID), is written once and can't be changed once set. Once you set the authentication provider tenant property for a tenant, you can't change it by using any APIs exposed to a tenant.

Each tenant uses a unique *SubscriptionId*. All customer sites are owned by a tenant and assigned a *SubscriptionId* unique to the tenant. The *SubscriptionId* property on a site is written once and is permanent. Once you assign a site to a tenant, you can't move it to a different tenant. The *SubscriptionId* is the key used to create the security scope for the authentication provider and is tied to the tenant.

SharePoint uses SQL Server and Azure Storage for content metadata storage. The partition key for the content store is *SiteId* in SQL. When running a SQL query, SharePoint uses a *SiteId* verified as part of a tenant-level *SubscriptionId* check.

SharePoint stores encrypted file content in Microsoft Azure blobs. Each SharePoint farm has its own Microsoft Azure account, and all the blobs saved in Azure are encrypted individually with a key stored in the SQL content store. The authorization layer protects the encryption key in code and doesn't expose it directly to the end user. SharePoint has real-time monitoring to detect when an HTTP request reads or writes data for more than one tenant. The request identity *SubscriptionId* is tracked against the *SubscriptionId* of the accessed resource. End users should never make requests to access resources of more than one tenant. Service requests in a multitenant environment are the only exception. For example, the search crawler pulls content changes for an entire database all at once which usually involves querying sites of more than one tenant in a single service request for efficiency reasons.

## Teams

Your Teams data is stored differently, depending on the content type.

Check out the [Ignite breakout session on Microsoft Teams architecture](https://channel9.msdn.com/Events/Ignite/Microsoft-Ignite-Orlando-2017/BRK3071) for an in-depth discussion.

### Core Teams customer data

If your tenant is provisioned in Australia, Canada, the European Union, France, Germany, India, Japan, South Africa, South Korea, Switzerland (which includes Liechtenstein), the United Arab Emirates, the United Kingdom, or the United States, Microsoft stores the following customer data at rest only within that location:

- Teams chats, team and channel conversations, images, voicemail messages, and contacts.
- SharePoint site content and the files stored within that site.
- Files uploaded to OneDrive for work or school.

#### Chat, channel messages, team structure

Every team in Teams is backed by a Microsoft 365 Group and its SharePoint site and Exchange mailbox. Private chats (including group chats), messages sent as part of a conversation in a channel, and the structure of teams and channels are stored in a chat service running in Azure. The data is also stored in a hidden folder in the user and group mailboxes to enable Information Protection features.

#### Voicemail and contacts

Voicemails are stored in Exchange. Contacts are stored in an Exchange-based cloud data store. Exchange and the Exchange-based cloud store already provide data residency in each of the worldwide datacenter geos. For all teams, voicemail and contacts are stored in-country or region for Australia, Canada, France, Germany, India, Japan, the United Arab Emirates, the United Kingdom, South Africa, South Korea, Switzerland (which includes Liechtenstein), and the United States. For all other countries and regions, files are stored in the US, Europe, or Asia-Pacific location based on tenant affinity.

#### Images and media

Media used in chats (except for Giphy GIFs, which aren't stored but are a reference link to the original Giphy service URL, Giphy is a non-Microsoft service) is stored in an Azure-based media service that is deployed to the same locations as the chat service.

#### Files

Files (including OneNote and Wiki) that someone shares in a channel are stored in the team's SharePoint site. Files shared in a private chat or a chat during a meeting or call are uploaded and stored in the OneDrive for work or school account of the user who shares the file. Exchange, SharePoint, and OneDrive already provide data residency in each of the worldwide datacenter geos. So, for existing customers, all files, OneNote notebooks, Teams wiki content, and mailboxes that are part of the Teams experience are already stored in the location based on your tenant affinity. Files are stored in-country or region for Australia, Canada, France, Germany, India, Japan, the United Arab Emirates, the United Kingdom, South Africa, South Korea, and Switzerland (which includes Liechtenstein). For all other countries and regions, files are stored in the US, Europe, or Asia Pacific location based on tenant affinity.
