---
source: https://learn.microsoft.com/compliance/regulatory/offering-ens-spain
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "D5d8r83HtA6UVK7zjfq6kihpEiw="
last_modified: Sat, 05 Dec 2026 08:23:21 GMT
learn_updated_at: 2026-06-02T17:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/regulatory/offering-ens-spain
sha256: 3f31843440afa62c88fd23df59551a007baeccbe8053b8d668dead2b5e2d1882
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Spain Esquema Nacional de Seguridad (ENS) High-Level Security Measures - Microsoft Compliance

## Spain ENS overview

In 2007, the Spanish government enacted Law 11/2007, which established a legal framework to give citizens electronic access to government and public services. This law is the basis for Esquema Nacional de Seguridad (National Security Framework), which is governed by the updated Royal Decree (RD) 311/2022. The goal of the framework is to build trust in the provision of electronic services, and ensure the access, integrity, availability, authenticity, confidentiality, traceability, and preservation of data, information, and services.

The framework applies to all public organizations and government agencies in Spain that purchase cloud services, as well as to providers of information and communications technologies (ICT). It guides these agencies and companies in implementing effective controls for security in the cloud and on-premises, in compliance with Spanish and EU security and privacy standards.

The framework establishes core policies and mandatory requirements that both government agencies and their service providers must meet. It defines a set of specific security controls, many of which align directly with ISO/IEC 27001, relating to availability, authenticity, integrity, confidentiality, and traceability. The sensitivity of the information - low, intermediate, or high - determines the security measures that must be applied to protect it.

Each government agency is required to adopt a risk-management approach to security, whereby they identify and assess risks, and then apply security controls appropriate to those risks. Service providers, too, must comply with the stringent framework requirements to help ensure that their procedures, technical capacities, and operations are secure and enable agencies to comply with the regulations.

The framework prescribes an accreditation process that is voluntary for systems handling information of low sensitivity, but mandatory for systems handling information at an intermediate or high level of sensitivity. An audit is performed by an accredited independent auditor. The report is then reviewed in a process of certification before risk-management controls are accepted in the final step of accreditation.

## Microsoft and Spain ENS high-level security measures

Microsoft Azure and Microsoft 365 went through a rigorous assessment by BDO, an independent auditor, which issued an official statement of their compliance. BDO reports that the security measures in both services, and their information systems and data processing facilities, comply at the high level with RD 311/2022 without requiring any corrective measures. Microsoft was the first hyperscale cloud service provider to receive this certification in Spain.

## Microsoft in-scope cloud platforms and services

- Azure
- Microsoft 365 and Microsoft 365 for Education
- Microsoft Dynamics 365

## Microsoft 365 and ENS High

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

### Microsoft 365 and Microsoft 365 for Education applicability and in-scope services

Use the following table to determine applicability for your Microsoft 365 and Microsoft 365 for Education services and subscription:

| **Applicability** | **In-scope services** |
| --- | --- |
| **Commercial** | Copilot in Windows, Microsoft 365 (includes Word, Excel, PowerPoint, Outlook, SharePoint, Exchange, OneNote, OneDrive, Microsoft Planner, Sway, Whiteboard, Delve, Microsoft Forms, Microsoft To Do, and Windows), Microsoft Copilot for Microsoft 365, Microsoft Copilot with commercial data protection, Microsoft Defender for Cloud Apps, Microsoft Defender for Endpoint, Microsoft Defender for Identity, Microsoft Defender for Office 365, Microsoft Defender XDR (includes Microsoft Defender for Endpoint, Microsoft Defender for Identity, Microsoft Defender for Office 365, and Microsoft Defender for Cloud Apps), Microsoft Exchange Online Protection, Microsoft Intune, Microsoft Outlook Mobile, Microsoft Outlook Web App, Microsoft Purview (includes Audit, Adaptive Protection, Communication Compliance, eDiscovery, Compliance Manager, Information Protection, Data Lifecycle Management, Insider Risk Management, Data Loss Prevention, and Unified Data Governance aka Microsoft Purview), Microsoft Teams (includes Audio Conferencing and Phone System), Microsoft Viva (includes Connections, Insights, Learning, and Engage) |

## Dynamics 365 and ENS High

### Dynamics 365 applicability and in-scope services

Use the following table to determine applicability for your Dynamics 365 services and subscription:

| **Applicability** | **In-scope services** |
| --- | --- |
| **Commercial** | Copilot for Dynamics 365, Copilot for Finance, Copilot for Sales, Copilot for Service, Copilot in Power Platform (includes Copilot for Power Apps, Copilot for Power Automate, Copilot for Power Pages, and Copilot for Power BI), Copilot Studio, Dynamics 365 Business Central, Dynamics 365 Commerce, Dynamics 365 Customer Insights Data, Dynamics 365 Customer Insights Journey, Dynamics 365 Customer Service (includes Omnichannel), Dynamics 365 Customer Voice, Dynamics 365 Field Service (includes Remote Assist), Dynamics 365 Finance, Dynamics 365 Fraud Protection, Dynamics 365 Human Resources, Dynamics 365 Project Operations, Dynamics 365 Sales, Dynamics 365 Supply Chain Management, Power Platform (includes Power BI, Power Apps, Power Automate, and Power Pages) |

## Microsoft Azure and ENS High

### Azure applicability and in-scope services

Use the following table to determine applicability for your Azure services and subscription:

