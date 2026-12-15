---
source: https://learn.microsoft.com/compliance/regulatory/offering-fedramp
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "I79vPjls95OV5Qpw3VDXmvQtmdg="
last_modified: Fri, 04 Dec 2026 07:15:31 GMT
learn_updated_at: 2026-11-16T17:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/regulatory/offering-fedramp
sha256: 1295dda3d57a425bae4269699b1b1d35b47f1fc17b0081dd588795dbe577497a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Federal Risk and Authorization Management Program (FedRAMP) - Microsoft Compliance

## FedRAMP overview

The US Federal Risk and Authorization Management Program (FedRAMP) is a government-wide program that provides a standardized, reusable approach to assessing and authorizing cloud services that process federal information. Established in law by the FedRAMP Authorization act of 2022 and modernized through OMB Memorandum M-24-15 in July 2024, it supports secure cloud adoption while reducing duplicative assessments across federal agencies.

FedRAMP certification applies to a specific cloud service offering and supports reuse of its security information across government. It does not replace an agency authorization to operate (ATO). Agencies evaluate their intended use, configurations, integrations, and residual risks before making their own authorization decisions.

The current certification paths are Program and Agency. Program certification is provided directly by FedRAMP; Agency certification relies on an agency-sponsored ATO and FedRAMP review. In both cases, CSPs desiring to sell services to a federal agency can demonstrate FedRAMP compliance by undergoing an assessment with a FedRAMP Recognized independent assessor, who will analyze, validate, and attest to the quality and compliance of security assessment materials provided by the CSP. The assessment materials and documentation of the independent assessor’s findings are shared with FedRAMP and with government agencies to obtain and maintain FedRAMP Certification.

FedRAMP Certifications are granted in four Certification Classes: A, B (formerly FedRAMP Low), C (formerly FedRAMP Moderate), and D (formerly FedRAMP High). These Classes reflect the category of assurance that a cloud service offering supplies to federal government customers following FedRAMP Practices, increasing from minimal assurance at Class A to significant assurance at Class D.

## Microsoft and FedRAMP

Microsoft's government cloud services, including Azure Government, Microsoft Dynamics 365 Government, and Microsoft 365 U.S. Government meet the demanding requirements of the US Federal Risk and Authorization Management Program (FedRAMP). U.S. federal agencies benefit from the cost savings and rigorous security of the Microsoft Cloud.

