---
source: https://learn.microsoft.com/exchange/new-features/feature-availability
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "u2m6Sv56hwg87bz8W0YGJNQGtN4="
last_modified: Sat, 05 Dec 2026 03:29:10 GMT
learn_updated_at: 2026-05-29T16:19:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/new-features/feature-availability
sha256: 1817cfb93aec89dab66e3681bcaaa25a9117a14d574c7b387c7a1dc4c95c56c4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Feature availability for Exchange Server

**APPLIES TO:**![yes-img-16](../exchangeserver/media/yes.png)2016 ![yes-img-19](../exchangeserver/media/yes.png)2019 ![yes-img-se](../exchangeserver/media/yes.png)Subscription Edition

The following table lists the major Exchange Server features available across different supported versions (certain caveats apply--see the footnotes for further information--this table may change without notice).

| Feature | Description | Exchange Server 2013 | Exchange Server 2016 | Exchange Server 2019 / Subscription Edition |
| --- | --- | --- | --- | --- |
| [Anti-spam and anti-malware protection](/en-us/exchange/antispam-and-antimalware/antispam-and-antimalware) | Built-in anti-spam and anti-malware protection | Yes | Yes | Yes |
|  | Customize anti-spam and anti-malware policies | Yes^via PowerShell^ | Yes^via PowerShell^ | Yes^via PowerShell^ |
|  | Quarantine - administrator management | Yes | Yes | Yes |
|  | Quarantine - end-user self-management | Yes | Yes | Yes |
| [Clients and mobile devices](/en-us/exchange/clients-and-mobile-in-exchange-online/clients-and-mobile-in-exchange-online) | Outlook for Windows and Mac¹ | Yes | Yes | Yes |
|  | Outlook on the web¹ | Yes | Yes | Yes |
|  | Outlook for iOS and Android¹ | Yes | Yes | Yes |
|  | Outlook add-ins and Outlook MAPI² | Yes | Yes | Yes |
|  | [Web Parts](/en-us/exchange/using-outlook-web-app-web-parts-exchange-2013-help) | Yes | Yes | Yes |
|  | Exchange ActiveSync | Yes | Yes | Yes |
|  | SMTP, POP and IMAP | Yes | Yes | Yes |
|  | EWS application support | Yes | Yes | Yes |
| [Exchange Online setup and administration](/en-us/exchange/architecture/client-access/exchange-admin-center) | Exchange admin center access | Yes | Yes | Yes |
|  | Remote Windows PowerShell access | Yes | Yes | Yes |
|  | ActiveSync policies for mobile devices | Yes | Yes | Yes |
|  | [Usage reporting](/en-us/exchange/monitoring/monitoring) | Yes | Yes | Yes |
| [High availability](/en-us/exchange/high-availability/high-availability) and business continuity | Database availability groups | Yes | Yes | Yes |
|  | [Deleted mailbox and deleted item recovery](/en-us/exchange/recipients/disconnected-mailboxes/restore-deleted-mailboxes) | Yes | Yes | Yes |
|  | [Single item recovery](/en-us/exchange/recipients-in-exchange-online/manage-user-mailboxes/enable-or-disable-single-item-recovery) | Yes | Yes | Yes |
| [Interoperability, connectivity, and compatibility](/en-us/exchange/security-and-compliance/interoperability-connectivity-and-compatiblity) | Skype for Business presence in OWA and Outlook | Yes | Yes | Yes |
|  | SharePoint interoperability | Yes | Yes | Yes |
|  | EWS connectivity and SMTP relay support | Yes | Yes | Yes |
| [Mail flow](/en-us/exchange/mail-flow/mail-flow) | Hybrid email and custom routing of outbound mail | Yes | Yes | Yes |
|  | Secure messaging with a trusted partner | Yes | Yes | Yes |
|  | Conditional mail routing and adding to an inbound safe list | Yes | Yes | Yes |
| [Message policy and compliance](/en-us/exchange/policy-and-compliance/policy-and-compliance) | Cloud-based archiving of on-premises mailboxes³ | Yes | Yes | Yes |
|  | Messaging Records Management (MRM) and Journaling | Yes | Yes | Yes |
|  | [Manual retention policies, labels, and tags](/en-us/exchange/policy-and-compliance/mrm/retention-tags-and-retention-policies) | Yes | Yes | Yes |
|  | Encryption of data at rest (BitLocker)⁴ | Yes | Yes | Yes |
|  | [IRM using Azure Information Protection](/en-us/exchange/policy-and-compliance/information-rights-management) | Yes | Yes | Yes |
|  | IRM using Windows Server AD RMS⁵ | Yes | Yes | Yes |
|  | S/MIME | Yes | Yes | Yes |
|  | In-Place Hold and Litigation Hold | Yes | Yes | Yes |
|  | In-Place eDiscovery | Yes | Yes | Yes |
|  | Transport rules⁷ | Yes | Yes | Yes |
|  | Data loss prevention^9,10^ | Yes | Yes | Yes |
| [Permissions](/en-us/exchange/permissions-exo/permissions-exo) | Role-based permissions, role groups, and assignment policies | Yes | Yes | Yes |
| [Planning and deployment](/en-us/exchange/plan-and-deploy/plan-and-deploy) | [Hybrid deployment](/en-us/exchange/hybrid-deployment/hybrid-deployment) support [IMAP](/en-us/exchange/mailbox-migration/migrating-imap-mailboxes/migrating-imap-mailboxes), cutover, and [staged migration](/en-us/exchange/mailbox-migration/what-to-know-about-a-staged-migration) support | Yes | Yes | Yes |
| [Recipients](/en-us/exchange/recipients-in-exchange-online/recipients-in-exchange-online) | Capacity alerts, Inbox rules, and Mail Tips | Yes | Yes | Yes |
|  | Clutter | No | No | No |
|  | Delegate access | Yes | Yes | Yes |
|  | Connected accounts | Yes | Yes | Yes |
|  | Inactive mailboxes | No | No | No |
|  | Offline address book and policies | Yes | Yes | Yes |
|  | Hierarchical address book | Yes | Yes | Yes |
|  | Address lists and global address list | Yes | Yes | Yes |
|  | Universal contact card, contact linking with social networks and external contacts | Yes | Yes | Yes |
|  | Out-of-office replies, conference room management, and resource mailboxes | Yes | Yes | Yes |
|  | Calendar sharing | Yes | Yes | Yes |
| [Reporting features](/en-us/exchange/mail-flow/transport-logs/delivery-reports) and [troubleshooting tools](/en-us/exchange/plan-and-deploy/post-installation-tasks/install-management-tools) | Message trace | Yes | No | Yes |
|  | [Auditing reports](/en-us/exchange/exchange-auditing-reports-exchange-2013-help) | Yes | Yes | Yes |
|  | Unified Messaging reports | Yes | Yes | Yes |
| [Sharing](/en-us/exchange/sharing/sharing) and [collaboration](/en-us/exchange/collaboration-exo/collaboration-exo) | Federated sharing (including calendar publishing) | Yes | Yes | Yes |
|  | Site mailboxes¹⁰ | Yes | Yes | Yes |
|  | Public folders | Yes | Yes | Yes |
| [Voice message services](/en-us/exchange/recipients/recipients) | Voice mail | Yes¹¹ | No | No |
|  | Integration between voice mail and third-party FAX | Yes¹¹ | No | No |
|  | Third-party voice mail interoperability and Skype for Business integration | Yes¹¹ | No | No |

