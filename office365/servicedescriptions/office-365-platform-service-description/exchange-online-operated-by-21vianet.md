---
source: https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/exchange-online-operated-by-21vianet
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "lJ5P3UqY6HdmXcvxQNtz0/0J+Zo="
last_modified: Fri, 04 Dec 2026 07:57:40 GMT
learn_updated_at: 2026-12-02T21:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/office365/servicedescriptions/office-365-platform-service-description/exchange-online-operated-by-21vianet
sha256: 2886e8d4e720b50949d0fa86f757d094d2912366e3308d77f9cf09625dff5453
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Exchange Online operated by 21Vianet - Service Descriptions

Exchange Online operated by 21Vianet is designed to meet the needs for secure, reliable, and scalable cloud services in China. It's independently operated and transacted by 21Vianet. This service is powered by technology that Microsoft has licensed to 21Vianet.

Microsoft doesn't operate the service itself. 21Vianet operates, provides, and manages delivery of the service. 21Vianet is an Internet data center services provider in China. It provides hosting, managed network services, and cloud computing infrastructure services. By licensing Microsoft technologies, 21Vianet operates local datacenters to provide you with the ability to use Intune service while keeping your data within China. 21Vianet also provides your subscription, billing, and support services.

The following table lists the Exchange Online services that are available in Office 365 operated by 21Vianet plans.

Note

The Office 365 operated by 21Vianet version of Office 365 is specific to China.

Important

Exchange Web Services (EWS) in Exchange Online is deprecated and scheduled for retirement. Phased disablement begins October 1, 2026, with permanent retirement on April 1, 2027. Customers should plan to migrate EWS-based applications to Microsoft Graph. For more information, see [Deprecation of Exchange Web Services in Exchange Online](/en-us/exchange/clients-and-mobile-in-exchange-online/deprecation-of-ews-exchange-online).

