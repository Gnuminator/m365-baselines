---
source: https://learn.microsoft.com/compliance/assurance/assurance-supplier-management
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "U56c8gfLOQiR2Wfwp0stBDpIKpg="
last_modified: Fri, 04 Dec 2026 02:34:42 GMT
learn_updated_at: 2026-09-01T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-supplier-management
sha256: cc354d3d8198489c2a7635360378da7f58d2605e166f03d4d04b55822b03184d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Supplier management overview - Microsoft Service Assurance

## How does Microsoft manage risk related to suppliers?

Microsoft partners with third-party companies to help meet our customers' needs. We refer to these third-party companies as suppliers. Our [Supplier Security and Privacy Assurance (SSPA) program](assurance-supplier-security-and-privacy-assurance-program) governs supplier security and privacy at Microsoft. This enterprise-wide set of requirements applies to all suppliers who partner with Microsoft to deliver our online services. While the SSPA program provides comprehensive governance and management of our supplier base, individual business units might maintain additional requirements for their suppliers.

## How does Microsoft's Supplier Security and Privacy Assurance (SSPA) Program protect customer data?

SSPA is a partnership between Microsoft Procurement, Corporate External and Legal Affairs, and Corporate Security. This partnership ensures suppliers adhere to Microsoft's privacy and security principles. The scope of SSPA covers all suppliers that process Personal Data or Microsoft Confidential Data. The SSPA program enrollment includes adherence to Microsoft's Data Protection Requirements (DPR). The DPR consist of security and privacy controls that suppliers must implement before beginning contracted work with Microsoft. All enrolled suppliers self-attest to compliance with the DPR annually.

DPR requirements are scoped based on six distinct data processing categories a supplier can be approved for as part of their enrollment in SSPA. These categories identify the risk associated with the services a supplier provides to Microsoft. The supplier's data processing profile determines which DPR controls are considered in-scope to provide appropriate data protection. Suppliers who process data that is considered a higher risk must comply with all DPR requirements and might also need to provide independent verification of compliance. Microsoft purchasing tools validate the SSPA status of all suppliers, including compliance with applicable portions of the DPR, before allowing the procurement of that supplier.

## What types of subprocessors provide services for Microsoft?

A 'subprocessor' is a third party that Microsoft engages whose duties include processing Microsoft Personal Data for which Microsoft is a processor. Microsoft's subprocessors fall into four categories. Each must demonstrate compliance with the SSPA before they can process customer data on Microsoft's behalf.

- **Technology** subprocessors that power technologies that are seamlessly integrated with Microsoft online services and in part power the Microsoft cloud functions. If a customer deploys one of these services, the subprocessors identified for that service might process, store, or otherwise access Customer Data or Personal Data while helping to provide that service.
- **Ancillary** subprocessors that provide services to help support, operate, and maintain online services. In such cases, the subprocessors identified might process, store, or otherwise access Customer Data and Personal Data (consisting of pseudonymized personal identifiers) while providing their ancillary services.
- **Artificial Intelligence** subprocessors that support, operate, or maintain artificial intelligence (AI) functionality in Microsoft Online Services. In such cases, the subprocessors identified might process, store, or otherwise access Customer Data and/or Personal Data. Such subprocessors might also be used by Microsoft to help maintain and build Microsoft Online Services.
- **Contract Staff Organizations** provide contract staff who work side by side with Microsoft full-time employees to operate, deliver, and maintain Microsoft Online Services. In all such cases, Customer Data or Personal Data resides only on Microsoft systems, and is subject to Microsoft policies and supervision.

Additionally, **Microsoft data center infrastructure entities** provide the datacenter infrastructure on which the Microsoft Online Services run. The data within datacenters is encrypted, and no personnel within the datacenters can access it.

Technology, Ancillary, and Artificial Intelligence third-parties are required to implement access controls in compliance with Microsoft's Data Protection Requirements (DPR). These requirements meet or exceed the contractual commitments Microsoft makes to its customers in the [Product Terms](https://www.microsoft.com/licensing/docs/view/Product-Terms). Suppliers who perform contract staff work are subject to the same access controls in place for Microsoft full-time employees.

## How does Microsoft onboard suppliers?

Third-party suppliers are required to sign a Microsoft Master Agreement as part of the onboarding process. This agreement governs the relationship between Microsoft and its suppliers and ensures consistent management of supplier relationships. As part of onboarding, suppliers enroll in the SSPA and must complete all applicable requirements before they can be approved for any data processing categories. Microsoft business units can only create engagements with suppliers when the data processing activity for the engagement matches data processing categories for which the supplier has been approved.

