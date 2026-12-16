---
source: https://learn.microsoft.com/security/zero-trust/respond-incident-azure
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ZlN06Okz3SHa4mjbNNEFCPiAr5E="
last_modified: Fri, 04 Dec 2026 08:56:21 GMT
learn_updated_at: 2026-05-31T12:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/respond-incident-azure
sha256: fbf2be08f75d97352937a8de9d91ff2ec181650adec0b87eb53e300348196b39
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Respond to Incidents from the Azure portal

This article explains how to resolve security incidents using Microsoft Sentinel in the Azure portal and Microsoft Defender XDR. Learn step-by-step guidance on triage, investigation, and resolution to ensure rapid incident response.

- Updates on lifecycle (status, owner, classification) are shared between the products.
- Evidence gathered during an investigation is shown in the Microsoft Sentinel incident.

For more information about the integration of Microsoft Defender with Microsoft Sentinel, see [Microsoft Defender XDR integration with Microsoft Sentinel](/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration). This [interactive guide](https://mslearn.cloudguides.com/guides/Investigate%20security%20incidents%20in%20a%20hybrid%20environment%20with%20Azure%20Sentinel) steps you through detecting and responding to modern attacks with Microsoft’s unified security information and event management (SIEM) and extended detection and response (XDR) capabilities.

## Incident triage

Start triage in the Azure portal with Microsoft Sentinel to review incident details and take immediate action. On the **Incidents** page, locate the suspected incident and update details like owner name, status, and severity or add comments. Drill down for additional information to continue your investigation.

For more information, see [Navigate, triage, and manage Microsoft Sentinel incidents in the Azure portal](/en-us/azure/sentinel/incident-navigate-triage)

## Incident investigation

Use the Azure portal as your primary incident response tool, then switch to the Defender portal for more detailed investigation.

For example:

| Portal | Tasks |
| --- | --- |
| **In the Azure portal** | Use Microsoft Sentinel in the Azure portal to correlate the incident with your security processes, policies, and procedures (3P). On an incident details page, select **Investigate in Microsoft Defender XDR** to open the same incident in the Defender portal. |
| **In the Defender portal** | Investigate details such as the incident scope, asset timelines, and self-healing pending actions. You might also need to manually remediate entities, perform live response, and add prevention measures. On the incident details page's **Attack story** tab:  - View the attack story of the incident to understand its scope, severity, detection source, and what entities are affected. - Analyze the incident's alerts to understand their origin, scope, and severity with the alert story within the incident. - As needed, gather information on impacted devices, users, and mailboxes with the graph. Select any entity to open a flyout with all the details. - See how Microsoft Defender XDR has automatically resolved some alerts with the **Investigations** tab. - As needed, use information in the data set for the incident from the **Evidence and Response** tab. |
| **In the Azure portal** | Return to the Azure portal to perform extra incident actions, such as: - Performing 3P automated investigation and remediation actions - Creating custom security orchestration, automation, and response (SOAR) playbooks - Recording evidence for incident management, such as comments to record your actions and the results of your analysis. - Adding custom measures. |

For more information, see:

- [Investigate Microsoft Sentinel incidents in depth in the Azure portal](/en-us/azure/sentinel/investigate-incidents)
- [Manage incidents in Microsoft Defender](/en-us/defender-xdr/manage-incidents?toc=%2Fazure%2Fsentinel%2FTOC.json&amp;bc=%2Fazure%2Fsentinel%2Fbreadcrumb%2Ftoc.json)

## Automation with Microsoft Sentinel

Use Microsoft Sentinel's playbook and automation rule functionality:

- **A playbook** is a collection of investigation and remediation actions that you run from the Microsoft Sentinel portal as a routine. Playbooks help automate and orchestrate your threat response. They run manually on incidents, entities, or alerts, or automatically when triggered by an automation rule. For more information, see [Automate threat response with playbooks](/en-us/azure/sentinel/automate-responses-with-playbooks).
- **Automation rules** let you centrally manage automation in Microsoft Sentinel by defining and coordinating a small set of rules that apply across different scenarios. For more information, see [Automate threat response in Microsoft Sentinel with automation rules](/en-us/azure/sentinel/automate-incident-handling-with-automation-rules).

## Incident resolution

When your investigation concludes and you have fixed the incident in the portals, resolve it. For more information, see [Closing an incident in the Azure portal](/en-us/azure/sentinel/incident-navigate-triage#close-an-incident).

Report the incident to your incident response lead for potential follow-up actions. For example:

- Inform your Tier 1 security analysts to better detect the attack early.
- Research the attack in Microsoft Defender XDR Threat Analytics and the security community for a security attack trend.
- Record the workflow used to resolve the incident and update your standard workflows, processes, policies, and playbooks.
- Determine whether changes in your security configuration are needed and implement them.
- Create an orchestration playbook to automate your threat response for similar risks. For more information, see [Automate threat response with playbooks in Microsoft Sentinel](/en-us/azure/sentinel/automate-responses-with-playbooks).
