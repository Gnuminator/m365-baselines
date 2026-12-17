---
source: https://learn.microsoft.com/azure/defender-for-cloud/data-security
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "fdFcDXwLPFTvweCOIdm0x7miyDc="
last_modified: Fri, 04 Dec 2026 08:20:03 GMT
learn_updated_at: 2026-06-17T12:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/defender-for-cloud/data-security
sha256: 59a12ce41a0eee73fa2574d7783d8861f42eb467ec6ea7b57f09bd85caf5ec62
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Defender for Cloud data security - Microsoft Defender for Cloud

To help customers prevent, detect, and respond to threats, Microsoft Defender for Cloud collects and processes security-related data, including configuration information, metadata, event logs, and more. Microsoft adheres to strict compliance and security guidelines—from coding to operating a service.

This article explains how data is managed and safeguarded in Defender for Cloud.

## Data sources

Defender for Cloud analyzes data from the following sources to provide visibility into your security state, identify vulnerabilities and recommend mitigations, and detect active threats:

- **Azure services**: Uses information about the configuration of Azure services you have deployed by communicating with that service’s resource provider. For Azure AI resources, this includes prompts and responses used for AI threat detection.
- **Network traffic**: Uses sampled network traffic metadata from Microsoft’s infrastructure, such as source/destination IP/port, packet size, and network protocol.
- **Partner solutions**: Uses security alerts from integrated partner solutions, such as firewalls and antimalware solutions.
- **Your machines**: Uses configuration details and information about security events, such as Windows event and audit logs, and syslog messages from your machines.

## Data sharing

When you enable Defender for Storage malware scanning, it might share metadata, including metadata classified as customer data (e.g. SHA-256 hash), with Microsoft Defender for Endpoint.

Microsoft Defender for Cloud running the [Defender for Cloud Security Posture Management (CSPM) plan](concept-cloud-security-posture-management) shares data that is integrated into Microsoft Security Exposure Management recommendations.

Note

Microsoft Security Exposure Management is currently in public preview.

## Data protection

### Data segregation

Data is kept logically separate on each component throughout the service. All data is tagged per organization. This tagging persists throughout the data lifecycle, and it's enforced at each layer of the service.

### Data access

To provide security recommendations and investigate potential security threats, Microsoft personnel might access information collected or analyzed by Azure services, including process creation events, AI prompts and other artifacts, which might unintentionally include customer data or personal data from your machines.

We adhere to the [Microsoft Online Services Data Protection Addendum](https://www.microsoftvolumelicensing.com/Downloader.aspx?DocumentId=17880), which states that Microsoft won't use Customer Data or derive information from it for any advertising or similar commercial purposes. We only use Customer Data as needed to provide you with Azure services, including purposes compatible with providing those services. You retain all rights to Customer Data.

### Data use

Microsoft uses patterns and threat intelligence seen across multiple tenants to enhance our prevention and detection capabilities; we do so in accordance with the privacy commitments described in our [Privacy Statement](https://privacy.microsoft.com/privacystatement).

Microsoft Defender for Cloud does not use Customer Data to train AI models without user consent. As per the Microsoft Product Terms: Microsoft Defender for Cloud or Microsoft Generative AI Services do not use Customer Data to train any generative AI foundation model, unless pursuant to the Customer’s documented instructions.

## Manage data collection from machines

When you enable Defender for Cloud in Azure, data collection is turned on for each of your Azure subscriptions. You can also enable data collection for your subscriptions in Defender for Cloud. Defender for Servers uses Defender for Endpoint to collect data from your machines.

If you aren't using Microsoft Defender for Cloud's enhanced security features, you can also disable data collection from virtual machines in the Security Policy. Data Collection is required for subscriptions that are protected by enhanced security features. VM disk snapshots and artifact collection will still be enabled even if data collection has been disabled.

You can specify the workspace and region where data collected from your machines is stored. The default is to store data collected from your machines in the nearest workspace as shown in the following table:

| VM Geo | Workspace Geo |
| --- | --- |
| United States, Brazil, South Africa | United States |
| Canada | Canada |
| Europe (excluding United Kingdom) | Europe |
| United Kingdom | United Kingdom |
| Asia (excluding India, Japan, Korea, China) | Asia Pacific |
| Korea | Asia Pacific |
| India | India |
| Japan | Japan |
| China | China |
| Australia | Australia |

Note

**Microsoft Defender for Storage** stores artifacts regionally according to the location of the related Azure resource. Learn more in [Overview of Microsoft Defender for Storage](defender-for-storage-introduction).

## Data consumption

Customers can access Defender for Cloud related data from the following data streams:

| Stream | Data types |
| --- | --- |
| [Azure Activity log](/en-us/azure/azure-monitor/essentials/activity-log) | All security alerts, approved Defender for Cloud [just-in-time](just-in-time-access-usage) access requests. |
| [Azure Monitor logs](/en-us/azure/azure-monitor/data-platform) | All security alerts. |
| [Azure Resource Graph](/en-us/azure/governance/resource-graph/overview) | Security alerts, security recommendations, vulnerability assessment results, secure score information, status of compliance checks, and more. |
| [Microsoft Defender for Cloud REST API](/en-us/rest/api/defenderforcloud-composite/operation-groups?view=rest-defenderforcloud-composite-latest&amp;preserve-view=true) | Security alerts, security recommendations, and more. |

Note

If there are no Defender plans enabled on the subscription, data will be removed from Azure Resource Graph after 30 days of inactivity in the Microsoft Defender for Cloud portal. After interaction with artifacts in the portal related to the subscription, the data should be visible again within 24 hours.

## Data retention

When the cloud security graph collects data from Azure and multicloud environments and other data source, it retains the data for a 14 day period. After 14 days, the data is deleted.

Calculated data, such as attack paths, might be kept for an additional 14 days. Calculated data consist of data that is derived from the raw data collected from the environment. For example, the attack path is derived from the raw data collected from the environment.

This information is collected in accordance with the privacy commitments described in our [Privacy Statement](https://privacy.microsoft.com/privacystatement).

Defender for Cloud AI threat protection plan includes storing of prompts and model responses of the protected subscriptions. The data is stored securelyand retained for purpose of pattern recognition and anomaly detections and stored for a duration of 30 days

## Defender for Cloud and Microsoft Defender 365 Defender integration

When you enable any of Defender for Cloud's paid plans you automatically gain all of the benefits of Microsoft Defender XDR. Information from Defender for Cloud will be shared with Microsoft Defender XDR. This data might contain customer data and will be stored according to [Microsoft 365 data handling guidelines](/en-us/microsoft-365/security/defender/data-privacy).
