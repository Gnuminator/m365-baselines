---
source: https://learn.microsoft.com/compliance/regulatory/offering-23-nycrr-part-500
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Wdt/KJpliJIczccquo3ER+bQlVY="
last_modified: Sat, 05 Dec 2026 08:23:18 GMT
learn_updated_at: 2026-06-02T17:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/regulatory/offering-23-nycrr-part-500
sha256: 9d56587cf61e1d39518ef59a2e90f1ba8dcdb2fa27991a96a7c6adbafae01446
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Title 23 NYCRR Part 500 - Microsoft Compliance

## Title 23 NYCRR Part 500 overview

In response to the significant and ever-increasing threats to the cybersecurity of information and financial systems, the State of New York Department of Financial Services imposed a new set of cybersecurity requirements in 2017. These requirements apply to financial institutions that are licensed or authorized to do business in the state. Title 23 New York Codes, Rules, and Regulation Part 500: Cybersecurity Requirements for Financial Services Companies is designed to protect customer data and the information technology systems of financial institutions such as state-chartered, private, and international banks, mortgage brokers, and insurance companies.

## Microsoft and Title 23 NYCRR Part 500

Microsoft provides a comprehensive guide, [Microsoft Cloud Services: Supporting Compliance with NYDFS Cybersecurity Requirements](https://servicetrust.microsoft.com/ViewPage/TrustDocuments?command=Download&amp;downloadType=Document&amp;downloadId=f7e56dc6-4e52-4e9a-af06-aa41d5851d36&amp;docTab=6d000410-c9e9-11e7-9a91-892aae8839ad_Compliance_Guides), for financial services regulated under Title 23 NYCRR Part 500. It explains in depth how Azure, Microsoft 365, and Power BI cloud services support compliance with the requirements. Financial institutions that seek to operate in the global financial center of New York must meet these requirements, so compliance is critical for many institutions.

The New York regulations require each financial institution to:

- **Develop and maintain a robust cybersecurity program** starting with an assessment of the institution's specific risk profile and then designing a program that addresses those risks. See [Microsoft Cloud Financial Services](https://www.microsoft.com/en-us/industry/financial-services/microsoft-cloud-for-financial-services) for information on engaging with Microsoft Cloud for Financial Services. Additionally, the [Financial Services](https://servicetrust.microsoft.com/ViewPage/FinancialServices2) page of our Service Trust Portal contains country/region specific resources to help you better understand how to meet your global regulatory requirements.
- **Implement a comprehensive cybersecurity policy** that addresses information security, data governance and classification, access controls, business continuity, and the like. Microsoft offers guidance for developing this policy with in-depth information about our certifications and risk assessments; business continuity and disaster recovery metrics; and diagnostics for logging and auditing.
- **Designate a chief information security officer** (CISO) to manage the cybersecurity program and enforce policy. To help your CISO, Microsoft provides in-depth cybersecurity information about Microsoft cloud deployments through [Microsoft Defender for Cloud](https://azure.microsoft.com/services/security-center/?v=17.23h), [Microsoft 365 Advanced Threat Analytics](/en-us/advanced-threat-analytics/), and [Power BI Security](https://go.microsoft.com/fwlink/?LinkId=829185).
- **Monitor and test the effectiveness of its cybersecurity program**: Microsoft provides information from audits of its cybersecurity practices that include continuous monitoring, periodic penetration testing, and vulnerability assessments. Customers can conduct their own tests without advance permission from Microsoft.
- **Maintain an audit trail.** Built-in audit functionalities of Azure, Microsoft 365, and Power BI customers generate information that can be used to reconstruct financial transactions and develop audit trail information.
- **Limit access to information systems that contain nonpublic information**: Measures that Azure, Microsoft 365, and Power BI offer include a role-based access control (RBAC) process native to each service, strict security and access requirements for every Microsoft administrator, and audits of every request for elevated access privileges.
- **Institute procedures to assess and test the security of externally developed applications**: For developers using Visual Studio, [Security Rules](/en-us/visualstudio/code-quality/security-rules-rule-set-for-managed-code) for managed code can help ensure that application cybersecurity threats are detected and mitigated before the code is deployed.
- **Use periodic risk assessments to design and enhance cybersecurity programs**: For customers, Microsoft aggregates information about security threats, provides roadmaps of change management, and regularly updates information about subcontractors. Microsoft also regularly conducts risk assessments of its own services, and the results are available to customers.
- **Use qualified personnel to manage cybersecurity risks and oversee cybersecurity functions**: Microsoft employs stringent procedures for our employee access to your customer data. If we hire subcontractors, we remain responsible for service delivery, and ensure that subcontractors fully comply with Microsoft privacy and security commitments, including requirements for handling sensitive data, background checks, and non-disclosure agreements.
- **Implement policies and procedures to ensure the security of information held by third-party service providers**: Azure, Microsoft 365, and Power BI make multifactor authentication available for all inbound connections to company networks; implement controls, including encryption, to protect nonpublic information in transit over external networks and at rest; and offer [Microsoft Online Services Terms](https://aka.ms/Online-Services-Terms) that provide for customer notification, incident investigation, and risk mitigation for security incidents.
- **Implement data retention and deletion policies and procedures**: You can always access and extract your customer data stored in Azure, Microsoft 365, and Power BI.
- **Monitor the activity of authorized users, detect unauthorized access, and offer regular cybersecurity awareness training to employees**: Azure, Microsoft 365, and Power BI include outside-in monitoring to raise alerts about incidents, and extensive diagnostics for logging and auditing. [Microsoft Learn](/en-us/training/) offers online training that covers the cybersecurity of Microsoft cloud services.
- **Develop plans to respond to and recover from cybersecurity incidents**: Microsoft helps you prepare for cybersecurity incidents using a defensive strategy to detect, predict, and prevent security breaches before they occur. When developing your own plans, you can draw on our incident management plan for responding to cybersecurity breaches.

## Microsoft in-scope cloud platforms and services

- Azure
- Microsoft Intune
- Microsoft 365

## Microsoft 365 and Title 23 NYCRR Part 500

### Microsoft 365 environments

Microsoft Office 365 is a multi-tenant hyperscale cloud platform and an integrated experience of apps and services available to customers in several regions worldwide. Most Office 365 services enable customers to specify the region where their customer data is located. Microsoft may replicate customer data to other regions within the same geographic area (for example, the United States) for data resiliency, but Microsoft will not replicate customer data outside the chosen geographic area.

This section covers the following Office 365 environments:

- **Client software (Client)**: commercial client software running on customer devices.
- **Office 365 (Commercial)**: the commercial public Office 365 cloud service available globally.
- **Office 365 Government Community Cloud (GCC)**: the [Office 365 GCC cloud service](/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/gcc) is available for United States Federal, State, Local, and Tribal governments, and contractors holding or processing data on behalf of the US Government.
- **Office 365 Government Community Cloud - High (GCC High)**: the [Office 365 GCC High cloud service](/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/gcc-high-and-dod) is designed according to Department of Defense (DoD) Security Requirements Guidelines Level 4 controls and supports strictly regulated federal and defense information. This environment is used by federal agencies, the Defense Industrial Base (DIBs), and government contractors.
- **Office 365 DoD (DoD)**: the [Office 365 DoD cloud service](/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/gcc-high-and-dod) is designed according to DoD Security Requirements Guidelines Level 5 controls and supports strict federal and defense regulations. This environment is for the exclusive use by the US Department of Defense.

Use this section to help meet your compliance obligations across regulated industries and global markets. To find out which services are available in which regions, see the [International availability information](https://products.office.com/business/international-availability) and the [Where your Microsoft 365 customer data is stored](/en-us/microsoft-365/enterprise/o365-data-locations) article. For more information about Office 365 Government cloud environment, see the [Office 365 Government Cloud](/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/office-365-us-government) article.

Your organization is wholly responsible for ensuring compliance with all applicable laws and regulations. Information provided in this section does not constitute legal advice and you should consult legal advisors for any questions regarding regulatory compliance for your organization.

### Microsoft 365 applicability and in-scope services

Use the following table to determine applicability for your Microsoft 365 services and subscription:

| **Applicability** | **In-scope services** |
| --- | --- |
| **Commercial** | Exchange Online Protection, Exchange Online, Microsoft 365 Customer Portal, Microsoft Teams, Office Online, Office Services Infrastructure, OneDrive for Business, SharePoint Online |

## Frequently asked questions

**What institutions does this regulation cover?**

Check the [New York Department of Financial Services Who We Supervise](https://go.microsoft.com/fwlink/p/?linkid=2099374) site to see if your institution is governed by this regulation.

## Use Microsoft Purview Compliance Manager to assess your risk

[Microsoft Purview Compliance Manager](/en-us/purview/compliance-manager) is a feature in the [Microsoft Purview portal](/en-us/purview/purview-portal) to help you understand your organization's compliance posture and take actions to help reduce risks. Compliance Manager offers a premium template for building an assessment for this regulation. Find the template in the **assessment templates** page in Compliance Manager. Learn how to [build assessments in Compliance Manager](/en-us/purview/compliance-manager-assessments).

## Resources

- [New York State Department of Financial Services 23 NYCRR 500: Cybersecurity Requirements For Financial Services Companies](https://go.microsoft.com/fwlink/p/?linkid=2098976)
- [Microsoft Cloud Services: Supporting Compliance with NYDFS Cybersecurity Requirements](https://servicetrust.microsoft.com/ViewPage/TrustDocuments?command=Download&amp;downloadType=Document&amp;downloadId=f7e56dc6-4e52-4e9a-af06-aa41d5851d36&amp;docTab=6d000410-c9e9-11e7-9a91-892aae8839ad_Compliance_Guides)
- [Compliance on the Microsoft Trust Center](https://www.microsoft.com/trust-center/compliance/compliance-overview)

## Other Microsoft resources for financial services

- [Microsoft Cloud Financial Services](https://www.microsoft.com/en-us/industry/financial-services/microsoft-cloud-for-financial-services)
- [Financial Services](https://servicetrust.microsoft.com/ViewPage/FinancialServices2) in Service Trust Portal
- [Shared responsibilities for cloud computing](https://aka.ms/sharedresponsibility)
- [Compliance on the Microsoft Trust Center](https://www.microsoft.com/trust-center/compliance/compliance-overview)
