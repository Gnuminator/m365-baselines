---
source: https://learn.microsoft.com/compliance/assurance/assurance-encryption
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "tv6CcKXBCe0WfOssw2H/fKWpGU8="
last_modified: Fri, 04 Dec 2026 13:11:01 GMT
learn_updated_at: 2026-09-01T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-encryption
sha256: 1e15a08ac7e2d7268f27c40b5c95050ccb7379cf0be267fde63d261164f05f18
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Encryption and key management overview - Microsoft Service Assurance

## What role does encryption play in protecting customer content?

Most Microsoft business cloud services are multitenant, meaning that customer content might be stored on the same physical hardware as other customers. To protect the confidentiality of customer content, Microsoft online services encrypt all data at rest and in transit with some of the strongest and most secure encryption protocols available.

Encryption isn't a substitute for strong access controls. Microsoft's access control policy of Zero Standing Access (ZSA) protects customer content from unauthorized access by Microsoft employees. Encryption complements access control by protecting the confidentiality of customer content wherever it's stored and by preventing content from being read while in transit between Microsoft online services systems or between Microsoft online services and the customer.

## How do Microsoft online services encrypt data-at-rest?

Microsoft online services protect all customer content with one or more forms of encryption. Microsoft servers use BitLocker to encrypt the disk drives containing customer content at the volume level. The encryption that BitLocker provides protects customer content if there are lapses in other processes or controls (for example, access control or recycling of hardware) that could lead to unauthorized physical access to disks containing customer content.

In addition to volume-level encryption, Microsoft online services use encryption at the application layer to encrypt customer content. Service encryption provides rights protection and management features on top of strong encryption protection. It also allows for separation between Windows operating systems and the customer data stored or processed by those operating systems.

## How do Microsoft online services encrypt data-in-transit?

Microsoft online services use strong transport protocols, such as Transport Layer Security (TLS), to prevent unauthorized parties from eavesdropping on customer data while it moves over a network. Examples of data in transit include mail messages that are in the process of being delivered, conversations taking place in an online meeting, or files being replicated between datacenters.

For Microsoft online services, data is considered 'in transit' whenever a user's device is communicating with a Microsoft server, or a Microsoft server is communicating with another server.

## How do Microsoft online services manage the keys used for encryption?

Strong encryption is only as secure as the keys used to encrypt data. Microsoft uses its own security certificates and associated keys to encrypt TLS connections for data-in-transit. For data-at-rest, BitLocker-protected volumes are encrypted with a full volume encryption key, which is encrypted with a volume master key, which in turn is bound to the Trusted Platform Module (TPM) in the server. BitLocker uses FIPS 140-2 compliant algorithms to ensure that encryption keys are never stored or sent over the wire in the clear.

Service encryption provides another layer of encryption for customer data-at-rest, giving customers two options for encryption key management: Microsoft-managed keys or Customer Key. When you use Microsoft-managed keys, Microsoft online services automatically generate and securely store the root keys used for service encryption.

Customers with requirements to control their own root encryption keys can use service encryption with Microsoft Purview Customer Key. With Customer Key, customers can generate their own cryptographic keys by using either an on-premises Hardware Service Module (HSM) or Azure Key Vault (AKV). Customer root keys are stored in AKV, where they can be used as the root of one of the keychains that encrypts customer mailbox data or files. Microsoft online service code can only access customer root keys indirectly for data encryption, and Microsoft employees can't access them directly.

## Related external regulations and certifications

Microsoft regularly audits its online services for compliance with external regulations and certifications. For validation of controls related to encryption and key management, see the following table.

### Azure and Dynamics 365

