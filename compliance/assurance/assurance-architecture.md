---
source: https://learn.microsoft.com/compliance/assurance/assurance-architecture
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "JdV9tz+dqIVjITeUJHKtmna9wfQ="
last_modified: Sat, 05 Dec 2026 08:23:00 GMT
learn_updated_at: 2026-09-01T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-architecture
sha256: a77da6ae141ae18ed5c11e4c187bef765ade1da246f2d7aab5ad95dfd68428ae
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Architecture overview - Microsoft Service Assurance

## What are Microsoft online services?

Microsoft online services are the various cloud-based service offerings from Microsoft, including Azure, Dynamics 365, and Microsoft 365. Each service offers unique solutions to common business operation and productivity needs. These services serve customers around the world, ranging from small businesses to large enterprises and governments. Globally distributed datacenters connected by Microsoft's independently managed network infrastructure act as the backbone to support online services. This infrastructure provides the ability to sustain availability in almost every situation and scale to massive worldwide demand.

All Microsoft online services share the goal of safeguarding the service infrastructure they manage and their customers' data. However, each online service is operated by a separate business unit. In many instances, security controls are implemented in the same way across all services. In some cases, they take a different approach to fulfilling their customer promises and compliance obligations.

## What is Azure?

Microsoft Azure is a cloud computing platform for building, deploying, and managing applications through a global network of Microsoft and third-party managed datacenters. It supports both Platform as a Service (PaaS) and Infrastructure as a Service (IaaS) cloud service models. It enables hybrid solutions that integrate cloud services with customers' on-premises resources. Microsoft Azure supports many customers, partners, and government organizations that span across a broad range of products and services, geographies, and industries. Microsoft Azure is designed to meet their security, confidentiality, and compliance requirements.

## What is Dynamics 365?

Dynamics 365 is an online business application suite that integrates the Customer Relationship Management (CRM) capabilities and its extensions with the Enterprise Resource Planning (ERP) capabilities. These end-to-end business applications help customers turn relationships into revenue, earn customers, and accelerate business growth. Dynamics 365 is a Software as a Service (SaaS) suite built on Azure's infrastructure. It's made available to customers around the world through their globally distributed datacenters.

## What is Microsoft 365?

Microsoft 365 is the cloud-powered, subscription-based version of Office, Windows 365, Enterprise Mobility + Security, and Compliance. Microsoft 365 customers get clients such as Outlook and Windows. They also benefit from services that Microsoft hosts on their behalf, such as Exchange Online, Microsoft Teams, and SharePoint Online. All components of the service are regularly updated as part of the subscription model, so that customers have an 'evergreen' product. Microsoft manages the service infrastructure on behalf of customers. This management means that Microsoft is responsible for securing the infrastructure that stores customer data.

In terms of scale, Microsoft currently uses close to a million machines to power Microsoft 365 services. The infrastructure powering these services varies widely across service-specific hardware and virtualized environments in Azure, Windows and Linux, and multitenant and dedicated platforms. Microsoft 365 is a global business. Its infrastructure is distributed in datacenters around the world, enabling customers to meet data residency and sovereignty requirements.

## How do Microsoft online services ensure isolation between customer tenants?

Microsoft's cloud services are built on the assumption that all tenants are potentially hostile to all other tenants. To properly isolate tenants from one another, Microsoft implements various isolation technologies and controls. These controls safeguard against information leakage or unauthorized access to customer data across tenants. They also prevent the actions of one tenant from adversely affecting the service for another tenant.

Microsoft Entra ID logically isolates customer content within tenants. User authentication in Microsoft online services verifies not only the user identity, but also the tenant identity the user account is part of. This verification prevents users from accessing data outside their tenant environment. To supplement the logical isolation of Microsoft Entra ID, customer content is always encrypted at rest and in transit. Individual services might also provide additional layers of tenant isolation, such as SharePoint Online isolation of tenant data in separate, encrypted databases.

## How do Microsoft online services engineer resilient services that avoid single points of failure?

Microsoft designs and builds cloud services to maximize reliability and minimize the negative effects on customers when faults and challenges disrupt normal operations. This strategy starts with the design of the network that connects our geographically distributed datacenters. Microsoft's network architecture includes direct interconnections and multiple network paths. Microsoft online services use this redundancy to automatically route traffic around failures and improve service quality.

Wherever possible, Microsoft online services deploy active/active configurations with automated service health monitoring. This setup lets the service detect and recover from many common faults and failures without human intervention. In addition to active/active configurations, Microsoft online services increase fault tolerance by deploying the service in separate fault zones. This deployment prevents a fault in one zone from affecting the availability of other zones.

Data resiliency complements service resiliency by protecting the integrity and availability of data in Microsoft online services. Our services use local storage redundancy and geo-redundancy to replicate copies of customer data into different fault zones. If data is corrupted or lost in one fault zone, users can access it in another fault zone without loss of availability. Automated integrity checking automatically restores data impacted by many kinds of physical or logical corruption. Microsoft also provides customers with tools to restore data accidentally deleted or modified by the customer in services such as Exchange Online and SharePoint Online.

