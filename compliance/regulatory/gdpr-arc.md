---
source: https://learn.microsoft.com/compliance/regulatory/gdpr-arc
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Ta/9DIjShqrv62gY5aMvlp2UESE="
last_modified: Sat, 05 Dec 2026 08:23:13 GMT
learn_updated_at: 2026-05-05T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/regulatory/gdpr-arc
sha256: 9f6e207ccac35f73d3dc4d4fef29911a5cd03f819b60e83159bf8c80db0cf167
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Accountability readiness checklists for the GDPR - Microsoft GDPR

The General Data Protection Regulation (GDPR) introduces new rules for organizations that offer goods and services to people in the European Union (EU), or that collect and analyze data for EU residents no matter where you or your enterprise are located. For more information, see the [GDPR Summary topic](gdpr).

## Accountability Readiness Checklists

Accountability readiness checklists help you conveniently access information you need to support the GDPR when using Microsoft products and services. The checklist lists potential obligations you might have under the GDPR, and points you to information that you can use to support your organization's compliance.

There is a specific guide for the following Microsoft product and service families:

- [Azure](gdpr-arc-azure-dynamics)
- [Dynamics 365](gdpr-arc-azure-dynamics)
- [Microsoft Support and Professional Services](gdpr-arc-prof-services)
- [Office 365](gdpr-arc-office365)
- [Windows](gdpr-arc-windows)

You can manage the items in this checklist by using [Compliance Manager](/en-us/purview/compliance-manager) and referencing the Control ID and Control Title under Customer Managed Controls in the GDPR tile.

The checklists include the four basic categories of considerations for a privacy program supporting GDPR listed here, along with example requirements.

1. Conditions for data collection and processing:

    - When is consent obtained?
    - Identify and document purpose
    - Privacy impact assessment
2. Data subject rights

    - Determining information for PII principals (data subjects)
    - Providing mechanism to modify or withdraw consent
3. Privacy by design and default

    - Limit collection
    - Comply with identification levels
    - Temporary files
4. Data protection and security

    - Understanding the organization and its context
    - Planning
    - Information security policies

## Customer agreements