Microsoft government cloud services offer public sector customers a rich array of services compliant with FedRAMP, and robust guidance and implementation tools, including the [FedRAMP High blueprint](https://aka.ms/fedrampblueprint), which helps customers deploy a core set of policies for any Azure-deployed architecture that must implement FedRAMP High controls.

## Microsoft in-scope cloud platforms and services

- Azure and Azure Government
- [Dynamics 365 U.S. Government](https://aka.ms/d365-compliance-list)
- Microsoft Intune
- Microsoft 365 (GCC, GCC - High, DoD)
- Power BI cloud service either as a standalone service or as included in a Microsoft 365 branded plan or suite
- Windows 365 (GCC, GCC - High)

## Azure, Dynamics 365, and FedRAMP

For more information about Azure, Dynamics 365, and other online services compliance, see the [Azure FedRAMP offering](/en-us/azure/compliance/offerings/offering-fedramp).

## Microsoft 365 and FedRAMP

- Microsoft 365 U.S. Government (GCC and GCCH) have FedRAMP Class D Certifications. For more information, see the FedRAMP Marketplace entries for [GCC](https://www.fedramp.gov/marketplace/products/MSO365MTA/) and [GCCH](https://marketplace.fedramp.gov/products/FR1824057433).
- Microsoft 365 DoD has a PA from the US Defense Information Systems Agency (DISA). If you want to deploy Microsoft 365 DoD, you can use the DISA PA to generate an agency ATO to document your acceptance of it.

### Microsoft 365 environments

Microsoft 365 is a multitenant hyperscale cloud platform and an integrated experience of apps and services available to customers in several regions worldwide. Most Microsoft 365 services enable customers to specify the region where their customer data is located. Microsoft may replicate customer data to other regions within the same geographic area (for example, the United States) for data resiliency, but Microsoft doesn't replicate customer data outside the chosen geographic area.

This section covers the following Microsoft 365 environments:

- **Client software (Client)**: commercial client software running on customer devices.
- **Microsoft 365 (Commercial)**: the commercial public Microsoft 365 cloud service available globally.
- **Microsoft 365 Government Community Cloud (GCC)**: The Microsoft 365 GCC cloud service is available for United States Federal, State, Local, and Tribal governments, and contractors holding or processing data on behalf of the US Government.
- **Microsoft 365 Government Community Cloud - High (GCC High)**: the [Microsoft 365 GCC High cloud service](/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/gcc-high-and-dod) is designed according to Department of Defense (DoD) Security Requirements Guidelines Level 4 controls and supports strictly regulated federal and defense information. This environment is used by federal agencies, the Defense Industrial Base (DIBs), and government contractors.
- **Microsoft 365 DoD (DoD)**: the [Microsoft 365 DoD cloud service](/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/gcc-high-and-dod) is designed according to DoD Security Requirements Guidelines Level 5 controls and supports strict federal and defense regulations. This environment is for the exclusive use by the US Department of Defense.

Use this section to help meet your compliance obligations across regulated industries and global markets. To find out which services are available in which regions, see the [International availability information](https://products.office.com/business/international-availability) and the [Where your Microsoft 365 customer data is stored](/en-us/microsoft-365/enterprise/o365-data-locations) article. For more information about Microsoft 365 Government cloud environment, see the [Office 365 Government Cloud](/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/office-365-us-government) article.

Your organization is responsible for ensuring compliance with all applicable laws and regulations. Information provided in this section doesn't constitute legal advice. Consult legal advisors for any questions regarding regulatory compliance for your organization.

### Microsoft 365 applicability and in-scope services

Use the following table to determine applicability across Microsoft 365 services and subscriptions:

| **Applicability** | **In-scope services** |
| --- | --- |
| **GCC** | See [Microsoft 365 Government Community Cloud & Supporting Services](https://www.fedramp.gov/marketplace/products/MSO365MTA/) for the current list of in-scope services. |
| **GCC High** | See [Microsoft 365 Government Community Cloud-High](https://www.fedramp.gov/marketplace/products/FR1824057433/) for the current list of in-scope services. |
| **DoD** | Containers on Substrate-Managed Intelligent Clusters (COSMIC), Customer Insight and Analysis (CIA), Exchange Online (EXO), Microsoft 365 Copilot, Microsoft 365 Customer Portal aka M365 Suite User Experience (SUE), Microsoft Purview and Microsoft Defender for Office (MDO), Microsoft Teams (MS Teams) (including Azure Communication Services (ACS)), ObjectStore, Office for Web, Office Intelligent Services (IS), Office Service Infrastructure (OSI), OneDrive SharePoint (ODSP), Profile Data Roaming Service (PDRS), Substrate Intelligence Platform (SIP), Terminal Service Gateway (TSG), Torus |

### Microsoft 365 audits, reports, and certificates

Microsoft recertifies its cloud services each year to maintain its PAs and Certifications. To do so, Microsoft continuously monitors and assesses its security controls and demonstrates that the security of its services remains in compliance.

- [Microsoft FedRAMP Audit Reports](https://servicetrust.microsoft.com/viewpage/FedRAMP)

## Frequently asked questions

**Do Microsoft cloud services comply with the Federal Information Security Management Act (FISMA)?**

FISMA is the federal law that requires US federal agencies and their partners to procure information systems and services only from organizations that adhere to FISMA requirements. Most agencies and their vendors that indicate that they're FISMA-compliant are referring to how they meet the controls identified by the NIST in Special Publication 800-53 rev 5. The FISMA process (but not the underlying standards themselves) was replaced by FedRAMP in 2011.

**To whom does FedRAMP apply?**

FedRAMP applies to cloud computing products and services that create, collect, process, store, or maintain federal information on behalf of federal agencies, unless the use is outside FedRAMP’s defined scope. Applicability depends on the agency’s specific use of the service.

Cloud service providers obtain FedRAMP certification for their service offerings. Federal agencies remain responsible for authorizing their own information systems, using the provider’s FedRAMP certification as reusable security evidence.

**Where does my agency start its own compliance effort?**

For an overview of the steps federal agencies must take to successfully navigate FedRAMP and meet its requirements, go to [Rev5 Agency Authorization](https://www.fedramp.gov/rev5/agency-authorization/).

**Can I use Microsoft compliance in my agency's authorization process?**

Yes. Agencies can reuse the FedRAMP certification packages for applicable Microsoft cloud services to support their own authorization process. Each agency remains responsible for authorizing its information system, including how it configures, integrates, and uses those services and implements its customer responsibilities.

**How can I securely configure and manage my Microsoft 365 tenant to meet the requirements of FedRAMP's Secure Configuration Guide?**

[Microsoft 365 for enterprise documentation and resources](/en-us/microsoft-365/enterprise/) is the landing page for Microsoft 365 tenant administrators. [Microsoft Entra documentation](/en-us/entra/) covers topics related to using Entra ID for access management.

Specific Microsoft Learn pages of interest include the following:

**Account Management**

- [Configure Microsoft Entra ID to meet FedRAMP High Impact level](/en-us/entra/standards/configure-for-fedramp-high-impact)
- [Configure identity access controls to meet FedRAMP High Impact level with Microsoft Entra ID](/en-us/entra/standards/fedramp-access-controls)
- [Manage emergency access admin accounts](/en-us/entra/identity/role-based-access-control/security-emergency-access)

**Secure Defaults**

- [Configure Security Defaults for Microsoft Entra ID](/en-us/entra/fundamentals/security-defaults)
- [Default user permissions](/en-us/entra/fundamentals/users-default-permissions)
- [Baseline security mode settings](/en-us/microsoft-365/baseline-security-mode/baseline-security-mode-settings)

**Comparison of Current Settings to Recommended Defaults**

- [What is the Identity Secure Score?](/en-us/entra/identity/monitoring-health/concept-identity-secure-score)
- [Microsoft Secure Score](/en-us/defender-xdr/microsoft-secure-score)
- [Microsoft Purview Compliance Manager](/en-us/purview/compliance-manager)
- [Zero Trust Assessment Overview](/en-us/security/zero-trust/assessment/overview)

**Export and Management of Security Settings via API**

- [Microsoft Graph overview](/en-us/graph/overview)

## Use Microsoft Purview Compliance Manager to assess your risk

[Microsoft Purview Compliance Manager](/en-us/purview/compliance-manager) is a feature in the [Microsoft Purview portal](/en-us/purview/purview-portal) to help you understand your organization's compliance posture and take actions to help reduce risks. Compliance Manager offers a premium template for building an assessment for this regulation. Find the template in the **assessment templates** page in Compliance Manager. Learn how to [build assessments in Compliance Manager](/en-us/purview/compliance-manager-assessments).

## Resources

- [Federal Risk and Authorization Management Program](https://www.fedramp.gov/)
- [Managing compliance in the cloud at Microsoft](https://www.microsoft.com/trustcenter/common-controls-hub)
- [Microsoft Government Cloud](https://go.microsoft.com/fwlink/p/?linkid=2087246)
