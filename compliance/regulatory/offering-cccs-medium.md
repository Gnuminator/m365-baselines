---
source: https://learn.microsoft.com/compliance/regulatory/offering-cccs-medium
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "5DUXoqB9BMzRem4hBJOjtuvbza8="
last_modified: Sat, 05 Dec 2026 06:21:59 GMT
learn_updated_at: 2026-06-02T17:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/regulatory/offering-cccs-medium
sha256: bbb8822464543ca268f4102c49f8253bb27bbc45fc05ebc66e3d3d572d525022
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Canadian Centre for Cybersecurity Medium (CCCS Medium) - Microsoft Compliance

## CCCS Medium overview

The Government of Canada (GC) Protected B [security level for sensitive government information and assets](https://www.canada.ca/en/public-services-procurement/services/industrial-security/security-requirements-contracting/safeguarding-equipment-sites-assets-information/levels-security.html) applies to information or assets that, if compromised, could cause serious injury to an individual, organization, or government. Based on the Information Technology Security Guidance (ITSG) 33 on IT security risk management published by the [Canadian Centre for Cybersecurity](https://cyber.gc.ca/) (CCCS), GC developed the [Guidance on the Security Categorization of Cloud-Based Services (ITSP.50.103)](https://www.cyber.gc.ca/en/guidance/guidance-security-categorization-cloud-based-services-itsp50103) and the [Government of Canada Security Control Profile for Cloud-based GC Services](https://www.canada.ca/en/government/system/digital-government/digital-government-innovations/cloud-services/government-canada-security-control-profile-cloud-based-it-services.html) (GC Security Control Profile), which identifies the baseline security controls applicable to the processing of information having a security category of Protected B, medium integrity, and medium availability (PBMM). The original PBMM security control profile evolved into what is now the [CCCS Medium Cloud Profile Recommendations](https://www.cyber.gc.ca/sites/default/files/cyber/publications/Annex%20B%20CCCS%20MEDIUM%20Cloud%20Profile%20Recommendations.xlsx).

The GC Security Control Profile uses the ITSG-33 and the US Federal Risk and Authorization Management Program (FedRAMP), both of which have a foundation in the National Institute of Standards and Technology (NIST) Special Publication (SP) 800-53 security and privacy controls. GC aligns the GC Security Control Profile with FedRAMP to maximize both the interoperability of cloud services and reusability of the authorization evidence produced by cloud service providers (CSPs).

The [Treasury Board of Canada Secretariat](https://www.canada.ca/en/treasury-board-secretariat.html) (TBS) is responsible for GC enterprise governance, strategy, and policy for cloud services, including maintaining oversight and monitoring departmental compliance with the GC Cloud Guardrails as mandated under the Directive on Service and Digital. GC evolved its Cloud Adoption Strategy, now advocating a [cloud-smart principle](https://www.canada.ca/en/government/system/digital-government/digital-government-innovations/cloud-services/cloud-adoption-strategy-2023-update.html) in which cloud is the preferred option for new applications and rationalizes existing application portfolios to align to the most appropriate hosting model.

The Canadian Centre for Cybersecurity (CCCS) established a [Cloud Service Provider Security Assessment Process](https://cyber.gc.ca/en/guidance/cloud-service-provider-information-technology-security-assessment-process-itsm50100) that reviews a CSP’s ability implement the CCCS Medium security controls (Note: the CCCS Medium control profile superseded the original [Government of Canada Security Control Profile for Cloud-based GC Services](https://www.canada.ca/en/government/system/digital-government/digital-government-innovations/cloud-services/government-canada-security-control-profile-cloud-based-it-services.html)). The resulting technical risk assessment report contains the results from the review process. Departmental [Guidance on Cloud Security Assessment and Authorization (ITSP.50.105)](https://www.cyber.gc.ca/en/guidance/guidance-cloud-security-assessment-and-authorization-itsp50105) is also available from CCCS.

## Microsoft in-scope cloud platforms and services

The Canadian Centre for Cyber Security conducts assessments where the security controls and processes of cloud service providers are evaluated against the Government of Canada security requirements for information and services up to Protected B, medium integrity, medium availability (PBMM) according to the [CCCS Medium security control profile](https://www.cyber.gc.ca/sites/default/files/cyber/publications/Annex%20B%20CCCS%20MEDIUM%20Cloud%20Profile%20Recommendations.xlsx). To date, CCCS has formally assessed the following Microsoft online services:

- Azure
- Dynamics 365
- Power Platform
- Microsoft 365

## Azure, Dynamics 365, Power Platform, and CCCS Medium

Microsoft was one of the first global cloud service providers to be qualified for Government of Canada secure cloud services when it entered into a framework agreement with the federal government in 2019. The framework agreement supports the Canadian Government’s ambitions to streamline government processes and is a key step on the road towards a true digital Government. Microsoft’s Azure CCCS Medium assessed services unleash new opportunities for public sector innovation, transformation, and service agility as public servants gain access to a range of sophisticated capabilities that support storage and processing of Protected B data. In addition, government agencies benefit from Microsoft’s thriving ecosystem of partners and developers who build innovative and secure solutions on Azure.

Microsoft has two Canadian Azure cloud regions: Canada Central in Toronto and Canada East in Québec City each consisting of multiple hyperscale cloud datacenter sites. These regions add Canadian in-country [data residency for storage of Customer Data at rest](https://azure.microsoft.com/global-infrastructure/data-residency/), failover, and disaster recovery for applications and Customer Data for many Core Online Services. Further datacenter infrastructure investments in the Canada Central Region enable an Azure [Availability Zone](/en-us/azure/availability-zones/az-overview) within the Canada Central region to help customers create even more resilient and highly available applications for mission-critical workloads.

For a complete listing of in-scope CCCS assessed cloud services across Azure, Dynamics 365 and Power Platform, see the summary assessment reports in the Canada regional section of the [Service Trust Portal](https://aka.ms/stpCanada).

## Office 365 and CCCS Medium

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

Use the following table to determine applicability for your Office 365 services and subscriptions:

| **Applicability** | **In-scope services** |
| --- | --- |
| **Commercial** | Advanced eDiscovery, Customer Lockbox, Defender Endpoint, Defender for Cloud Apps, Defender for M365, Defender of Identity, Exchange Online (EXO), Loki, Microsoft Information Protection, Microsoft Intune, Microsoft Planner, Microsoft Stream, Microsoft Teams, Office Forms, Office for the Web (Word, Excel, OneNote, PowerPoint), Office PODS (PowerPoint Online Document Service), Office Project, Office Services Infrastructure, Office Sway, OneNote Service, Phone System & Calling, Search Content Service, Sharepoint Online, SharePoint Syntex, Suite User Experience, ToDo, Viva Insights, Viva Learning, Viva Topics, Windows 365 |

## Assessment reports

Customers can access the summary CCCS assessment reports for Microsoft services in the Canada regional section of the [Service Trust Portal](https://aka.ms/stpCanada). Canadian government customers can get the detailed security assessment reports for Microsoft services by contacting the CCCS at contact@cyber.gc.ca.

## Frequently asked questions

**Which Microsoft cloud services are available to the Government of Canada through the Shared Services Canada cloud contract?**

Microsoft is one of the first global cloud providers to be awarded a Cloud Framework Agreement by the Government of Canada. Microsoft offers a range of commercial cloud services, including Azure, Dynamics 365, Power Platform, and Microsoft 365. The Shared Services Canada cloud broker catalog provides details on the Microsoft cloud services that GC departments can access.

**What level of US FedRAMP compliance do Microsoft’s cloud services conform to and how does this compliance apply to Canadian cloud regions?**

Microsoft Azure commercial (including Dynamics 365) maintains a [FedRAMP High Provisional Authority to Operate (P-ATOs](/en-us/azure/azure-government/compliance/azure-services-in-fedramp-auditscope)). Microsoft 365 commercial maintains a FedRAMP High equivalency. Azure regions outside the United States aren't formally authorized by the FedRAMP Joint Authorization Board (JAB) and aren't in the FedRAMP High P-ATO scope. However, Azure security controls and operational processes are consistent everywhere Azure runs. FedRAMP is based on the NIST SP 800-53 control baselines. All NIST SP 800-53 controls that support the Azure FedRAMP High P-ATO in the United States are also operational in other Azure regions outside the United States. Therefore, Azure customers outside the United States can count on the same control implementation details that pertain to the NIST SP 800-53 High control baseline. See [Federal Risk and Authorization Management Program (FedRAMP)](/en-us/azure/compliance/offerings/offering-fedramp) for more details. FedRAMP audit evidence is available in the [Service Trust Portal](https://servicetrust.microsoft.com/viewpage/FedRAMP).

**Are there geographic restrictions on where Protected B data must be stored?**

The Government of Canada has a flexible data residency (storage of data at rest) policy for the storage of Protected B data as per **Section 4.4.3.14** of the [Directive on Service and Digital](https://www.tbs-sct.canada.ca/pol/doc-eng.aspx?id=32601). This policy is further clarified in **Section 4.4** of the [Guideline on Service and Digital](https://www.canada.ca/en/government/system/digital-government/guideline-service-digital.html#ToC4). Canadian data residency needs to be identified and evaluated as a principal delivery option for storage of Protected B data in the cloud. However, the departmental CIO (or in some cases the CIO of Canada) has the flexibility and is responsible for approving decisions to store data outside of Canada based on the following business criteria identified in *Section 4.4.3 Considerations in implementing the requirement*:

- Reputation
- Legal and contractual considerations
- Trade agreements
- Market availability
- Business value
- Technical capabilities

Microsoft security controls and processes are implemented consistently in all cloud regions globally. While controls within the CCCS Medium profile might reference the GC data residency policy, evaluation of location of data at rest doesn't factor into the risk rating of a CCCS cloud assessment report.

*Section 4.4.2 (Why is this important?)* also clarifies that encrypted data in transit isn't restricted by the data residency requirement.

The following resources provide information about data residency for many common products and services:

- [Microsoft 365 data residency overview](/en-us/microsoft-365/enterprise/m365-dr-overview), [Where your Microsoft 365 customer data is stored](https://go.microsoft.com/fwlink/?linkid=2051005), and [Microsoft 365 Advanced Data Residency offering](https://www.microsoft.com/en-us/microsoft-365/blog/2022/10/20/microsoft-365-expands-data-residency-commitments-and-capabilities/)
- [Data residency in Azure](https://go.microsoft.com/fwlink/?linkid=2168765)
- [Microsoft Entra ID and data residency](https://go.microsoft.com/fwlink/p/?linkid=2092972)
- [Microsoft Defender for Cloud Apps - data security and privacy](https://go.microsoft.com/fwlink/p/?linkid=2141989)
- [Microsoft Defender for Endpoint data storage and privacy](https://go.microsoft.com/fwlink/p/?linkid=2167373)
- [Microsoft Defender for Identity data security and privacy](https://go.microsoft.com/fwlink/p/?linkid=2167194)
- [Microsoft Dynamics 365 data location](https://go.microsoft.com/fwlink/?linkid=2094307)
- [Microsoft Intune data storage and processing](https://go.microsoft.com/fwlink/p/?linkid=2193831)
- [Microsoft Power Platform data location](/en-us/power-platform/availability)
- [Microsoft Professional Services data location](https://go.microsoft.com/fwlink/p/?linkid=2070327)
- [Data security and retention in Microsoft Defender XDR](https://go.microsoft.com/fwlink/p/?linkid=2129596)

**What are *Nonregional* cloud services?**

Azure nonregional services are services that have no dependency on a specific Azure region and don't currently provide customers with the ability to specify a deployment region. These services are architected and optimized to be always available as part of Azure's global cloud. An example of a nonregional service is Microsoft Entra ID. You can find a complete list at [Azure Products by Region](https://azure.microsoft.com/explore/global-infrastructure/products-by-region/?regions=non-regional&amp;products=all).

**Where does data processing in the cloud take place?**

Many Azure services enable you to specify the region where your Customer Data is stored and processed. For more information, see [Data Residency in Azure](https://azure.microsoft.com/explore/global-infrastructure/data-residency/#overview). SaaS online services such as Microsoft 365 typically process data closest to where the data is stored. However, processing of Customer Data might occur in cloud regions outside of Canada. The delivery of support services might also involve processing of data outside Canada.

## Use Microsoft Purview Compliance Manager to assess your risk

[Microsoft Purview Compliance Manager](/en-us/purview/compliance-manager) is a feature in the [Microsoft Purview portal](/en-us/purview/purview-portal) to help you understand your organization's compliance posture and take actions to help reduce risks. Compliance Manager offers a premium template for building an assessment for this regulation. Find the template in the **assessment templates** page in Compliance Manager. Learn how to [build assessments in Compliance Manager](/en-us/purview/compliance-manager-assessments).

## Resources

Microsoft provides several resources to assist customers when deploying cloud services suitable for running Protected B workloads, including:

- [Azure Landing Zone for Canada Public Sector](https://github.com/Azure/CanadaPubSecALZ): a purpose-built reference implementation to guide government departments in their efforts to comply with CCCS Medium requirements that are the customer’s responsibility.
- [Canada Federal PBMM Azure Blueprint](/en-us/azure/governance/blueprints/samples/canada-federal-pbmm): a set of repeatable Azure resources and patterns that allow organizations to build new cloud environments with compliance to specific CCCS Medium controls and GC Cloud Guardrails.
- [Foundational Privacy Impact Assessments (PIAs)](https://aka.ms/stpCanada): The Foundational PIAs are intended to better inform privacy leaders, practitioners, and risk managers, who might consider using this analysis as the core for their own PIA work during the adoption of Microsoft’s cloud-based service offerings.
- [Microsoft Purview Compliance Manager](/en-us/purview/compliance-manager) *Protected B assessment template*: Compliance Manager is a feature in the [Microsoft Purview portal](/en-us/purview/purview-portal) to help you understand your organization's compliance posture and take actions to help reduce risks. Compliance Manager provides a built-in mechanism to continuously assess and track the implementation of many of the CCCS Medium customer controls within the Microsoft 365 environment. Find the Protected B template in the [assessment templates](/en-us/purview/compliance-manager-templates-list) page in Compliance Manager. Learn how to [build assessments in Compliance Manager](/en-us/purview/compliance-manager-assessments).
