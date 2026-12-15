---
source: https://learn.microsoft.com/compliance/regulatory/offering-glba
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "yIDCR3ea+KHkkUXh3d5JRLUxI2Y="
last_modified: Sat, 05 Dec 2026 08:23:23 GMT
learn_updated_at: 2026-06-02T17:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/regulatory/offering-glba
sha256: c0a540f6cbb9f5790022213fa69e62198de16b01619c7a4d3ca356547a74f285
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Gramm-Leach-Bliley Act (GLBA) - Microsoft Compliance

## GLBA overview

The Gramm-Leach-Bliley Act (GLBA) is a US law that reformed the financial services industry. It allows commercial and investment banks, securities firms, and insurance companies to consolidate. It also addresses concerns about protecting consumer privacy. The law requires the Federal Trade Commission (FTC) and other financial services regulators to implement regulations that address privacy provisions, such as the Financial Privacy Rule and the Safeguards Rule. GLBA requirements to safeguard sensitive consumer data apply to financial institutions that offer financial products and services to consumers, such as loans, investment advice, and insurance. The FTC enforces compliance.

## Microsoft and GLBA

Microsoft Azure, Microsoft Office 365, Microsoft Dynamics 365, and Microsoft Power BI can help you meet the stringent requirements for providing cloud services to financial services institutions. As part of our support, we offer guidance to help you comply with the requirements of the GLBA by providing technical and organizational safeguards to help maintain security and prevent unauthorized usage.

Microsoft has developed risk assessment tools for both [Azure](https://servicetrust.microsoft.com/ViewPage/TrustDocuments?command=Download&amp;downloadType=Document&amp;downloadId=6b218946-c235-4234-9beb-d557e39a3f44&amp;docTab=6d000410-c9e9-11e7-9a91-892aae8839ad_Compliance_Guides) and [Office 365](https://servicetrust.microsoft.com/ViewPage/TrustDocuments?command=Download&amp;downloadType=Document&amp;downloadId=55702ffd-c35a-4619-8722-ab71c0c02002&amp;docTab=6d000410-c9e9-11e7-9a91-892aae8839ad_Compliance_Guides) to help you more efficiently conduct a risk assessment of Azure and Office 365 services. The tool (an Excel spreadsheet) features numerous information security domains, such as security policy and risk management, that track the requirements of financial services regulations and other relevant standards, including GLBA (in Column R in the Azure spreadsheet and Column Q in the Office 365 spreadsheet). The tools explain how Azure and Office 365 comply with each requirement applicable to cloud service providers and can help you meet GLBA security requirements.

## Promote your GLBA compliance

- [Download the Azure Financial Services Cloud Risk Assessment Tool](https://servicetrust.microsoft.com/ViewPage/TrustDocuments?command=Download&amp;downloadType=Document&amp;downloadId=6b218946-c235-4234-9beb-d557e39a3f44&amp;docTab=6d000410-c9e9-11e7-9a91-892aae8839ad_Compliance_Guides)
- [Download the Office 365 Cloud Risk Assessment Tool](https://servicetrust.microsoft.com/ViewPage/TrustDocuments?command=Download&amp;downloadType=Document&amp;downloadId=55702ffd-c35a-4619-8722-ab71c0c02002&amp;docTab=6d000410-c9e9-11e7-9a91-892aae8839ad_Compliance_Guides)

## Microsoft in-scope cloud platforms and services

- Azure
- [Dynamics 365](https://aka.ms/d365-compliance-list)
- Microsoft Intune
- Office 365, Office 365 U.S. Government
- Power BI cloud service (either as a standalone service or as included in an Office 365 branded plan or suite)

## Azure, Dynamics 365, and GLBA

For more information about Azure, Dynamics 365, and other online services compliance, see the [Azure GLBA offering](/en-us/azure/compliance/offerings/offering-glba-us).

## Office 365 and GLBA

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
| **Commercial** | Azure Information Protection, Bookings, Compliance Manager, Delve, Exchange Online, Exchange Online Protection, Forms, Microsoft Analytics, Microsoft Booking, Microsoft Defender for Office 365, Microsoft Entra ID, Microsoft Graph, Microsoft Purview portal, Microsoft Teams, Microsoft To-Do for Web, MyAnalytics, Office 365 Advanced Compliance add-on, Office 365 Microsoft Defender for Cloud Apps, Office 365 Groups, Office Online, Office Pro Plus, OneDrive, Planner, Power Apps, Power Automate, Power BI, SharePoint Online, Stream, Sway, Viva Engage |
| **GCC** | Compliance Manager, Delve, Exchange Online, Forms, Microsoft Defender for Office 365, Microsoft Entra ID, Microsoft Purview portal, Microsoft Teams, MyAnalytics, Office 365 Advanced Compliance add-on, Office Online, Office Pro Plus, OneDrive, Planner, Power Apps, Power Automate, Power BI, SharePoint Online, Stream |

## Frequently asked questions

**How do I know if my financial institution must comply with the GLB Act?**

The FTC answers this question in detail on its GLB Act page: [Who is covered by the privacy rule](https://www.ftc.gov/tips-advice/business-center/guidance/how-comply-privacy-consumer-financial-information-rule-gramm#whois)?

## Use Microsoft Purview Compliance Manager to assess your risk

[Microsoft Purview Compliance Manager](/en-us/purview/compliance-manager) is a feature in the [Microsoft Purview portal](/en-us/purview/purview-portal) to help you understand your organization's compliance posture and take actions to help reduce risks. Compliance Manager offers a premium template for building an assessment for this regulation. Find the template in the **assessment templates** page in Compliance Manager. Learn how to [build assessments in Compliance Manager](/en-us/purview/compliance-manager-assessments).

## Resources

- [Gramm-Leach-Bliley Act](https://www.ftc.gov/tips-advice/business-center/privacy-and-security/gramm-leach-bliley-act)
- [Office 365 Cloud Risk Assessment Tool](https://servicetrust.microsoft.com/ViewPage/TrustDocuments?command=Download&amp;downloadType=Document&amp;downloadId=55702ffd-c35a-4619-8722-ab71c0c02002&amp;docTab=6d000410-c9e9-11e7-9a91-892aae8839ad_Compliance_Guides)
- [Compliance on the Microsoft Trust Center](https://www.microsoft.com/trust-center/compliance/compliance-overview)

### Other Microsoft resources for financial services

- [Microsoft Cloud for Financial Services](https://www.microsoft.com/en-us/industry/financial-services/microsoft-cloud-for-financial-services)
- [Financial Services](https://servicetrust.microsoft.com/ViewPage/FinancialServices2) in Service Trust Portal
- [Shared responsibilities for cloud computing](https://aka.ms/sharedresponsibility)
