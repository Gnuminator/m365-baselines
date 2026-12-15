---
source: https://learn.microsoft.com/compliance/regulatory/offering-nen-7510-netherlands
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "LkkTB59YGAX94MmArBiseW9g0Fw="
last_modified: Sat, 05 Dec 2026 08:23:27 GMT
learn_updated_at: 2026-06-02T17:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/regulatory/offering-nen-7510-netherlands
sha256: 8cc4e6891405acbb1a1c94c791582f160d8d0b4092024282140c73a32ec6f641
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# NEN 7510 - Microsoft Compliance

## NEN 7510 overview

Organizations in the Netherlands that process patient health information must demonstrate control over that data and their organization consistent with the requirements set out in the NEN 7510 standard. Microsoft isn't subject to NEN 7510, but its cloud customers in the healthcare sector need to establish that they comply with NEN 7510 regarding solutions built on the Microsoft Cloud. Microsoft cloud services undergo various periodic certifications and audits, some of which include elements closely related to requirements specified in NEN 7510.

## Microsoft and NEN 7510:2011

Microsoft analyzed its current certifications and assurance statements and created a [NEN 7510 coverage report](https://servicetrust.microsoft.com/ViewPage/MSComplianceGuideV3?command=Download&amp;downloadType=Document&amp;downloadId=15d5a5fa-fbb6-4ea6-8126-2a2c684ae789&amp;tab=7027ead0-3d6b-11e9-b9e1-290b1eb4cdeb&amp;docTab=7027ead0-3d6b-11e9-b9e1-290b1eb4cdeb_GRC_Assessment_Reports) (available on the Service Trust Platform), which maps those certifications and assurance statements against the NEN 7510 controls for which Microsoft is responsible as a cloud service provider. This document can help customers determine which other controls they must implement to ensure that their use of Microsoft cloud services for the storage or processing of patient health information complies with NEN 7510.

Learn how to accelerate your NEN 7510 deployment with our Azure Security and Compliance Blueprints: [Download the Microsoft Cloud: Azure and Office 365 NEN7510-2011 Standard Coverage User Guide](https://aka.ms/Azure-NEN7510-2011)

## Microsoft in-scope cloud platforms and services

- Azure and Azure Government
- Microsoft Intune
- Office 365

## Office 365 and NEN 7510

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
| **Commercial** | Azure Information Protection, Bookings, Delve, Exchange Online, Exchange Online Protection, Microsoft Analytics, Microsoft Booking, Microsoft Graph, Microsoft Teams, Microsoft To- Do for Web, MyAnalytics, Office 365 Microsoft Defender for Cloud Apps, Office 365 Groups, OneDrive, Planner, Power Apps, Power Apps, Power Automate, Power BI for Office 365, SharePoint Online, Stream, Sway, Viva Engage |

## Audits, reports, and certificates

- [Azure and Office 365 NEN 7510:2011 Standard Coverage](https://servicetrust.microsoft.com/ViewPage/MSComplianceGuideV3?command=Download&amp;downloadType=Document&amp;downloadId=15d5a5fa-fbb6-4ea6-8126-2a2c684ae789&amp;tab=7027ead0-3d6b-11e9-b9e1-290b1eb4cdeb&amp;docTab=7027ead0-3d6b-11e9-b9e1-290b1eb4cdeb_GRC_Assessment_Reports)

## Frequently asked questions

**Is a customer that uses Microsoft cloud services compliant with NEN 7510?**

The healthcare organization (the 'customer') is responsible for demonstrating NEN compliance. When customers use a cloud services vendor, they typically demand assurances from the vendor, and add their own technology and organizational decisions, choices, and processes. This effort results in an overall assessment by the customer on its NEN 7510 compliance, which can be submitted for review or certification to a third-party auditor. The NEN 7510 coverage report provides insight into which NEN 7510 controls are covered by Microsoft cloud services, but it doesn't cover end-to-end compliance.

**Is Microsoft compliant with NEN 7510?**

Dutch healthcare organizations are responsible for NEN 7510 compliance. The standard requires the organization to implement an information security management system and to address risk with appropriate technical and organizational measures. For Microsoft in its role as cloud service provider, NEN 7510 compliance isn't the objective, nor is it technically feasible. When a customer implements or uses Microsoft cloud services, those services might be in scope of a NEN 7510 evaluation. However, the organization must add its own controls, choices, and processes that are part of the overall NEN 7510 evaluation. The objective of the report is to demonstrate that a healthcare entity can adopt the Microsoft cloud services in a manner that is compliant with NEN 7510.

**The report doesn't show 100% coverage. Is NEN 7510 compliance not feasible?**

Microsoft cloud services provide many controls that help organizations within Dutch healthcare with their NEN 7510 compliance needs. However, an organization needs to complement those vendor assurances with their own implementation choices, other technology controls, and administrative processes. The report shows over 94% direct coverage of the full list of applicable controls. For the remaining controls, Microsoft provides guidance in the report on how compliance with those controls can be demonstrated.

Note

Implementing the full list of controls isn't the primary purpose of NEN 7510 (although the large coverage of Microsoft Online Services does help). NEN 7510 mandates the implementation of a risk-based information security system that an organization can use to determine which controls are applicable to them.

**Is the NEN 7510 coverage report a legally binding document?**

No. It's a supporting tool for the customer's internal NEN 7510 assurance process and helps to establish confidence and trust that NEN 7510 compliance is feasible. The report (created by independent auditor, KPMG) has a descriptive status and includes a legal disclaimer.

**Did Microsoft pay for the report?**

Microsoft created a mapping between its global assurances to the controls in the NEN 7510 standard. Microsoft then hired KPMG (an independent auditor) to perform an independent review on the control mapping to NEN 7510, which resulted in the report.

**Can we share this report?**

The report is provided under a non-disclosure agreement, on the basis that it is for customer information only, and that it isn't copied or disclosed via other channels than the Microsoft Service Trust Portal.

Customers can share the report with their own internal or external auditor as part of their compliance or assurance processes.

## Use Microsoft Purview Compliance Manager to assess your risk

[Microsoft Purview Compliance Manager](/en-us/purview/compliance-manager) is a feature in the [Microsoft Purview portal](/en-us/purview/purview-portal) to help you understand your organization's compliance posture and take actions to help reduce risks. Compliance Manager offers a premium template for building an assessment for this regulation. Find the template in the **assessment templates** page in Compliance Manager. Learn how to [build assessments in Compliance Manager](/en-us/purview/compliance-manager-assessments).

## Resources

- [About NEN](https://www.nen.nl/over-nen)
- [NEN 7510:2011 standard](https://www.nen.nl/nen-7510-2011-nl-159566)
- [Compliance on the Microsoft Trust Center](https://www.microsoft.com/trust-center/compliance/compliance-overview)
