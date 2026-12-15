---
source: https://learn.microsoft.com/defender-xdr/deploy-supported-services
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "AlG60KjQuJ++rrMSANd/cQpQsTo="
last_modified: Sat, 05 Dec 2026 09:23:47 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/deploy-supported-services
sha256: 1cd0161729883a6f3787e71f7e7001a6c3918496923a0b4804b7012e8f68d9f4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Deploy services supported by Microsoft Defender XDR - Microsoft Defender XDR

Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, expressed or implied, with respect to the information provided here.

[Microsoft Defender XDR](microsoft-365-defender) integrates various Microsoft security services to provide centralized detection, prevention, and investigation capabilities against sophisticated attacks. This article describes the supported services, their licensing requirements, the advantages, and limitations associated with deploying one or more services, and links to how you can fully deploy them individually.

## Supported services

A Microsoft 365 E5, E5 Security, A5, or A5 Security license or a valid combination of licenses provides access to the following supported services and entitles you to use Microsoft Defender. [See licensing requirements](prerequisites#licensing-requirements)

| Supported service | Description |
| --- | --- |
| Microsoft Defender for Endpoint | Endpoint protection suite built around powerful behavioral sensors, cloud analytics, and threat intelligence |
| Microsoft Defender for Office 365 | Advanced protection for your apps and data in Office 365, including email and other collaboration tools |
| Microsoft Defender for Identity | Defend against advanced threats, compromised identities, and malicious insiders using correlated Active Directory signals |
| Microsoft Defender for Cloud Apps | Identify and combat cyberthreats across your Microsoft and non-Microsoft cloud services |

## Deployed services and functionality

Microsoft Defender provides better visibility, correlation, and remediation as you deploy more supported services.

### Benefits of full deployment

To get the complete benefits of Microsoft Defender, we recommend deploying all supported services. Here are some of the key benefits of full deployment:

- Incidents are identified and correlated based on alerts and event signals from all available sensors and service-specific analysis capabilities
- Automated investigation and remediation (AIR) playbooks apply across various entity types, including devices, mailboxes, and user accounts
- A more comprehensive advanced hunting schema can be queried for event and entity data from devices, mailboxes, and other entities

### Limited deployment scenarios

Each supported service that you deploy provides an extremely rich set of raw signals and correlated information. While limited deployment doesn't cause Microsoft Defender functionality to turn off, its ability to provide comprehensive visibility across your endpoints, apps, data, and identities is affected. At the same time, any remediation capabilities only apply to entities that are managed by the services you've deployed.

The table below lists how each supported service provides additional data, opportunities to obtain additional insight by correlating the data, and better remediation and response capabilities.

| Service | Data (signals & correlated info) | Remediation & response scope |
| --- | --- | --- |
| Microsoft Defender for Endpoint | - Endpoint states and raw events - Endpoint detections and alerts, including antivirus, EDR, attack surface reduction - Info on files and other entities observed on endpoints | Endpoints |
| Microsoft Defender for Office 365 | - Mail and mailbox states and raw events - Email, attachment, and link detections | - Mailboxes - Microsoft 365 accounts |
| Microsoft Defender for Identity | - Active Directory signals, including authentication events - Identity-related behavioral detections | Identities |
| Microsoft Defender for Cloud Apps | - Detection of unsanctioned cloud apps and services (shadow IT)- Exposure of data to cloud apps- Threat activity associated with cloud apps | Cloud apps |

## Deploy the services

Deploying each service typically requires provisioning to your tenant and some initial configuration. See the following table to understand how each of these services is deployed.

| Service | Provisioning instructions | Initial configuration |
| --- | --- | --- |
| Microsoft Defender for Endpoint | [Microsoft Defender for Endpoint deployment guide](/en-us/defender-endpoint/mde-planning-guide) | *See provisioning instructions* |
| Microsoft Defender for Office 365 | *None, provisioned with Office 365* | [Configure Defender for Office 365 protection policies](/en-us/defender-office-365/mdo-deployment-guide#step-2-configure-protection-policies) |
| Microsoft Defender for Identity | [Quickstart: Create your Microsoft Defender for Identity instance](/en-us/azure-advanced-threat-protection/install-atp-step1) | *See provisioning instructions* |
| Microsoft Defender for Cloud Apps | *None* | [Quickstart: Get started with Microsoft Defender for Cloud Apps](/en-us/cloud-app-security/getting-started-with-cloud-app-security) |

Once you've deployed the supported services, [turn on Microsoft Defender XDR](m365d-enable).
