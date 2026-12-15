---
source: https://learn.microsoft.com/compliance/assurance/assurance-privacy
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "c/E2Kv+vRRQfYoXuxOd4UnWEJn4="
last_modified: Fri, 04 Dec 2026 03:01:07 GMT
learn_updated_at: 2026-09-01T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-privacy
sha256: 3e7c1232cb325b68f9cd5f41f4863f5b3b7eb7be73d20915854c813d9afe4c66
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Privacy and data management overview - Microsoft Service Assurance

## How does Microsoft approach privacy for customers?

Microsoft is committed to protecting customer data as outlined in the [Product Terms](https://www.microsoft.com/licensing/terms/product/PrivacyandSecurityTerms/all) and the [Data Protection Addendum (DPA)](https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA). The foundation of [Microsoft's approach to privacy](https://www.microsoft.com/trust-center/privacy?rtc=1) for commercial customers is built on the following principles: you control your data, knowing where your data is located and how it's used, security of your data at rest and in transit, and defending data from third-party access.

## How does Microsoft implement its privacy commitments?

Microsoft upholds its privacy commitments through the Microsoft Corporate Privacy Policy and the Microsoft Privacy Standard. To ensure consistent and compliant adoption of these requirements, Microsoft established governance councils, boards, and committees. Our privacy program uses a "hub and spoke" governance model, where compliance responsibilities are shared across the company. The "hub" is the CELA (Corporate, External, and Legal Affairs) group, which includes the Chief Privacy Officer, accountable for privacy governance. Additionally, we have a designated European Union (EU) [Data Protection Officer (DPO)](/en-us/compliance/regulatory/gdpr-data-protection-officer) to meet EU-specific privacy requirements. The "spokes" are within our engineering and functional groups and are responsible for implementing the privacy requirements.

Microsoft meets its privacy requirements through third-party audits and certifications, such as ISO 27018 and ISO 27701.

## How does Microsoft collect and process customer data?

The DPA defines three data categories: Customer Data, Personal Data, and Professional Services Data.

Microsoft processes data from these categories to provide products and services as per customers' documented instructions and for business operations. Simply put, Microsoft processes data for service delivery, troubleshooting, maintenance, and improvement. The data isn't used for user profiling, advertising, or market research.

Detailed descriptions of these activities are in the [DPA](https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA) sections "Processing to Provide Customer the Products and Services" and "Processing for Business Operations Incident to Providing the Products and Services to Customer."

## How does Microsoft ensure the confidentiality of customer data?

Microsoft's privacy governance model ensures privacy controls protect the confidentiality of customer data. These controls are detailed in our third-party reports, such as ISO 27001 and 27701, accessible through the Service Trust Portal. These reports cover controls on data minimization, retention and deletion, location and transfer, and sharing, among others.

A few key measures to note are:

- Access to data: Microsoft assumes all customer data includes personal data and applies appropriate safeguards without accessing the data to verify its content.
- Data processing: Microsoft pseudonymizes and aggregates data to protect confidentiality. Refer to the [DPA](https://aka.ms/dpa) for more details.
- Data isolation: Microsoft uses data isolation techniques to separate cloud tenants, ensuring customers can only access their own data. To learn about how customer content is isolated or segregated, visit the [Architecture overview](/en-us/compliance/assurance/assurance-architecture) article. Additionally, Microsoft prohibits using customer data in testing environments.

## What does Microsoft do to secure customer data?

As outlined in the DPA, Microsoft has safeguards to protect customer data. Several articles in Service Assurance provide an overview of these safeguards. Refer to sections such as [Encryption](/en-us/compliance/assurance/assurance-encryption), [Access Management](/en-us/compliance/assurance/assurance-identity-and-access-management), [Datacenter](/en-us/compliance/assurance/assurance-datacenter-security) and [Network](/en-us/compliance/assurance/assurance-network-security) Security, [Personnel](/en-us/compliance/assurance/assurance-human-resources) and [Supplier](/en-us/compliance/assurance/assurance-supplier-management) Management, and [Vulnerability Management](/en-us/compliance/assurance/assurance-vulnerability-management).

## How does Microsoft handle third-party sharing of data?

Third-party sharing is the sharing or onward disclosure of data to third parties. Microsoft only shares data when authorized by the customer or required to do so by applicable law. Microsoft doesn't give any government (including law enforcement or other government entities) direct or unfettered access to customer data. For more information, see the [Law Enforcement Request Report](https://www.microsoft.com/corporate-responsibility/law-enforcement-requests-report) and [U.S. National Security Order Report](https://www.microsoft.com/corporate-responsibility/us-national-security-orders-report) to learn how Microsoft responds to government requests to access data.

## Does Microsoft use subprocessors or subcontractors?

For information on how Microsoft manages suppliers, see [Supplier Management](assurance-supplier-management) page.

## Who has access to customer data within Microsoft?

To learn how Microsoft manages access to customer data, see [Identity and Access Management](assurance-identity-and-access-management) page.

## Where is customer data located?

For Core Online Services, see our commitments outlined in the [Product Terms](https://www.microsoft.com/licensing/terms/product/PrivacyandSecurityTerms/all) and the [DPA](https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA) to find the most up-to-date information on the location of customer data.

As described in the [DPA](https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA) for the Core Online Services, Microsoft stores Customer Data at rest within certain major geographic areas (each, a Geo) as set forth in the Product Terms. For commercial services in scope for the Microsoft [EU Data Boundary](/en-us/privacy/eudb/eu-data-boundary-learn), Microsoft stores and processes Customer Data within the European Union as set forth in the Product Terms. Microsoft doesn't control or limit the regions from which Customer or Customer's end users can access or move Customer Data.

Visit [Microsoft Privacy - Where is Your Data Located](https://www.microsoft.com/trust-center/privacy/data-location) to learn more.

For Azure and M365 services, visit [Azure data residency](https://azure.microsoft.com/explore/global-infrastructure/data-residency/) and [M365 data locations](/en-us/microsoft-365/enterprise/o365-data-locations).

Other services data locations:

- [Azure DevOps Services](/en-us/azure/devops/organizations/security/data-location)
- [Microsoft Entra ID](/en-us/entra/fundamentals/data-residency)
- [Microsoft Commerce](/en-us/dynamics365/get-started/availability)
- [Microsoft Defender for Cloud Apps](/en-us/defender-cloud-apps/cas-compliance-trust)
- [Microsoft Defender for Endpoint](/en-us/defender-endpoint/data-storage-privacy)
- [Microsoft Defender for Identity Personal Data Policy](/en-us/defender-for-identity/privacy-compliance)
- [Microsoft Dynamics 365](/en-us/dynamics365/get-started/availability)
- [Microsoft Intune](/en-us/mem/intune/protect/privacy-data-store-process)
- [Microsoft Power Platform](/en-us/dynamics365/get-started/availability)
- [Microsoft Professional Services](https://www.microsoft.com/professionalservices/datalocation)
- [Microsoft Threat Protection](/en-us/defender-xdr/data-privacy)

## What is the Microsoft EU Data Boundary?

The EU Data Boundary is a commitment by Microsoft Online Services that gives customers in the EU and EFTA greater control and transparency over where their data is stored and processed. Starting January 1, 2023, Microsoft offers customers the ability to store and process their customer data within the EU Data Boundary for Microsoft 365, Azure, Power Platform, and Dynamics 365 services. With this release, Microsoft expands on existing local storage and processing commitments, greatly reducing data flows out of Europe and building on our industry-leading data residency solutions.

In future phases of the EU Data Boundary, Microsoft will expand the solution to include the storage and processing of additional categories of personal data, including data provided when receiving technical support.

Learn more at:

- [Microsoft EU Data Boundary Overview](https://www.microsoft.com/trust-center/privacy/european-data-boundary-eudb?rtc=1)
- [What is the EU Data Boundary?](/en-us/privacy/eudb/eu-data-boundary-learn)

## How does Microsoft delete customer data when a customer leaves the service?

When a customer ends their subscription, Microsoft retains customer data in a limited function account for 90 days, allowing the customer to extract the data. After this period, Microsoft deletes the data unless retention is authorized or required by law. No more than 180 days after a subscription ends, Microsoft disables the account and deletes all data, making it unrecoverable.

Microsoft also deletes personal data in system-generated logs. For any subscription, a subscriber can contact Microsoft Support and request expedited subscription de-provisioning. When a customer uses this process, Microsoft deletes all user data three days after the administrator enters the lockout code provided by Microsoft. This deletion includes data in SharePoint Online and Exchange Online under hold or stored in inactive mailboxes.

Microsoft follows NIST SP-800-88 guidelines for the destruction of devices that can hold data, as described in the [Data-bearing device destruction](assurance-data-bearing-device-destruction) article.

## Does Microsoft provide guidance to customers on compliance with GDPR?

Microsoft maintains guidance documentation to assist customers in their role as the data controller. Some key GDPR resources include the following; however, customers should consult their own legal and compliance professionals to understand and implement their GDPR obligations.

- [General Data Protection Regulation Overview](/en-us/compliance/regulatory/gdpr)
- [Data Protection Impact Analysis](/en-us/compliance/regulatory/gdpr-data-protection-impact-assessments)
- [Data Subject Requests](/en-us/compliance/regulatory/gdpr-data-subject-requests)
- [Breach Notification](/en-us/compliance/regulatory/gdpr-breach-notification)
- [Data Protection Impact Assessment (DPIA)](/en-us/compliance/regulatory/gdpr-data-protection-impact-assessments)

## Related external regulations and certifications

Microsoft regularly audits its online services for compliance with external regulations and certifications. For validation of controls related to privacy, see the following table.

### Azure and Dynamics 365

| External audits | Section | Latest report date |
| --- | --- | --- |
| [ISO 27018](https://servicetrust.microsoft.com/DocumentPage/e59955b1-82f6-4282-88ed-7e355e0613b4) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/eaf2266e-97e6-4404-b33b-4e600faf9385) [Certificate](https://servicetrust.microsoft.com/DocumentPage/0ab61d82-abd5-42fe-a950-eab7390585dc) | A-2.1: Public cloud PII processor's purpose | June 9, 2026 |
| [ISO 27701](https://servicetrust.microsoft.com/DocumentPage/68e67c6e-a1b7-4c96-a04d-ae0a298bf2c2) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/eaf2266e-97e6-4404-b33b-4e600faf9385) [Certificate](https://servicetrust.microsoft.com/DocumentPage/68e67c6e-a1b7-4c96-a04d-ae0a298bf2c2) | All controls | June 9, 2026 |
| [SOC 1](https://servicetrust.microsoft.com/DocumentPage/799e1a61-0780-417a-b08c-f261a4e8740e) | DS-15: Customer subscription termination/expiration  SDL-1: Security Development Lifecycle (SDL) methodology  LA-4: Protection of confidential customer data | May 26, 2026 |
| [SOC 2](https://servicetrust.microsoft.com/DocumentPage/a91dccdc-eab0-42d4-8965-3d0d706d5b7c)[SOC 3](https://servicetrust.microsoft.com/DocumentPage/419a89ce-cf45-4550-814d-450d9195c82d) | DS-15: Customer subscription termination/expiration  SDL-1: Security Development Lifecycle (SDL) methodology  LA-4: Protection of confidential customer data  SOC2-1: Asset classification  SOC2-7: Published confidentiality and security obligations | May 26, 2026 |

### Microsoft 365

| External audits | Section | Latest report date |
| --- | --- | --- |
| [ISO 27018](https://servicetrust.microsoft.com/DocumentPage/ad309a62-7be5-4777-bf51-a6915f291b54) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/e17adbd8-f527-4e0e-9b84-1b7c3bcf1cc8) [Certificate](https://servicetrust.microsoft.com/DocumentPage/9f497e76-ae2e-47b6-9acc-7042e32ad5b6) | A-2.1: Public cloud PII processor's purpose | February 17, 2026 |
| [ISO 27701](https://servicetrust.microsoft.com/DocumentPage/ad309a62-7be5-4777-bf51-a6915f291b54) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/e17adbd8-f527-4e0e-9b84-1b7c3bcf1cc8) [Certificate](https://servicetrust.microsoft.com/DocumentPage/d9eebaf9-1568-49af-acc9-ad9b567d3595) | All controls | February 17, 2026 |
| [SOC 2](https://servicetrust.microsoft.com/DocumentPage/4e65cc45-86be-46d6-b0c5-0db631708295) | CA-12: Service level agreements (SLAs)  CA-17: Microsoft security policy  CA-25: Control framework updates | January 30, 2026 |

## Resources

- [Microsoft Trust Center: Privacy Principles](https://www.microsoft.com/trust-center/privacy): Privacy Principles
- [Compliance with EU transfer requirements for personal data in the Microsoft Cloud](https://go.microsoft.com/fwlink/p/?linkid=2226380&amp;clcid=0x409&amp;culture=en-us&amp;country=us)
- [Microsoft Professional Services privacy and data protection information](https://www.microsoft.com/professionalservices/resources)
- [Data Transfer Impact Assessment FAQ](https://servicetrust.microsoft.com/DocumentPage/e5de2bcf-285c-4b9d-afd0-42480deb1184)
- [Data Residency, Data Sovereignty, and Compliance in the Microsoft Cloud](https://azure.microsoft.com/mediahandler/files/resourcefiles/data-residency-data-sovereignty-and-compliance-in-the-microsoft-cloud/Data_Residency_Data_Sovereignty_Compliance_Microsoft_Cloud.pdf)
