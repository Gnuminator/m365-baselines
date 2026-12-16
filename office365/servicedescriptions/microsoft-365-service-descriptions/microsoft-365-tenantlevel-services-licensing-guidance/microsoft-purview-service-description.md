---
source: https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "PSnDy7HpXoDbaOJJMJ5gfsjdDAI="
last_modified: Fri, 04 Dec 2026 02:42:22 GMT
learn_updated_at: 2026-11-19T21:30:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description
sha256: 803db84b5bdf0f9ef842953db10c07e46a364fd933fb4fe3ecab7473ca22a9a8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Purview service description - Service Descriptions

Microsoft Purview is a comprehensive set of solutions that can help your organization govern, protect, and manage data, wherever it lives. Microsoft Purview solutions provide integrated coverage and help address the fragmentation of data across organizations, the lack of visibility that hampers data protection and governance, and the blurring of traditional IT management roles.

## Available plans

For the purposes of this article, a tenant-level service is an online service that is activated in part or in full for all users in the tenant (standalone license and/or as part of a Microsoft 365 or Office 365 plan). Though some tenant services are currently not capable of limiting benefits to specific users, appropriate subscription licenses are required for use of each online service. To review the terms and conditions governing the use of Microsoft products and Professional Services acquired through Microsoft Licensing programs, see the [Product Terms](https://www.microsoft.com/en-in/licensing?rtc=1).

To view how users benefit from Microsoft 365 features, download the [Microsoft 365 Comparison table for Enterprise and Frontline Workers](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/final/en-us/microsoft-brand/documents/modern-work-plan-comparison-enterprise.pdf) Plans or the [Microsoft 365 Comparison table for Small and Medium Business](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/final/en-us/microsoft-brand/documents/modern-work-plan-comparison-smb5.pdf) Plans.

## Which users need a license?

Any user benefiting from the service requires a license. For more information about service terms & conditions, see the [Product Terms](https://www.microsoft.com/licensing/terms/product/ForOnlineServices/EAEAS#:%7E:text=Licensing%20the%20Online%20Services). Following are some examples of users benefiting from the service in Microsoft Purview; however, this list isn't exhaustive:

- Users with a Purview role assigned for use in the Microsoft Purview portal.
- Exchange user mailboxes, OneDrive accounts, Teams chats, and devices are associated with a user account, so the user must have the required license assigned when a Purview policy or feature is used in these locations.
- For shared locations, such as SharePoint sites, Microsoft 365 Groups, and Teams channel messages, users with the owner or member role must have the required license assigned when a Purview policy or feature is used on the site, mailbox, or Team. Users with visitor or view-only roles don't need a license.
- For features requiring one of the following licenses, a shared or resource mailbox does need one of the following licenses to provide usage rights:
    - Microsoft 365 E5/A5/G5
    - Microsoft Defender Suite/EDU/GOV/FLW
    - Microsoft Defender + Purview Suite FLW
    - Microsoft 365 E5/A5/F5/G5 Information Protection and Governance
    - Microsoft 365 E5/A5/G5/F5 eDiscovery and Audit
    - Microsoft 365 E5/A5/G5/F5 Insider Risk Management
    - Office 365 E5/A5/G5
- Inactive mailboxes don't require a usage license.
- For information about licensing about Microsoft Purview Data Security Posture Management for AI, see [Considerations for deploying Microsoft Purview Data Security Posture Management for AI & data security and compliance protections for Microsoft Copilot and other generative AI apps | Microsoft Learn](/en-us/purview/ai-microsoft-purview-considerations).

## Feature availability

## Microsoft Purview Audit (Standard)

Microsoft Purview Audit (Standard) provides you with the ability to log and search for audited activities and power your forensic, IT, compliance, and legal investigations. To learn more, see [Learn about auditing solutions in Microsoft Purview](/en-us/purview/audit-solutions-overview).

| Feature | Microsoft 365 E3/A3/A1/G3/F3/F1 | Office 365 E3/E1/A3/A1/G3/G1/F3 | Microsoft 365 Business Basic/Standard/Premium |
| --- | --- | --- | --- |
| Audit (Standard) | Included | Included | Included |
| Audit (Standard) for Microsoft Copilot interactions^1^ | Included | Included | Included |

^1^ Audit logs for Microsoft Copilot interactions are generated only when Microsoft Copilot is licensed and in use.

## Microsoft Purview Audit (Premium)

Audit (Premium) (formerly named Microsoft 365 Advanced Audit) provides up to one-year retention of audit logs for user and admin activities and provides the ability to create custom audit log retention policies to manage audit log retention for other Microsoft 365 services. It also provides access to crucial events for investigations and high-bandwidth access to the Office 365 Management Activity API.

Users benefit from Audit (Premium) because audit records related to user activity in Microsoft 365 services can be retained for up to one year. Additionally, intelligent insights for certain auditing events are logged, such as the sensitivity label for items accessed in a user's mailbox.

By default, Audit (Premium) is enabled at the tenant level for all users that benefit from the service, and automatically provides one-year retention of audit logs for activities (performed by users with the appropriate license) in Microsoft Entra ID, Exchange, and SharePoint.

Additionally, organizations can use audit log retention policies to manage the retention period for audit records generated by activity in other Microsoft 365 services.

One-year retention of audit logs and the auditing of crucial events only apply to users with the appropriate license. Additionally, admins can use audit log retention policies to specify shorter retention durations for the audit logs of specific users.

10-year retention of audit logs only applies to users with the appropriate add-on license.

| Feature | Microsoft 365 E5/A5/G5 | Office 365 E5/A5/G5 | Microsoft Purview Suite/EDU/GOV/FLW, Microsoft 365 E5/G5/F5 eDiscovery & Audit, Microsoft Defender + Purview Suite FLW | Microsoft Purview Suite for Business Premium, Microsoft Defender + Purview Suite for Business Premium^3^ |
| --- | --- | --- | --- | --- |
| Audit (Premium)^1^ | Included | Included | Included | Included |
| Audit (Premium) for Microsoft Copilot interactions^2^ | Included | Included | Included | Included |

^1^ Audit (Premium) includes all Audit (Standard) capabilities.^2^ Audit (Premium) provides extended retention and advanced analysis for Copilot audit records.^3^ Add-ons require a Microsoft 365 Business Premium base license and are capped at 300 seats total.

For more information about Audit, check out the following resources:

- For more information, see [Audit (Premium)](/en-us/purview/audit-premium) and [Audit (Standard)](/en-us/purview/ediscovery-standard-get-started).
- Users benefit from [Audit (Premium)](/en-us/purview/audit-premium) because audit records related to user activity in Microsoft 365 services can be retained for up to one year. Additionally, high-value auditing events are logged, such as when items in a user's mailbox are accessed or read.
- The 10-year Audit Log Retention functionality is also enabled using the same retention policies. For more information, see [Manage audit log retention policies](/en-us/purview/audit-log-retention-policies).

## Microsoft Purview Collection Policies

Collection policies are a configuration option in the Microsoft Purview portal that allows administrators to fine-tune what are the signals and data that are available to Purview solutions at the tenant level. This fine-tuning includes specifying which Sensitive Information Types (SITs) are classified, what activities are collected, and what AI prompts/responses are stored. Collection policies fine-tuning also scope the signals sent to other Purview solutions including Data Security Posture Management, Insider Risk Management, Communication Compliance, eDiscovery, and more.

Collection Policies are designed to streamline discovery of relevant information rather than to apply enforcement on that information. The key benefits of Collection Policies include granular control for regulatory compliance, noise reduction, resource efficiency, and expanded coverage to cloud apps.

There are no licensing requirements to apply collection policies. Instead, you must be licensed for the workload for which you're creating the policy. For example, creating a collection policy that includes devices requires endpoint DLP licensing, as the device data source is available under that licensing tier. Similarly, creating a collection policy with network data protection requires the tenant to be linked to an Azure subscription as a prerequisite, since network-based enforcement is a pay-as-you-go feature.

## Microsoft Purview Communications Compliance

Microsoft Purview Communication Compliance is an insider risk solution that helps you detect, capture, and act on inappropriate messages that can lead to potential data security or compliance incidents within your organization. Communication compliance evaluates text and image-based messages in Microsoft and third-party apps (Teams, Copilot for Microsoft 365, Viva Engage, Outlook, WhatsApp, etc.) for potential business policy violations including inappropriate sharing of sensitive information, threatening or harassing language as well as potential regulatory violations (such as stock and capital manipulations).

Communication compliance's mission is to foster safe and compliant communications across customers' enterprise communication channels. With role-based access controls, human investigators can take remediation actions such as removing a message from Teams or notifying senders of potentially inappropriate conduct.

Communication compliance uses machine learning models and keyword matching to identify messages containing potential business conduct or regulatory policy violations that an investigator then reviews. Communication compliance cultivates user privacy with pseudonymization and responsible use of the product by providing role-based access controls.

| Feature | Microsoft 365 E5 + Microsoft Copilot | Microsoft 365 Purview Suite + Microsoft Copilot | Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW and Microsoft Defender + Purview Suite FLW, and Microsoft 365 E5/A5/F5/G5 Insider Risk Management | Office 365 E5/A5/G5 |
| --- | --- | --- | --- | --- |
| Communication Compliance | Included | Included | Included | Included |
| Microsoft Copilot for Microsoft 365 prompt and response analysis | Included | Included | Not included | Not included |
| Microsoft Teams chats | Included | Included | Included | Included |
| Viva Engage conversations | Included | Included | Included | Included |
| Exchange Online emails | Included | Included | Included | Included |

For more information, see [Get started with communication compliance](/en-us/purview/communication-compliance-configure).

## Microsoft Purview Compliance Manager

[Compliance Manager](https://compliance.microsoft.com/compliancemanager) is a feature in the Microsoft Purview that helps you manage your organization’s compliance requirements with greater ease and convenience. Compliance Manager can help you throughout your compliance journey, from taking inventory of your data protection risks to managing the complexities of implementing controls, staying current with regulations and certifications, and reporting to auditors.

Compliance Manager helps simplify compliance and reduce risk by providing:

- Prebuilt assessments for common industry and regional standards and regulations.
- Workflow capabilities to help you efficiently complete your risk assessments through a single tool.
- Detailed step-by-step guidance on suggested improvement actions to help you comply with the standards and regulations that are most relevant for your organization. For actions managed by Microsoft, you see implementation details and audit results.
- A risk-based compliance score to help you understand your compliance posture by measuring your progress in completing improvement actions.

Compliance Manager is available to organizations with Office 365 and Microsoft 365 licenses (incl. Business Premium), and to US Government Community Cloud (GCC), GCC High, and Department of Defense (DoD) customers. Assessment availability and management capabilities depend on your licensing agreement.

| Feature | Office 365 and Microsoft 365 licenses (incl. Business Premium), and to US Government Community Cloud (GCC), GCC High, and Department of Defense (DoD) customers |
| --- | --- |
| Compliance Manager | Included |

Learn more about the [list of premium templates](/en-us/purview/compliance-manager-templates-list) for Compliance Manager.

## Microsoft Purview Customer Key

Microsoft Purview Customer Key lets you control your organization's encryption keys and use them to encrypt your data at rest in Microsoft data centers. With Customer Key, you add a layer of encryption using your own keys. Customer Key provides data-at-rest encryption for multiple Microsoft 365 workloads. To learn more, see [Customer Key overview](/en-us/purview/customer-key-overview).

### Licensing requirements

Each user who benefits from Customer Key requires a license. Requirements vary by workload.

#### Customer Key for Multiple Workloads

Because data encryption policies apply at the tenant level, your tenant must have at least as many Customer Key licenses as users assigned Exchange or Teams licenses—whichever is greater. SharePoint isn't included in this license count because Customer Key for SharePoint is licensed separately. Microsoft periodically validates your license count. If your tenant doesn't have enough eligible licenses, encryption reverts to the default service encryption.

#### Customer Key for Exchange

Each mailbox must have a persistent, eligible license to receive a data encryption policy. Microsoft periodically validates mailbox licenses. If a mailbox doesn't have an eligible license, encryption reverts to the default service encryption.

#### Customer Key for SharePoint

Because data encryption policies apply at the tenant level, the number of Customer Key licenses assigned in your tenant must be at least equal to the number of users assigned SharePoint licenses.

### Plan availability

The following table shows Customer Key availability:

| Feature | Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW, Microsoft 365 E5/A5/F5/G5 Information Protection and Governance | Office 365 E5/A5/G5 |
| --- | --- | --- |
| Customer Key | Included | Included |

### Related resources

- [Set up Customer Key](/en-us/purview/customer-key-set-up?tabs=akv)
- [Learn about the availability key for Customer Key](/en-us/purview/customer-key-availability-key-understand?tabs=exchange-uses%2Cexchange-recovery%2Cexchange-how%2Cexchange-triggers)
- [Manage Customer Key](/en-us/purview/customer-key-manage)

## Microsoft Purview Customer Lockbox

Customer Lockbox provides an extra layer of control by offering customers the ability to give explicit access authorization for service operations. By demonstrating that procedures are in place for explicit data access authorization, Customer Lockbox can also help organizations meet certain compliance obligations such as HIPAA and FedRAMP.

Customer Lockbox ensures that no one at Microsoft can access customer content to perform a service operation without the customer's explicit approval. Customer Lockbox brings the customer into the approval workflow for requests to access their content. Occasionally, Microsoft engineers are involved during the support process to troubleshoot and fix customer-reported issues. In most cases, issues are fixed through extensive telemetry and debugging tools that Microsoft has in place for its services. However, there can be cases that require a Microsoft engineer to access customer content to determine the root cause and fix the issue. Customer Lockbox requires the engineer to request access from the customer as a final step in the approval workflow. This access gives organizations the option to approve or deny these requests, which gives them direct control over whether a Microsoft engineer can access the organizations' end-user data. Admins can turn on Customer Lockbox in the Microsoft 365 admin center.

When Customer Lockbox is turned on, Microsoft is required to obtain an organization's approval before accessing any of their content.

| Feature | Office 365 E5/A5/G5 | Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW and Microsoft Defender + Purview Suite FLW, and Microsoft 365 E5/A5/F5/G5 Insider Risk Management |
| --- | --- | --- |
| Customer Lockbox | Included | Included |

For more information, see [Customer Lockbox](/en-us/microsoft-365/compliance/customer-lockbox-requests).

## Microsoft Purview Data Connectors

Microsoft provides third-party data connectors that can be configured in the Microsoft Purview portal. For a list of data connectors provided by Microsoft, see the [Third-party data connectors](/en-us/purview/archive-third-party-data) table. This table also summarizes the compliance solutions that you can apply to third-party data after you import and archive data in Microsoft 365, and links to the step-by-step instructions for each connector.

The primary benefit of using Data Connectors (formerly named Microsoft 365 Data Connectors) to import and archive third-party data in Microsoft 365 is that you can apply various Microsoft Purview solutions to the data after importing it. This helps ensure that your organization's non-Microsoft data is in compliance with the regulations and standards that affect your organization.

For data connectors in the Microsoft Purview portal that are provided by a Microsoft partner, your organization needs a business relationship with the partner before you can deploy those connectors.

Data Connectors services are a tenant-level value. Every user intended to benefit from this service must be licensed.

| Feature | Microsoft 365 E5/A5/G5, Microsoft 365 E5/A5/F5/G5 Information Protection & Governance, Microsoft Purview Suite/EDU/GOV/FLW, Microsoft Defender + Purview Suite FLW, Microsoft 365 E5/A5/F5/G5 Insider Risk Management, Microsoft 365 E5/A5/F5/G5 eDiscovery, and Audit | Office 365 E5/A5/G5 |
| --- | --- | --- |
| Data Connectors | Included | Included |

## Microsoft Purview Data Lifecycle & Records Management

[Microsoft Purview Data Lifecycle Management](/en-us/microsoft-365/compliance/manage-information-governance) (formerly Microsoft Information Governance) and [Microsoft Purview Records Management](/en-us/microsoft-365/compliance/insider-risk-management-configure) provide you with tools and capabilities to retain the content that you need to keep and delete the content that you don't need. Often organizations retain and delete content to meet compliance and data regulatory requirements. Deleting content that no longer has business value also helps you manage risk and liability.

Both Data Lifecycle Management and Records Management use retention policies, retention labels, and retention label policies to enforce retention and deletion settings. Additionally, this area includes email archiving functionality.

### Licensing for retention policies

For organization-wide, location-wide, or include/exclude retention policies, the following licenses provide user rights:

- Microsoft 365 E5/A5/G5/E3/A3/G3, Business Premium
- Microsoft Purview Suite/EDU/GOV/FLW
- Microsoft Defender + Purview Suite FLW
- Microsoft 365 E5/A5/F5/G5 Information Protection and Governance
- Office 365 E5/A5/G5/E3/A3/G3

If the retention policy location is an Exchange mailbox, then the following licenses also provide user rights:

- Exchange Plan 2
- Exchange Online Archiving

If the retention policy location is SharePoint or OneDrive for Business, the following licenses also provide user rights:

- SharePoint Plan 2

If the retention policy location is Microsoft Teams chats, channels, or private channels, then the following licenses also provide user rights. The retention or deletion period must be more than 30 days for the plans that are underlined:

- Microsoft 365 E5/G5/A5/E3/G3/A3/F3/F1, Business Basic, Business Standard, and Business Premium
- Office 365 E5/G5/A5/E3/G3/A3/F3/E1/G1
- Microsoft Purview Suite FLW add-on plans
- Microsoft Defender + Purview Suite FLW add-on plans

If the retention policy uses an adaptive policy scope, then one of the following licenses is required to provide user rights:

- Microsoft 365 E5/A5/G5
- Microsoft Purview Suite/EDU/GOV/FLW
- Microsoft Defender + Purview Suite FLW
- Office 365 E5/A5/G5
- Microsoft 365 E5/A5/F5/G5 Information Protection and Governance

If the retention policy applies to Microsoft Copilot interactions, the following licenses provide user rights:

- Microsoft 365 E3/E5 + Microsoft 365 Copilot
- Microsoft 365 E3 + Microsoft Purview Suite + Microsoft 365 Copilot
- Microsoft 365 E3 + Microsoft E5 Information Protection and Governance + Microsoft 365 Copilot

### Licensing for retention labels

For retention label creation, the following licenses provide user rights:

- Microsoft 365 E5/A5/G5/E3/A3/G3/F3/F1/Business Premium
- Microsoft Purview Suite/EDU/GOV/FLW
- Microsoft Defender + Purview Suite FLW
- Microsoft 365 E5/A5/F5/G5 Information Protection and Governance
- Office 365 E5/A5/G5/E3/A3/G3/F3/E1/A1/G1

The following retention label creation settings:

- Start the retention period based on an event type
- Trigger a disposition review at the end of the retention period
- During the retention period mark items as a record or a regulatory record
- After the retention period, automatically change the retention label,

Require these specific licenses to provide users rights:

- Microsoft 365 E5/A5/G5
- Microsoft Purview Suite/EDU/GOV/FLW
- Microsoft Defender + Purview Suite FLW
- Office 365 E5/A5/G5
- Microsoft 365 E5/A5/F5/G5 Information Protection and Governance

### Licensing for retention label policies

Retention labels are applied to files and emails in one of three ways:

- Publishing labels so they are available to end users for manual labeling.
- Auto-applying them through retention label policy configuration.
- Through other application methods such as default labels.

To publish retention labels, the following licenses provide user rights:

- Microsoft 365 E5/A5/G5/E3/A3/G3/F3/F1/Business Premium
- Microsoft Purview Suite/EDU/GOV/FLW
- Microsoft Defender + Purview Suite FLW
- Microsoft 365 E5/A5/F5/G5 Information Protection and Governance
- Office 365 E5/A5/G5/E3/A3/G3/F3/E1/A1/G1

If the publishing location is an Exchange mailbox, then Exchange Online Plan 1 and Plan 2 licenses provide user rights.

If the publishing location is SharePoint Online or OneDrive, SharePoint Online Plan 1 and Plan 2 licenses provide user rights.

The following deployment methods for retention labels require specific licensing:

- Auto-apply to content that contains sensitive information
- Auto-apply to content that contains specific words, phrases, or properties
- Apply a default retention label to a SharePoint document library, folder, or document set
- Using an adaptive policy scope in the retention label policy

The following licenses provide user rights for those deployment methods:

- Microsoft 365 E5/A5/G5
- Microsoft Purview Suite/EDU/GOV/FLW
- Microsoft Defender + Purview Suite FLW
- Microsoft 365 E5/A5/F5/G5 Information Protection and Governance
- Office 365 E5/A5/G5

To auto-apply retention labels using a trainable classifier, the following licenses provide user rights:

- Microsoft 365 E5/A5/G5
- Microsoft Purview Suite/EDU/GOV/FLW
- Microsoft Defender + Purview Suite FLW
- Microsoft 365 E5/A5/F5/G5 Information Protection and Governance

### Licenses for other retention label application methods

To apply a label using an Outlook rule or an Outlook default folder policy, the following licenses provide user rights:

- Microsoft 365 E5/A5/G5/E3/A3/G3/F3/F1/Business Premium
- Microsoft Purview Suite/EDU/GOV/FLW
- Microsoft Defender + Purview Suite FLW
- Microsoft 365 E5/A5/F5/G5 Information Protection and Governance
- Office 365 E5/A5/G5/E3/A3/G3/F3/E1/A1/G1

To apply a retention label using a SharePoint Syntex model, the following licenses provide user rights. Additionally, you will need to purchase the appropriate SharePoint Syntex licenses.

- Microsoft 365 E5/A5/G5
- Microsoft Purview Suite/EDU/GOV/FLW
- Microsoft Defender + Purview Suite FLW
- Microsoft 365 E5/A5/F5/G5 Information Protection and Governance
- Office 365 E5/A5/G5

To use the file plan to maintain retention labels, including import and export, the following licenses provide user rights:

- Microsoft 365 E5/A5/G5
- Microsoft Purview Suite/EDU/GOV/FLW
- Microsoft Defender + Purview Suite FLW
- Microsoft 365 E5/A5/F5/G5 Information Protection and Governance
- Office 365 E5/A5/G5

To use adaptive policies scopes to dynamically target Microsoft Copilot for Microsoft 365 interaction retention policies to specific users and/or retain the exact version of a document shared in a Microsoft Copilot interaction, the following licenses provide user rights:

- Microsoft 365 E5 + Microsoft 365 Copilot
- Microsoft 365 E3 + Microsoft Purview Suite + Microsoft 365 Copilot
- Microsoft 365 E3 + Microsoft 365 E5 Information Protection and Governance + Microsoft 365 Copilot

To use the Priority cleanup policy to apply labels that bypass existing retention or eDiscovery holds, the following licenses provide user rights:

- Microsoft 365 E5/A5/G5
- Microsoft Purview Suite/EDU/GOV/FLW
- Microsoft Defender + Purview Suite FLW
- Microsoft 365 E5/A5/F5/G5 Information Protection and Governance
- Office 365 E5/A5/G5

### Licenses for email archiving

To bulk-import PST files to Exchange Online mailboxes, the following licenses provide user rights:

- Exchange Online P2
- Microsoft 365 E5/A5/G5/E3/A3/G3
- Microsoft Purview Suite/EDU/GOV/FLW
- Microsoft Defender + Purview Suite FLW
- Microsoft 365 E5/A5/F5/G5 Information Protection and Governance
- Office 365 E5/A5/G5/E3/A3/G3

To enable an archive mailbox and auto-expanding archive, the following licenses provide user rights:

- Archive mailbox limited to 50 GB
    - Exchange Online Plan 1
    - Office 365 E1
- Archive mailbox limited to 1.5 TB
    - Exchange Online Archiving
    - Exchange Online Plan 2
    - Microsoft 365 E3/A3/G3
    - Microsoft 365 Business Premium
    - Office 365 E3/A3/G3
- Archive mailbox limited to 3 TB
    - Microsoft 365 E5/A5/G5
    - Office 365 E5/A5/G5
    - Microsoft Purview Suite/EDU/GOV/FLW
    - Microsoft Defender + Purview Suite FLW
    - Microsoft 365 E5/A5/F5/G5 Information Protection and Governance
    - Microsoft 365 F5 Compliance
    - Microsoft 365 F5 Security + Compliance
    - Combination of the eDiscovery & Audit and Insider Risk Management mini suites together with the Information Protection & Governance mini suite

### Which users need a license?

Any user benefiting from the service requires a license. For more information about service terms & conditions, see [Product Terms](https://www.microsoft.com/licensing). Here are examples of users benefiting from the service:

- Users with the following assigned roles found in the Microsoft Purview compliance portal: disposition management, Record Management, Retention Management, View-Only Record Management, View-Only Retention Management.
- SharePoint site owners and members when a retention policy or retention label policy is used on the site. Site visitors do not need a license.
- Microsoft 365 Group owners and members when a retention policy or retention label policy is used on the site, mailbox, or Teams messages.
- For user mailboxes, the user must have the required license assigned.
- Users, SharePoint sites, and Microsoft 365 Groups included in an adaptive policy scope.

For many features, a shared or resource mailbox does not need a license assigned. For features requiring one of the following licenses, a shared, or resource mailbox does need a license assigned to provide usage rights:

- Microsoft 365 E5/A5/G5
- Microsoft Purview Suite/EDU/GOV/FLW
- Microsoft Defender + Purview Suite FLW
- Microsoft 365 E5/A5/F5/G5 Information Protection and Governance
- Office 365 E5/A5/G5

Inactive mailboxes do not require a usage license.

Additionally, shared mailboxes are limited to 50 GB without the need for an Exchange add-on. To increase the size limit to 100 GB, the shared mailbox requires Exchange Online Plan 2 or Exchange Online Archiving + Exchange Online Plan 1.

## Microsoft Data Loss Prevention Endpoint Data Loss Protection (DLP)

[Endpoint data loss prevention](/en-us/microsoft-365/compliance/endpoint-dlp-learn-about) (Endpoint DLP) extends the activity detection and protection capabilities of DLP to sensitive items that are physically stored on Windows 10, Windows 11, and macOS (Catalina 10.15 and higher) devices.

Organizations can use Microsoft Purview Data Loss Prevention (DLP) to detect activity on items determined to be sensitive and to help prevent the unintentional sharing of those items. For more information on DLP, see [Learn about data loss prevention](/en-us/microsoft-365/compliance/dlp-learn-about-dlp).

[Endpoint data loss prevention](/en-us/microsoft-365/compliance/endpoint-dlp-learn-about) (Endpoint DLP) extends the activity detection and protection capabilities of DLP to sensitive items that are physically stored on Windows 10, Windows 11, and macOS (Catalina 10.15 and higher) devices.

| Feature | Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW and Microsoft Defender + Purview Suite FLW, Microsoft 365 E5/A5/F5/G5 Information Protection & Governance |
| --- | --- |
| Endpoint Data Loss Prevention (DLP) | Included |

For more information, see [Get started with Endpoint data loss prevention - Microsoft Purview (compliance) | Microsoft Docs and Learn about data loss prevention - Microsoft Purview (compliance) | Microsoft Docs](/en-us/microsoft-365/compliance/dlp-learn-about-dlp).

With the help of [Microsoft Purview compliance portal](https://sip.compliance.microsoft.com/homepage), Endpoint DLP policies can be scoped to users logging into onboarded devices. Policies are evaluated when a scoped user logs onto an onboarded device. Review the [Microsoft Endpoint DLP interactive guide](https://mslearn.cloudguides.com/guides/Apply%20Microsoft%20Endpoint%20DLP%20policies%20to%20devices) for devices for more details.

For more information about using DLP policies, see [Overview of data loss prevention](/en-us/microsoft-365/compliance/dlp-learn-about-dlp).

## Microsoft Purview Data Loss Prevention (DLP) for cloud apps in the browser

In Microsoft Purview, organizations can implement data loss prevention (DLP) by defining and applying DLP policies. With a DLP policy, admins can apply inline data protection to identify, audit, and protect sensitive data in interactions with cloud apps (unmanaged and managed) in Microsoft Edge for Business.

Using the [Microsoft Purview portal](https://sip.purview.microsoft.com/home), admins can configure DLP policies and scope inline data protections to data sharing with cloud apps in Microsoft Edge for Business. [Learn more about browser data security features and supported locations](/en-us/purview/dlp-browser-dlp-learn).

| Feature | Microsoft 365 E5/A5, Microsoft Purview Suite/EDU/FLW and Microsoft Defender + Purview Suite FLW, Microsoft 365 E5/A5/F5 Information Protection and Governance | Office 365 E5/A5 |
| --- | --- | --- |
| Purview Data Loss Prevention (DLP) inline data protection for data sharing to cloud apps in the browser. | Included | Included |

## Microsoft Purview Data Loss Prevention (DLP) for cloud apps accessed via the network

In Microsoft Purview, organizations can implement data loss prevention (DLP) by defining and applying DLP policies. With a DLP policy, admins can apply inline data protection to identify, monitor, and protect sensitive data sharing at the network level with cloud apps.

Using the [Microsoft Purview portal](https://sip.purview.microsoft.com/home), admins can configure DLP policies and scope inline protections to data sharing with cloud apps across the network. [Learn more about network data security features and supported locations](/en-us/purview/dlp-network-data-security-learn).

These features are pay-as-you-go capabilities. [Learn more about pay-as-you-go capabilities](/en-us/purview/purview-billing-models).

| Feature | Microsoft 365 E5/A5, Microsoft Purview Suite/EDU/FLW and Microsoft Defender + Purview Suite FLW, Microsoft 365 E5/A5/F5 Information Protection and Governance | Office 365 E5/A5 |
| --- | --- | --- |
| Purview Data Loss Prevention (DLP) inline protection for data sharing across the network. | Included | Included |

## Microsoft Purview Data Loss Prevention (DLP) for Teams

With DLP for Teams, organizations can block chats and channel messages that contain sensitive information, such as financial information, personally identifying information, health-related information, or other confidential information.

Senders benefit by having sensitive information in their outgoing chat and channel messages inspected for sensitive information, as configured in the organization's DLP policy.

By default, Teams chat and channel messages are an *enabled Location (workload)* for these DLP features for all users within the tenant. To enable Data Loss Prevention for Teams, the "Microsoft Communications DLP" service must be selected under one of the above licenses in the [Microsoft 365 Administration](https://www.microsoft.com/microsoft-365/business/office-365-administration) portal.

| Feature | Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW and Microsoft Defender + Purview Suite FLW, Microsoft 365 E5/A5/F5/G5 Information Protection and Governance | Office 365 E5/A5/G5 |
| --- | --- | --- |
| Purview Data Loss Prevention (DLP) for Teams | Included |  |

## Microsoft Purview Data Loss Prevention: Data Loss Prevention (DLP) for Exchange Online, SharePoint Online, and OneDrive for Business

For the purposes of this article, a tenant-level service is an online service that is activated in part or in full for all users in the tenant (standalone license and/or as part of a Microsoft 365 or Office 365 plan). Appropriate subscription licenses are required for customer use of online services. To see the options for licensing your users to benefit from Microsoft 365 security features, download the [Microsoft 365 Comparison table for Enterprise and Frontline Workers Plans](https://aka.ms/M365EnterprisePlans) or the [Microsoft 365 Comparison table for Small and Medium Business](https://aka.ms/M365BusinessPlans) Plans.

Some tenant services aren't currently capable of limiting benefits to specific users. To review the terms and conditions governing the use of Microsoft products and Professional Services acquired through Microsoft Licensing programs, see the [Product Terms](https://www.microsoft.com/Licensing/product-licensing/products).

With Microsoft Purview Data Loss Prevention for Exchange Online, SharePoint Online, and OneDrive for Business (formerly named Microsoft Office 365 Data Loss Prevention), organizations can identify, monitor, and automatically protect sensitive information across emails and files (including files stored in Microsoft Teams file repositories).

### Which licenses provide the rights for a user to benefit from the service?

- Microsoft 365 E5/A5/G5/E3/A3/G3, Microsoft 365 Business Premium, SharePoint Online Plan 2, OneDrive for Business (Plan 2), Exchange Online Plan 2
- Office 365 E5/A5/G5/E3/A3/G3
- Microsoft Purview Suite/EDU/GOV/FLW and Microsoft Defender + Purview Suite FLW

### How do users benefit from the service?

Users benefit from DLP for Exchange Online, SharePoint Online, and OneDrive for Business when their emails and files are being inspected for sensitive information, as configured in the organization's DLP policy.

### How is the service provisioned/deployed?

By default, Exchange Online emails, SharePoint sites, and OneDrive accounts are enabled locations (workloads) for these DLP features for all users within the tenant. For more information about using DLP policies, see Overview of data loss prevention.

### How can the service be applied only to users in the tenant who are licensed for the service?

Admins can customize locations (workloads), include users, and exclude users in the Microsoft Purview compliance portal.

### Data loss prevention (DLP) policy tips for Outlook for Microsoft 365

For advanced DLP policy tip support, which makes additional DLP conditions, advanced classifiers, oversharing dialog, and more available, these licenses are required for each scoped user:

- Microsoft 365 E5/A5/G5
- Microsoft Purview Suite/EDU/GOV/FLW and Microsoft Defender + Purview Suite FLW
- Microsoft 365 E5/A5/F5/G5 Information Protection & Governance

For more information, see [Data loss prevention policy tip reference for Outlook for Microsoft 365](/en-us/purview/dlp-ol365-win32-policy-tips).

### Learn more

For more information, see [Learn about data loss prevention](/en-us/purview/dlp-learn-about-dlp).

## Microsoft Purview Data Loss Prevention Graph APIs for Teams Data Loss Prevention (DLP) and for Teams Export

These APIs let developers build Security and Compliance apps that can “listen” to Microsoft Teams messages in near-real time or export teams messages in 1:1/group chat or Teams channels. These APIs enable DLP and other Information Protection and Governance scenarios for both customers and ISVs. Additionally, Microsoft Graph Patch API allows applying DLP actions to Teams messages.

[Data loss prevention (DLP)](/en-us/microsoft-365/compliance/dlp-microsoft-teams) capabilities are widely used in Microsoft Teams, particularly as organizations have shifted to remote work. If your organization has DLP, you can now define policies that prevent people from sharing sensitive information in a Microsoft Teams channel or chat session.

Information protection and governance capabilities are widely used in Microsoft Teams, particularly as organizations have shifted to remote work. With [Teams Export API](/en-us/microsoftteams/export-teams-content), data can be exported to a third-party eDiscovery or Compliance Archiving application to ensure compliance practices are met.

API access is configured at the tenant level. To enable Microsoft Graph APIs for Teams DLP, the “Microsoft Communications DLP” service must be selected under one of the above licenses in the [Microsoft 365 Administration](https://www.microsoft.com/microsoft-365/business/office-365-administration).

| Feature | Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW and Microsoft Defender + Purview Suite FLW, Microsoft 365 E5/A5/F5/G5 Information Protection and Governance | Office 365 E5/A5/G5 |
| --- | --- | --- |
| Purview Data Loss Prevention Graph APIs for Teams Data Loss Prevention (DLP) and for Teams Export | Included |  |

For more information on the seeded capacity and consumption fees, see [Graph requirements for accessing chat messages](/en-us/graph/teams-licenses).

## Microsoft Purview Data Loss Prevention (DLP) for Microsoft Copilot

In Microsoft Purview, organizations can implement data loss prevention by defining and applying DLP policies. With a DLP policy, admins can identify, monitor, and automatically protect sensitive data across different locations. DLP for Microsoft Copilot and Copilot Chat as a location allows organizations to identify and restrict the use of sensitive content in Copilot grounding and Copilot interactions based on sensitive information types and sensitivity labels.

Using the [Microsoft Purview portal](https://purview.microsoft.com/), admins can configure DLP policies and scope Microsoft Copilot as a location. [Learn more about Microsoft Copilot as a policy location](https://go.microsoft.com/fwlink/?linkid=2297950).

| Feature | Microsoft 365 Business Basic/Standard/Premium | Microsoft 365 E3/A3/A1/G3/F3/F1 | Office 365 E3/E1/A3/A1/G3/G1/F3 | Microsoft 365 E5/A5, Microsoft Purview Suite/EDU/FLW and Microsoft Defender + Purview Suite FLW, Microsoft 365 E5/A5/F5 Information Protection and Governance | Office 365 E5/A5 |
| --- | --- | --- | --- | --- | --- |
| Purview Data Loss Prevention (DLP) to restrict Copilot from processing files and emails | Not included | Not included | Not included | Included | Included |
| \*Purview Data Loss Prevention (DLP) to safeguard prompts | Included\* | Included\* | Included\* | Included\* | Included\* |

\*Purview DLP for prompts is available to all users of Microsoft Copilot and Copilot Chat

## Microsoft Purview eDiscovery

eDiscovery (standard) enables you to create eDiscovery cases and assign eDiscovery managers to specific cases. eDiscovery managers can only access the cases of which they're members. eDiscovery (standard) also lets you associate searches and exports with a case and lets you place an eDiscovery hold on content locations relevant to the case.

[eDiscovery (premium)](/en-us/microsoft-365/compliance/overview-ediscovery-20) provides an end-to-end workflow to preserve, collect, analyze, review, and export content that's responsive to your organization's internal and external investigations. It also lets legal teams manage the entire legal hold notification workflow to communicate with custodians involved in a case.

In Microsoft Purview eDiscovery, a custodian refers to the individual whose content is subject to search, hold, or review as part of a legal, regulatory, or investigative process. A custodian is typically an employee or user whose data (e.g., email, documents, Teams messages) may be relevant to the matter under investigation. This is distinct from the IT administrators or compliance officers who perform searches or manage eDiscovery cases. Licensing requirements for eDiscovery vary based on usage. When eDiscovery (premium) features are used, both the user whose data is being analyzed and the administrator performing the analysis must have the appropriate license or add-on. For current licensing requirements, see [Get started with eDiscovery](/en-us/purview/edisc-get-started).

Compliance boundaries are an eDiscovery configuration capability for limiting which content locations and cases eDiscovery managers can access, and don't have separate licensing requirements beyond applicable eDiscovery licensing.

Placing a shared mailbox on hold using Microsoft Purview eDiscovery (standard or premium) is subject to the same licensing requirements as placing a hold directly in Exchange Online—**Exchange Online Plan 2** or **Exchange Online Plan 1 with the Exchange Online Archiving add‑on**. For more information, see [About shared mailboxes in Microsoft 365](/en-us/microsoft-365/admin/email/about-shared-mailboxes?view=o365-worldwide&amp;preserve-view=true).

By default, eDiscovery features are enabled at the tenant level for all users within the tenant when admins assign eDiscovery permissions in the Microsoft Purview compliance portal.

Though some tenant services aren't currently capable of limiting benefits to specific users, appropriate subscription licenses are required for use of each online service. To review the terms and conditions governing the use of Microsoft products and Professional Services acquired through Microsoft Licensing programs, see the [Product Terms](https://www.microsoft.com/licensing).

Here are *examples* of users in your organization benefiting from the service:

- Custodians (any users) that are part of a case that's placed on hold or who are custodians of data sources that are part of a Search, Collection, or Review set.
- Owners and members of a SharePoint site that is on hold or contains content that is part of a Search, Collection, or Review set.
- Owners of Exchange mailboxes that are placed on hold or contain content that is part of a Search, Collection, or Review set.
- Owners and members of Teams chats, channels or private channels that are placed on hold or contain content that is part of a Search, Collection, or Review set.

| Feature | Microsoft 365 E5 + Microsoft 365 Copilot | Microsoft 365 E3 + Microsoft 365 Copilot | Microsoft 365 Purview Suite + Microsoft 365 Copilot^1^Microsoft 365 E5 eDiscovery & Audit + Copilot^1^ | E5/A5/F5/G5, Microsoft Purview Suite/EDU/GOV/FLW, Microsoft 365 E5/A5/F5/G5 eDiscovery and Audit, Office 365 E5/A5/G5 | Microsoft Office 365 E3/A3/G3/F3, Microsoft 365 E3 |
| --- | --- | --- | --- | --- | --- |
| eDiscovery (premium) | Included | Not included | Included | Included | Not included |
| Premium search for Copilot interactions | Included | Not included | Included | Not included | Not included |
| eDiscovery content search, legal hold, export search results for Copilot interactions | Included | Included | Included | Not included | Included |
| eDiscovery (standard) for sites and files | Included | Included | Included | Included | Included |
| eDiscovery (standard) for email | Included | Included | Included | Included | Included |

^1^ Requires Microsoft 365 E3.

For more information about eDiscovery, check out the following resources:

- Comparison of key capabilities: [Microsoft Purview eDiscovery Solutions](/en-us/purview/ediscovery).
- Any user benefiting from the service requires a license. For more information about service terms & conditions, see [Product Terms](https://www.microsoft.com/licensing/default).
- For information regarding eDiscovery and non-custodial data sources, see [Add non-custodial data sources to an eDiscovery (premium) case](/en-us/purview/ediscovery-non-custodial-data-sources).
- eDiscovery administrators can select specific users as data custodians for a case by using the built-in custodian management tool in eDiscovery (premium) as described in [Add custodians to an eDiscovery (premium) case](/en-us/purview/ediscovery-add-custodians-to-case).

## Microsoft Purview for agentic workloads

Microsoft Purview security and compliance capabilities for agents on Microsoft Foundry and Entra-connected AI apps will be supported by Microsoft 365 E7 and Agent365 SKUs.

## Microsoft Purview Information Barriers

Information Barriers are policies that an admin can configure to prevent individuals or groups from communicating with each other. This is useful if, for example, one department is handling information that shouldn't be shared with other departments, or a group needs to be prevented from communicating with outside contacts. Information barrier policies also prevent lookups and discovery. This means that if you attempt to communicate with someone you shouldn't be communicating with, you won't find that user in the people picker.

Users benefit from the advanced compliance capabilities of information barriers when they're restricted from communicating with others. Information barriers policies can be defined to prevent a certain segment of users from communicating with each or allow specific segments to communicate only with certain other segments. For more information on defining information barrier policies, see [Define information barrier (IB) policies](/en-us/microsoft-365/compliance/information-barriers-policies). While defining IB Policy (Block or Allow), users belonging to segments defined under "Assigned Segments" require licenses.

For more information about information barriers, see [Learn about information barriers | Microsoft Learn](/en-us/purview/information-barriers).

## Microsoft Purview Information Protection

This feature lets SharePoint Online document library owners set a new type of protection label on document libraries. This protection label is applied automatically to all unlabeled files or files that don’t have an existing label-based protection applied.

When files with these labels are downloaded from SharePoint Online, protection is applied. Only users authorized to view the file in SharePoint Online will be able to view the downloaded file. Further, if the user’s permissions are removed from the document or document library, the downloaded copy becomes inaccessible.

| Feature | Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW and Microsoft Defender + Purview Suite FLW, Microsoft 365 E5/A5/F5/G5 Information Protection and Governance and SharePoint Advanced Management |
| --- | --- |
| Configure SharePoint with a sensitivity label to extend permissions to downloaded documents | Included |

For more information, see [Configure SharePoint with a sensitivity label to extend permissions to downloaded documents | Microsoft Learn](/en-us/purview/sensitivity-labels-sharepoint-extend-permissions).

## Microsoft Purview Information Protection Advanced Message Encryption

Microsoft Purview Advanced Message Encryption helps customers meet compliance obligations that require more flexible controls over external recipients and their access to encrypted emails. With Purview Advanced Message Encryption, admins can control sensitive emails shared outside the organization by using automatic policies that can detect sensitive information types (for example, personally identifying information, or financial or health IDs), or they can use keywords to enhance protection by applying custom email templates and expiring access to encrypted emails through a secure web portal. Additionally, admins can further control encrypted emails accessed externally through a secure web portal by revoking access at any time. Message senders benefit from the added control over sensitive emails provided by Advanced Message Encryption. Admins create and manage Advanced Message Encryption policies in the Exchange admin center under **Mail flow &gt; Rules**. By default, these rules apply to all users in the tenant. For more information about setting up new Message Encryption capabilities, see [Set up new Office 365 Message Encryption capabilities](/en-us/purview/set-up-new-message-encryption-capabilities).

### Feature availability

| Feature | Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW and Microsoft Defender + Purview Suite FLW, and Microsoft 365 E5/A5/F5/G5 Information Protection and Governance | Office 365 E5/A5/G5 |
| --- | --- | --- |
| Advanced Message Encryption | Included | Included |

## Microsoft Purview Information Protection: Data classification analytics: Overview Content & Activity Explorer

Data classification analytic capabilities are available within Microsoft Purview compliance portal. Overview shows the locations of digital content and most common sensitive information types and labels present. Content Explorer provides visibility into amount and types of sensitive data and allows users to filter by label or sensitivity type to get a detailed view of locations where the sensitive data is stored. Activity Explorer show activities related to sensitive data and labels, such as label downgrades or external sharing that could expose your content to risk.

Activity Explorer provides a single pane of glass for admins to get visibility about activities that are related to sensitive information that's being used by end users. These data include label activities, data loss prevention (DLP) logs, auto-labeling, Endpoint DLP and more.

Content Explorer provides admins the ability to index the sensitive documents that are stored within supported Microsoft 365 workloads and identify the sensitive information that they're storing. In addition, Content Explorer helps identify documents that are classified with sensitivity and retention labels.

Information protection and compliance admins can access the service to get access to these logs and indexed data to understand where sensitive data are stored, and which activities are related to this data and performed by end users.

Microsoft Purview Posture Reports provide pre-built reports that surface key insights about your organization's information protection and data loss prevention performance, based on a rolling 30-day data window. Information Protection reports cover sensitivity label distribution and adoption, auto-labeling policy coverage, and sensitivity label activity. Data Loss Prevention reports highlight the most triggered DLP rules, highest-volume policies, and top policy violators. Posture Reports are accessible in the [Microsoft Purview portal](https://purview.microsoft.com/) under Information Protection &gt; Reports, Data Loss Prevention &gt; Reports, or DSPM &gt; Reports.

While Data classification analytics (Content & Activity Explorer interfaces) requires E5/A5/G5 licensing, the underlying data aggregation continues for E3/A3/G3 tenants to support analytics and compliance scenarios.

### Feature availability

| Feature | Microsoft 365 E5/A5/G5, Microsoft 365 E5/A5/G5 Compliance, Microsoft 365 E5/A5/G5 Information Protection & Governance | Office 365 E5 |
| --- | --- | --- |
| Data classification analytics | Included | Included |

| Feature | Microsoft 365 E3/A3/G3 | Office 365 E3/A3/G3 |
| --- | --- | --- |
| Content Explorer data aggregation | Included | Included |

## Microsoft Purview Information Protection Double Key Encryption

[Double Key Encryption](https://aka.ms/dke) (formerly named Double Key Encryption for Microsoft 365) lets you protect your highly sensitive data to meet specialized requirements and maintain full control of your encryption key. Double Key Encryption uses two keys to protect your data, with one key in your control and the second key stored securely by Microsoft Azure. To view the data, you must have access to both keys. Since Microsoft can access only one key, your key and also your data are unavailable to Microsoft, ensuring that you have full control over the privacy and security of your data.

Users benefit from Double Key Encryption by being able to migrate their encrypted data to the cloud, which prevents third-party access as long as the key remains in control of the users. Users can protect and consume Double Key Encrypted content similar to any other sensitivity label protected content.

| Feature | Microsoft 365 E5/A5/G5 | Microsoft 365 E5/A5/F5/G5 Information Protection and Governance | Microsoft Purview Suite/EDU/GOV/FLW | Microsoft Defender + Purview Suite FLW | Azure Information Protection Premium P2, including EMS E5 |
| --- | --- | --- | --- | --- | --- |
| Double Key Encryption | Included | Included | Included | Included | Included |

To assign encryption keys to data within an Office 365 and/or Microsoft 365 organization for licensed users, follow the Double Key Encryption deployment instructions https://aka.ms/dke.

## Microsoft Purview Information Protection Message Encryption

Microsoft Purview Message Encryption is a service built on Azure Rights Management (Azure RMS) that lets you send encrypted email to people inside or outside your organization, regardless of the destination email address (Gmail, Yahoo! Mail, Outlook.com, etc.).

To view encrypted messages, recipients can either get a one-time passcode and sign in with a Microsoft account, or sign in with a work or school account associated with Office 365. Recipients can also send encrypted replies. They don't need a subscription to view encrypted messages or send encrypted replies.

Message senders benefit from the added control over sensitive emails provided by Office 365 Message Encryption.

### Feature availability

| Feature | Microsoft 365 F3/E3/A3/G3/E5/A5/G5 and Microsoft Business Premium | Office 365 A1/E3/A3/G3/E5/A5/G5^1^ |
| --- | --- | --- |
| Message Encryption | Included | Included |

^1^ Azure Information Protection Plan 1 also provides the rights for an organization to benefit from Office 365 Message Encryption when added to the following plans: Exchange Online Kiosk, Exchange Online Plan 1, Exchange Online Plan 2, Office 365 F3, Microsoft 365 Business Basic, Microsoft 365 Business Standard, or Office 365 Enterprise E1.

## Microsoft Purview Information Protection sensitivity labeling

Information Protection helps organizations discover, classify, label, and protect sensitive documents, emails and meetings, and groups and sites. Admins can define rules and conditions to apply labels automatically, users can apply labels manually, or a combination of the two can be used—where users are given recommendations on applying labels.

Users benefit by having the ability to create, manually apply or automatically apply sensitivity labels, and consume content that has sensitivity labels applied.

By default, Information Protection features are enabled at the tenant level for all users within the tenant. This means the administrator creating and managing Information Protection features must have the appropriate licenses for the following subscription plans to configure the functionality. Similarly, end users also need the appropriate licenses to use the functionality in their respective client applications. For more information, see [Create and configure sensitivity labels and their policies](/en-us/purview/create-sensitivity-labels?view=o365-worldwide&amp;preserve-view=true) or [Apply a sensitivity label to content automatically](/en-us/purview/apply-sensitivity-label-automatically?view=o365-worldwide&amp;preserve-view=true).

Scanner‑based discovery is supported with a Microsoft 365 E3 license. Sensitivity labeling, including automatic or policy‑based labeling, requires a Microsoft 365 E5 license or Microsoft 365 Information Protection and Governance (IPG).

**Licensing note**: The RMS Connector is used to integrate on‑premises workloads with Microsoft Purview Information Protection. Licensing requirements depend on the Information Protection features being used.

| Feature | Microsoft 365 E5/A5/G5/E3/A3/G3/F1/F3/Business Premium | OneDrive for Business (Plan 2) | Enterprise Mobility + Security E3/E5 | Office 365 E5/A5/E3/A3 | AIP Plan 1, AIP Plan 2 |
| --- | --- | --- | --- | --- | --- |
| Manual Sensitivity Labeling | Included | Included | Included | Included | Included |

| Feature | Microsoft 365 E5/A5/G5, Microsoft Purview Suite (Information Protection for Office 365 - Premium)/EDU/GOV/FLW, Microsoft Defender + Purview Suite FLW, Microsoft 365 E5/A5/F5/G5 Information Protection and Governance | Office 365 E5/A5 |
| --- | --- | --- |
| Manual Sensitivity Labeling for scheduled meetings | Included | Included |

| Feature | Microsoft 365 E5/A5/G5 + Teams Premium, Microsoft Purview Suite/EDU/GOV/FLW + Teams Premium, Microsoft Defender + Purview Suite FLW + Teams Premium, Microsoft 365 E5/A5/F5/G5 Information Protection and Governance | Office 365 E5/A5 + Teams Premium |
| --- | --- | --- |
| Manual Sensitivity Labeling for Teams online meetings | Included | Included |

| Feature | Microsoft 365 E5/A5/G5/E3/A3/G3/F1/F3/Business Premium + Microsoft 365 Copilot | OneDrive for Business (Plan 2) + Microsoft 365 Copilot | Enterprise Mobility + Security E3/E5 + Microsoft 365 Copilot | Office 365 E5/A5/E3/A3 + Microsoft 365 Copilot | AIP Plan 1, AIP Plan 2 + Microsoft 365 Copilot |
| --- | --- | --- | --- | --- | --- |
| Inheriting labels from input to output for Microsoft 365 | Included | Included | Included | Included | Included |

| Feature | Microsoft 365 E5/A5/G5, Microsoft Purview Suite/GOV/FLW, Microsoft Defender + Purview Suite FLW, Microsoft 365 E5 Information Protection and Governance | Office 365 E5/A5/G5 |
| --- | --- | --- |
| Client and service-side automatic sensitivity labeling | Included | Included |

| Feature | Enterprise Mobility + Security E5/A5/G5 |
| --- | --- |
| Client-side automatic sensitivity labeling only | Included |

| Feature | Microsoft 365 E5/A5/G5, Microsoft Purview Suite/GOV/FLW, Microsoft Defender + Purview Suite FLW, Microsoft 365 E5/A5/G5 Information Protection and Governance | Office 365 E5/A5/G5 | Enterprise Mobility + Security E5/A5/G5 |
| --- | --- | --- | --- |
| Client-side labeling to apply S/MIME signing or encryption as a result of applying a label, manually or automatically | Included | Included | Included |

| Feature | Microsoft 365 E5/A5/G5/E3/A3/G3/F1/F3/Business Premium | Enterprise Mobility + Security E3/E5 |
| --- | --- | --- |
| Apply and view sensitivity labels in Power BI and to protect data when it's exported from Power BI to Excel, PowerPoint, or PDF | Included | Included |

| Feature | Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW, Microsoft Defender + Purview Suite FLW, Microsoft 365 E5/A5/G5/F5 Information Protection and Governance | Office 365 E5/A5/G5 |
| --- | --- | --- |
| Apply default sensitivity labeling for SharePoint Document library | Included | Included |

| Feature | Microsoft 365 E5/A5/G5, Microsoft 365 A5/E5/F5/G5 Information Protection and Governance | Office 365 E5/A5/G5 |
| --- | --- | --- |
| Apply conditional access policies via authentication context to SharePoint sites using Sensitivity Labels | Included | Included |

| Feature | Microsoft 365 E5/A5/G5, Microsoft Purview Suite/GOV/FLW, Microsoft Defender + Purview Suite FLW, Microsoft 365 E5 Information Protection and Governance | Office 365 E5/A5/G5 |
| --- | --- | --- |
| Configure dynamic watermarking for sensitivity labels | Included | Included |

For information on how a user can benefit from the [AIPService](/en-us/powershell/azure/aip/overview) PowerShell module to administer the Azure Rights Management protection service for Azure Information Protection, see [Information Protection](/en-us/powershell/azure/aip/overview).

For information on how to create and publish sensitivity labels, [see](/en-us/microsoft-365/compliance/create-sensitivity-labels#publish-sensitivity-labels-by-creating-a-label-policy).

When using the Microsoft Purview information protection scanner (formerly known as AIP scanner and accessible now via the Purview Compliance Portal) feature, policies can be scoped to specific groups or users and registries can be edited to prevent unlicensed users from running classification or labeling features.

- [Learn about the Microsoft Purview Information Protection scanner - Microsoft Purview (compliance) | Microsoft Learn](/en-us/microsoft-365/compliance/deploy-scanner)
- [Get started with the Microsoft Purview Information Protection scanner - Microsoft Purview (compliance) | Microsoft Learn](/en-us/microsoft-365/compliance/deploy-scanner-prereqs)
- [Azure Information Protection service description - Service Descriptions | Microsoft Docs](/en-us/office365/servicedescriptions/azure-information-protection)
- For information on how a user can benefit from the [AIPService](/en-us/powershell/azure/aip/overview) PowerShell module to administer the Azure Rights Management protection service for Azure Information Protection, see [Azure Information Protection](/en-us/powershell/azure/aip/overview).
- For more information, see: [Azure Information Protection service description](/en-us/office365/servicedescriptions/azure-information-protection)

Note

You can also apply conditional access policies via authentication context to SharePoint sites directly via [Set-SPOSite](https://sip.compliance.microsoft.com/homepage) PowerShell cmdlet and the following licenses provide user rights:

- Microsoft 365 E5/A5/G5
- Microsoft Purview Suite/FLW
- Microsoft 365 E5 Information Protection and Governance
- Office 365 E5/A5/G5
- Microsoft Syntex - SharePoint Advanced Management

Note

In addition to the licensing information above:

- A standard/Plan 1 license must be *assigned* in addition to the premium/P2 license for users to have access to sensitivity labeling for Information Protection for Office 365 and AIP, even if the premium licenses/Plan 2 are assigned. For example, if Information Protection for Office 365 Premium is assigned to a user, that user must also have Information Protection for Office 365 Standard assigned for sensitivity labeling to be available. And if AIP P2 is assigned to a user, that user must also have AIP P1 assigned.
- Power BI is included with Microsoft 365 E5/A5/G5; in all other plans, Power BI must be licensed separately.
- For user benefit information regarding automatic classification based on Machine Learning (trainable classifiers), see [Data Lifecycle Management](/en-us/purview/manage-data-governance) and/or [Records Management](/en-us/purview/records-management).

## Microsoft Purview Insider Risk Management

Insider Risk Management (formerly named Microsoft 365 Insider Risk Management) is a solution that helps minimize internal risks by letting you detect, investigate, and take action on risky activities in your organization.

Custom policies allow you to detect and take action on malicious and inadvertently risky activities in your organization, including escalating cases to Microsoft Purview eDiscovery (Premium) (formerly named Microsoft Advanced eDiscovery), if needed. Risk analysts in your organization can quickly take appropriate actions to make sure users are compliant with your organization's compliance standards. Users benefit by having their activities monitored for risk. Insider Risk Management policies must be created in the Microsoft Purview compliance portal and assigned to users.

| Feature | Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW and Microsoft Defender + Purview Suite FLW, and Microsoft 365 E5/A5/F5/G5 Insider Risk Management |
| --- | --- |
| Insider Risk Management | Included |

For more information, see [Get started with insider risk management](/en-us/microsoft-365/compliance/insider-risk-management-configure).

## Microsoft Purview Insider Risk Management Forensic Evidence

[Forensic evidence](/en-us/microsoft-365/compliance/insider-risk-management-forensic-evidence) is an opt-in, capacity add-on feature in Microsoft Purview Insider Risk Management that gives security teams visual insights into potential insider data security incidents, with user privacy built in.

Customers can purchase the forensic evidence add-on in units of 100 GB per month. The purchased capacity will be metered based on forensic evidence ingestion at the tenant level for the users scoped in forensic evidence policies configured by admins.

Customers can access the service in the Microsoft Purview compliance portal.

You can [learn more about forensic evidence in our technical documentation](/en-us/microsoft-365/compliance/insider-risk-management-forensic-evidence).

## Messaging

To stay informed of upcoming changes, including new and changed features, planned maintenance, or other important announcements, visit the Message Center. For more information, see [Message center](/en-us/microsoft-365/admin/manage/message-center).

## Licensing terms

For licensing terms and conditions for products and services purchased through Microsoft Commercial Volume Licensing Programs, see the [Product Terms site](https://www.microsoft.com/licensing/terms/).

## Accessibility

Microsoft remains committed to the security of your data and the [accessibility](https://www.microsoft.com/trust-center/compliance/accessibility) of our services. For more information, see the [Microsoft Trust Center](https://www.microsoft.com/trust-center) and the [Office Accessibility Center](https://support.office.com/article/ecab0fcf-d143-4fe8-a2ff-6cd596bddc6d).
