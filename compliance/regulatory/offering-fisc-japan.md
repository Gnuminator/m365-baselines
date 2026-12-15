---
source: https://learn.microsoft.com/compliance/regulatory/offering-fisc-japan
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Tqk03aqsEZg5NfHEewnhAbQcy28="
last_modified: Fri, 04 Dec 2026 10:55:13 GMT
learn_updated_at: 2026-06-02T17:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/regulatory/offering-fisc-japan
sha256: 421a030d8e30b2e43329f2286f3b68ee0499f05bea5353a2c78b9577dd866022
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Center for Financial Industry Information Systems (FISC) - Microsoft Compliance

## FISC overview

The Center for Financial Industry Information Systems (FISC) is a nonprofit organization established by the Japanese Ministry of Finance in 1984 to promote security in banking computer systems in Japan. About 700 corporations in Japan support the organization, including major financial institutions, insurance and credit companies, securities firms, computer manufacturers, and telecommunications enterprises.

In collaboration with its member institutions, the Bank of Japan, and the Financial Services Agency (a government organization responsible for overseeing banking, securities and exchange, and insurance in Japan), the FISC created guidelines for the security of banking information systems. These guidelines include basic auditing standards for computer system controls, contingency planning in the event of a disaster, and the development of security policies and standards encompassed in more than 300 controls.

Although regulation doesn't require the application of these guidelines in a cloud computing environment, most financial institutions in Japan that implement cloud services build information systems that satisfy these security standards, and it can be difficult to justify diverging from them. The latest guidelines, Version 8 Supplemental Revised, issued in 2015, added two revisions relating to the use of cloud services by financial institutions and countermeasures against cyberattack.

Regulation doesn't require conformance with this framework, and the FISC doesn't audit or otherwise validate it.

## Microsoft and FISC

Microsoft engaged outside assessors to validate that Microsoft Azure, Microsoft Dynamics 365, and Microsoft Office 365 meet requirements of the FISC Security Guidelines on Computer Systems for Financial Institutions 9th Edition Revised. Microsoft provided evidence of compliance in each of the following areas:

- Datacenter guidelines for buildings and computer rooms, power, air conditioning, datacenter, and facilities monitoring.
- Operational guidelines for organizations, training, access control, system development, and auditing.
- Technical guidelines for measures to improve the reliability of hardware and software, and for countermeasures against security risks including data protection, prevention against unauthorized use, threat detection, and disaster recovery.

Financial institutions can rely on this evaluation of the compliance of these three areas for the in-scope infrastructure and platform services of Azure, Dynamics 365, Office 365, and Microsoft Defender for Cloud Apps.

## Microsoft in-scope cloud platforms and services

- Azure
- Microsoft Intune
- Microsoft Defender for Cloud Apps
- Office 365
- Power BI cloud service (either as a standalone service or as included in an Office 365 branded plan or suite)

## Office 365 and FISC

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
| **Commercial** | Access Online, Microsoft Entra ID, Delve, Exchange Online, Exchange Online Protection, Microsoft Teams, Office 365 ProPlus, Office Online, OneDrive, Power BI for Office 365, Project Online, SharePoint Online |

## Frequently asked questions

**Who must follow the FISC guidelines?**

Banks and other financial institutions in Japan that want to validate their approach to system security, reliability, and auditing, and align with established best practices in Japan, follow the FISC guidelines.

**Where can I get more information on Version 8 of the FISC requirements?**

The FISC published two reports from its Council of Experts:

- [Usage of Cloud Computing by Financial Institutions](https://aka.ms/cloud-computing-report-en)
- [Countermeasures Against Cyber Attacks on Financial Institutions](https://aka.ms/cyberattack-counter)

**Where can I get the details of Microsoft's responses to the FISC framework?**

For security references from third parties who evaluated the FISC compliance of Microsoft cloud services, contact your Microsoft account representative.

**Can I use Microsoft's responses to this framework in my organization's qualification process?**

Yes. However, although third parties confirm Microsoft responses to this framework are compliant, you're responsible for validating the compliance of solutions you implement on Azure or Office 365.

## Use Microsoft Purview Compliance Manager to assess your risk

[Microsoft Purview Compliance Manager](/en-us/purview/compliance-manager) is a feature in the [Microsoft Purview portal](/en-us/purview/purview-portal) to help you understand your organization's compliance posture and take actions to help reduce risks. Compliance Manager offers a premium template for building an assessment for this regulation. Find the template in the **assessment templates** page in Compliance Manager. Learn how to [build assessments in Compliance Manager](/en-us/purview/compliance-manager-assessments).

## Resources

- [Microsoft Online Services Terms](https://aka.ms/Online-Services-Terms)
- [FISC Security Guidelines/Safety Standards](https://www.fisc.or.jp/english)
- [FISC Report on Usage of Cloud Computing](https://aka.ms/cloud-computing-report-en)
- [Compliance on the Microsoft Trust Center](https://www.microsoft.com/trust-center/compliance/compliance-overview)

## Resources in Japanese

- [FISC](https://www.fisc.or.jp/)