| External audits | Section | Latest report date |
| --- | --- | --- |
| [ISO 27001](https://servicetrust.microsoft.com/DocumentPage/e59955b1-82f6-4282-88ed-7e355e0613b4) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/eaf2266e-97e6-4404-b33b-4e600faf9385) [Certificate](https://servicetrust.microsoft.com/DocumentPage/68e67c6e-a1b7-4c96-a04d-ae0a298bf2c2) | A.10.1: Cryptographic controls  A.18.1.5: Cryptographic controls | June 9, 2026 |
| [ISO 27017](https://servicetrust.microsoft.com/DocumentPage/e59955b1-82f6-4282-88ed-7e355e0613b4) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/eaf2266e-97e6-4404-b33b-4e600faf9385) [Certificate](https://servicetrust.microsoft.com/DocumentPage/e7beae4b-1648-4626-a5a5-94d452c37fa8) | A.10.1: Cryptographic controls  A.18.1.5: Cryptographic controls | June 9, 2026 |
| [ISO 27018](https://servicetrust.microsoft.com/DocumentPage/e59955b1-82f6-4282-88ed-7e355e0613b4) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/eaf2266e-97e6-4404-b33b-4e600faf9385) [Certificate](https://servicetrust.microsoft.com/DocumentPage/0ab61d82-abd5-42fe-a950-eab7390585dc) | A.11.6: Encryption of PII transmitted over public data transmission networks | June 9, 2026 |
| [SOC 1](https://servicetrust.microsoft.com/DocumentPage/799e1a61-0780-417a-b08c-f261a4e8740e)[SOC 2](https://servicetrust.microsoft.com/DocumentPage/a91dccdc-eab0-42d4-8965-3d0d706d5b7c)[SOC 3](https://servicetrust.microsoft.com/DocumentPage/419a89ce-cf45-4550-814d-450d9195c82d) | DS-1: Secure storage of cryptographic certificates and keys  DS-2: Customer data is encrypted in-transit  DS-3: Internal communication of Azure components encrypted in-transit  DS-4: Cryptographic controls and procedures | May 26, 2026 |

### Microsoft 365

| External audits | Section | Latest report date |
| --- | --- | --- |
| [FedRAMP](https://servicetrust.microsoft.com/DocumentPage/34734523-5afd-4ca2-b536-8a642c9da231) | SC-8: Transmission confidentiality and integrity  SC-13: Use of cryptography  SC-28: Protection of information at rest | June 26, 2026 |
| [ISO 27001/27017](https://servicetrust.microsoft.com/DocumentPage/ad309a62-7be5-4777-bf51-a6915f291b54) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/e17adbd8-f527-4e0e-9b84-1b7c3bcf1cc8) [Certification (27001)](https://servicetrust.microsoft.com/DocumentPage/6af50cea-280c-4859-acff-bd1ea8e2660a) [Certification (27017)](https://servicetrust.microsoft.com/DocumentPage/83430391-501c-4d7a-aa0c-19bc94e744a7) | A.10.1: Cryptographic controls  A.18.1.5: Cryptographic controls | March 2022 |
| [ISO 27018](https://servicetrust.microsoft.com/DocumentPage/ad309a62-7be5-4777-bf51-a6915f291b54) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/e17adbd8-f527-4e0e-9b84-1b7c3bcf1cc8) [Certificate](https://servicetrust.microsoft.com/DocumentPage/9f497e76-ae2e-47b6-9acc-7042e32ad5b6) | A.11.6: Encryption of PII transmitted over public data transmission networks | March 2022 |
| [SOC 2](https://servicetrust.microsoft.com/DocumentPage/4e65cc45-86be-46d6-b0c5-0db631708295) | CA-44: Data-in-transit encryption  CA-54: Data-at-rest encryption  CA-62: Customer Key mailbox encryption  CA-63: Customer Key data deletion  CA-64: Customer Key | January 30, 2026 |
| [SOC 3](https://servicetrust.microsoft.com/DocumentPage/df97b5a6-9aef-4790-93a9-7401de219b3c) | CUEC-16: Customer encryption keys  CUEC-17: Customer Key vault  CUEC-18: Customer Key rotation | January 30, 2026 |
