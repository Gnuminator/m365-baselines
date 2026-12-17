---
source: https://learn.microsoft.com/azure/security/fundamentals/feature-availability
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "LWvP/uoh4DIGCmgDsH7S20wlAm0="
last_modified: Thu, 17 Dec 2026 00:35:24 GMT
learn_updated_at: 2026-12-16T23:17:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/security/fundamentals/feature-availability
sha256: 844feb2f902a62bfba05a41b14f9d273f1ffbb1b23b4a03d325e99972fe70085
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Cloud feature availability for US Government customers

This article describes feature availability in the Microsoft Azure and Azure Government clouds. Features are listed as **GA** (Generally Available), **Public Preview**, or **Not Available**. The tables in this article are updated regularly to reflect the current state of feature availability.

## Azure Government

Azure Government uses the same underlying technologies as Azure (sometimes referred to as Azure Commercial or Azure Public), which includes the core components of Infrastructure-as-a-Service (IaaS), Platform-as-a-Service (PaaS), and Software-as-a-Service (SaaS). Both Azure and Azure Government have comprehensive security controls in place and include Microsoft's commitment to safeguarding customer data.

Azure Government is a physically isolated cloud environment dedicated to US federal, state, local, and tribal governments, and their partners. Whereas both cloud environments are assessed and authorized at the FedRAMP High impact level, Azure Government provides an extra layer of protection to customers through contractual commitments regarding storage of customer data in the United States and limiting potential access to systems processing customer data to screened US persons. These commitments might interest customers who use the cloud to store or process data subject to US export control regulations such as the EAR, ITAR, and DoE 10 CFR Part 810.

For more information about Azure Government, see [What is Azure Government?](../../azure-government/documentation-government-welcome)

Note

These lists and tables don't include feature or bundle availability in the Azure Government Secret or Azure Government Top Secret clouds. For more information about specific availability for air-gapped clouds, contact your account team.

## Microsoft 365 integration

Integrations between products rely on interoperability between Azure and Office platforms. Offerings hosted in the Azure environment are accessible from the Microsoft 365 Enterprise and Microsoft 365 Government platforms. Office 365 and Office 365 GCC are paired with Microsoft Entra ID in Azure. Office 365 GCC High and Office 365 DoD are paired with Microsoft Entra ID in Azure Government.

The following diagram displays the hierarchy of Microsoft clouds and how they relate to each other.

![Microsoft 365 cloud integration.](media/microsoft-365-cloud-integration.png)

The Office 365 GCC environment helps customers comply with US government requirements, including FedRAMP High, CJIS, and IRS 1075. The Office 365 GCC High and DoD environments support customers who need compliance with DoD IL4/5, DFARS 7012, NIST 800-171, and ITAR.

For more information about Office 365 US Government environments, see:

- [Office 365 GCC](/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/gcc)
- [Office 365 GCC High and DoD](/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/gcc-high-and-dod)

The following sections identify when a service has an integration with Microsoft 365 and the feature availability for Office 365 GCC, Office 365 GCC High, and Office 365 DoD.

## Azure Information Protection

Azure Information Protection (AIP) is a cloud-based solution that enables organizations to discover, classify, and protect documents and emails by applying labels to content.

AIP is part of the Microsoft Purview Information Protection (MIP) solution, and extends the [labeling](/en-us/microsoft-365/compliance/sensitivity-labels) and [classification](/en-us/microsoft-365/compliance/data-classification-overview) functionality provided by Microsoft 365.

For more information, see the [Azure Information Protection product documentation](/en-us/azure/information-protection/).

- Office 365 GCC pairs with Microsoft Entra ID in Azure. Office 365 GCC High and Office 365 DoD pair with Microsoft Entra ID in Azure Government. Pay attention to the Azure environment to understand where interoperability is possible. In the following table, interoperability that isn't possible is marked with a dash (-) to indicate that support isn't relevant.
- GCC High and DoD customers require extra configurations. For more information, see [Azure Information Protection Premium Government Service Description](/en-us/enterprise-mobility-security/solutions/ems-aip-premium-govt-service-description).

Note

More details about support for government customers are listed in footnotes below the table.

Extra steps are required for configuring Azure Information Protection for GCC High and DoD customers. For more information, see the [Azure Information Protection Premium Government Service Description](/en-us/enterprise-mobility-security/solutions/ems-aip-premium-govt-service-description).

