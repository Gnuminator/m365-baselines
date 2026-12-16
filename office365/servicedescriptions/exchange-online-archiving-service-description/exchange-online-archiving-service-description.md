---
source: https://learn.microsoft.com/office365/servicedescriptions/exchange-online-archiving-service-description/exchange-online-archiving-service-description
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "NtU66y/9aJDOs5OnXj7s4jexSFQ="
last_modified: Fri, 04 Dec 2026 04:11:47 GMT
learn_updated_at: 2026-12-02T21:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/office365/servicedescriptions/exchange-online-archiving-service-description/exchange-online-archiving-service-description
sha256: 9b27666e3662ea7c4d740a731f3b43890ec882c57cb0712c6ce2d18b6dc38139
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Exchange Online Archiving service description - Service Descriptions

Microsoft Exchange Online Archiving is a Microsoft 365 cloud-based, enterprise-class archiving solution for organizations that have deployed a [supported version of Exchange Server](/en-us/exchange/plan-and-deploy/supportability-matrix), or subscribe to certain Exchange Online or Microsoft 365 plans. Exchange Online Archiving assists organizations with archiving, compliance, regulatory, and Microsoft Purview eDiscovery challenges.

As a Microsoft online service, Exchange Online Archiving is designed to help meet the need for robust security, reliability, and user productivity. For more information about Microsoft 365, including features common to all Microsoft online services, see [Microsoft 365 and Office 365 platform service description](../office-365-platform-service-description/office-365-platform-service-description).

## Available plans