- **Online service terms**: You can find Microsoft contractual commitments regarding the GDPR in the [Online Services Terms](https://go.microsoft.com/fwlink/p/?linkid=2052208).
- **Microsoft product terms**: Microsoft extends the [GDPR Terms commitments](https://go.microsoft.com/fwlink/p/?linkid=2052213) to all Volume Licensing customers.
- **Data protection addendum**: Microsoft services extends the commitments to Microsoft Consulting Services customers and others.

## GDPR compliance controls

- **Use Compliance Manager**: Review and incorporate controls Microsoft uses to support obligations in the GDPR with [Compliance Manager](/en-us/purview/compliance-manager).
- **GDPR control mapping**: Access a [comprehensive mapping](https://go.microsoft.com/fwlink/p/?linkid=2052220) of Microsoft controls to GDPR obligations.

## Records of processing for processors

Due to the scale and breadth of the online services Microsoft provides as processors to its controller customers, Microsoft expects customers to identify the services they seek the records of processing for and retrieve the relevant logs in the online tools Microsoft provides. One example is for the records of processing for Azure in which customers identify which types of processing activity they seek the records of.

### Azure logs

Typically, customers are interested in the Activity logs and potentially the Diagnostic logs:

- **Activity logs**: [Activity logs](/en-us/azure/azure-monitor/platform/platform-logs-overview) provide insight into operations performed on resources in a subscription. Activity logs can help determine an operation's initiator, time of occurrence, and status.
- **Diagnostic logs**: [Diagnostic logs](/en-us/azure/azure-monitor/platform/platform-logs-overview) are all logs emitted by every resource. These logs include Windows event system logs, Azure storage logs, Key Vault audit logs, and Application Gateway access and firewall logs.
- **Log archiving**: All diagnostic logs write to a centralized and encrypted Azure storage account for archival. The retention is user-configurable, up to 730 days, to meet organization-specific retention requirements. These logs connect to Azure Monitor logs for processing, storing, and dashboard reporting.

### Other logs

Additionally, install the following monitoring solutions as part of this architecture. Configure these solutions to align with FedRAMP security controls:

- [AD Assessment](/en-us/azure/azure-monitor/insights/ad-assessment): The Active Directory Health Check solution regularly assesses the risk and health of server environments. It provides a prioritized list of recommendations specific to the deployed server infrastructure.
- [Anti-malware Assessment](/en-us/azure/security-center/security-center-services?tabs=features-windows#supported-endpoint-protection-solutions-): The Anti-malware solution reports on malware, threats, and protection status.
- [Azure Automation](/en-us/azure/automation/automation-hybrid-runbook-worker): The Azure Automation solution stores, runs, and manages runbooks.
- [Security and Audit](/en-us/azure/security-center/security-center-introduction): The Security and Audit dashboard provides high-level insight into the security state of resources. It provides metrics on security domains, notable issues, detections, threat intelligence, and common security queries.
- [SQL Assessment](/en-us/azure/azure-monitor/insights/sql-assessment): The SQL Health Check solution regularly assesses the risk and health of server environments. It provides a prioritized list of recommendations specific to the deployed server infrastructure.
- [Update Management](/en-us/azure/automation/update-management/update-mgmt-overview): The Update Management solution allows customer management of operating system security updates. It includes a status of available updates and the process of installing required updates.
- [Agent Health](/en-us/azure/azure-monitor/insights/solution-agenthealth): The Agent Health solution reports how many agents are deployed and their geographic distribution. It also reports how many agents are unresponsive and the number of agents that are submitting operational data.
- [Azure Activity Logs](/en-us/azure/azure-monitor/platform/activity-log): The Activity Log Analytics solution assists with analysis of the Azure activity logs across all Azure subscriptions for a customer.
- [Change Tracking](/en-us/azure/azure-monitor/platform/activity-log): The Change Tracking solution allows customers to easily identify changes in the environment.

For information on the technical and security measures for Azure, controller customers should visit the [Azure Security Documentation](/en-us/azure/security/). As Microsoft doesn't know if Customer Data is Personal Data or not, Azure processes all Customer Data as if it were Personal Data so a customer would likely consider all of the material relevant.

### Processor information

Another product that customers might need records of processing information for processors is Office 365. To view information related to Office 365, see the [Search the audit log in the Security & Compliance Center](/en-us/purview/audit-search) article.

You can also view the information for Dynamics 365 by using the Security & Compliance center. To view the Security & Compliance center page, ensure that you have the correct license. Learn more about licensing with the [Security & Compliance Center service description](/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-securitycompliance-center) article. To search for Dynamics 365 events, visit the Unified Audit Log in the [Security & Compliance center](https://protection.office.com/unifiedauditlog).

### Professional services information

For Professional Services, the customer's representative provides Professional Services Support Data to the support engineer. This data exchange might occur when a customer submits a Service Request either through the online product portal, Services Hub, or via phone.

The CRM systems store this information and use it only for the following purposes:

- Delivering the Professional Services, including providing technical support, professional planning, advice, guidance, data migration, deployment, and solution or software development services.
- Issue resolution, which includes preventing, detecting, investigating, mitigating, and repairing issues, including Security Incidents.
- Ongoing improvement, which includes maintaining the Professional Services, installing the latest updates, and making improvements to the reliability, efficacy, quality, and security.

Because of the scale of support operations, Microsoft operates a product group-based CRM system. Records of processing reside within those systems. The records maintained within the CRM systems reflect a history of processing. In most instances, the portals or Service Hub provide the Service Request History. For any specific details that aren't available on the portals or any other inquiries about processing of your data, contact your Technical Account Manager or contact [Microsoft Technical Support](https://support.microsoft.com/contactus/).

## Learn more

- [Microsoft Trust Center](https://www.microsoft.com/trust-center/privacy/gdpr-overview)
