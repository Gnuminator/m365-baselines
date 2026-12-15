---
source: https://learn.microsoft.com/compliance/assurance/assurance-risk-assessment-guide
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "tOm5lF21na65CHvLz4Ul7ehD3k0="
last_modified: Sat, 05 Dec 2026 08:23:09 GMT
learn_updated_at: 2026-01-27T23:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-risk-assessment-guide
sha256: fdaca55a20f0dd3ddca06053487649f4383bc14934fc8b1182fc3784043e497a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Risk assessment guide for Microsoft Cloud - Microsoft Service Assurance

The goal of a cloud risk assessment is to ensure that the system and data that exist in or are considered for migration to the cloud don't introduce any new or unidentified risks into the organization. The focus is to ensure confidentiality, integrity, availability, and privacy of information processing and to keep identified risks below the accepted internal risk threshold.

In a shared responsibility model, the Cloud Service Provider (CSP) manages security and compliance *of the cloud* as the provider. The customer remains responsible for managing and configuring security and compliance *in the cloud* in accordance with their needs and risk tolerance.

![Shared responsibility model.](../media/assurance-shared-responsibility-model-transparent.png)

In this guide, you learn best practices on how to efficiently evaluate vendor risks and how to use the resources and tools Microsoft makes available.

## Understand shared responsibility in the cloud

Cloud deployments fall into three categories: Infrastructure as a Service (IaaS), Platform as a Service (PaaS), or Software as a Service (SaaS). Depending upon the applicable cloud service model, the level of responsibility over the security controls for the solution shifts between the CSP and the customer. In a traditional on-premises model, the customer is responsible for the whole stack. When moving to the cloud, all physical security responsibilities transfer to the CSP. Depending on the cloud service model for your organization, additional responsibilities shift over to the CSP. However, in most cloud service models, your organization remains responsible for the devices used to access the cloud, network connectivity, your accounts and identities, and your data. Microsoft invests heavily in creating services that allow customers to stay in control of their data across the entire lifecycle.

Microsoft Cloud operates at a hyperscale, relying on a combination of DevSecOps and automation to standardize operating models. Microsoft's operating model changes the way risk is approached compared to traditional on-premises operating models, leading to the implementation of different and sometimes unfamiliar controls to manage risks. When conducting your cloud risk assessment, keep in mind that Microsoft's goal is to ensure all risks are addressed, but not necessarily to implement the same controls your organization does. Microsoft might address the same risks with a different set of controls and that approach should be reflected in the cloud risk assessment. Additionally, some risks in a traditional on-prem design are of lower severity in a cloud environment, and vice versa. Designing and implementing strong preventive controls can reduce much of the work required by the detective and corrective controls. An example of this approach is Microsoft's implementation of [Zero Standing Access (ZSA)](assurance-microsoft-365-service-engineer-access-control).

## Adopt a framework

Microsoft recommends that customers map their internal risk and controls framework to an independent framework that addresses cloud risks in a standardized way. If your existing internal risk assessment models don't address the specific challenges that come with cloud computing, you'll benefit from these broadly adopted and standardized frameworks. Your internal control framework might already be a conglomeration of multiple standardized frameworks. Having these controls mapped to their corresponding frameworks helps during your assessment.