For detailed plan information on subscriptions that enable users for Exchange Online Archiving, see the [Microsoft 365 business plan comparison](https://aka.ms/M365BusinessPlans) and [Microsoft 365 Enterprise plan comparison](https://aka.ms/M365EnterprisePlans).

## Exchange Online Archiving plans

For detailed plan information on subscriptions that enable users for Exchange Online Archiving, see [Exchange Online Archiving](https://www.microsoft.com/microsoft-365/exchange/microsoft-exchange-online-archiving-email).

Exchange Online Archiving is available through the following plans.

| Plan | Description |
| --- | --- |
| **Exchange Online Archiving for Exchange Server** | Cloud-based archive for users with primary mailboxes on a [supported version of Exchange Server](/en-us/exchange/plan-and-deploy/supportability-matrix).  If you want to add a cloud-based archive to a primary mailbox that's located on an on-premises Exchange server, you need to configure a hybrid deployment. For more information about hybrid deployments, see [Exchange Server hybrid deployments](/en-us/exchange/exchange-hybrid). |
| **Exchange Online Archiving for Exchange Server (via Enterprise CAL Suite)** | Cloud-based archive for users with primary mailboxes on a [supported version of Exchange Server](/en-us/exchange/plan-and-deploy/supportability-matrix). For details, see [Client Access Licenses and Management Licenses](https://www.microsoft.com/licensing/product-licensing/client-access-license). |
| **Exchange Online Archiving for Exchange Online** | Cloud-based archive and in-place hold as an add-on for the following plans^1,2,3^: • Exchange Online Plan 1  • Exchange Online Kiosk  • Microsoft 365 Business Basic  • Microsoft 365 Business Standard  • Office 365 E1  • Office 365 A1  • Office 365 G1  • Office 365 F3  • Microsoft 365 F3  Note that the following plans already include archiving and don't require Exchange Online Archiving as an add-on:  • Exchange Online Plan 2  • Microsoft 365 Business Premium  • Microsoft 365 E3  • Microsoft 365 E5  • Microsoft 365 F5 Compliance  • Office 365 A3  • Office 365 A5  • Office 365 E3  • Office 365 E5  For details on the archiving capabilities of Exchange Online mailboxes, see [Archive features in Exchange Online Archiving](archive-client-and-compliance-&amp;-security-feature-details?tabs=Archive-features). For details on storage limits for Exchange online mailboxes, see [Exchange Online limits - Service Descriptions](/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits#storage-limits) |

^1^ A hybrid deployment isn't required for cloud-only organizations where no mailboxes are located on an on-premises Exchange server. However, if on-premises mailboxes exist, then hybrid deployment is required. ^2^ For more information, see [Exchange Online limits](/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits). Exchange Online Archiving for Exchange Online add-on adds auto-expanding archiving and [In-Place Hold and Litigation Hold](/en-us/exchange/security-and-compliance/in-place-and-litigation-holds). ^3^ Includes GCC, GCC-High, and DoD plans for US Government.

Looking for information about all Microsoft 365 plans? Microsoft 365 is available in various plans to best meet the needs of your organization. For information about different plans, including standalone plan options and information on moving from one plan to another, see [Office 365 plan options](../office-365-platform-service-description/office-365-plan-options).

For more information about different plans, see the [full subscription comparison table](https://go.microsoft.com/fwlink/?linkid=2139145).

Tip

You can export, save, and print pages in the service descriptions. Learn how to [**export content search results**](/en-us/microsoft-365/compliance/export-search-results).

## Feature availability across Exchange Online Archiving plans

The following table lists the major Exchange Online Archiving features available across plans (certain caveats apply). This table might change without notice. For more information, see the footnotes. For the most up-to-date, complete list of features, see [Powerful tools to support your enterprise](https://products.office.com/business/compare-more-office-365-for-business-plans).

| Feature | Exchange Online Archiving for Exchange Server^1^ | Exchange Online Archiving for Exchange Online^2^ |
| --- | --- | --- |
| [**Archive features in Exchange Online Archiving**](/en-us/Exchange/clients-and-mobile-in-exchange-online/archive-client-and-compliance-&amp;-security-feature-details?tabs=Archive-features) |  |  |
| Archive mailbox | Yes | Yes |
| Move messages using archive policy | Yes | Yes |
| Import data to the archive | Yes | Yes |
| Deleted item recovery | Yes | Yes |
| Deleted mailbox recovery | Yes | Yes |
| Mailbox backup | Yes | Yes |
| [**Client features in Exchange Online Archiving**](/en-us/Exchange/clients-and-mobile-in-exchange-online/archive-client-and-compliance-&amp;-security-feature-details?tabs=Client-features) |  |  |
| Outlook^3^ | Yes | Yes |
| Outlook on the web | No^7^ | Yes |
| [**Compliance and security features in Exchange Online Archiving**](/en-us/Exchange/clients-and-mobile-in-exchange-online/archive-client-and-compliance-&amp;-security-feature-details?tabs=Compliance-and-security-features) |  |  |
| Outlook^3^ | Yes | Yes |
| Outlook on the web | No^7^ | Yes |
| Retention policies | Yes | Yes |
| In-Place Hold and Litigation Hold^6^ | Yes | Yes |
| In-Place eDiscovery | No^8^ | Yes |
| Encryption between on-premises servers and Exchange Online Archiving | Yes | Yes |
| Encrypting between clients and Exchange Online Archiving | Yes | Yes |
| Encryption: S/MIME and PGP | Yes | Yes |
| IRM using Azure Information Protection | No | No^4^ |
| IRM using Windows Server AD RMS | Yes^5^ | Yes^5^ |
| Auditing | Yes | Yes |

^1^ User mailboxes must reside on a [supported version of Exchange Server](/en-us/exchange/plan-and-deploy/supportability-matrix). ^2^ An Archive Mailbox can be used only to archive mail for a single user or entity for which a license has been applied. Using an Archive Mailbox as a means to store mail from multiple users or entities is prohibited. For example, IT administrators can't create shared mailboxes and have users copy (through the Cc or Bcc field, or through a transport rule) a shared mailbox for the explicit purpose of archiving. ^3^ For a list of supported Microsoft Outlook versions, see [Client features in Exchange Online Archiving](archive-client-and-compliance-&amp;-security-feature-details?tabs=Client-features). ^4^ Azure Information Protection isn't included, but can be purchased as a separate add-on and will enable the supported Information Rights Management (IRM) features. Some Azure Information Protection features require a subscription to Microsoft 365 Apps for enterprise, which isn't included with Microsoft 365 Business Basic, Microsoft 365 Business Standard, Office 365 Enterprise E1, Office 365 Education, or Office 365 Enterprise F3. ^5^ Windows Server AD RMS is an on-premises server that must be purchased and managed separately in order to enable the supported IRM features. ^6^ When you put a mailbox on In-Place Hold or Litigation Hold, the hold is placed on both the primary and the archive mailbox.^7^ This feature has been discontinued. For more information, see [Retirement of cloud archive mailbox access by using Exchange Server on-premises OWA](https://techcommunity.microsoft.com/blog/exchange/retirement-of-cloud-archive-mailbox-access-by-using-exchange-server-on-premises-/4405432). ^8^ This capability is no longer supported in current Exchange hybrid deployments. As a result, organizations must now conduct separate searches for on-premises and cloud mailboxes.

## Licensing terms

For licensing terms and conditions for products and services purchased through Microsoft Commercial Volume Licensing Programs, see the [Product Terms site](https://www.microsoft.com/licensing/terms/).

## Messaging

To keep track of upcoming changes, including new and changed features, planned maintenance, or other important announcements, visit the Message Center. For more information, see [Message center](/en-us/microsoft-365/admin/manage/message-center).

## Accessibility

Microsoft remains committed to the security of your data and the [accessibility](https://www.microsoft.com/trust-center/compliance/accessibility) of our services. For more information, see the [Microsoft Trust Center](https://www.microsoft.com/trust-center) and the [Office Accessibility Center](https://support.office.com/article/ecab0fcf-d143-4fe8-a2ff-6cd596bddc6d).

## Learn more

For technical information about Exchange Online Archiving, check out the following resources:

- Learn how to use the Microsoft Purview compliance portal to enable archive mailboxes to support your organization's message retention, eDiscovery, and hold requirements: [Enable archive mailboxes in the Security & compliance portal](/en-us/microsoft-365/compliance/enable-archive-mailboxes).
- Learn about the archive features available in Microsoft Exchange Online Archiving: [Archive features in Exchange Online Archiving - Service Descriptions](archive-client-and-compliance-&amp;-security-feature-details?tabs=Archive-features).
- Learn how to create an archiving and deletion policy in Microsoft 365 that automatically moves items to a user's archive mailbox: [Set up an archive and deletion policy for mailboxes in your organization - Microsoft 365 Compliance](/en-us/microsoft-365/compliance/set-up-an-archive-and-deletion-policy-for-mailboxes).
- To find the Exchange Online limits for various service areas, including address book, mailbox storage, and reporting and message trace limits, see [Exchange Online limits - Service Descriptions](/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits).
- Administrators can learn about recovery options for deleted messages and high-level methods that Exchange Online uses to protect mailbox data: [Back up email in Exchange Online](/en-us/exchange/back-up-email).
- Administrators can search for and recover deleted email messages in a user's mailbox: [Recover deleted messages in a user's mailbox in Exchange Online](/en-us/exchange/recipients-in-exchange-online/manage-user-mailboxes/recover-deleted-messages).

### Requirements

To use Exchange Online Archiving for Exchange Server, user mailboxes must reside on a [supported version of Exchange Server](/en-us/exchange/plan-and-deploy/supportability-matrix).

### User subscriptions

Each user who accesses the Exchange Online Archiving service must have an Exchange Online Archiving subscription. Each email archive subscription can be used only for storage of one user's messaging data.

### Federated identity and single sign-on

Administrators can use a single sign-on approach to authentication with on-premises Active Directory. To achieve this, administrators can configure on-premises Active Directory Federation Services to federate with the Microsoft Federation Gateway. After Active Directory Federation Services is configured, all users whose identities are based on the federated domain can use their existing corporate sign in to automatically authenticate to Office 365.

### Archive storage quota

Administrators can't adjust the storage quota. The archiving feature (called *auto-expanding archiving*) provides more storage space in archive mailboxes, up to a maximum of 1.5 TB. Each Exchange Online Archiving subscriber initially receives 100 GB of storage in the archive mailbox. Extra storage space is automatically added when the auto-expanding archiving feature is turned on and when the 100-GB storage capacity is reached.

Important

Administrators can't adjust the storage quota.

## Auto-expanding archiving

The archiving feature called *auto-expanding archiving* provides extra storage space in archive mailboxes. Each Exchange Online Archiving subscriber initially receives 100 GB of storage in the archive mailbox. When auto-expanding archiving is turned on, additional storage space is automatically added when the 100-GB storage capacity is reached. This incremental addition of storage space continues until the archive storage reaches 1.5 TB. In Exchange hybrid deployments, auto-expanding archiving is only supported for cloud-based archive mailboxes when the on-premises user's mailbox resides on a [supported version of Exchange Server](/en-us/exchange/plan-and-deploy/supportability-matrix). For more information, see [Overview of auto-expanding archiving](/en-us/microsoft-365/compliance/autoexpanding-archiving).

Important

Auto-expanding archiving isn't supported for mailboxes residing on Exchange Server 2010. Auto-expanding archive is only supported for mailboxes used for individual users or shared mailboxes with a growth rate *that doesn't exceed 1 GB per day*. Using journaling, transport rules, or auto-forwarding rules to copy messages to Exchange Online Archiving for the purposes of archiving isn't permitted. A user's archive mailbox is intended for just that user. Microsoft reserves the right to deny additional archive storage in instances where a user's archive mailbox is used to store archive data for other users or in other cases of inappropriate use.
