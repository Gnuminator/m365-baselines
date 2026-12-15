---
source: https://learn.microsoft.com/compliance/assurance/assurance-data-immutability
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "oOGIF4Peu93AazM7/c6PiBoZ4PU="
last_modified: Sat, 05 Dec 2026 08:23:02 GMT
learn_updated_at: 2026-01-27T23:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-data-immutability
sha256: 9e25e835e9f546d66baa945afe8d1178195fb111f92fba10a2e1b0d3d450fd42
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Data immutability in Microsoft 365 - Microsoft Service Assurance

Regulatory compliance, internal governance requirements, or litigation risks require organizations to preserve email and associated data in a discoverable form. All data in the system must be discoverable and none of it can be destroyed or altered. The industry-standard term for this requirement is "immutability."

Traditional methods for immutability typically work by moving email messages to a separate, read-only storage location. While such systems serve the purpose of preserving mailbox items for discovery, they often affect the user experience by removing preserved items from the customary daily workflow. For IT professionals, this immutability approach requires the deployment and ongoing maintenance of a separate server and storage infrastructure. Discovery is performed with tools external to the mail system and includes associated deployment and maintenance costs.

Through in-place retention and preservation policy features of archiving in Microsoft 365 and its services, you can preserve and retain many classes of incoming, internal, and outgoing data. This data includes:

- Inbound and outbound email communications
- Books and records contained in email form or in shared online documents
- Meeting requests
- Faxes
- Instant messages
- Documents shared during online meetings
- Voicemails

In addition, Microsoft developed add-on features that allow [archiving of data](/en-us/microsoft-365/compliance/archive-third-party-data) from other sources through integration with third-party data capturing and management solutions. After third-party data is imported, you can apply Microsoft Purview features to the data, including:

- [Litigation Hold](/en-us/microsoft-365/compliance/create-a-litigation-hold)
- [In-Place eDiscovery and Hold](/en-us/microsoft-365/compliance/manage-legal-investigations)
- [Compliance Search](/en-us/microsoft-365/compliance/search-for-content)
- [In-Place Archiving](/en-us/microsoft-365/compliance/enable-archive-mailboxes)
- [Mailbox auditing](/en-us/microsoft-365/compliance/enable-mailbox-auditing)
- [Retention Policies](/en-us/microsoft-365/compliance/retention-policies)

For example, when you place a mailbox on Litigation Hold, you preserve third-party data. You can search third-party data by using In-Place eDiscovery or Compliance Search. You can apply archiving and retention policies to third-party data just like you can for Microsoft data. Archiving third-party data in Microsoft 365 helps your organization stay compliant with government and regulatory policies.

Archiving in Microsoft 365 provides Securities and Exchange Commission (SEC) Rule 17a-4-compliant storage. Microsoft 365 preserves permanent files of all data collected in a non-rewriteable, nonerasable format by using in-place retention policies and preservation policies, including preservation lock.

Specifically:

- All records stored by using the retention policies noted earlier are retained in a dedicated storage area that's out of the purview of the ordinary user. Only authorized users can access and search these records, but they can't alter or erase them.
- Metadata for each item includes a timestamp that's used in the calculation of retention duration. Timestamps are applied when a new item is received or created and can't be modified or removed from the metadata.
- Archiving in Microsoft 365 allows users to combine different retention policies and hold actions to create granular retention policies. These policies define the type or location of the items preserved and the duration of preservation.
- The Preservation Lock feature allows users to choose whether to make the policy a restrictive policy. A restrictive policy prohibits anyone from having the ability to remove, disable, or make any changes to the retention policy. This means that once Preservation Lock is enabled, it can't be disabled, and no mechanism exists under which any data from existing custodians that the retention policies collect may be overwritten, modified, erased, or deleted during the preservation period. Further, the hold period set by Preservation Lock can't be shortened or decreased. It can, however, be lengthened if a legal requirement exists to continue retention of the stored data. Preservation Lock ensures that no one, not even administrators or those with certain control access, can change the settings or overwrite or erase data that has been stored. This feature brings archiving in Microsoft 365 in line with the guidance set forth in the 2003 Release of SEC Rule 17a-4.

To understand how Microsoft 365 helps you meet regulatory obligations, specifically in relation to Rule 17a-4 requirements, see the [Regulatory requirements for information governance and records management](/en-us/microsoft-365/compliance/retention-regulatory-requirements#sec-17a-4f-finra-4511c-and-cftc-131c-d) article and linked [Cohasset Assessment](https://servicetrust.microsoft.com/ViewPage/TrustDocuments?command=Download&amp;downloadType=Document&amp;downloadId=9fa8349d-a0c9-47d9-93ad-472aa0fa44ec&amp;docTab=6d000410-c9e9-11e7-9a91-892aae8839ad_FAQ_and_White_Papers). The Cohasset Assessment also provides an in-depth analysis of Microsoft 365 archiving features and functionalities against each of the requirements under SEC Rule 17a-4 and demonstrates to regulated customers how Microsoft 365 archiving can enable them to meet these requirements.
