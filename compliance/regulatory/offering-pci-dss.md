---
source: https://learn.microsoft.com/compliance/regulatory/offering-pci-dss
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "x+zUXcVFWkthZ8mEIfnP5Kmer2c="
last_modified: Fri, 04 Dec 2026 23:31:43 GMT
learn_updated_at: 2026-06-02T17:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/regulatory/offering-pci-dss
sha256: 04b6d18cb4a02d9a8424f39b7b823ce73f1ae3c92e367dcbe65fff1bcc7f45dc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Payment Card Industry (PCI) Data Security Standard (DSS) - Microsoft Compliance

## PCI DSS overview

The Payment Card Industry (PCI) Data Security Standard (DSS) is a global information security standard designed to prevent fraud through increased control of credit card data. Organizations of all sizes must follow PCI DSS standards if they accept payment cards from the five major credit card brands: Visa, MasterCard, American Express, Discover, and the Japan Credit Bureau (JCB). Compliance with PCI DSS is required for any organization that stores, processes, or transmits payment and cardholder data.

## Microsoft and PCI DSS

Microsoft completes an annual PCI DSS assessment by using an approved Qualified Security Assessor (QSA). The auditors review Microsoft Azure, Microsoft OneDrive for Business, Microsoft SharePoint Online, and Microsoft Azure Communication Service environments. This review includes validating the infrastructure, development, operations, management, support, and in-scope services. The PCI DSS designates four levels of compliance based on transaction volume. Azure, OneDrive for Business, SharePoint Online, and Azure Communication Service are certified as compliant under PCI DSS version 4.0.1 at Service Provider Level 1 (the highest volume of transactions, more than 6 million a year).

The assessment results in an Attestation of Compliance (AoC), which is available to customers, and a Report on Compliance (RoC) issued by the QSA. The effective period for compliances begins when the audit passes and the assessor provides the AoC and ends one year from the date the AoC is signed.

Customers who want to develop a cardholder environment or card processing service can use these validations in many of the underlying portions, reducing the associated effort and costs of getting their own PCI DSS certification.

It's important to understand that PCI DSS compliance status for Azure, OneDrive for Business, SharePoint Online, and Azure Communication Service doesn't automatically translate to PCI DSS certification for the services that customers build or host on these platforms. Customers are responsible for ensuring that they achieve compliance with PCI DSS requirements.

## Microsoft in-scope cloud platforms and services

- Azure and Azure Government
- Microsoft Intune
- Microsoft Defender for Cloud Apps
- [Microsoft Defender for Endpoint](/en-us/windows/security/threat-protection/microsoft-defender-atp/microsoft-defender-advanced-threat-protection)
- Microsoft Graph
- Office 365 (OneDrive, SharePoint, and Azure Communication Service)
- Power Apps cloud service either as a standalone service or as included in an Office 365 or Microsoft Dynamics 365 branded plan or suite
- Power Automate (either as a standalone service or as included in an Office 365 or Dynamics 365 branded plan or suite)
- Power BI cloud service either as a standalone service or as included in an Office 365 branded plan or suite

## Azure, Dynamics 365, and PCI DSS

For more information about Azure, Dynamics 365, and other online services compliance, see the [Azure PCI DSS offering](/en-us/azure/compliance/offerings/offering-pci-dss).

## Office 365 and PCI DSS

### Office 365 environments

Microsoft Office 365 is a multi-tenant hyperscale cloud platform and an integrated experience of apps and services available to customers in several regions worldwide. Most Office 365 services enable customers to specify the region where their customer data is located. Microsoft may replicate customer data to other regions within the same geographic area (for example, the United States) for data resiliency, but Microsoft will not replicate customer data outside the chosen geographic area.

This section covers the following Office 365 environments:

- **Client software (Client)**: commercial client software running on customer devices.
- **Office 365 (Commercial)**: the commercial public Office 365 cloud service available globally.
- **Office 365 Government Community Cloud (GCC)**: the [Office 365 GCC cloud service](/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/gcc) is available for United States Federal, State, Local, and Tribal governments, and contractors holding or processing data on behalf of the US Government.
- **Office 365 Government Community Cloud - High (GCC High)**: the [Office 365 GCC High cloud service](/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/gcc-high-and-dod) is designed according to Department of Defense (DoD) Security Requirements Guidelines Level 4 controls and supports strictly regulated federal and defense information. This environment is used by federal agencies, the Defense Industrial Base (DIBs), and government contractors.
- **Office 365 DoD (DoD)**: the [Office 365 DoD cloud service](/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/gcc-high-and-dod) is designed according to DoD Security Requirements Guidelines Level 5 controls and supports strict federal and defense regulations. This environment is for the exclusive use by the US Department of Defense.

