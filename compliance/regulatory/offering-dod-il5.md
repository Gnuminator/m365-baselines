---
source: https://learn.microsoft.com/compliance/regulatory/offering-dod-il5
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "mkfHrfMZz5APB8YC6wFNvDEo3hg="
last_modified: Sat, 05 Dec 2026 08:23:20 GMT
learn_updated_at: 2026-06-02T17:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/regulatory/offering-dod-il5
sha256: 1be89235d38d38732e09b0a284db30e5359ef3b8f84af2f6813a720b5ba0670b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Department of Defense (DoD) Impact Level 5 (IL5) - Microsoft Compliance

## DoD IL5 overview

The Defense Information Systems Agency (DISA) is an agency of the US Department of Defense (DoD) that is responsible for developing and maintaining the DoD Cloud Computing [Security Requirements Guide (SRG)](https://public.cyber.mil/dccs/). The SRG defines the baseline security requirements that DoD uses to assess the security posture of a cloud service provider (CSP). The SRG supports the decision to grant a DoD Provisional Authorization (PA) that allows a CSP to host DoD missions. It incorporates, supersedes, and rescinds the previously published DoD Cloud Security Model (CSM) and maps to the DoD Risk Management Framework (RMF).

DISA guides DoD agencies and departments in planning and authorizing the use of a CSP. It also evaluates CSP offerings for compliance with the SRG, an authorization process whereby CSPs can furnish documentation outlining their compliance with DoD standards. It issues DoD Provisional Authorizations (PAs) when appropriate, so DoD agencies and supporting organizations can use cloud services without having to go through a full approval process on their own, saving time and effort.

According to **SRG Section 3.2** *Information Impact Levels*, IL5 information covers:

- Controlled Unclassified Information (CUI) that requires a higher level of protection than that afforded by IL4

    - The [CUI Registry](https://www.archives.gov/cui) provides specific categories of information that the Executive branch protects. For example, more than 20 category groupings are included in the [CUI category list](https://www.archives.gov/cui/registry/category-list).
    - [NIST SP 800-171](https://csrc.nist.gov/publications/detail/sp/800-171/rev-2/final) *Protecting Controlled Unclassified Information in Nonfederal Systems and Organizations* is intended for use by federal agencies in contracts or other agreements established with non-federal organizations.
- National Security Systems (NSS)

    - [NIST SP 800-59](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-59.pdf) *Guideline for Identifying an Information System as a National Security System* provides definitions of NSS.
    - [CNSSI 1253](https://www.dcsa.mil/portals/91/documents/ctp/nao/CNSSI_No1253.pdf) *Security Categorization and Control Selection for National Security Systems* provides guidance on the security standards that federal agencies should apply to categorize national security information.

The [15 December 2014 DoD CIO memo](https://www.esi.mil/contentview.aspx?id=585) regarding *Updated Guidance on the Acquisition and Use of Commercial Cloud Computing Services* states that 'FedRAMP will serve as the minimum security baseline for all DoD cloud services.' The SRG uses the FedRAMP Moderate baseline at all information impact levels (IL) and considers the High Baseline at some.

**SRG Section 5.1.1** *DoD use of FedRAMP Security Controls* states that a FedRAMP High PA, supplemented with DoD FedRAMP+ controls and control enhancements (C/CEs) and requirements in the SRG, are used to assess CSPs toward awarding a DoD PA at IL5. No matter what C/CE baseline is used as the basis for a FedRAMP High PA, additional considerations and requirements need to be assessed and approved before a DoD PA can be awarded at IL5. Specifically, **SRG Section 5.1.2** *DoD FedRAMP+ Security Controls/Enhancements* states in Table 2 that 10 additional C/CEs beyond the FedRAMP High baseline are required for a DoD IL5 PA.

Moreover, according to **SRG Section 5.2.2.3** *IL5 Location and Separation Requirements*, the following requirements (among others) must be in place for a Level 5 PA:

- Virtual/logical separation between DoD and Federal Government tenants and missions is sufficient. Virtual/logical separation between tenant and mission systems is required.
- Physical separation from non-DoD and non-Federal Government tenants (that is, public, local, and state government tenants) is required.
- The CSP restricts potential access to DoD's and the community's information to CSP employees that are U.S. Citizens.

## Microsoft in-scope cloud platforms and services

- Azure
- Microsoft Dynamics 365 Customer Service
- Microsoft Defender for Endpoint (formerly Microsoft Defender Advanced Threat Protection)
- Microsoft Graph
- Microsoft Stream
- Office 365 U.S. Government Defense
- Power Automate
- Power BI

## Azure, Dynamics 365, and DoD IL5

For more information about Azure, Dynamics 365, and other online services compliance, see the [Azure DoD IL5 offering](/en-us/azure/compliance/offerings/offering-dod-il5).

## Office 365 and DoD IL5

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
| **DoD** | Activity Feed Service, Bing Services, Bookings, Exchange Online Protection, Exchange Online, Intelligent Services, Microsoft Teams, Office 365 Customer Portal, Office Online, Office Service Infrastructure, Office Usage Reports, OneDrive for Business, People Card, SharePoint Online, Windows Ink |

### Attestation documents

U.S. government customers can request Office 365 U.S. Government Defense FedRAMP documentation directly from the [FedRAMP Marketplace](https://marketplace.fedramp.gov/#!/products?sort=productName&amp;productNameSearch=azure) by submitting a package access request form. You must have a .gov or .mil email address to access a FedRAMP security package directly from FedRAMP.

Select FedRAMP and DoD documentation, including System Security Plan (SSP), continuous monitoring reports, Plan of Action and Milestones (POA&M), and other documents, is available to customers under NDA and pending access authorization from the Service Trust Portal [Audit Reports - FedRAMP Reports](https://servicetrust.microsoft.com/ViewPage/MSComplianceGuideV3) section. Contact your Microsoft account representative for assistance.

## Use Microsoft Purview Compliance Manager to assess your risk

[Microsoft Purview Compliance Manager](/en-us/purview/compliance-manager) is a feature in the [Microsoft Purview portal](/en-us/purview/purview-portal) to help you understand your organization's compliance posture and take actions to help reduce risks. Compliance Manager offers a premium template for building an assessment for this regulation. Find the template in the **assessment templates** page in Compliance Manager. Learn how to [build assessments in Compliance Manager](/en-us/purview/compliance-manager-assessments).

## Resources

- [Microsoft government solutions](https://www.microsoft.com/enterprise/government)
- [FedRAMP documents and templates](https://www.fedramp.gov/rev5/documents-templates)
- [DoD Instruction 8510.01](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/851001p.pdf) *DoD Risk Management Framework (RMF) for DoD Information Technology (IT)*
- [NIST SP 800-37](https://csrc.nist.gov/publications/detail/sp/800-37/rev-2/final) *Risk Management Framework for Information Systems and Organizations: A System Life-Cycle Approach for Security and Privacy*
- [NIST SP 800-53](https://csrc.nist.gov/Projects/risk-management/sp800-53-controls/release-search#!/800-53) *Security and Privacy Controls for Information Systems and Organizations*
- [NIST SP 800-59](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-59.pdf) *Guideline for Identifying an Information System as a National Security System*
- [CNSSI 1253](https://www.dcsa.mil/portals/91/documents/ctp/nao/CNSSI_No1253.pdf) *Security Categorization and Control Selection for National Security Systems*
- [NIST SP 800-171](https://csrc.nist.gov/publications/detail/sp/800-171/rev-2/final) *Protecting Controlled Unclassified Information in Nonfederal Systems and Organizations*
- Controlled Unclassified Information (CUI) [Registry](https://www.archives.gov/cui) and CUI [category list](https://www.archives.gov/cui/registry/category-list).
