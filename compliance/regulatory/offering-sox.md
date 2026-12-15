---
source: https://learn.microsoft.com/compliance/regulatory/offering-sox
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "BIG7MjiUhjh1XYWt9mKrFMBCEQ8="
last_modified: Sat, 05 Dec 2026 08:23:29 GMT
learn_updated_at: 2026-06-02T17:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/regulatory/offering-sox
sha256: 41456d52259046f434fcf4e2ff2058e94fcd665d12edfb2ce3e42fa7a2c94bef
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Sarbanes-Oxley Act of 2002 (SOX) - Microsoft Compliance

## SOX overview

The [Sarbanes-Oxley Act of 2002](https://www.congress.gov/bill/107th-congress/house-bill/3763) (SOX) is a US federal law administered by the [Securities and Exchange Commission](https://www.sec.gov/) (SEC). Among other things, SOX requires publicly traded companies to have proper internal control structures in place to validate that their financial statements accurately reflect their financial results. SOX is heavily influenced by customer’s internal processes, especially when it comes to controls for financial reporting. For example, SOX requirements involve internal customer controls for the preparation and review of financial statements, and especially controls that affect accuracy, completeness, effectiveness, and public disclosure of material changes related to financial reporting.

The SEC doesn't define or impose a SOX certification process. Instead, it provides broad guidelines for publicly traded companies to determine how to comply with SOX reporting requirements.

## Microsoft and SOX

Microsoft cloud services customers subject to compliance with the Sarbanes-Oxley Act (SOX) can use the SOC 1 Type 2 attestation that Microsoft received from an independent auditing firm when addressing their own SOX compliance obligations. This attestation is appropriate for reporting on internal controls over financial reporting.

Even though there's no SOX certification or validation for cloud service providers, Microsoft can help customers meet their SOX obligations. For example, SOX requires internal controls for the preparation and review of financial statements, especially controls that affect the accuracy, completeness, effectiveness, and public disclosure of material changes related to financial reporting. To help companies, Microsoft maintains a SOC 1 Type 2 attestation appropriate for reporting on such controls across a broad portfolio of services that can be used to build a wide range of applications. It's based on the American Institute of Certified Public Accountants (AICPA) Statement on Standards for Attestation Engagements 18 (SSAE 18) and the International Standard on Assurance Engagements No. 3402 (ISAE 3402). (This attestation replaced SAS 70.)

The audit report, produced by a third-party auditing firm, attests that Microsoft controls were designed appropriately, in operation on a specified date, and operating effectively over a specified time period. Customers can review the reports to learn about Microsoft control objectives and the effectiveness of its controls, and get access to complementary controls.

At Microsoft, we share the responsibility of compliance with our customers. We supply the specifics about our compliance programs, which you can verify in the SOC audit reports. Ultimately, however, it's up to you to determine whether our services comply with the specific laws and regulations applicable to your business. For example, there are SOX-related security controls, such as user access to cloud resources, that are your responsibility: your organization must develop appropriate auditing of these controls as part of your SOX compliance.

## Microsoft in-scope cloud platforms and services

- Azure
- [Microsoft Dynamics 365](https://aka.ms/d365-compliance-list)
- Microsoft Intune
- Office 365
- Power BI cloud service (either as a standalone service or as included in an Office 365 branded plan or suite)

## Azure, Dynamics 365, and SOX

As cloud adoption gains momentum, customers are increasingly exploring how to migrate applications and workloads subject to SOX compliance obligations to the cloud. Even though there's no SOX certification or validation for cloud service providers, Azure can help you meet your SOX obligations.

If you're subject to SOX compliance obligations, review the Azure [SOC 1 Type 2 attestation](offering-soc-1), which is performed according to:

- SSAE No. 18, Attestation Standards: Clarification and Recodification, which includes AT-C section 320, *Reporting on an Examination of Controls at a Service Organization Relevant to User Entities' Internal Control Over Financial Reporting* (AICPA, Professional Standards).
- SOC 1 Reporting on an Examination of Controls at a Service Organization Relevant to User Entities' Internal Control Over Financial Reporting (AICPA Guide).

The AICPA SSAE 18 standard replaced SAS 70, and it's appropriate for reporting on controls at a service organization relevant to user entities internal controls over financial reporting. This formal audit provides third-party reviews of technology service providers when pursuing your own industry specific compliance obligations for assets deployed on Azure. It includes the auditor's opinion on control effectiveness to achieve the related control objectives during the specified monitoring period.

## Office 365 and SOX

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
| **Commercial** | Augmentation Loop, Auto Alt Text, Azure Information Protection, Binary Conversion Services, Bookings, Delve, Document Item, Editor, Exchange Online, Forms, Insert Online Media, Insights, Microsoft Analytics, Microsoft Booking, Microsoft Graph, Microsoft Teams, MyAnalytics, Office 365 Microsoft Defender for Cloud Apps, Office 365 Groups, OneDrive for Business, Planner, Power Apps, Power Apps, Power Automate, Power BI, PowerPoint Designer, PowerPoint Online Document Service, SharePoint Online, Stream, Sway, To-Do, Viva Engage, Web Rendering Service |

### Audits, reports, and certificates

[SOC 1 Type 2](offering-soc-1) reports for:

- Azure and Power BI
- Dynamics 365
- Office 365

## Frequently asked questions

**How can I use Microsoft SOX compliance to facilitate my organization's compliance process?**

When you migrate your applications and data to covered Microsoft cloud services, you can build on the attestations and certifications that Microsoft holds. Independent auditor reports attest to the effectiveness of controls that Microsoft implements to help maintain the security and privacy of your data. However, you're responsible for ensuring your organization's compliance with all applicable laws and regulations.

## Use Microsoft Purview Compliance Manager to assess your risk

[Microsoft Purview Compliance Manager](/en-us/purview/compliance-manager) is a feature in the [Microsoft Purview portal](/en-us/purview/purview-portal) to help you understand your organization's compliance posture and take actions to help reduce risks. Compliance Manager offers a premium template for building an assessment for this regulation. Find the template in the **assessment templates** page in Compliance Manager. Learn how to [build assessments in Compliance Manager](/en-us/purview/compliance-manager-assessments).

## Resources

- [Azure compliance documentation](/en-us/azure/compliance/)
- [Microsoft compliance offerings](/en-us/compliance/regulatory/offering-home)
- [Compliance on the Microsoft Trust Center](https://www.microsoft.com/trust-center/compliance/compliance-overview)
- [Sarbanes-Oxley Act of 2002](https://www.congress.gov/bill/107th-congress/house-bill/3763) (SOX)
- [Securities and Exchange Commission](https://www.sec.gov/) (SEC)
- [Microsoft Cloud financial services resources](https://servicetrust.microsoft.com/viewpage/financialservicesoverview)
- [Microsoft Cloud financial services compliance program](/en-us/industry/financial-services/compliance-program-cloud-fsi)
- [Compliance map of cloud computing regulatory principles and Microsoft online services](https://servicetrust.microsoft.com/ViewPage/TrustDocuments?command=Download&amp;downloadType=Document&amp;downloadId=5b483567-00b0-4d86-96ae-ee887dadb61c&amp;docTab=6d000410-c9e9-11e7-9a91-892aae8839ad_Compliance_Guides)
- [Financial Services industry use cases](/en-us/azure/industry/financial/)