## How does Microsoft notify customers of changes to suppliers who process their data?

Per the Microsoft Products and Services Data Protection Addendum (DPA), Microsoft makes additional commitments regarding notice periods for the addition of any subprocessor. Notice time frames depend on the type of data the subprocessor processes on behalf of Microsoft. As stated in the DPA, Microsoft commits to providing notice to customers at least six months in advance of any new subprocessor who processes Customer Data, except for subprocessors that support artificial intelligence functionality, where Microsoft provides at least 30 days’ notice and customers have the ability to disable use of that subprocessor for at least 6 months after notice. For any other Personal Data, Microsoft provides at least 30 days of notice. Microsoft provides notice by updating the [Microsoft Online Services Subprocessor List](https://servicetrust.microsoft.com/DocumentPage/86b17afa-bc9e-439a-8987-e82929d2c7ab).

## Related external regulations and certifications

Microsoft's online services are regularly audited for compliance with external regulations and certifications. Refer to the following tables for validation of controls related to supplier management.

### Azure and Dynamics 365

| External audits | Section | Latest report date |
| --- | --- | --- |
| [ISO 27001](https://servicetrust.microsoft.com/DocumentPage/e59955b1-82f6-4282-88ed-7e355e0613b4) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/eaf2266e-97e6-4404-b33b-4e600faf9385) [Certificate](https://servicetrust.microsoft.com/DocumentPage/68e67c6e-a1b7-4c96-a04d-ae0a298bf2c2) | A.15.1: Information security in supplier relationships | June 9, 2026 |
| [ISO 27017](https://servicetrust.microsoft.com/DocumentPage/e59955b1-82f6-4282-88ed-7e355e0613b4) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/eaf2266e-97e6-4404-b33b-4e600faf9385) [Certificate](https://servicetrust.microsoft.com/DocumentPage/e7beae4b-1648-4626-a5a5-94d452c37fa8) | A.15.1: Information security in supplier relationships | June 9, 2026 |
| [ISO 27018](https://servicetrust.microsoft.com/DocumentPage/e59955b1-82f6-4282-88ed-7e355e0613b4) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/eaf2266e-97e6-4404-b33b-4e600faf9385) [Certificate](https://servicetrust.microsoft.com/DocumentPage/0ab61d82-abd5-42fe-a950-eab7390585dc) | A.8.1: Disclosure of subcontracted PII processing | June 9, 2026 |
| [SOC 2](https://servicetrust.microsoft.com/DocumentPage/a91dccdc-eab0-42d4-8965-3d0d706d5b7c)[SOC 3](https://servicetrust.microsoft.com/DocumentPage/419a89ce-cf45-4550-814d-450d9195c82d) | SOC2-25: Supplier risk management  C5-2: Supplier risk profile review | May 26, 2026 |

### Microsoft 365

| External audits | Section | Latest report date |
| --- | --- | --- |
| [FedRAMP](https://servicetrust.microsoft.com/DocumentPage/34734523-5afd-4ca2-b536-8a642c9da231) | CA-3: System interconnections  IA-4: Identifier management  PS-6: Access agreements  PS-7: Third-party personnel security  SA-4: Acquisitions process  SA-9: External information system services  SA-12: Supply chain protection | June 26, 2026 |
| [ISO 27001/27017](https://servicetrust.microsoft.com/DocumentPage/ad309a62-7be5-4777-bf51-a6915f291b54) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/e17adbd8-f527-4e0e-9b84-1b7c3bcf1cc8) [Certification (27001)](https://servicetrust.microsoft.com/DocumentPage/6af50cea-280c-4859-acff-bd1ea8e2660a) [Certification (27017)](https://servicetrust.microsoft.com/DocumentPage/83430391-501c-4d7a-aa0c-19bc94e744a7) | A.15.1: Information security in supplier relationships | February 17, 2026 |
| [ISO 27018](https://servicetrust.microsoft.com/DocumentPage/ad309a62-7be5-4777-bf51-a6915f291b54) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/e17adbd8-f527-4e0e-9b84-1b7c3bcf1cc8) [Certificate](https://servicetrust.microsoft.com/DocumentPage/9f497e76-ae2e-47b6-9acc-7042e32ad5b6) | A.8.1: Disclosure of subcontracted PII processing | February 17, 2026 |
| [SOC 2](https://servicetrust.microsoft.com/DocumentPage/4e65cc45-86be-46d6-b0c5-0db631708295) | CA-53: Third-party monitoring | January 30, 2026 |

## Resources

- [Supplier Security Privacy and Assurance Program](https://www.microsoft.com/procurement/sspa?activetab=pivot1%3aprimaryr6)