| Feature or service | Azure | Azure Government |
| --- | --- | --- |
| **[Azure Information Protection scanner](/en-us/azure/information-protection/deploy-aip-scanner)**^1^ |  |  |
| - Office 365 GCC | GA | - |
| - Office 365 GCC High | - | GA |
| - Office 365 DoD | - | GA |
| **Administration** |  |  |
| [Azure Information Protection portal for scanner administration](/en-us/azure/information-protection/deploy-aip-scanner-configure-install?tabs=azure-portal-only) |  |  |
| - Office 365 GCC | GA | - |
| - Office 365 GCC High | - | GA |
| - Office 365 DoD | - | GA |
| **Classification and labeling**^2^ |  |  |
| [AIP scanner to apply a *default label* to all files in an on-premises file server or repository](/en-us/azure/information-protection/deploy-aip-scanner-configure-install?tabs=azure-portal-only) |  |  |
| - Office 365 GCC | GA | - |
| - Office 365 GCC High | - | GA |
| - Office 365 DoD | - | GA |
| [AIP scanner for automated classification, labeling, and protection of supported on-premises files](/en-us/azure/information-protection/deploy-aip-scanner) |  |  |
| - Office 365 GCC | GA | - |
| - Office 365 GCC High | - | GA |
| - Office 365 DoD | - | GA |
|  |  |  |

^1^ The scanner can function without Office 365 to scan files only. The scanner can't apply labels to files without Office 365.

^2^ The classification and labeling add-in supports only government customers with Microsoft 365 Apps (version 9126.1001 or higher), including Professional Plus (ProPlus) and Click-to-Run (C2R) versions. Office 2010, Office 2013, and other Office 2016 versions aren't supported.

### Office 365 features

