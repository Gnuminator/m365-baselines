---
source: https://learn.microsoft.com/compliance/regulatory/offering-ffiec-us
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "WYjFSrL+6+c76waKv4U10fDE6dI="
last_modified: Sat, 05 Dec 2026 08:23:22 GMT
learn_updated_at: 2026-06-02T17:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/regulatory/offering-ffiec-us
sha256: dd693b0692fe2ef5d10e8a215eccee30c8c1617b920749d837e6e79e05ed6a90
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Federal Financial Institutions Examination Council (FFIEC) - Microsoft Compliance

## FFIEC overview

The Federal Financial Institutions Examination Council (FFIEC) is a formal interagency body that includes five banking regulators. These regulators are responsible for US federal government examinations of financial institutions in the United States. The FFIEC Examiner Education Office publishes IT Examination Handbooks for field examiners from FFIEC member agencies.

The [FFIEC Audit IT Examination Handbook](https://ithandbook.ffiec.gov/it-booklets/audit.aspx) provides guidance for examiners to assess the quality and effectiveness of IT audit programs at both financial institutions and TSPs. It specifically mentions SOC 1, SOC 2, and SOC 3 attestation reports from the American Institute of Certified Public Accountants (AICPA) as examples of independent audit reports. However, the FFIEC recommends that financial institutions not rely solely on the information in these reports. Instead, they should also use verification and monitoring procedures discussed in detail in the [FFIEC Outsourcing Technology Services IT Examination Handbook](https://ithandbook.ffiec.gov/it-booklets/outsourcing-technology-services.aspx).

## Microsoft and FFIEC

Microsoft Azure, Microsoft Power BI, and Microsoft Office 365 are built to meet the stringent requirements for providing cloud services to financial services institutions. Azure provides financial institutions with SOC 1 Type 2, SOC 2 Type 2, and SOC 3 attestation reports from an independent auditing firm to help customers meet their own FFIEC compliance obligations. For example, the [SOC 1 Type 2 attestation](offering-soc-1) is performed under:

- SSAE No. 18, Attestation Standards: Clarification and Recodification, which includes AT-C section 320, *Reporting on an Examination of Controls at a Service Organization Relevant to User Entities' Internal Control Over Financial Reporting* (AICPA, Professional Standards).
- SOC 1 Reporting on an Examination of Controls at a Service Organization Relevant to User Entities' Internal Control Over Financial Reporting (AICPA Guide).

The AICPA SSAE 18 standard replaced SAS 70. It's appropriate for reporting on controls at a service organization that are relevant to user entities' internal controls over financial reporting. This formal audit financial institutions can leverage for third-party reviews of technology service providers when pursuing their own FFIEC specific compliance obligations for assets deployed on Azure. It includes the auditor’s opinion on control effectiveness to achieve the related control objectives during the specified monitoring period.

Moreover, Azure has an Excel-based cloud security diagnostic tool that expedites a risk assessment that a financial institution might want to conduct relative to Azure services. The tool is based on a spreadsheet featuring 19 separate domains that identify requirements from relevant standards and financial services-related regulations, including the FFIEC IT Examination Handbooks. The risk assessment tool is prepopulated with explanations for how Azure complies with requirements applicable to cloud service providers, and can assist customers in meeting their own FFIEC compliance requirements.

Also available to customers is the Azure FFIEC cloud security diagnostic workbook companion, which offers guidance on the use of Azure services and considerations for customer compliance with FFIEC requirements.

## Microsoft in-scope cloud platforms and services

- Azure
- Microsoft Intune
- Office 365, Office 365 U.S. Government
- Power BI cloud service (either as a standalone service or as included in an Office 365 branded plan or suite)

## Azure guidance documents

To help financial institutions subject to FFIEC oversight with cloud adoption, Microsoft published the following guidance documents. You can download these documents from the Service Trust Portal [Data Protection Resources - Compliance Guides](https://servicetrust.microsoft.com/ViewPage/TrustDocumentsV3) section:

- [Azure - Cloud security diagnostic tool](https://servicetrust.microsoft.com/DocumentPage/6b218946-c235-4234-9beb-d557e39a3f44)
- [Azure - FFIEC cloud security diagnostic workbook companion](https://servicetrust.microsoft.com/DocumentPage/58e8eb17-116d-422b-963b-878cec788c7d)

## Office 365 and FFIEC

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
| **Commercial** | Azure Information Protection, Bookings, Compliance Manager, Delve, Exchange Online, Exchange Online Protection, Forms, Microsoft Analytics, Microsoft Booking, Microsoft Defender for Office 365, Microsoft Entra ID, Microsoft Graph, Microsoft Purview portal, Microsoft Teams, Microsoft To-Do for Web, MyAnalytics, Office 365 Advanced Compliance add-on, Office 365 Microsoft Defender for Cloud Apps, Office 365 Groups, Office Online, Office Pro Plus, OneDrive for Business, Planner, Power Apps, Power Automate, Power BI, SharePoint Online, Stream, Sway, Viva Engage |
| **GCC** | Compliance Manager, Delve, Exchange Online, Forms, Microsoft Defender for Office 365, Microsoft Entra ID, Microsoft Purview portal, Microsoft Teams, MyAnalytics, Office 365 Advanced Compliance add-on, Office Online, Office Pro Plus, OneDrive for Business, Planner, Power Apps, Power Automate, Power BI, SharePoint Online, Stream |

### Office 365 audits, reports, and certificates

See the Office 365 SOC attestation reports.

## Frequently asked questions

**Can I use Microsoft compliance with SOC standards to meet the FFIEC compliance obligations for my institution?**

To help you meet these obligations, Microsoft supplies the specifics about our compliance with SOC standards as described earlier. However, you need to determine whether our services comply with the specific laws and regulations applicable to your institution. The FFIEC also advises that "users of audit reports or reviews shouldn't rely solely on the information contained in the report to verify the internal control environment of the TSP. They should use other verification and monitoring procedures as discussed more fully in the [Outsourcing Technology Booklet](https://ithandbook.ffiec.gov/it-booklets/outsourcing-technology-services.aspx) of the FFIEC IT Examination Handbook."

## Use Microsoft Purview Compliance Manager to assess your risk

[Microsoft Purview Compliance Manager](/en-us/purview/compliance-manager) is a feature in the [Microsoft Purview portal](/en-us/purview/purview-portal) to help you understand your organization's compliance posture and take actions to help reduce risks. Compliance Manager offers a premium template for building an assessment for this regulation. Find the template in the **assessment templates** page in Compliance Manager. Learn how to [build assessments in Compliance Manager](/en-us/purview/compliance-manager-assessments).

## Resources

- [Federal Financial Institutions Examination Council (FFIEC)](https://www.ffiec.gov/)
- [Compliance Map of Cloud Computing and Regulatory Principles in the US](https://servicetrust.microsoft.com/ViewPage/TrustDocuments?command=Download&amp;downloadType=Document&amp;downloadId=5b483567-00b0-4d86-96ae-ee887dadb61c&amp;docTab=6d000410-c9e9-11e7-9a91-892aae8839ad_Compliance_Guides)
- [FFIEC Audit IT Examination Handbook](https://ithandbook.ffiec.gov/it-booklets/audit.aspx)
- [FFIEC Outsourcing Technology Services IT Examination Handbook](https://ithandbook.ffiec.gov/it-booklets/outsourcing-technology-services.aspx)

## Other Microsoft resources for financial services

- [Azure compliance documentation](/en-us/azure/compliance/)
- [Microsoft Cloud Financial Services](https://www.microsoft.com/en-us/industry/financial-services/microsoft-cloud-for-financial-services)
- [Microsoft Cloud financial services resources](https://servicetrust.microsoft.com/viewpage/financialservicesoverview)
- [Financial Services industry use cases](/en-us/azure/industry/financial/)
- [Shared responsibilities for cloud computing](https://aka.ms/sharedresponsibility)
- [Compliance on the Microsoft Trust Center](https://www.microsoft.com/trust-center/compliance/compliance-overview)
