---
source: https://learn.microsoft.com/compliance/anz/pspf-ism-requirements
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "J3kfRteokduibJ2lYSj6gE9CcP0="
last_modified: Sat, 05 Dec 2026 08:22:57 GMT
learn_updated_at: 2026-09-01T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/anz/pspf-ism-requirements
sha256: 370ebfd17fdb72528d1fffb63a9f6e01dc6330d626477fc3fb2a1bd40c60aed8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Information Security Manual requirements to Microsoft Purview capability mapping - PSPF

This article is a key component of the [Australian Government Microsoft Purview Information Protection Guide](pspf-overview). It lists [Information Security Manual (ISM)](https://www.cyber.gov.au/ism) requirements relevant to Microsoft Purview configuration. It also provides guidance on how Microsoft Purview and other Microsoft 365 capabilities can be configured to meet the stated requirements and provides links to sections of the guide where these capabilities are further discussed.

## Information Security Manual (ISM)

The purpose of the [Information Security Manual (ISM)](https://www.cyber.gov.au/ism) is to outline a cyber security framework that organizations can apply, using their risk management framework, to protect their information and systems from threats. The manual contains controls that Government organizations, and others who work under the PSPF for Australian Federal, State, and Local governments should implement, and at the appropriate level associated with the classification of data that they're managing.

The intent of this Microsoft Purview Information Protection guide isn't to replace any detailed work that organizations should be doing to assess their alignment with the ISM. It's intended to guide organizations on Microsoft 365 configuration that align with ISM controls.

For broader guidance on appropriate Microsoft 365 configuration, we recommend [ASD's Blueprint for Secure Cloud](https://blueprint.asd.gov.au/).

The ISM requirements discussed in this section refer to **ISM version - March 2025.**

The following ISM requirements are relevant to a Government organizations Microsoft Purview Information Protection configuration:

### ISM-0133: When a data spill occurs, data owners are advised and access to the data is restricted

| Solution capability | Sections |
| --- | --- |
| Configure DLP policies to detect data spills, and notify appropriate parties upon detection. | [Preventing data spillage for Australian Government](pspf-preventing-classifications) |

### ISM-0270: Protective markings are applied to emails and reflect the highest sensitivity or classification of the subject, body, and attachments

| Solution capability | Sections |
| --- | --- |
| Label inheritance ensures that an email is marked according to the highest sensitivity that is applied to the item or attachment. | [Label inheritance](pspf-label-publishing#label-inheritance) |
| Identify sensitive information and recommend a marking of higher sensitivity is applied if an item is under classified. | [Client-based auto-labeling](pspf-client-based-auto) [Identifying sensitive information](pspf-identifying-info) |

### ISM-0271: Protective marking tools don't automatically insert protective markings into emails

| Solution capability | Sections |
| --- | --- |
| Require users to select an appropriate sensitivity label for each item (file or email) and ask them for a label if they haven't applied one. | [Mandatory labeling](pspf-label-publishing#mandatory-labeling) |
| Configure label recommendations to suggest that a label is applied following the detection of sensitive content, while leaving determination up to the user. | [Client-based auto-labeling recommendations](pspf-client-based-auto) |

### ISM-0272: Protective marking tools don't allow users to select protective markings that a system isn't authorized to process, store or communicate

| Solution capability | Sections |
| --- | --- |
| Users are only able to select and apply sensitivity labels to items that are published to them via a labeling policy. | [Sensitivity label policies](pspf-label-publishing) [Labels for information beyond protected level](pspf-required-labels#labels-for-information-beyond-protected-level) |

### ISM-0565: Email servers are configured to block, log, and report emails with inappropriate protective markings

| Solution capability | Sections |
| --- | --- |
| Implement DLP policies to prevent the receipt and further distribution of items with classifications that aren't permitted in the platform. | [Blocking receipt of email with nonpermitted classifications](pspf-preventing-classifications#blocking-receipt-of-email-with-nonpremitted-classifications) |
| Configure DLP policies or Exchange Mail Flow Rules to block, log, and report emails with missing markings. | [Mandatory labeling](pspf-label-publishing#mandatory-labeling) [Protecting unlabeled items](pspf-preventing-classifications#protecting-unlabeled-items) |

### ISM-0572: Opportunistic TLS encryption is enabled on email servers that make incoming or outgoing email connections over public network infrastructure

| Solution capability | Sections |
| --- | --- |
| Opportunistic Transport Layer Security (TLS) is configured by default in Exchange Online. Configure email connectors to set TLS encryption as mandatory for the transmission of sensitive emails, without the need to enforce these requirements on lower-sensitivity items. | [Requiring TLS encryption for sensitive email transmission](pspf-tls-encryption) |

### ISM-0585: For each event logged, the date and time of the event, the relevant user or process, the relevant filename, the event description, and the ICT equipment involved are recorded

| Solution capability | Sections |
| --- | --- |
| Microsoft 365 audit log captures user and administrative event details. For each event relevant details such as item, user, activity completed, and event time are all recorded. Audit logs capture events for label-related activities such as label application and changes. | [Audit log](pspf-audit-log) |

### ISM-1023: The intended recipients of blocked inbound emails, and the senders of blocked outbound emails, are notified

| Solution capability | Sections |
| --- | --- |
| Configure DLP policies or Exchange Mail flow rules with different notification options based on recipient. | [Blocking transmission of unlabeled email](pspf-preventing-classifications#blocking-transmission-of-unlabeled-email) |

### ISM-1089: Protective marking tools don't allow users replying to or forwarding emails to select protective markings lower than previously used

| Solution capability | Sections |
| --- | --- |
| Noting differences between this control and Microsoft 365 approach, Purview can be configured to require business justification in order to remove or lower a sensitivity label. This information is retained in the audit log, displayed through data classification portals and can be exported via Security Information and Event Management (SIEM) solutions such as Microsoft Sentinel. This information is also factored into Insider Risk Management metrics, which can be used to identify risky users and prevent them from undertaking nefarious activities. | [Controlling email of marked information via DLP](pspf-protecting-sensitive#controlling-email-of-marked-information) [Implications to malicious label downgrade](pspf-protecting-sensitive#protecting-items-with-lowered-classifications) [Label change justification](pspf-label-publishing#label-change-justification) [Audit Log](pspf-audit-log) [Preventing sharing of security classified information](pspf-protecting-classified#preventing-sharing-of-security-classified-information) |
| Configure label-based encryption and rights management to prevent changes to labeled items for users that don't have sufficient permissions, preventing label changes. | [Sensitivity label encryption](pspf-label-encryption) |

### ISM-1625: An insider threat mitigation program is developed, implemented, and maintained

| Solution capability | Sections |
| --- | --- |
| Utilize Insider Risk Management to monitor for suspicious patterns of usage, to report suspicious activity to security teams and provide automated risk mitigation through Adaptive Protection. | [Managing insider risk](pspf-insider-risk) [Monitoring sensitive information with insider risk management](pspf-protecting-sensitive#monitoring-sensitive-information-with-insider-risk-management) |

### ISM-1405: A centralized event logging facility is implemented and systems are configured to save event logs to the facility as soon as possible after each event occurs

| Solution capability | Sections |
| --- | --- |
| The unified audit log provides centralized event logging for all Microsoft 365 services. | [Audit log](pspf-audit-log) |

### ISM-1769: When using AES for encryption, AES-128, AES-192 or AES-256 is used, preferably AES-256

| Solution capability | Sections |
| --- | --- |
| Microsoft 365 services provide encryption for data at rest in Microsoft 365 platforms and in transit between Microsoft 365 and endpoints by default. These default configurations use Advanced Encryption Standard (AES) with 256-bit key length in Cipher Block Chaining mode (AES256-CBC). | [Microsoft 365 encryption capabilities](pspf-encryption-overview) |

### ISM-1988: Event logs are retained in a searchable manner for at least 12 months

| Solution capability | Sections |
| --- | --- |
| The default length of time that audit log data is retained for is tied to the Microsoft 365 licensing level. Organizations with E5 licensing have one year retention for Microsoft Entra, Exchange Online, OneDrive, and SharePoint. | [Audit log retention requirements](pspf-audit-log#audit-log-retention-requirements) |

### ISM-1989: Event logs are retained as per minimum retention requirements for various classes of records as set out by the National Archives of Australia’s Administrative Functions Disposal Authority Express (AFDA Express) Version 2 publication

| Solution capability | Sections |
| --- | --- |
| Audit logs can be retained for up to 10 years via audit log retention policies. This period can be further extended via integration of Microsoft 365 with a SIEM solution such as Microsoft Sentinel. | [Audit log](pspf-audit-log) |