| Feature or service | Office 365 GCC | Office 365 GCC High | Office 365 DoD |
| --- | --- | --- | --- |
| **Administration** |  |  |  |
| - [PowerShell for RMS service administration](/en-us/powershell/module/aipservice/) | GA | GA | GA |
| - [PowerShell for AIP UL client bulk operations](/en-us/powershell/azure/aip/overview) |  |  |  |
| **SDK** |  |  |  |
| - [MIP and AIP Software Development Kit (SDK)](/en-us/information-protection/develop/) | GA | GA | GA |
| **Customizations** |  |  |  |
| - [Document tracking and revocation](/en-us/azure/information-protection/rms-client/track-and-revoke-admin) | GA | Not available | Not available |
| **Key management** |  |  |  |
| - [Bring Your Own Key (BYOK)](/en-us/azure/information-protection/byok-price-restrictions) | GA | GA | GA |
| - [Double Key Encryption (DKE)](/en-us/azure/information-protection/plan-implement-tenant-key) | GA | GA | GA |
| **Office files**^3^ |  |  |  |
| - [Protection for Microsoft Exchange Online, Microsoft SharePoint Online, and Microsoft OneDrive for Business](/en-us/azure/information-protection/requirements-applications) | GA | GA ^4^ | GA ^4^ |
| - [Protection for on-premises Exchange and SharePoint content via the Rights Management connector](/en-us/azure/information-protection/deploy-rms-connector) | GA ^5^ | GA ^6^ | GA ^6^ |
| - [Office 365 Message Encryption](/en-us/microsoft-365/compliance/set-up-new-message-encryption-capabilities) | GA | GA | GA |
| - [Set labels to automatically apply pre-configured M/MIME protection in Outlook](/en-us/azure/information-protection/rms-client/clientv2-admin-guide-customizations) | GA | GA | GA |
| - [Control oversharing of information when using Outlook](/en-us/azure/information-protection/rms-client/clientv2-admin-guide-customizations) | GA | GA ^7^ | GA ^7^ |
| **Classification and labeling**^2 / 8^ |  |  |  |
| - Custom templates, including departmental templates | GA | GA | GA |
| - Manual, default, and mandatory document classification | GA | GA | GA |
| - Configure conditions for automatic and recommended classification | GA | GA | GA |
| - [Protection for non-Microsoft Office file formats, including PTXT, PJPG, and PFILE (generic protection)](/en-us/purview/information-protection-client#supported-file-types) | GA | GA | GA |
|  |  |  |  |

^3^ The Mobile Device Extension for AD RMS isn't currently available for government customers.

^4^ Information Rights Management with SharePoint Online (IRM-protected sites and libraries) is currently not available.

^5^ Information Rights Management (IRM) supports only Microsoft 365 Apps (version 9126.1001 or higher), including Professional Plus (ProPlus) and Click-to-Run (C2R) versions. Office 2010, Office 2013, and other Office 2016 versions aren't supported.

^6^ Only on-premises Exchange is supported. Outlook Protection Rules aren't supported. File Classification Infrastructure isn't supported. On-premises SharePoint isn't supported.

^7^ Sharing of protected documents and emails from government clouds to users in the commercial cloud isn't currently available. Includes Microsoft 365 Apps users in the commercial cloud, non-Microsoft 365 Apps users in the commercial cloud, and users with an RMS for Individuals license.

^8^ The number of [Sensitive Information Types](/en-us/microsoft-365/compliance/sensitive-information-type-entity-definitions) in your Microsoft Purview compliance portal might vary based on region.

## Microsoft Defender for Cloud

Microsoft Defender for Cloud is a unified infrastructure security management system that strengthens the security posture of your data centers, and provides advanced threat protection across your hybrid workloads in the cloud - whether they're in Azure or not - as well as on premises.

For more information, see the [Microsoft Defender for Cloud product documentation](/en-us/azure/defender-for-cloud/defender-for-cloud-introduction).

The following table displays the current Defender for Cloud feature availability in Azure and Azure Government.

| Feature or service | Azure | Azure Government |
| --- | --- | --- |
| **Microsoft Defender for Cloud free features** |  |  |
| - [Continuous export](/en-us/azure/defender-for-cloud/continuous-export) | GA | GA |
| - [Workflow automation](/en-us/azure/defender-for-cloud/workflow-automation) | GA | GA |
| - [Recommendation exemption rules](/en-us/azure/defender-for-cloud/exempt-resource) | Public Preview | Not Available |
| - [Alert suppression rules](/en-us/azure/defender-for-cloud/alerts-suppression-rules) | GA | GA |
| - [Email notifications for security alerts](/en-us/azure/defender-for-cloud/configure-email-notifications) | GA | GA |
| - [Auto provisioning for agents and extensions](/en-us/azure/defender-for-cloud/monitoring-components) | GA | GA |
| - [Asset inventory](/en-us/azure/defender-for-cloud/asset-inventory) | GA | GA |
| - [Azure Monitor Workbooks reports in Microsoft Defender for Cloud's workbooks gallery](/en-us/azure/defender-for-cloud/custom-dashboards-azure-workbooks) | GA | GA |
| **Microsoft Defender plans and extensions** |  |  |
| - [Microsoft Defender for servers](/en-us/azure/defender-for-cloud/defender-for-servers-introduction) | GA | GA |
| - [Microsoft Defender for AI Services](/en-us/azure/defender-for-cloud/ai-threat-protection) | GA | Not Available |
| - [Microsoft Defender for App Service](/en-us/azure/defender-for-cloud/defender-for-app-service-introduction) | GA | Not Available |
| - [Microsoft Defender for DNS](/en-us/azure/defender-for-cloud/defender-for-dns-introduction) | GA | GA |
| - [Microsoft Defender for Containers](/en-us/azure/defender-for-cloud/defender-for-containers-introduction) | GA | GA |
| - [Microsoft Defender for Azure SQL database servers](/en-us/azure/defender-for-cloud/defender-for-sql-introduction) | GA | GA |
| - [Microsoft Defender for SQL servers on machines](/en-us/azure/defender-for-cloud/defender-for-sql-introduction) | GA | GA |
| - [Microsoft Defender for open-source relational databases](/en-us/azure/defender-for-cloud/defender-for-databases-introduction) | GA | GA |
| - [Microsoft Defender for Key Vault](/en-us/azure/defender-for-cloud/defender-for-key-vault-introduction) | GA | GA |
| - [Microsoft Defender for Resource Manager](/en-us/azure/defender-for-cloud/defender-for-resource-manager-introduction) | GA | GA |
| - [Microsoft Defender for Storage](/en-us/azure/defender-for-cloud/defender-for-storage-introduction)^1^ | GA | GA |
| - [Microsoft Defender for Azure Cosmos DB](/en-us/azure/defender-for-cloud/defender-for-databases-enable-cosmos-protections) | GA | GA |
| - [Kubernetes workload protection](/en-us/azure/defender-for-cloud/kubernetes-workload-protections) | GA | GA |
| - [Bi-directional alert synchronization with Microsoft Sentinel](/en-us/azure/sentinel/connect-azure-security-center) | GA | GA |
| **Microsoft Defender for servers features**^2^ |  |  |
| - [Just-in-time VM access](/en-us/azure/defender-for-cloud/just-in-time-access-overview) | GA | GA |
| - [File integrity monitoring](/en-us/azure/defender-for-cloud/file-integrity-monitoring-overview) | GA | GA ^3^ |
| - [Adaptive application controls](/en-us/azure/defender-for-cloud/adaptive-application-controls) | GA | GA |
| - [Adaptive network hardening](/en-us/azure/defender-for-cloud/adaptive-network-hardening) | GA | Not Available |
| - [Docker host hardening](/en-us/azure/defender-for-cloud/harden-docker-hosts) | GA | GA |
| - [Integrated vulnerability assessment for machines](/en-us/azure/defender-for-cloud/deploy-vulnerability-assessment-vm) | GA | Not Available |
| - [Regulatory compliance dashboard and reports](/en-us/azure/defender-for-cloud/regulatory-compliance-dashboard)^4^ | GA | GA |
| - [Microsoft Defender for Endpoint deployment and integrated license](/en-us/azure/defender-for-cloud/integration-defender-for-endpoint) | GA | GA |
| - [Connect AWS account](/en-us/azure/defender-for-cloud/quickstart-onboard-aws) | GA | Not Available |
| - [Connect GCP account](/en-us/azure/defender-for-cloud/quickstart-onboard-gcp) | GA | Not Available |
|  |  |  |

^1^ Azure DNS Zone isn't supported for malware scanning and sensitive data threat detection.

^2^ These features all require [Microsoft Defender for servers](/en-us/azure/defender-for-cloud/defender-for-servers-introduction).

^3^ GovCon Cloud Moderate (GCCM) doesn't support File Integrity Monitoring.

^4^ Differences might exist in the standards offered by cloud type.

## Microsoft Sentinel

Microsoft Sentinel is a scalable, cloud-native, security information event management (SIEM), and security orchestration automated response (SOAR) solution. Microsoft Sentinel delivers intelligent security analytics and threat intelligence across the enterprise, providing a single solution for alert detection, threat visibility, proactive hunting, and threat response.

For more information, see the [Microsoft Sentinel product documentation](/en-us/azure/sentinel/overview).

For Microsoft Sentinel feature availability in Azure, Azure Government, and Azure China 21 Vianet, see [Microsoft Sentinel feature support for Azure clouds](/en-us/azure/sentinel/feature-availability).

### Microsoft Purview Data Connectors

Office 365 GCC is paired with Microsoft Entra ID in Azure. Office 365 GCC High and Office 365 DoD are paired with Microsoft Entra ID in Azure Government.

Tip

Pay attention to the Azure environment to understand where interoperability is possible. In the following table, interoperability that isn't possible is marked with a dash (-) to indicate that support isn't relevant.

| Connector | Azure | Azure Government |
| --- | --- | --- |
| **[Office IRM](/en-us/azure/sentinel/data-connectors-reference#microsoft-365-insider-risk-management)** |  |  |
| - Office 365 GCC | Public Preview | - |
| - Office 365 GCC High | - | Public Preview |
| - Office 365 DoD | - | Not Available |
| **[Dynamics 365](/en-us/azure/sentinel/data-connectors-reference)** |  |  |
| - Office 365 GCC | GA | - |
| - Office 365 GCC High | - | GA |
| - Office 365 DoD | - | GA |
| **[Microsoft Defender XDR](/en-us/azure/sentinel/connect-microsoft-365-defender)** |  |  |
| - Office 365 GCC | GA | - |
| - Office 365 GCC High | - | GA |
| - Office 365 DoD | - | Not Available |
| **[Microsoft Defender for Cloud Apps](/en-us/azure/sentinel/data-connectors-reference#microsoft-defender-for-cloud-apps)** |  |  |
| - Office 365 GCC | GA | - |
| - Office 365 GCC High | - | GA |
| - Office 365 DoD | - | GA |
| **[Microsoft Defender for Cloud Apps](/en-us/azure/sentinel/data-connectors-reference#microsoft-defender-for-cloud-apps)** Shadow IT logs |  |  |
| - Office 365 GCC | Public Preview | - |
| - Office 365 GCC High | - | Public Preview |
| - Office 365 DoD | - | Public Preview |
| **[Microsoft Defender for Cloud Apps](/en-us/azure/sentinel/data-connectors-reference#microsoft-defender-for-cloud-apps)** Alerts |  |  |
| - Office 365 GCC | Public Preview | - |
| - Office 365 GCC High | - | Public Preview |
| - Office 365 DoD | - | Public Preview |
| **[Microsoft Defender for Endpoint](/en-us/azure/sentinel/data-connectors-reference#microsoft-defender-for-endpoint)** |  |  |
| - Office 365 GCC | GA | - |
| - Office 365 GCC High | - | GA |
| - Office 365 DoD | - | GA |
| **[Microsoft Defender for Identity](/en-us/azure/sentinel/data-connectors-reference#microsoft-defender-for-identity)** |  |  |
| - Office 365 GCC | GA | - |
| - Office 365 GCC High | - | GA |
| - Office 365 DoD | - | GA |
| **[Microsoft Defender for Office 365](/en-us/azure/sentinel/data-connectors-reference#microsoft-defender-for-office-365-preview)** |  |  |
| - Office 365 GCC | Public Preview | - |
| - Office 365 GCC High | - | Public Preview |
| - Office 365 DoD | - | Not Available |
| - **[Microsoft Power BI](/en-us/azure/sentinel/data-connectors-reference#microsoft-powerbi)** |  |  |
| - Office 365 GCC | Public Preview | - |
| - Office 365 GCC High | - | Public Preview |
| - Office 365 DoD | - | Not Available |
| - **[Microsoft Project](/en-us/azure/sentinel/data-connectors-reference#microsoft-project)** |  |  |
| - Office 365 GCC | Public Preview | - |
| - Office 365 GCC High | - | Public Preview |
| - Office 365 DoD | - | Not Available |
| **[Office 365](/en-us/azure/sentinel/data-connectors-reference#microsoft-365-formerly-office-365)** |  |  |
| - Office 365 GCC | GA | - |
| - Office 365 GCC High | - | GA |
| - Office 365 DoD | - | GA |
| **[Teams](https://azuremarketplace.microsoft.com/marketplace/apps/sentinel4teams.sentinelforteams?tab=Overview)** |  |  |
| - Office 365 GCC | Public Preview | - |
| - Office 365 GCC High | - | Not Available |
| - Office 365 DoD | - | Not Available |
|  |  |  |

## Microsoft Defender for IoT

Microsoft Defender for IoT helps you accelerate IoT/OT innovation with comprehensive security across all your IoT/OT devices. For end-user organizations, Microsoft Defender for IoT offers agentless, network-layer security that deploys rapidly, works with diverse industrial equipment, and interoperates with Microsoft Sentinel and other SOC tools. Deploy on-premises or in Azure-connected environments. For IoT device builders, the Microsoft Defender for IoT security agents allow you to build security directly into your new IoT devices and Azure IoT projects. The micro agent has flexible deployment options, including the ability to deploy as a binary package or modify source code. The micro agent is available for standard IoT operating systems like Linux and Eclipse ThreadX. For more information, see the [Microsoft Defender for IoT product documentation](/en-us/azure/defender-for-iot/).

The following table displays the current Microsoft Defender for IoT feature availability in Azure, and Azure Government.

### For organizations

| Feature | Azure | Azure Government |
| --- | --- | --- |
| [On-premises device discovery and inventory](/en-us/azure/defender-for-iot/how-to-investigate-all-enterprise-sensor-detections-in-a-device-inventory) | GA | GA |
| [Vulnerability management](/en-us/azure/defender-for-iot/how-to-create-risk-assessment-reports) | GA | GA |
| [Threat detection with IoT, and OT behavioral analytics](/en-us/azure/defender-for-iot/how-to-work-with-alerts-on-your-sensor) | GA | GA |
| [Manual and automatic threat intelligence updates](/en-us/azure/defender-for-iot/how-to-work-with-threat-intelligence-packages) | GA | GA |
| **Unify IT and OT security with SIEM, SOAR, and XDR** |  |  |
| [Active Directory](/en-us/azure/defender-for-iot/organizations/integrate-with-active-directory) | GA | GA |
| [ArcSight](/en-us/azure/defender-for-iot/organizations/integrate-overview#micro-focus-arcsight) | GA | GA |
| [ClearPass (Alerts and Inventory)](/en-us/azure/defender-for-iot/organizations/tutorial-clearpass) | GA | GA |
| [CyberArk PSM](/en-us/azure/defender-for-iot/organizations/tutorial-cyberark) | GA | GA |
| [Email](/en-us/azure/defender-for-iot/organizations/how-to-forward-alert-information-to-partners#email-address-action) | GA | GA |
| [FortiGate](/en-us/azure/defender-for-iot/organizations/tutorial-fortinet) | GA | GA |
| [FortiSIEM](/en-us/azure/defender-for-iot/organizations/tutorial-fortinet) | GA | GA |
| [Microsoft Sentinel](/en-us/azure/defender-for-iot/organizations/how-to-configure-with-sentinel) | GA | GA |
| [NetWitness](/en-us/azure/defender-for-iot/organizations/how-to-forward-alert-information-to-partners#netwitness-action) | GA | GA |
| [Palo Alto NGFW](/en-us/azure/defender-for-iot/organizations/tutorial-palo-alto) | GA | GA |
| [Palo Alto Panorama](/en-us/azure/defender-for-iot/organizations/tutorial-palo-alto) | GA | GA |
| [ServiceNow (Alerts and Inventory)](/en-us/azure/defender-for-iot/organizations/tutorial-servicenow) | GA | GA |
| [SNMP MIB Monitoring](/en-us/azure/defender-for-iot/organizations/how-to-set-up-snmp-mib-monitoring) | GA | GA |
| [Splunk](/en-us/azure/defender-for-iot/organizations/tutorial-splunk) | GA | GA |
| [SYSLOG Server (CEF format)](/en-us/azure/defender-for-iot/organizations/how-to-forward-alert-information-to-partners#syslog-server-actions) | GA | GA |
| [SYSLOG Server (LEEF format)](/en-us/azure/defender-for-iot/organizations/how-to-forward-alert-information-to-partners#syslog-server-actions) | GA | GA |
| [SYSLOG Server (Object)](/en-us/azure/defender-for-iot/organizations/how-to-forward-alert-information-to-partners#syslog-server-actions) | GA | GA |
| [SYSLOG Server (Text Message)](/en-us/azure/defender-for-iot/organizations/how-to-forward-alert-information-to-partners#syslog-server-actions) | GA | GA |

### For device builders

| Feature | Azure | Azure Government |
| --- | --- | --- |
| [Micro agent for Eclipse ThreadX](/en-us/azure/defender-for-iot/device-builders/iot-security-threadx) | GA | GA |
| [Configure Sentinel with Microsoft Defender for IoT](/en-us/azure/defender-for-iot/how-to-configure-with-sentinel) | GA | GA |
| **Standalone micro agent for Linux** |  |  |
| [Standalone agent binary installation](/en-us/azure/defender-for-iot/quickstart-standalone-agent-binary-installation) | Public Preview | Public Preview |

## Azure Attestation

Microsoft Azure Attestation is a unified solution for remotely verifying the trustworthiness of a platform and integrity of the binaries running inside it. The service receives evidence from the platform, validates it with security standards, evaluates it against configurable policies, and produces an attestation token for claims-based applications such as relying parties and auditing authorities.

Azure Attestation is currently available in multiple regions across Azure public and Government clouds.

For more information, see [Azure Attestation public documentation](/en-us/azure/attestation/overview).

| Feature | Azure | Azure Government |
| --- | --- | --- |
| [Portal experience](/en-us/azure/attestation/quickstart-portal) to perform control-plane and data-plane operations | GA | - |
| [PowerShell experience](/en-us/azure/attestation/quickstart-powershell) to perform control-plane and data-plane operations | GA | GA |
| TLS 1.2 enforcement | GA | GA |
| BCDR support | GA | - |
| [Service tag integration](../../virtual-network/service-tags-overview) | GA | GA |
| [Immutable log storage](/en-us/azure/attestation/view-logs) | GA | GA |
| Network isolation using private link | Public Preview | - |
| [FedRAMP High certification](../../azure-government/compliance/azure-services-in-fedramp-auditscope) | GA | GA |
| Microsoft Purview Customer Lockbox | GA | - |