| Feature | Microsoft 365 Business Basic operated by 21Vianet | Microsoft 365 Business Premium operated by 21Vianet | Microsoft 365 Business Standard operated by 21Vianet | Office 365 Enterprise E1 operated by 21Vianet | Office 365 Enterprise E3 operated by 21Vianet | Office 365 Enterprise F3 operated by 21Vianet |
| --- | --- | --- | --- | --- | --- | --- |
| [Planning and deployment](/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-operated-by-21vianet) |  |  |  |  |  |  |
| Hybrid deployment supported | Yes^9,10^ | Yes^10^ | Yes^9,10^ | Yes^10^ | Yes^10^ | Yes^10^ |
| IMAP migration supported, Cutover migration supported, Staged migration supported | Yes | Yes | Yes | Yes | Yes | Yes |
| [Permissions](/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-operated-by-21vianet) |  |  |  |  |  |  |
| Role-based permissions, Role groups, Role assignment policies | Yes | Yes | Yes | Yes | Yes | No |
| [Message policy and compliance](/en-us/microsoft-365/admin/manage/message-center) |  |  |  |  |  |  |
| Archiving Exchange Online-based mailboxes | No | Yes | No | Yes | Yes | No |
| Cloud-based archiving of on-premises mailboxes, IRM using AIP | No | No | No | No | No | No |
| Retention tags and retention policies, Encryption of data at rest (BitLocker), IRM using Windows Server AD RMS2, S/MIME, Journaling | Yes | Yes | Yes | Yes | Yes | Yes |
| Microsoft Purview Message Encryption | No | No | No | No | Yes^14,^^15^ | No |
| In-Place Hold and Litigation Hold | No | - | No | No | Yes | No |
| In-Place eDiscovery | Yes^7^ | Yes^7^ | Yes^7^ | Yes^7^ | Yes^7^ | Yes |
| Mail flow rules (transport rules) | Yes^3^ | Yes^3^ | Yes^3^ | Yes^3^ | Yes^3^ | Yes^3^ |
| Data loss prevention (DLP) | No | No | No | No | Yes | No |
| [Anti-spam and anti-malware protection](/en-us/office365/servicedescriptions/exchange-online-protection-service-description/exchange-online-protection-feature-details) |  |  |  |  |  |  |
| Built-in anti-spam protection | Yes | Yes | Yes | Yes | Yes | Yes |
| Customize anti-spam policies, Customize anti-malware policies, Quarantine - administrator management, Quarantine - end-user self-management | Yes | Yes | Yes | Yes | Yes | Yes^4^ |
| Built-in anti-malware protection | Yes^5^ | Yes^5^ | Yes^5^ | Yes^5^ | Yes^5^ | Yes^5^ |
| Advanced Threat Protection | No | - | No | No | No | No |
| [Mail flow](/en-us/exchange/security-and-compliance/mail-flow-rules/mail-flow-rules) |  |  |  |  |  |  |
| Custom routing of outbound mail, Secure messaging with a trusted partner, Conditional mail routing, Adding a partner to an inbound safe list | Yes | Yes | Yes | Yes | Yes | Yes |
| Hybrid email routing | Yes^9^ | - | Yes^9^ | Yes | Yes | Yes |
| [Recipients](https://www.microsoft.com/licensing/terms/) |  |  |  |  |  |  |
| Capacity alerts, Clutter, Offline address book, Address book policies, Distribution groups, External contacts (global), Universal contact card, Resource mailboxes, Conference room management, Out-of-office replies | Yes | Yes | Yes | Yes | Yes | Yes |
| MailTips | Yes | Yes | Yes | Yes^12^ | Yes^12^ | Yes^12^ |
| Delegate access, Inbox rules | Yes | Yes | Yes | Yes | Yes | No |
| Inactive mailboxes | No^6^ | - | No^6^ | No^6^ | Yes | No^6^ |
| Hierarchical address book | Yes | - | Yes | Yes | Yes | No |
| Address lists and Global Address List | Yes | Yes | Yes | Yes | Yes | Yes |
| Office 365 Groups | Yes | Yes | Yes | Yes | Yes | Yes |
| Contact linking with social networks | Yes^11^ | Yes^11^ | Yes^11^ | Yes^11^ | Yes^11^ | Yes^11^ |
| Calendar sharing | Yes^12^ | Yes^12^ | Yes^12^ | Yes^12^ | Yes^12^ | Yes^12^ |
| [Reporting features and troubleshooting tools](/en-us/exchange/policy-and-compliance/policy-and-compliance) |  |  |  |  |  |  |
| Microsoft 365 admin center reports, Web services reports, Message trace | Yes | Yes | Yes | Yes | Yes | Yes |
| Excel reporting workbook | No | Yes | No | Yes | Yes | Yes |
| Auditing reports | Yes | Yes | Yes | Yes | Yes | Yes^2^ |
| Unified Messaging reports | No | No | No | No | No | No |
| [Sharing and collaboration](/en-us/exchange/architecture/client-access/exchange-admin-center) |  |  |  |  |  |  |
| Federated sharing (including calendar publishing) | Yes^12^ | Yes^12^ | Yes^12^ | Yes^12^ | Yes^12^ | Yes^12^ |
| Public folders | Yes | Yes | Yes | Yes | Yes | No |
| [Clients and mobile devices](https://www.microsoft.com/en-in/trust-center) |  |  |  |  |  |  |
| Microsoft Outlook | Yes | Yes | Yes | Yes | Yes | No^6^ |
| Outlook on the web, Exchange ActiveSync, SMTP | Yes | Yes | Yes | Yes | Yes | Yes |
| POP and IMAP | Yes | Yes | Yes | Yes | Yes | Yes^8^ |
| EWS application support, Outlook for Mac | Yes | Yes | Yes | Yes | Yes | No |
| [Voice message services](/en-us/exchange/plan-and-deploy/integration-with-sharepoint-and-skype/integration-with-sharepoint-and-skype) |  |  |  |  |  |  |
| Voice mail, Integration between voice mail and third-party FAX | No | No | No | No | No | No |
| Third-party voice mail interoperability | No | Yes | No | No | No | No |
| [High availability and business continuity](/en-us/exchange/recipients-in-exchange-online/recipients-in-exchange-online) |  |  |  |  |  |  |
| Mailbox replication at data centers, Deleted mailbox recovery, Deleted item recovery | Yes | Yes | Yes | Yes | Yes | Yes |
| Single item recovery | Yes | Yes | Yes | Yes | Yes | No |
| [Interoperability, connectivity, and compatibility](/en-us/office365/servicedescriptions/exchange-online-service-description/reporting-features-and-troubleshooting-tools) |  |  |  |  |  |  |
| SharePoint interoperability, EWS connectivity support, SMTP relay support | Yes | Yes | Yes | Yes | Yes | Yes |
| [Exchange Online setup and administration](https://www.microsoft.com/en-in/trust-center/compliance/accessibility) |  |  |  |  |  |  |
| Microsoft Office 365 portal access, Microsoft 365 admin center access, Exchange admin center access, Remote Windows PowerShell access, ActiveSync policies for mobile devices, Usage reporting | Yes | Yes | Yes | Yes | Yes | Yes |
| [Extending the service - customization, add-ins, and resources](/en-us/exchange/standalone-eop/configure-eop-spam-protection-hybrid) |  |  |  |  |  |  |
| Outlook add-ins and Outlook MAPI | Yes^1^ | Yes^1^ | Yes^1^ | Yes^1^ | Yes^1^ | No |

^1^ Some third-party web parts and add-ins may not be available.^2^ Windows Server AD RMS is an on-premises server that must be purchased and managed separately in order to enable the supported IRM features.^3^ Mail flow rules (also known as transport rules) are made up of flexible criteria, which allow you to define conditions, exceptions and actions to take based on the criteria. The available conditions, exceptions, and actions differ between Exchange Online and Microsoft Exchange Server. For more information, see the corresponding topics for each product.^4^ Only accessible via Microsoft Security Center.^5^ Exchange Server 2013 uses only the Microsoft anti-malware engine. Exchange Online uses multiple anti-malware engines to scan inbound, outbound, and internal messages for malware.^6^ An EOA subscription can be purchased separately for each mailbox that requires the inactive mailbox feature.^7^ For eDiscovery, you need a separate query for on-premises vs. cloud.^8^ POP is supported, but IMAP isn't.^9^ Office 365 Business Essentials and Business Premium don't provide access rights for utilization with on-premises servers. To be compliant, customer must purchase or have previously purchased the appropriate CALs or upgrade to an Enterprise SKU, which provides these access rights.^10^ The Hybrid Configuration wizard is available for Exchange 2013 CU5 and greater on-premises deployments. However, some hybrid features have limitations - see the help topic. For details, see [Office 365 operated by 21Vianet](/en-us/microsoft-365/admin/services-in-china/services-in-china).^11^ For Office 365 operated by 21Vianet, LinkedIn is available, but not Facebook.^12^ Hybrid deployment setup is available through the Hybrid Configuration wizard for Exchange 2013 CU5, or can be set up manually if you have Exchange 2013 SP1. See the help topic. For details, see [Office 365 operated by 21Vianet](/en-us/microsoft-365/admin/services-in-china/services-in-china).^13^ Connected accounts are supported for POP & IMAP accounts, but disabled for Outlook.com (Hotmail).^14^ The current Microsoft Purview Message Encryption is an evolution of the current Information Rights Management (IRM) and previous OME solutions. For more information about OME, see [Microsoft Purview Message Encryption FAQ](/en-us/exchange/clients-and-mobile-in-exchange-online/clients-and-mobile-in-exchange-online).^15^ Data encryption uses Customer Managed Key that's available under E5 IP&G SKU which has limited value available in Microsoft 365 operated by 21Vianet. For more information, contact your Sales representative.

### Exchange Online limits

For information about Exchange Online limits, see the following:

- [Address book limits](/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits#address-book-limits)
- [Capacity alerts](/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits#capacity-alerts)
- [Mailbox folder limits](/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits#mailbox-folder-limits)
- [Message limits](/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits#message-limits)
- [Receiving and sending limits](/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits#receiving-and-sending-limits)
- [Reporting and message trace limits](/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits#reporting-and-message-trace-limits)
- [Retention limits](/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits#retention-limits)
- [Distribution group limits](/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits#distribution-group-limits)
- [Journal, Transport, and Inbox rule limits](/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits#journal-transport-and-inbox-rule-limits)
- [Moderation limits](/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits#moderation-limits)
- [Exchange ActiveSync limits](/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits#exchange-activesync-limits)

Important

- The limits applied to a Microsoft 365 organization may differ depending on how long the organization has been enrolled in the service. When a limit is changed in the Microsoft data centers, it can take some time to apply the change to all existing customers.
- You can't modify most of these limits, but you and your users should be aware of them.
- These limits apply to both internal and external recipients.
- By default, Exchange Online Protection (EOP) protects Exchange Online mailboxes. For limits that apply to EOP features in Exchange Online, see [Exchange Online Protection limits](/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits).

## Exchange Online Protection features

The following table lists Exchange Online Protection (EOP) features that are available in Office 365 operated by 21Vianet plans. For more detailed information about EOP features, select the links in the table.

Note

The Office 365 operated by 21Vianet version of Office 365 is specific to China.

| Feature | EOP standalone for Office 365 operated by 21Vianet | EOP features in Exchange Online for Office 365 operated by 21Vianet |
| --- | --- | --- |
| [Mail recipients](/en-us/exchange/recipients-in-exchange-online/recipients-in-exchange-online) | Yes^1^ | Yes^1^ |
| [Admin role group permissions](/en-us/exchange/permissions-exo/role-groups) | Yes^2^ | Yes |
| [Domain management](/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits) | Yes^3^ | Yes^3^ |
| [Directory Based Edge Blocking (DBEB)](/en-us/exchange/security-and-compliance/interoperability-connectivity-and-compatiblity) | Yes | Yes |
| [Mail flow rules](/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits) | Yes^3,4,11^ | Yes^3,4,11^ |
| [Audit logging](/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description) | Yes^5^ | Yes |
| [Data loss prevention (DLP)](/en-us/office365/servicedescriptions/exchange-online-protection-service-description/messaging-policy-and-compliance-servicedesc) | No | Yes |
| [Microsoft Purview Message Encryption](/en-us/office365/servicedescriptions/exchange-online-protection-service-description/exchange-online-protection-limits) | Yes^13^ | Yes^13^ |
| [Customize anti-spam policies](/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits) | Yes^6^ | Yes |
| [Anti-malware protection](/en-us/office365/servicedescriptions/exchange-online-protection-service-description/messaging-policy-and-compliance-servicedesc) (built-in) | Yes^10^ | Yes |
| [Quarantine](/en-us/office365/servicedescriptions/exchange-online-protection-service-description/recipient-domain-and-company-management): administrator management, [Quarantine](/en-us/office365/servicedescriptions/exchange-online-protection-service-description/anti-spam-and-anti-malware-protection-eop): end-user self-management | Yes | Yes |
| [Junk email reporting in Outlook on the web](/en-us/office365/servicedescriptions/exchange-online-protection-service-description/messaging-policy-and-compliance-servicedesc) | No | No |
| [Match subdomains](/en-us/office365/servicedescriptions/exchange-online-protection-service-description/recipient-domain-and-company-management), [Anti-spam protection](/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits) (built-in), [Customize anti-malware policies](/en-us/exchange/permissions-exo/permissions-exo), [Report Message add-in for Outlook](/en-us/office365/servicedescriptions/exchange-online-protection-service-description/anti-spam-and-anti-malware-protection-eop), [Routing email between Microsoft and your own email servers](/en-us/office365/servicedescriptions/exchange-online-protection-service-description/mail-flow-eop), [Secure messaging with a trusted partner](/en-us/office365/servicedescriptions/exchange-online-protection-service-description/messaging-policy-and-compliance-servicedesc), [Safe listing a partner's IP address](/en-us/office365/servicedescriptions/exchange-online-protection-service-description/anti-spam-and-anti-malware-protection-eop), [Conditional mail routing](/en-us/microsoft-365/security/office-365-security/report-junk-email-and-phishing-scams-in-outlook-on-the-web-eop), [Access to the Microsoft 365 admin center](/en-us/office365/servicedescriptions/exchange-online-protection-service-description/recipient-domain-and-company-management), [Access to the Exchange admin center](/en-us/office365/servicedescriptions/exchange-online-protection-service-description/administration-and-management-eop) (EAC) | No | No |
| [Microsoft 365 admin center reports](/en-us/Exchange/security-and-compliance/mail-flow-rules/mail-flow-rule-actions) | No^8^ | Yes^8^ |
| [Message trace](/en-us/office365/servicedescriptions/exchange-online-protection-service-description/mail-flow-eop) | Yes^12^ | Yes^12^ |
| [Remote Windows PowerShell access](/en-us/office365/servicedescriptions/exchange-online-protection-service-description/administration-and-management-eop) | Yes^2^ | Yes |

^1^ Mail users are defined as "Mailboxes," and, along with external mail contacts, can be added, removed, and otherwise managed directly in the Exchange admin center (EAC).^2^ No RBAC customization. Admin roles only.^3^ Managed domains can be viewed and domain types can be edited in the EAC. All other domain management must be done in the Microsoft 365 admin center.^4^ Mail flow rules (also known as transport rules) in EOP are described in [Mail flow rules (transport rules) in Exchange Online Protection](/en-us/office365/servicedescriptions/exchange-online-protection-service-description/mail-flow-eop). The available mail flow rule conditions, exceptions, and actions differ slightly between EOP and Exchange Online. These differences are noted in [Mail flow rule conditions and exceptions (predicates) in Exchange Online](/en-us/office365/servicedescriptions/exchange-online-protection-service-description/reporting-and-message-trace) and [Mail flow rule actions in Exchange Online](/en-us/office365/servicedescriptions/exchange-online-protection-service-description/anti-spam-and-anti-malware-protection-eop).^5^ EOP auditing reports are a subset of Exchange Online auditing reports that exclude information about mailboxes.^6^ The default content filter action is to move spam messages to the recipients' Junk Email folder. For this to work with on-premises Exchange mailboxes, you also need to configure two transport rules in your on-premises Exchange organization to detect spam headers added by EOP. For more information, see [Ensure that spam is routed to each user's Junk Email folder](/en-us/office365/servicedescriptions/exchange-online-protection-service-description/mail-flow-eop).^7^ This feature is available to Exchange Server 2013 Service Pack 1 (SP1) customers whose mailboxes are being filtered by EOP.^8^ EOP reports are a subset of Exchange Online reports that exclude information about mailboxes.^9^ Includes data loss prevention (DLP) reports.^10^ Scans inbound and outbound messages, but doesn't scan internal messages sent from a sender in your organization to a recipient in your organization.^11^ The available predicates and actions differ between EOP and Exchange Online.^12^ Hybrid setup isn't available through Hybrid Wizard, but can be set up manually if you have Exchange SP1.^13^ The current Microsoft Purview Message Encryption is an evolution of the current Information Rights Management (IRM) and previous OME solutions. For more information about OME, see [Microsoft Purview Message Encryption FAQ](/en-us/microsoft-365/compliance/ome-faq).

## Exchange Online Archiving features

Exchange Online Archiving is available through the following plans.

Note

The Office 365 operated by 21Vianet version of Office 365 is specific to China.

| Plan | Description |
| --- | --- |
| Exchange Online Archiving for Exchange Server for Office 365 operated by 21Vianet | Cloud-based archive for users with primary mailboxes in Exchange Server 2013 or later. If you want to add a cloud-based archive to a primary mailbox that's located on an on-premises Exchange server, you need to configure a hybrid deployment. For more information about hybrid deployments, see [Exchange Server Hybrid Deployments](/en-us/microsoft-365/security/office-365-security/mail-flow-rules-transport-rules-0). |
| Exchange Online Archiving for Exchange Online for Office 365 operated by 21Vianet | The following plans already include archiving and don't require Exchange Online Archiving as an add-on: Office 365 Enterprise E3 operated by 21Vianet Exchange Online Plan 2 for Office 365 operated by 21Vianet For details on the archiving capabilities of Exchange Online mailboxes, see [Archive mailboxes in Exchange Online](/en-us/office365/servicedescriptions/exchange-online-protection-service-description/reporting-and-message-trace). |

The following table shows the Exchange Online Archiving features available in Office 365 operated by 21Vianet.

| Feature | Description | Exchange Online Archiving for Exchange Server^1^ | Exchange Online Archiving for Exchange Online^2^ |
| --- | --- | --- | --- |
| [Archive features in Exchange Online Archiving](/en-us/exchange/plan-and-deploy/plan-and-deploy) | Archive mailbox, Move messages using Archive policy, Import data to the archive, Deleted item recovery, Deleted mailbox recovery, Mailbox backup | No | Yes |
| Client features in Exchange Online Archiving | Outlook^3^, Outlook on the web |  |  |
| Compliance and security features in Exchange Online Archiving | Retention policies, In-Place Hold and Litigation Hold^5^, In-Place eDiscovery, Encryption between on-premises servers and Exchange Online Archiving, Encrypting between clients and Exchange Online Archiving, |  |  |
| Encryption: S/MIME and PGP, Auditing |  | Yes | No |
| IRM using AIP |  | No | No |
| IRM using Windows Server AD RMS |  | Yes^4^ | Yes^4^ |

^1^ User mailboxes must reside on Exchange 2013 or later.^2^ In-Place Archive can only be used to archive mail for a single user or entity for which a license has been applied. Using an In-Place Archive as a means to store mail from multiple users or entities is prohibited. For example, IT administrators can't create shared mailboxes and have users copy (through the Cc or Bcc field, or through a mail flow rule) a shared mailbox for the explicit purpose of archiving.^3^ For a list of supported Microsoft Outlook versions see [Client features in Exchange Online Archiving](https://www.microsoft.com/microsoft-365/exchange/microsoft-exchange-online-archiving-email?rtc=1).^4^ Windows Server AD RMS is an on-premises server that must be purchased and managed separately in order to enable the supported IRM features.^5^ When you put a mailbox on In-Place Hold or Litigation Hold, the hold is placed on both the primary and the archive mailbox.

## Learn more

For more information about Office 365 operated by 21Vianet, check out the following resources:

- [Service availability within each plan](/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-operated-by-21vianet#service-availability-within-each-plan)
- [System requirements](/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-operated-by-21vianet#system-requirements)
- **Microsoft Purview:** for 21Vianet see [Microsoft Purview Compliance Portal availability in Office 365 operated by 21Vianet](/en-us/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-operated-by-21vianet#microsoft-purview-compliance-portal-availability-in-office-365-operated-by-21vianet).
- **System requirements:** For system requirements for Office 365, see [System requirements for Office](https://www.microsoft.com/microsoft-365/microsoft-365-and-office-resources?rtc=1) on the [office.com](https://www.office.com/) products site.
- **Licensing terms:** For licensing terms and conditions for products and services purchased through Microsoft Commercial Volume Licensing Programs, see the [Product Terms site](https://www.microsoft.com/licensing/terms/).
- **Messaging:** To stay informed of upcoming changes, including new and changed features, planned maintenance, or other important announcements, visit the Message Center. For more information, see [Message center](/en-us/microsoft-365/admin/manage/message-center).
- **Accessibility:** Microsoft remains committed to the security of your data and the [accessibility](https://www.microsoft.com/trust-center/compliance/accessibility) of our services. For more information, see the [Microsoft Trust Center](https://www.microsoft.com/trust-center) and the [Office Accessibility Center](https://support.office.com/article/ecab0fcf-d143-4fe8-a2ff-6cd596bddc6d).
