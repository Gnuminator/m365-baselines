---
source: https://learn.microsoft.com/windows-365/enterprise/digital-forensics
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ZjkQgxFXZmDLu+2nBjlUdoRstaA="
last_modified: Sat, 05 Dec 2026 08:16:06 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/digital-forensics
sha256: 1957a3c3ff94bde16d0ca318bdac274cd1572ed16b8caf2f6d1670d1c27c2bce
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Digital forensics with Windows 365 Enterprise Cloud PCs

Just like physical devices, Windows 365 Enterprise Cloud PCs can be deployed, secured, and managed using [Microsoft Intune](/en-us/mem/intune/fundamentals/what-is-intune). As part of PC ownership, you may be asked to submit Cloud PCs to internal or third parties to perform digital forensics. Digital forensics is the science that addresses the recovery and investigation of digital data to support criminal investigations or civil proceedings.

To support these forensics, Windows 365 offers the ability to [place a Cloud PC under review](place-cloud-pc-under-review). This action will securely save a snapshot of the Cloud PC to the customer’s Azure Storage Account. When transferred to that account, the customer has complete ownership of the snapshot. To make the snapshot tamper-evident, the customer should create a file hash of the snapshot as soon as the snapshot has been saved in the Azure Storage account.

Investigators can attach disk copies of the Cloud PC snapshot and transfer it to a secure storage account dedicated to forensic analysis. This process can be done without re-creating, powering on, or accessing the original source Cloud PC.

## Scenarios

You may have to place a Cloud PC under review for any of these scenarios:

1. A request from an internal Security Operation Center (SOC) team.
2. A response to a request from an internal or external third party auditor.
3. As a response to a pending or ongoing legal investigation.

## Considerations for digital forensics

In response to legal requests for data stored on a Cloud PC, admins must attest that digital evidence they provide demonstrates a valid Chain of Custody (CoC) throughout the evidence acquisition, preservation, and access process. For this reason, admins should make sure to support adequate:

- Access control. For more information about just-in-time access management, see [Best practices for Azure RBAC](/en-us/azure/role-based-access-control/best-practices) and [Start using Privileged Identity Management](/en-us/entra/id-governance/privileged-identity-management/pim-getting-started).
- Data protection and integrity. Only the virtual network in the dedicated subscription containing the snapshot has access to the storage account and key vault that archives the evidence. For more information, see [Microsoft Purview Customer Key for Windows 365 Cloud PCs](/en-us/windows-365/enterprise/purview-customer-key)
- Monitoring and alerting. For more information, see [Alert on privileged Azure role assignment](/en-us/azure/role-based-access-control/role-assignments-alert)
- Logging and auditing, separation of duties. Only the small list of admins with access to the storage account can grant investigators temporary access (that was recorded and approved) to the evidence.