| **Applicability** | **In-scope services** |
| --- | --- |
| **Commercial** | Azure AI Foundry (includes Azure OpenAI Studio, Azure Machine Learning Studio, Azure Language Studio, Azure Speech Studio, Azure Vision Studio, Azure Custom Translator Studio, Azure Document Intelligent Studio, and Azure Content Safety Studio), Azure AI Services (includes Azure OpenAI, Azure Cognitive Search, Azure AI Vision, Azure AI Custom Vision, Azure AI Language, Azure AI Speech, Azure AI Translator, Azure AI Document Intelligence, Azure AI Bot Service, Azure AI Audio & Video, Azure AI Anomaly Detector, Azure AI Content Safety, Azure AI Personalizer, Azure AI Metrics Advisor, and Azure AI Immersive Reader), Azure Analysis Services, Azure API Management, Azure App Service, Azure Application Gateway, Azure Arc, Azure Backup, Azure Bastion, Azure Cache for Redis, Azure Confidential Computing, Azure Container Apps, Azure Container Instances, Azure Container Registry, Azure Cosmos DB, Azure Data Factory, Azure Data Lake, Azure Data Lake Analytics, Azure Database for MariaDB, Azure Database for MySQL, Azure Database for PostgreSQL, Azure Databricks, Azure DDoS Protection, Azure DevOps, Azure Event Grid, Azure Event Hubs, Azure ExpressRoute, Azure Firewall, Azure Firewall Manager, Azure HDInsight, Azure IoT Hub, Azure Key Vault (includes Standard, Premium, and Managed HSM), Azure Kubernetes Service, Azure Load Balancer, Azure Log Analytics, Azure Logic Apps, Azure Monitor, Azure NetApp Files, Azure Service Bus, Azure Site Recovery, Azure SQL, Azure SQL Database, Azure SQL Managed Instance, Azure Storage (includes Blob, Archive, Disk, File, and Data Box), Azure Synapse Analytics, Azure Virtual Desktop (AVD), Azure Virtual Machines, Azure Virtual Network, Azure VMware Solution, Azure VPN Gateway, Azure Web Application Firewall, Azure Web Apps, Copilot for Azure, Fabric Copilot, Microsoft Copilot for Security, Microsoft Defender Cloud Security Posture Management, Microsoft Defender External Attack Surface Management (EASM), Microsoft Defender for Cloud, Microsoft Defender for IoT, Microsoft Entra (includes Entra ID, Entra ID Governance, Entra External ID, Entra Domain Services, Entra Verified ID, Entra Permissions Management, Entra Workload ID, Entra Internet Access, and Entra Private Access), Microsoft Fabric, Microsoft Sentinel, Power BI Embedded |

## Audits, reports, and certificates

The certification is valid for two years, with an annual surveillance audit.

### Azure

- [Azure National Security Framework (ENS) Certificate (Spanish)](https://aka.ms/AzureENS)
- [Azure National Security Framework (ENS) Audit Report (Spanish)](https://aka.ms/AzureENSAuditReport)

### Microsoft 365 and Microsoft 365 for Education

- [Microsoft 365 & Microsoft 365 for Education National Security Framework (ENS) Certificate (Spanish)](https://aka.ms/Microsoft365ENS)
- [Microsoft 365 & Microsoft 365 for Education National Security Framework (ENS) Audit Report (Spanish)](https://aka.ms/Microsoft365ENSAuditReport)

### Dynamics 365

- [Dynamics 365 National Security Framework (ENS) Certificate (Spanish)](https://aka.ms/Dynamics365ENS)
- [Dynamics 365 National Security Framework (ENS) Audit Report (Spanish)](https://aka.ms/Dynamics365ENSAuditReport)

## Frequently asked questions

**How can I get copies of the audit reports and certifications?**

The [Service Trust Portal](https://aka.ms/stphelp) provides the audit reports and certifications in both Spanish and English. Your auditors can use them to compare Microsoft cloud services results with your own legal and regulatory requirements.

**Where do I start with my organization's own compliance effort?**

If your organization uses Azure or Office 365, you can use ENS Microsoft audit reports and accreditation as part of your own accreditation process. However, you're responsible for engaging an auditor to evaluate your implementation for compliance, and for ensuring that the controls and processes within your own organization align with the framework.

## Use Microsoft Purview Compliance Manager to assess your risk

[Microsoft Purview Compliance Manager](/en-us/purview/compliance-manager) is a feature in the [Microsoft Purview portal](/en-us/purview/purview-portal) to help you understand your organization's compliance posture and take actions to help reduce risks. Compliance Manager offers a premium template for building an assessment for this regulation. Find the template in the **assessment templates** page in Compliance Manager. Learn how to [build assessments in Compliance Manager](/en-us/purview/compliance-manager-assessments).

## Resources

- Esquema Nacional de Seguridad of Spain ([Spanish](https://administracionelectronica.gob.es/pae_Home/pae_Estrategias/pae_Seguridad_Inicio/pae_Esquema_Nacional_de_Seguridad.html?idioma=sp#.Vwxp82mcGM8) and [English](https://administracionelectronica.gob.es/pae_Home/pae_Estrategias/pae_Seguridad_Inicio/pae_Esquema_Nacional_de_Seguridad.html?idioma=en#.VwvcgmmcGM9))
- [Microsoft Online Services Terms](https://aka.ms/Online-Services-Terms)
- [Compliance on the Microsoft Trust Center](https://www.microsoft.com/trust-center/compliance/compliance-overview)
