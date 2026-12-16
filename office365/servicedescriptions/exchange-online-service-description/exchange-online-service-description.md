---
source: https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "y5zLXWxzji5Ff2jNxoHU93X9vy8="
last_modified: Fri, 04 Dec 2026 02:46:14 GMT
learn_updated_at: 2026-11-09T18:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description
sha256: 4a4c7eb17415d96dc5b7ad7c7d7901758c306ee2133e65c0cd7adcf8c3ca5375
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Exchange Online service description - Service Descriptions

Microsoft Exchange Online is a hosted messaging solution that delivers email, calendar, contacts, and tasks from PCs, the web, and mobile devices. It integrates fully with Microsoft Entra ID, enabling administrators to use group policies, as well as other administration tools, to manage Exchange Online features across their environment.

Organizations that subscribe to Exchange Online retain control over the messaging services they offer to users. With the Exchange Online hosted plans described in this document, email is hosted on servers that support multiple customers simultaneously. These servers are housed in Microsoft datacenters and are accessible to users on a wide range of devices from inside a corporate network or over the Internet.

## Available plans for Exchange Online

For detailed plan information on subscriptions that enable users for Exchange Online, see the [Microsoft 365 business plan comparison](https://aka.ms/M365BusinessPlans) and [Microsoft 365 Enterprise plan comparison](https://aka.ms/M365EnterprisePlans).

Note

Each user who accesses the Exchange Online service must be assigned to a subscription plan, and each user subscription has its own mailbox. Folders and messages in these mailboxes reside at a Microsoft datacenter. User subscriptions are not required for conference rooms and shared mailboxes. These special mailbox types do not have login credentials, instead, licensed users with the appropriate permissions manage and access them via delegation. Microsoft 365 F1 does not include rights to an Exchange mailbox.

## Feature availability (including standalone plans)

The following table lists the major Exchange Online features available across plans (certain caveats apply -- see the footnotes for further information -- this table may change without notice). For the most up-to-date, complete list of features across plans, see [Powerful tools to support your enterprise](https://products.office.com/business/compare-more-office-365-for-business-plans). For feature availability visit your Message Center in the Microsoft 365 admin center or talk to your provider for more details on how the new Microsoft 365 Apps plan impacts you.

### Features available to all plans

These features are available for all Business (basic, standard, and premium), Enterprise (E1, E3, E5 and F3) and Exchange Online plans (1, 2 and Kiosk) – caveats apply; see feature table and footnotes for further and more specific information.

| Service | Feature |
| --- | --- |
| [**Anti-spam and anti-malware protection**](/en-us/exchange/antispam-and-antimalware/antispam-and-antimalware) (via direct access to the Exchange admin center management interface) | Built-in anti-spam and anti-malware protection (uses multiple anti-malware engines to scan inbound, outbound, and internal messages for malware) Customized anti-spam and anti-malware policies Quarantine - administrator management, and quarantine - end-user self-management |
| [**Exchange Online setup and administration**](/en-us/exchange/exchange-admin-center) | Microsoft 365 portal and admin center access, Exchange admin center access, Remote Windows PowerShell access ActiveSync policies for mobile devices [Usage reporting](/en-us/exchange/monitoring/monitoring) |
| [**High availability and business continuity**](/en-us/exchange/high-availability/high-availability) | Mailbox replication at datacenters Single item recovery (not available for F3 and Kiosk plans) [Deleted mailbox and deleted item recovery](/en-us/exchange/recipients/disconnected-mailboxes/restore-deleted-mailboxes) |
| [**Interoperability, connectivity, and compatibility**](/en-us/exchange/security-and-compliance/interoperability-connectivity-and-compatiblity) | Skype for Business presence in OWA and Outlook SharePoint interoperability EWS connectivity support, SMTP relay support |
| [**Mail flow**](/en-us/exchange/security-and-compliance/mail-flow-rules/mail-flow-rules) | Custom routing of outbound mail Secure messaging with a trusted partner, Adding a partner to an inbound safe list Conditional mail and hybrid email routing (CALs or upgrade to an Enterprise SKU provide the access rights) |
| [**Planning and deployment**](/en-us/exchange/plan-and-deploy/plan-and-deploy) | [Hybrid deployment](/en-us/exchange/hybrid-deployment/hybrid-deployment) supported (CALs or upgrade to an Enterprise SKU provide access rights for business and F3 plans), [IMAP](/en-us/exchange/mailbox-migration/migrating-imap-mailboxes/migrating-imap-mailboxes), cutover, and [staged migration](/en-us/exchange/mailbox-migration/what-to-know-about-a-staged-migration) supported |
| [**Reporting features and troubleshooting tools**](/en-us/office365/servicedescriptions/exchange-online-service-description/reporting-features-and-troubleshooting-tools) | Microsoft 365 admin center reports Excel reporting workbook, Web Services reports, Unified Messaging reports (E3/E5 and plan 2 only) Message trace and [auditing reports](/en-us/exchange/exchange-auditing-reports-exchange-2013-help) are accessible via direct access to the Exchange admin center (EAC) management interface |
| [**Recipients**](/en-us/exchange/recipients-in-exchange-online/recipients-in-exchange-online) | Capacity alerts, Clutter, MailTips Inbox rules, Resource mailboxes, Out-of-office replies Offline address book, Address book policies Distribution Groups, External contacts (global), Universal contact card, Contact linking with social networks Conference room management, Calendar sharing (Kiosk calendars can only be accessed or shared through OWA) |
| [**Sharing and collaboration**](/en-us/exchange/sharing/sharing) | Federated sharing (including calendar publishing) Site mailboxes (SharePoint Online must be included and deployed) Public folders (not available for F3 and Kiosk plans) |
| [**Voice message services**](/en-us/exchange/plan-and-deploy/integration-with-sharepoint-and-skype/integration-with-sharepoint-and-skype) | Skype for Business integration Third-party voice mail interoperability (only E3/E5 and Plan 2 provide voicemail and third-party voicemail/fax integration -- For third-party PBX systems via direct connections, see [Discontinuation of support for Session Border Controllers in Exchange Online Unified Messaging](https://techcommunity.microsoft.com/t5/Exchange-Team-Blog/New-date-for-discontinuation-of-support-for-Session-Border/ba-p/607853) |

Important

"Exchange Web Services (EWS) in Exchange Online is deprecated and scheduled for retirement. Phased disablement begins October 1, 2026, with permanent retirement on April 1, 2027. Customers should plan to migrate EWS-based applications to Microsoft Graph. For more information, see [Deprecation of Exchange Web Services in Exchange Online](/en-us/exchange/clients-and-mobile-in-exchange-online/deprecation-of-ews-exchange-online).

### Features available to some plans

These features are available to some plans – caveats apply see footnotes for further information (this table may change without notice).

| Feature | Description | Microsoft 365 Business Basic, Business Standard | Microsoft 365 Business Premium | Office 365 E1 | Microsoft 365 E3/E5 & Office 365 E3/E5 | Microsoft 365 F3 & Office 365 F3 | Exchange Online Plan 2 | Exchange Online Plan 1 | Exchange Online Kiosk |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **[Clients and mobile devices](/en-us/exchange/clients-and-mobile-in-exchange-online/clients-and-mobile-in-exchange-online)** | Outlook on the web^1,^^10^, Outlook for iOS and Android^1,^^10^, Exchange ActiveSync and SMTP^10^ | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
|  | POP and IMAP | Yes | Yes | Yes | Yes | Yes^2^ | Yes | Yes | Yes^2^ |
|  | EWS application support, Outlook for Windows^1,^^8^, Outlook for Mac^1,^^8^ | Yes^8^ | Yes | Yes^8^ | Yes | No | Yes^8^ | Yes^8^ | No |
|  | Basic Mobility and Security for Microsoft 365 | Yes | Yes | Yes | Yes | Yes |  |  |  |
| **[Message policy and compliance](/en-us/exchange/policy-and-compliance/policy-and-compliance)** | [Exchange Online Archiving for Exchange Online](/en-us/office365/servicedescriptions/exchange-online-archiving-service-description/exchange-online-archiving-service-description) | No | Yes | No | Yes | No | Yes | No | No |
|  | [Exchange Online Archiving for Exchange Server](/en-us/exchange/policy-and-compliance/in-place-archiving/in-place-archiving) | No | No | No | Yes | No | Yes | No | No |
|  | [Manual retention policies, labels, and tags](/en-us/exchange/policy-and-compliance/mrm/retention-tags-and-retention-policies) | No | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
|  | [IRM using Azure Information Protection](/en-us/microsoft-365/compliance/set-up-new-message-encryption-capabilities) | No | No | No | Yes | No | No | No | No |
|  | Microsoft Purview Message Encryption (Basic) | No | Yes | No | Yes | Yes | Yes | Yes | Yes |
|  | Microsoft Purview Advanced Message Encryption | No | No | No | Yes^9^ | No | No | No | No |
|  | Microsoft Purview Customer Key | No | No | No | Yes | No | No | No | No |
|  | In-Place Hold, Litigation Hold | No | Yes | No | Yes | No | Yes | No | No |
|  | Microsoft Purview Data Loss Prevention | No | Yes | No | Yes | No | Yes | No | No |
|  | Encryption of data at rest (BitLocker), Messaging Records Management (MRM), S/MIME, Journaling, eDiscovery content search^3^, Transport rules^4^ | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
|  | Support for IRM using Windows Server AD RMS^5^ | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| **[Permissions](/en-us/exchange/permissions-exo/permissions-exo)** | Role-based permissions, role groups and role assignment policies | Yes | Yes | Yes | Yes | No | Yes | Yes | No |
| **[Recipients](/en-us/exchange/recipients-in-exchange-online/recipients-in-exchange-online)** | Delegate access and hierarchical address book^7^ | Yes | Yes | Yes | Yes | No | Yes | Yes | No |
|  | Inactive mailboxes | No | No | No | Yes | No | Yes | No | No |
|  | Microsoft 365 Groups | Yes | Yes | Yes | Yes | Yes | Yes^6^ | Yes^6^ | No |

^1^ Some third-party web parts and add-ins may not be available.^2^ POP is supported, but IMAP is not.^3^ For eDiscovery, you need a separate query for on-premises vs. cloud.^4^ Transport rules are made up of flexible criteria, which allow you to define conditions and exceptions, and actions to take based on the criteria. For a list of available criteria and actions, see the corresponding criteria and actions topics for each product. ^5^ Windows Server AD RMS is an on-premises server that must be purchased and managed separately to enable the supported IRM features.^6^ Microsoft 365 Groups are available with reduced functionality.^7^ Delegate access in an F3 environment means that the F3 user can access other mailboxes, but they cannot have delegates access their F3 mailbox.^8^ Connecting an Office 365 E1, Microsoft 365 Business Basic, Microsoft Exchange Online P1 or P2 to Outlook for Windows, classic Outlook for Windows, and Outlook for Mac requires that those applications first be licensed with an account that includes the rights to Microsoft 365 desktop apps.^9^ Advanced Message Encryption is only available in Microsoft 365 E5 & Office 365 E5 or as a Compliance suite Add-On to Microsoft 365 E3.^10^ Commercial users with the following subscriptions are allowed to use the Outlook mobile app on devices with integrated screens 10.1" diagonally or less: Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic, and if you only have an Exchange Online license (without Office)."

## Learn more

For more information about Exchange Online, check out the following resources:

- **Exchange Server:** For more information regarding Exchange Server, go to the [Exchange Server feature availability](/en-us/Exchange/new-features/feature-availability) table.
- [**Email**](https://support.office.com/article/Email-94275804-7147-4332-9ccd-5d421760a9ed) for help with creating and sending email.
- [**Manage email and calendars**](/en-us/office365/admin/email/email)
- [**About the Microsoft Support and Recovery Assistant**](https://diagnostics.office.com/)
- [**Email non-delivery reports in Exchange Online**](/en-us/Exchange/mail-flow-best-practices/non-delivery-reports-in-exchange-online/non-delivery-reports-in-exchange-online)
- [**Exchange Online Help**](/en-us/exchange/exchange-online)
- For more information regarding features across plans, see [Powerful tools to support your enterprise](https://products.office.com/business/compare-more-office-365-for-business-plans).
- You can export, save, and print pages in the Microsoft service descriptions. Learn how to [**Export Content Search results**](/en-us/office365/securitycompliance/export-search-results).
- **What's new in Exchange admin center:** For information about new features in Exchange admin center, see [What's new in Exchange admin center](/en-us/exchange/whats-new).
- **System requirements for Exchange Online:** For system requirements, the monthly subscription-based service available for business, education, and government organizations, see [Microsoft 365 and Office Resources](https://products.office.com/office-system-requirements/#Office365forBEG).
- Storage and recipient limits for Exchange Online: For information about the storage and recipient limits available in the Exchange Online subscription plans, see [Exchange Online limits](/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits).
- **Messaging:** To stay informed of upcoming changes, including new and changed features, planned maintenance, or other important announcements, visit the Message Center. For more information, see [Message center](/en-us/microsoft-365/admin/manage/message-center).
- Licensing terms: For licensing terms and conditions for products and services purchased through Microsoft Commercial Volume Licensing Programs, see the [Product Terms site](https://www.microsoft.com/licensing/terms/).
- **Accessibility:** Microsoft remains committed to the security of your data and the [accessibility](https://www.microsoft.com/trust-center/compliance/accessibility) of our services. For more information, see the [Microsoft Trust Center](https://www.microsoft.com/trust-center) and the [Office Accessibility Center](https://support.office.com/article/ecab0fcf-d143-4fe8-a2ff-6cd596bddc6d).
- Storage allocations in Education tenants may be limited. Please see [Office 365 Education service description](/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-education) for details.
