---
source: https://learn.microsoft.com/compliance/regulatory/offering-irap-australia
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "CQE2TKL0mnm/oVUm8BVbVn6gUsA="
last_modified: Fri, 04 Dec 2026 03:05:03 GMT
learn_updated_at: 2026-06-02T17:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/regulatory/offering-irap-australia
sha256: 0928b3c2fb90bca1343e0c7e0f3c3d5e240a332a19f8f3681fe41acc44721641
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Australian Government Information Security Registered Assessor Program (IRAP) - Microsoft Compliance

The Information Security Registered Assessor Program (IRAP) provides a comprehensive process for the independent assessment of a system's security against Australian government policies and guidelines. The IRAP goal is to maximize the security of Australian federal, state, and local government data by focusing on the information and communications technology infrastructure that stores, processes, and communicates it.

## IRAP overview

The Australian Cyber Security Centre (ACSC) governs and administers the Information Security Registered Assessors Program (IRAP). IRAP provides the framework to endorse individuals from the private and public sectors to provide cyber security assessment services to the Australian government. Endorsed IRAP assessors can provide an independent assessment of ICT security, suggest mitigations, and highlight residual risks.

- In 2014, Azure was launched as the first IRAP-assessed cloud service in Australia, hosted from datacenters in Melbourne and Sydney. These two datacenters give Australian customers control over where their customer data is stored, while also providing enhanced data durability in the event of disasters through backups at both locations.
- In early 2015, Office 365 became the first cloud productivity service to complete this assessment.
- In April 2015, the ASD announced the CCSL certification of both Azure and Office 365, and in November 2015, of Microsoft Dynamics 365.
- In June 2017, ASD announced the recertification of Microsoft Azure and Office 365 for a greatly expanded set of services.
- In April 2018, the ACSC announced the certification of Azure and Office 365 at the PROTECTED classification. Microsoft is the first and only public cloud provider to achieve this level of certification.
- In September 2019, Microsoft's updated IRAP assessment scope expanded to include 113 services at the PROTECTED classification.
- In December 2020, Microsoft released two incremental IRAP assessments for Azure and Office 365. These reports utilized the new guidance post the cessation of the Certified Cloud Services List (CCSL). The reports contain both an assessment of Microsoft as a Cloud Service Provider (CSP) and other services that are incremental to the 2019 reports across Azure, Dynamics, and Office 365.

## Microsoft and IRAP

In December 2020, Microsoft completed two incremental Azure & Dynamics and Office 365 assessments. These assessments added more services assessed to the classification level of PROTECTED. Moreover, these assessments were conducted under the new, post CCSL Cloud Security Guidance as outlined in the [Anatomy of a Cloud Assessment and Authorisation guidance](https://www.cyber.gov.au/resources-business-and-government/maintaining-devices-and-systems/cloud-security-guidance) from the ACSC.

For each assessment, Microsoft engaged an ACSC-accredited IRAP assessor who examined the security controls and processes used by Microsoft's IT operations team, physical datacenters, intrusion detection, cryptography, cross-domain and network security, access control, and information security risk management of in-scope services. The IRAP assessments found that the Microsoft system architecture is based on sound security principles, and that the applicable Australian Government Information Security Manual (ISM) controls are in place and fully effective within our assessed services.

The risk management framework used by the ISM draws from [National Institute of Standards and Technology (NIST) Special Publication (SP) 800-37 Rev. 2](https://csrc.nist.gov/publications/detail/sp/800-37/rev-2/final). Within this risk management framework, the identification of risks and selection of security controls can be undertaken using various risk management standards, such as [International Organization for Standardization (ISO) 31000:2018, Risk management - Guidelines](https://www.iso.org/standard/65694.html). Broadly, the risk management framework used by the ISM has six steps:

- Define the system
- Select security controls
- Implement security controls
- Assess security controls
- Authorize the system
- Monitor the system

As always, individual agencies can implement additional compensating controls on a risk-managed basis prior to agency authorization and subsequent use of these cloud services.

The IRAP assessment of Microsoft's services and cloud operations helps provide assurance to public sector customers in government and their partners that Microsoft has appropriate and effective security controls in place for the processing, storage, and transmission of data classified up to and including the level of PROTECTED. This assessment includes most government, healthcare, and education data in Australia.

## Microsoft in-scope cloud platforms and services

- Azure
- [Dynamics 365](https://aka.ms/d365-compliance-list)
- [Microsoft Managed Desktop](/en-us/microsoft-365/managed-desktop/intro/compliance)
- Office 365
- Windows 365

## Azure, Dynamics 365, and IRAP

For more information about Azure, Dynamics 365, and other online services compliance, see the [Azure IRAP offering](/en-us/azure/compliance/offerings/offering-australia-irap).

## Office 365 and IRAP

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
| **Commercial** | Exchange Online, Exchange Online Protection, Forms, Microsoft Teams, Office 365 Customer Portal, Office Online, Office Service Infrastructure, OneDrive for Business, Planner, SharePoint Online, Whiteboard, Viva Engage |

## Frequently asked questions

**To whom does the IRAP apply?**

IRAP applies to all Australian federal, state, and local government agencies that use cloud services. New Zealand government agencies require compliance with a standard similar to the Australian Government ISM, so they can also use the IRAP assessments.

**Can I use Microsoft's compliance in my organization's risk assessment and approval process?**

Yes. If your organization requires or seeks an approval to operate in line with the ISM, you can use the IRAP security assessments of Azure, Dynamics 365, Microsoft Managed Desktop, and Office 365 in your risk assessment. You're responsible for engaging an assessor to evaluate your implementation as deployed on Microsoft's platforms, and for the controls and processes within your own organization.

**Where do I start with my organization's own risk assessment and approval to operate?**

It's recommended that you read the [Cloud Security Assessments](https://www.cyber.gov.au/resources-business-and-government/maintaining-devices-and-systems/cloud-security-guidance) guidance from the ACSC.

## Use Microsoft Purview Compliance Manager to assess your risk

[Microsoft Purview Compliance Manager](/en-us/purview/compliance-manager) is a feature in the [Microsoft Purview portal](/en-us/purview/purview-portal) to help you understand your organization's compliance posture and take actions to help reduce risks. Compliance Manager offers a premium template for building an assessment for this regulation. Find the template in the **assessment templates** page in Compliance Manager. Learn how to [build assessments in Compliance Manager](/en-us/purview/compliance-manager-assessments).

## Resources

- [Australia page of the Microsoft Service Trust Portal (STP)](https://aka.ms/au-irap)
- [Australian Cyber Security Centre (ACSC)](https://www.cyber.gov.au)