Use this section to help meet your compliance obligations across regulated industries and global markets. To find out which services are available in which regions, see the [International availability information](https://products.office.com/business/international-availability) and the [Where your Microsoft 365 customer data is stored](/en-us/microsoft-365/enterprise/o365-data-locations) article. For more information about Office 365 Government cloud environment, see the [Office 365 Government Cloud](/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/office-365-us-government) article.

Your organization is wholly responsible for ensuring compliance with all applicable laws and regulations. Information provided in this section does not constitute legal advice and you should consult legal advisors for any questions regarding regulatory compliance for your organization.

### Office 365 applicability and in-scope services

Use the following table to determine applicability for your Office 365 services and subscription:

| **Applicability** | **In-scope services** |
| --- | --- |
| **Commercial** | Azure Communication Service, OneDrive for Business, SharePoint Online |

### Office 365 audit, reports, and certificates

- [OneDrive for Business, SharePoint Online, and Azure Communication Service PCI DSS Attestation of Compliance (AoC)](https://servicetrust.microsoft.com/DocumentPage/17d3b74d-ffcf-42e5-8080-901ce7d8cb3d)

## Frequently asked questions

**Why does the Attestation of Compliance (AoC) cover page say "August 2024"?**

The August 2024 date on the cover page is when the AoC template was published. Refer to Section 2 for the dates of the assessment.

**What is the relationship between the PA DSS and PCI DSS?**

The Payment Application Data Security Standard (PA DSS) is a set of requirements that comply with the PCI DSS. It replaces Visa's Payment Application Best Practices and consolidates the compliance requirements of the other primary card issuers. The PA DSS helps software publishers develop applications that store, process, or transmit cardholder payment data as part of a card authorization or settlement process. Retailers must use PA DSS certified applications to efficiently achieve their PCI DSS compliance. The PA DSS doesn't apply to Azure.

**What is an acquirer and does Azure use one?**

An acquirer is a bank or other entity that processes payment card transactions. Azure doesn't offer payment card processing as a service and thus doesn't use an acquirer.

**To what organizations and merchants does the PCI DSS apply?**

PCI DSS applies to any company, no matter the size, or number of transactions, that accepts, transmits, or stores cardholder data. That is, if any customer ever pays a company using a credit or debit card, then the PCI DSS requirements apply. Companies are validated at one of four levels based on the total transaction volume over a 12-month period. Level 1 is for companies that process over 6 million transactions a year; Level 2 for 1 million to 6 million transactions; Level 3 is for 20,000 to 1 million transactions; and Level 4 is for fewer than 20,000 transactions.

**What is in-scope for OneDrive for Business and SharePoint Online?**

Currently, only files and documents uploaded to OneDrive for Business and SharePoint Online are compliant with PCI DSS.

## Use Microsoft Purview Compliance Manager to assess your risk

[Microsoft Purview Compliance Manager](/en-us/purview/compliance-manager) is a feature in the [Microsoft Purview portal](/en-us/purview/purview-portal) to help you understand your organization's compliance posture and take actions to help reduce risks. Compliance Manager offers a premium template for building an assessment for this regulation. Find the template in the **assessment templates** page in Compliance Manager. Learn how to [build assessments in Compliance Manager](/en-us/purview/compliance-manager-assessments).

## Resources

- [PCI Security Standards Council](https://www.pcisecuritystandards.org/)
- [PCI Data Security Standard](https://docs-prv.pcisecuritystandards.org/PCI%20DSS/Standard/PCI-DSS-v4_0_1.pdf)
- [PCI DSS Quick Reference Guide](https://docs-prv.pcisecuritystandards.org/PCI%20DSS/Supporting%20Document/PCI-DSS-v4_x-QRG.pdf)
- [Compliance on the Microsoft Trust Center](https://www.microsoft.com/trust-center/compliance/compliance-overview)