A secondary benefit is that Microsoft provides mappings against these frameworks in documentation and tools that accelerate your risk assessments. Examples of these frameworks include the [ISO 27001 Information security standard](/en-us/compliance/regulatory/offering-iso-27001), [CIS Benchmark](/en-us/compliance/regulatory/offering-cis-benchmark), and [NIST SP 800-53](https://csrc.nist.gov/Projects/risk-management/sp800-53-controls/release-search#!/800-53). Microsoft offers the most comprehensive set of compliance offerings of any CSP. For more information, see [Microsoft compliance offerings](/en-us/compliance/regulatory/offering-home).

Use [Microsoft Purview Compliance Manager](/en-us/microsoft-365/compliance/compliance-manager) to create your own assessments that evaluate compliance with the industry and regional regulations that apply to your organization. Assessments are built upon the framework of assessment templates, which contain the necessary controls, improvement actions, and where applicable, Microsoft actions for completing the assessment. For Microsoft actions, detailed implementation plans and recent audit results are provided. This way, you can save time on fact finding, mapping, and researching how specific controls are implemented by Microsoft. For more information, see the Microsoft Purview Compliance Manager article.

## Understand how Microsoft operates to safeguard your data

While you're responsible for managing and configuring security and compliance *in the cloud*, the CSP is responsible for managing security and compliance *of the cloud*. You can validate that the CSP is effectively addressing their responsibilities and upholding their promises by reviewing their external audit reports such as ISO and SOC. Microsoft makes external audit reports available to authenticated audiences on the [Service Trust Portal (STP)](https://servicetrust.microsoft.com/ViewPage/MSComplianceGuideV3).

In addition to external audit reports, Microsoft highly encourages customers to take advantage of the following resources to help understand how Microsoft operates in depth:

- [On-demand learning path](/en-us/training/roles/auditor): Microsoft Learn offers hundreds of learning paths and modules on different topics. Amongst them, take [Learn how Microsoft safeguards customer data](/en-us/training/paths/audit-safeguard-customer-data/) to understand Microsoft's fundamental security and privacy practices.
- [Service Assurance on Microsoft Compliance](/en-us/compliance/#service-assurance): Articles on Microsoft's practices are categorized into 14 domains for easier review. Each domain includes an overview that address common risk scenarios for with each area. Audit tables are provided containing links to the most recent reports stored on the STP, related sections, and the date the audit report was conducted for Microsoft online services. If available, links to artifacts demonstrating control implementation, such as third-party vulnerability assessments and business continuity plan verification reports are provided. Like audit reports, these artifacts are hosted on STP and require authentication to access.

| Domain | Description |
| --- | --- |
| [**Architecture**](assurance-architecture) | The design of Microsoft online services and the security principles that act as its foundation. |
| [**Audit logging and monitoring**](assurance-audit-logging) | How Microsoft captures, processes, stores, protects, and analyzes logs to detect unauthorized activity and monitor performance. make security and performance monitoring possible. |
| [**Datacenter security**](assurance-datacenter-security) | How Microsoft securely operates the datacenters that provide the means to operate Microsoft online services worldwide. |
| [**Encryption and key management**](assurance-encryption) | The cryptographic protection of customer communications and the data stored and processed in the cloud. |
| [**Governance, risk, and compliance**](assurance-governance) | How Microsoft enforces the security policies it creates and manages risk to meet customer promises and compliance requirements. |
| [**Identity and access management**](assurance-identity-and-access-management) | The protection of Microsoft online services and customer data from unauthorized or malicious access. |
| [**Security incident management**](assurance-incident-management) | The processes Microsoft uses to prepare for, detect, respond, and communicate all security incidents. |
| [**Network security**](assurance-network-security) | How Microsoft protects its network boundaries from external attacks and manages its internal network to limit their propagation. |
| [**Personnel management**](assurance-human-resources) | The screening processes, training, and secure management of personnel throughout their time at Microsoft. |
| [**Privacy and data management**](assurance-privacy) | How Microsoft handles and protects customer data to preserve their data rights. |
| [**Resiliency and continuity**](assurance-resiliency-and-continuity) | Process and technologies used to maintain service availability and ensure business continuity and recovery. |
| [**Security development and operation**](assurance-security-development-and-operation) | How Microsoft ensures that its services are designed, run, and managed securely throughout their lifecycle. |
| [**Supplier management**](assurance-supplier-management) | How Microsoft screens and manages third-party companies that assist with Microsoft online services. |
| [**Threat and vulnerability management**](assurance-vulnerability-management) | The processes Microsoft uses to scan for, detect, and address vulnerabilities and malware. |

## Compliance Program for Microsoft Cloud (CPMC)

Microsoft makes a concerted effort to publish information, such as the articles on this site, to help customers understand how we keep their data safe and satisfy their compliance requirements. However, it can be difficult to stay informed on the global regulatory landscape, navigate complicated compliance and risk scenarios, and reach an acceptable level of assurance. To overcome these challenges, Microsoft launched the Compliance Program for Microsoft Cloud (CPMC). The CPMC is a fee-based premium program offering personalized regulatory and industry specific compliance support, education, and networking opportunities. For more information on CPMC specific offerings, check out the [CPMC website](https://www.microsoft.com/security/business/services/compliance-program-microsoft-cloud).

## Resources

- [Cloud Governance utilizing Microsoft Hyper Scale Cloud Computing (HSCC) solutions](https://info.microsoft.com/WE-AzureINFRA-CNTNT-FY20-05May-07-CloudGovernance-SRGCM3458_01Registration-ForminBody.html)
- [Concentration Risk: Perspectives from Microsoft](https://azure.microsoft.com/mediahandler/files/resourcefiles/concentration-risk-perspectives-from-microsoft-/Concentration_Risk_Perspectives_092020.pdf)
- [Service Trust Portal](https://servicetrust.microsoft.com/)
