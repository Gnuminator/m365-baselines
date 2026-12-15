---
source: https://learn.microsoft.com/compliance/regulatory/offering-my-number-act-japan
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "DN2YtyamH9Wqc9SczYoAo/Kez0c="
last_modified: Fri, 04 Dec 2026 05:45:38 GMT
learn_updated_at: 2026-06-02T17:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/regulatory/offering-my-number-act-japan
sha256: 9709194f290efdb2fd1ff429fab2c2f6db5b09a6ffd4274d26e29ca9b2065b84
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# My Number Act (Japan) - Microsoft Compliance

## About the My Number Act

The Japanese government enacted the My Number Act ([Japanese](https://elaws.e-gov.go.jp/document?lawid=415AC0000000057) and [English](https://www.ppc.go.jp/files/pdf/en3.pdf)), which took effect in January 2016. It assigns a unique 12-digit number, called My Number, or the Social Benefits and Tax Number or Individual Number, to every resident of Japan, whether Japanese or foreign. Giving each person one number for all purposes (like the US Social Security number) simplifies and makes more efficient taxation and the implementation of social benefits such as the national pension, medical insurance, and unemployment.

The Act on the Protection of Personal Information ([Japanese](https://www.ppc.go.jp/personalinfo/legal/kaiseihogohou/) and [English](https://www.ppc.go.jp/en/legal/)) established the Personal Information Protection Commission (PPC), which acts as the centralized data protection authority. In the PPC's role of supervising and monitoring compliance with the My Number Act, it issued [My Number Guidelines](https://www.ppc.go.jp/legal/policy/faq/) (Japanese) to ensure that organizations properly handle and adequately protect personal data, including My Number data, as required by law.

## Microsoft and the My Number Act

To help our Japanese customers protect the privacy of personal data, Microsoft contractually commits through the [Microsoft Online Services Terms](https://www.microsoftvolumelicensing.com/DocumentSearch.aspx?Mode=3&amp;DocumentTypeId=31) that our in-scope business cloud services implement the technical and organizational security safeguards that help our customers comply with the My Number Act. This support means that customers in Japan can deploy Microsoft business cloud services with the confidence that they can comply with Japanese legislative requirements.

The [Q&A](https://www.ppc.go.jp/legal/policy/faq/) (Japanese) published by the Personal Information Protection Commission (PPC) sets forth guidelines for the appropriate handling and protection of personal information. It provides that a third party isn't construed as handling personal data if the third party stipulates in its agreement that (a) it doesn't do so, and (b) it establishes a proper access control system. The My Number Act specifies obligations when data is transferred to a third party, but section [Q3-12](https://www.ppc.go.jp/legal/policy/faq/) (Japanese) of the PPC Q&A explains that these requirements don't apply if the third party doesn't 'handle,' that is, have standing access to personal data.

Microsoft business cloud services address those requirements in the [Microsoft Online Services Terms](https://www.microsoftvolumelicensing.com/DocumentSearch.aspx?Mode=3&amp;DocumentTypeId=31), which stipulate that the ownership of and responsibility for customer data that contains My Number data lie with our customers, not Microsoft. The customer, therefore, must have appropriate controls in place to protect My Number data contained in customer data.

Because Microsoft doesn't have standing access to My Number data stored in its cloud services, an 'outsourcing' contract for handling My Number data isn't required. If a customer wants Microsoft to access customer data that contains My Number data, the customer must create another outsourcing contract with Microsoft for every case before making such a request.

The terms also state that Microsoft commits to use customer data only to provide services to the customer—not for any advertising or similar commercial purposes, and that Microsoft has robust access control systems in place.

Therefore, Microsoft business cloud services support My Number Act requirements and don't create any other obligations under the act for customers, such as consent from an individual owner of personal data.

## Microsoft in-scope cloud platforms and services

- Azure
- [Microsoft Dynamics 365](https://aka.ms/d365-compliance-list)
- Microsoft Intune
- Office 365

## Office 365 and the My Number Act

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

## How to implement

- [Privacy & data management overview](/en-us/compliance/assurance/assurance-privacy): How Microsoft builds strong privacy protections into Office 365.
- [Admin Access in Office 365](/en-us/office365/SecurityCompliance/office-365-administrative-access-controls-overview): How Microsoft manages administrative access to customer data.
- [Audits & Reports in Office 365](/en-us/office365/SecurityCompliance/office-365-auditing-and-reporting-overview): Explore the features you can use to track user and administrative activity within your tenant.
- [Data Retention in Office 365](/en-us/office365/SecurityCompliance/office-365-data-retention-deletion-and-destruction-overview): Understand the data handling policy for how long customer data is retained after being deleted.

## Frequently asked questions

**Who is ultimately responsible for protecting personal data under the My Number Act?**

[Section Q3-13](https://www.ppc.go.jp/legal/policy/faq/) (Japanese) of the PPC Q&A states that because the ownership of personal data lies with Microsoft customers, they're required to take appropriate security measures, such as controlling administrator passwords, to protect personal information and My Number data.

## Use Microsoft Purview Compliance Manager to assess your risk

[Microsoft Purview Compliance Manager](/en-us/purview/compliance-manager) is a feature in the [Microsoft Purview portal](/en-us/purview/purview-portal) to help you understand your organization's compliance posture and take actions to help reduce risks. Compliance Manager offers a premium template for building an assessment for this regulation. Find the template in the **assessment templates** page in Compliance Manager. Learn how to [build assessments in Compliance Manager](/en-us/purview/compliance-manager-assessments).

## Resources

- [Privacy at Microsoft](https://privacy.microsoft.com/en-US/)
- [Microsoft Privacy Statement](https://privacy.microsoft.com/privacystatement)
- [Privacy considerations in the cloud](https://download.microsoft.com/download/0/9/D/09DE47F6-F9E5-4C14-B9E8-E8119A130ACC/Privacy_considerations_in_the_cloud.pdf)
- [Compliance on the Microsoft Trust Center](https://www.microsoft.com/trust-center/compliance/compliance-overview)
