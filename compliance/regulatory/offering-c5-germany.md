---
source: https://learn.microsoft.com/compliance/regulatory/offering-c5-germany
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "TutRltcnft8bNIiiWhqMdX7Oy0I="
last_modified: Sat, 05 Dec 2026 08:23:19 GMT
learn_updated_at: 2026-09-01T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/regulatory/offering-c5-germany
sha256: c2a4bd958b069c5968d2b85723d89def6026727ec3348155543808cd0d65a037
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Cloud Computing Compliance Criteria Catalog (C5) - Microsoft Compliance

## C5 overview

In 2016, the German Federal Office for Information Security (Bundesamt für Sicherheit in der Informationstechnik, or BSI) created the Cloud Computing Compliance Controls Catalog (C5). The BSI revised the guidance as the Cloud Computing Compliance Criteria Catalog (C5:2020) in 2020. C5 is an audited standard that establishes a mandatory minimum baseline for cloud security and the adoption of public cloud solutions by German government agencies and organizations that work with government. The private sector is also increasingly adopting C5.

The purpose of the C5 catalog of requirements is to provide a consistent security framework for certifying cloud service providers and to give customers assurance that their data is managed securely.

C5 is based on internationally recognized IT security standards like ISO/IEC 27001:2013, the Cloud Security Alliance Cloud Controls Matrix 3.0.1, and BSI's own IT-Grundschutz Catalogues. The catalog consists of 114 requirements across 17 domains, for example, the organization of information security and physical security, with security requirements basic to all cloud service providers, and other requirements for processing highly confidential data and situations requiring high availability.

The BSI also emphasizes transparency. As part of an audit, the cloud provider must include a detailed system description and disclose environmental parameters like jurisdiction and data processing location, provision of services, and other certifications issued to the cloud services, and information about the cloud provider's disclosure obligations to public authorities. This system helps potential cloud customers decide whether the cloud services meet their essential requirements such as compliance with legal requirements like data protection, company policies, or the ability to address the threat of industrial espionage.

## Microsoft and C5

Microsoft cloud services are audited at least annually against SOC 2 (AT Section 101) standards. According to BSI, a C5 audit can be combined with a SOC 2 audit to reuse parts of the system description and audit results for overlapping controls. Microsoft Azure, Azure Government, and Azure Germany maintain a combined report (C5, SOC 2 Type 2, CSA STAR Attestation) based on the audit assessment performed by an independent auditor, which demonstrates proof of compliance with C5.

## Microsoft in-scope cloud platforms and services

- [Azure, Azure Government, and Azure Germany](https://go.microsoft.com/fwlink/p/?linkid=2051569)
- Microsoft 365 Germany

## Azure, Microsoft Dynamics 365, and C5

For more information about Azure, Dynamics 365, and other online services compliance, see the [Germany C5:2020 offering](/en-us/azure/compliance/offerings/offering-germany-c5).

## Frequently asked questions

**Can I use Microsoft compliance with C5 to help my organization get its own C5 attestation?**

Yes. You can use the attestation of Microsoft cloud services as the foundation for any program or initiative that requires C5. However, you need to achieve your own C5 attestation for components outside or built on top of these services.

**What's the difference between C5 and the IT-Grundschutz Catalogues?**

IT-Grundschutz supplies the specific methodology to help organizations identify and implement security measures for IT systems and is one of the elements upon which the C5 standards are built. C5 provides a set of audit standards for cloud service providers but leaves the details of implementation up to the cloud service provider.

**What is Microsoft Cloud Germany?**

Microsoft Cloud Germany is physically based in Germany, adhering to the requirements of German privacy law, which limits the transfer of personal data to other nations and offers protection against access by authorities from other jurisdictions who could violate domestic laws. Azure Germany delivers Azure services from German datacenters with data residency in Germany, and it delivers strict data access and control measures provided through a unique data trustee model governed under German law.

## Use Microsoft Purview Compliance Manager to assess your risk

[Microsoft Purview Compliance Manager](/en-us/purview/compliance-manager) is a feature in the [Microsoft Purview portal](/en-us/purview/purview-portal) to help you understand your organization's compliance posture and take actions to help reduce risks. Compliance Manager offers a premium template for building an assessment for this regulation. Find the template in the **assessment templates** page in Compliance Manager. Learn how to [build assessments in Compliance Manager](/en-us/purview/compliance-manager-assessments).

## Resources

- Cloud Computing Compliance Criteria Catalogue (C5:2020) ([English](https://www.bsi.bund.de/EN/Themen/Unternehmen-und-Organisationen/Informationen-und-Empfehlungen/Empfehlungen-nach-Angriffszielen/Cloud-Computing/Kriterienkatalog-C5/kriterienkatalog-c5_node.html)) ([German](https://www.bsi.bund.de/DE/Themen/Unternehmen-und-Organisationen/Informationen-und-Empfehlungen/Empfehlungen-nach-Angriffszielen/Cloud-Computing/Kriterienkatalog-C5/kriterienkatalog-c5_node.html))
- Security Recommendations for Cloud Computing Providers ([English](https://www.bsi.bund.de/SharedDocs/Downloads/EN/BSI/Publications/CloudComputing/SecurityRecommendationsCloudComputingProviders.html)) ([German](https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/Publikationen/Broschueren/Sichere_Nutzung_Cloud_Dienste.html))
- [Azure + Dynamics 365 + Online Services - Public & Government - SOC 2 Type II + C5 + CSA Star Report](https://servicetrust.microsoft.com/DocumentPage/a91dccdc-eab0-42d4-8965-3d0d706d5b7c)
- [Microsoft 365 - C5 Worldwide - C5 Type 2 Report](https://servicetrust.microsoft.com/DocumentPage/0e782c1d-9ca9-4d28-ba9f-263f3c359f28)
- [IT-Grundschutz Workbook](/en-us/azure/compliance/offerings/offering-germany-it-grundschutz-workbook) for Microsoft Azure Germany
- [IT-Grundschutz Workbook (English)](https://servicetrust.microsoft.com/DocumentPage/885aaa45-40a7-4c06-8907-9af9b8534c4d) for Office 365 Germany
- [IT-Grundschutz Workbook (German)](https://servicetrust.microsoft.com/DocumentPage/8bd85f5b-b1aa-4b26-8650-ce877f44c6c3) for Office 365 Germany
- [Compliance on the Microsoft Trust Center](https://www.microsoft.com/trust-center/compliance/compliance-overview)