¹ The table indicates if the client works with the server. It doesn't mean the clients are included in the purchase of these servers.

² Some third-party web parts and add-ins may not be available.

³ Requires an Exchange Online Archiving subscription for each on-premises mailbox user that has a cloud-based archive.

⁴ BitLocker drive encryption is supported for Exchange Server, but an administrator needs to enable the feature.

⁵ Windows Server AD RMS is an on-premises server that must be purchased and managed separately in order to enable the supported IRM features.

⁶ Supported for on-premises customers running Exchange Server 2013 or later who purchase Azure Information Protection. Microsoft Purview Message Encryption requires on-premises customers to route email through Exchange Online, either by using [the Built-in security add-on for on-premises mailboxes](/en-us/exchange/standalone-eop/standalone-eop), or by establishing hybrid mail flow.

⁷ Transport rules are made up of flexible criteria, which allow you to define conditions and exceptions, and actions to take based on the criteria.

⁸ For Exchange 2013, DLP requires an Exchange Enterprise Client Access License (CAL).

⁹ Customers running Exchange Server 2013 or later need to download and install the latest cumulative update (CU) or the immediately previous CU, to access Document Fingerprinting and Policy Tips in OWA and OWA for Devices.

¹⁰ SharePoint Server must be deployed in the on-premises Exchange organization.

¹¹ Cloud Voicemail works with Exchange Online and Exchange 2019. See [Plan Cloud Voicemail service for on-premises users - Skype for Business Hybrid | Microsoft Docs](/en-us/skypeforbusiness/hybrid/plan-cloud-voicemail).

For information regarding Exchange Online, go to [Exchange Online Service Description](/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description).