## How do Microsoft online services track dependencies and prevent unauthorized external system connections?

Microsoft online services teams identify critical system components and their dependencies as part of Business Continuity Management. In addition, Microsoft documents and tracks all external system connections to ensure only authorized connections are allowed in network firewall configurations. Microsoft online services systems, dependencies, and external connections are documented in Microsoft online services' information security architecture. Both the information security architecture and corresponding data flow diagrams are reviewed and updated annually at a minimum, as well as whenever significant changes are made to the system.

Microsoft online services architecture is validated regularly and automatically by using cloud-based tools to verify alignment with our security principles and to continuously test isolation and resiliency features. Architectural validation works to automatically identify instances where the current state of the service drifts from the desired state, flagging any deviations for review and mitigation. The goal of architecture validation is to ensure the security capabilities of our service infrastructure continue to function as expected.

## Related external regulations & certifications

Microsoft's online services are regularly audited for compliance with external regulations and certifications. Refer to the following table for validation of controls related to architecture.

### Azure and Dynamics 365

| External audits | Section | Latest report date |
| --- | --- | --- |
| [ISO 27001](https://servicetrust.microsoft.com/DocumentPage/e59955b1-82f6-4282-88ed-7e355e0613b4) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/eaf2266e-97e6-4404-b33b-4e600faf9385) [Certificate](https://servicetrust.microsoft.com/DocumentPage/68e67c6e-a1b7-4c96-a04d-ae0a298bf2c2) | A.6: Organization of information security  A.13.1: Network security management  A.17.2: Redundancies | June 9, 2026 |
| [ISO 27017](https://servicetrust.microsoft.com/DocumentPage/e59955b1-82f6-4282-88ed-7e355e0613b4) [Statement of Applicability](https://servicetrust.microsoft.com/ViewPage/MSComplianceGuideV3?command=Download&amp;downloadType=Document&amp;downloadId=a3bca0ac-867d-4204-b66b-13665f5f1e8d&amp;tab=7027ead0-3d6b-11e9-b9e1-290b1eb4cdeb&amp;docTab=7027ead0-3d6b-11e9-b9e1-290b1eb4cdeb_ISO_Reports) [Certificate](https://servicetrust.microsoft.com/DocumentPage/8a2790bc-2837-43fc-a846-1c6e05783507) | A.6: Organization of information security  A.13.1: Network security management  A.17.2: Redundancies | June 9, 2026 |
| [SOC 1](https://servicetrust.microsoft.com/DocumentPage/799e1a61-0780-417a-b08c-f261a4e8740e)[SOC 2](https://servicetrust.microsoft.com/DocumentPage/a91dccdc-eab0-42d4-8965-3d0d706d5b7c)[SOC 3](https://servicetrust.microsoft.com/DocumentPage/419a89ce-cf45-4550-814d-450d9195c82d) | BC-1: Business continuity plans  BC-3: BCDR procedures  BC-4: BCDR testing  BC-5: Business continuity risk assessments  BC-6: Third-party business continuity  BC-7: Datacenter business continuity procedures  BC-8: Datacenter business continuity testing  BC-9: Datacenter resiliency assessment  DS-6: Redundancy of critical components  DS-7: Replication of customer data  DS-14: Restoration of customer services  DS-16: Customer data segregation | May 26, 2026 |

### Microsoft 365

| External audits | Section | Latest report date |
| --- | --- | --- |
| [FedRAMP](https://servicetrust.microsoft.com/DocumentPage/34734523-5afd-4ca2-b536-8a642c9da231) | AC-4: Information flow enforcement  CP-9: Information system backup  PL-8: Information security architecture  SC-7: Boundary protection  SC-22: Architecture and provisioning | June 26, 2026 |
| [ISO 27001/27017](https://servicetrust.microsoft.com/DocumentPage/ad309a62-7be5-4777-bf51-a6915f291b54) [Statement of Applicability](https://servicetrust.microsoft.com/DocumentPage/e17adbd8-f527-4e0e-9b84-1b7c3bcf1cc8) [Certification (27001)](https://servicetrust.microsoft.com/DocumentPage/6af50cea-280c-4859-acff-bd1ea8e2660a) [Certification (27017)](https://servicetrust.microsoft.com/ViewPage/MSComplianceGuideV3?command=Download&amp;downloadType=Document&amp;downloadId=48e438ad-3d1a-48a3-ae52-b116fe90757b) | A.6: Organization of information security  A.13.1: Network security management  A.17.2: Redundancies | February 17, 2026 |
| [SOC 1](https://servicetrust.microsoft.com/DocumentPage/3d548eee-9227-40c0-8464-3a6ec3980657) | CA-37: Tenant isolation  CA-49: Backup policies  CA-51: Data replication | January 30, 2026 |
| [SOC 2](https://servicetrust.microsoft.com/DocumentPage/4e65cc45-86be-46d6-b0c5-0db631708295) | CA-05: Data flow diagrams  CA-37: Tenant isolation  CA-49: Backup policies  CA-51: Data replication | January 30, 2026 |

## Resources

- [Interactive: Global Azure Infrastructure](https://infrastructuremap.microsoft.com/explore)
