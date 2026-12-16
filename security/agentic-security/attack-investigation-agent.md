---
source: https://learn.microsoft.com/security/agentic-security/attack-investigation-agent
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "N7HlibDPVRlG5Mud5buVQ7PwbJg="
last_modified: Wed, 16 Dec 2026 00:11:08 GMT
learn_updated_at: 2026-12-02T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/attack-investigation-agent
sha256: a61ace22e849df509c5dc7fa89ed281829b70279ee3099397b5ea6936b3d54cd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Attack Investigation Agent

Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, expressed or implied, with respect to the information provided here. Microsoft Perception is currently in Limited Public Preview. Limited Public Preview Program means Perception is available to a small, invitation-only set of customers for a defined preview window before broader public availability.

The Attack Investigation Agent helps security operations teams reconstruct the attack story in depth. Starting from a single alert or incident, the agent correlates signals in Microsoft Defender to investigate the attack's scope and impact, providing timelines, affected assets, attack techniques, indicators, and recommended response actions. The findings are presented in a detailed investigation report.

You can start an investigation with or without prior triage by an analyst or the Triage Agent. This article describes the agent's capabilities and prerequisites, and explains how to set up the agent, run and monitor an investigation session, and review the results.

## Key capabilities

The Attack Investigation Agent runs a multi-step, AI-orchestrated investigation that:

- **Reconstructs the full attack story**: Explains who attacked, how they gained access, which resources they affected, and the scope and impact of the attack. The agent goes beyond individual alerts.
- **Provides clear, actionable answers**: Explains the attack scope, initial access, progression, technical impact, investigation status, and classification.
- **Investigates a broad range of attacks**: Investigates attacks involving users, devices, cloud apps, containers, and other entities without relying on a predefined scenario.

## Supported data sources

The Attack Investigation Agent investigates alerts and incidents across Microsoft security workloads and third-party security data ingested into Microsoft Sentinel tables and available through Advanced Hunting in the Microsoft Defender portal.

- **Tailored third-party support**: Includes built-in investigation guidance for AWS and Okta data in Microsoft Sentinel to help trace activity across identity, SaaS, and cloud environments.
- **Additional Sentinel and custom data**: The agent can also query and reason over other third-party and custom Sentinel tables available through Advanced Hunting. Investigation capabilities may vary depending on the data source and table structure.

## Prerequisites

### Required licenses

To use the Attack Investigation Agent, your organization needs:

- Microsoft 365 E5
- Microsoft Defender XDR

Your organization must also be onboarded to the Microsoft Defender data lake and unified security experience.

For broader investigation coverage, the recommended products depend on the attack type:

- **Cloud and container attacks**:
    - Microsoft Defender for Cloud
    - Microsoft Defender for Containers
- **Identity attacks**:
    - Microsoft Entra ID P2
    - Microsoft Defender for Identity
    - Microsoft Defender for Cloud Apps

### Recommended role-based access control

Use [Microsoft Defender unified role-based access control (RBAC)](/en-us/defender-xdr/manage-rbac). This configuration is recommended for investigation quality and coverage.

#### Access to scoped resources

If your organization uses Defender for Endpoint device groups, add the agent identity to all device groups it needs before running a session. Agent setup doesn't do this for you, and incidents involving devices in an unassigned group fail or return incomplete findings.

For other scoping, see [Set up an agent](agentic-security-get-started#set-up-an-agent).

### Recommended configuration for phishing investigations

For the best coverage and investigation quality in user-reported phishing investigations, configure the following settings:

- **Microsoft Defender for Office 365**: Configure the following [user reported settings](/en-us/defender-office-365/submissions-user-reported-messages-custom-mailbox):
    - Select **Monitor reported messages in Outlook**.
    - Configure user reported messages to go to the reporting mailbox, to Microsoft, or both. If you use a [non-Microsoft reporting tool](/en-us/defender-office-365/submissions-user-reported-messages-custom-mailbox#options-for-non-microsoft-reporting-tools), configure the tool so reported messages go to Microsoft and the reporting mailbox or to the reporting mailbox only.
- **Microsoft Defender**:
    - Enable the **Email reported by user as malware or phish** alert policy. For more information, see [Alert policies in Microsoft Defender](/en-us/defender-xdr/alert-policies).
    - Disable the built-in **Auto-Resolve - Email reported by user as malware or phish** alert tuning rule and any custom tuning rules that resolve this alert. For more information, see [Tune an alert](/en-us/defender-xdr/investigate-alerts#tune-an-alert).

## Set up the agent

To set up this agent, follow the steps in [Set up an agent](agentic-security-get-started#path-2-set-up-and-run-an-agent).

## Start a session

For ways to start a session, see [Start a new session](agentic-security-sessions#start-a-new-session).

The Attack Investigation Agent uses the following playbook:

| Playbook | Required input |
| --- | --- |
| **Investigate attack** | The ID of a single alert or incident from the Microsoft Defender portal. |

Note

You can also start this agent directly from an alert or incident detail page in the Defender portal. For more information, see [Run playbooks from incidents and threat intelligence](agentic-security-integration-scenarios).

## Monitor session progress

While the session runs, the session detail panel shows:

- **Summary**: Current session status and completed work.
- **Progress**: Completed investigation steps.
- **Agents**: The agent assigned to the session.
- **Inputs**: The alert or incident ID you provided.
- **Artifacts**: Output files generated during the investigation.

### Session status values

| Status | Description |
| --- | --- |
| **In progress** | The agent is actively working. |
| **Completed** | The session finished successfully, and all output is available. |
| **Completed with failures** | The session finished with one or more problems. Review the session details for more information. |

## Review the output

The Attack Investigation Agent produces an investigation report with the following sections:

- **Verdict and summary**: The incident classification, determination, confidence, and a concise explanation of what happened.
- **Attack graph and timeline**: A visual and chronological reconstruction of the attack, including key events and investigation findings.
- **Affected entities**: Identities and resources involved in the attack, with their roles, status, and supporting findings.
- **Evidence and related alerts**: Indicators of compromise, supporting evidence, and how investigated alerts relate to the attack.
- **MITRE ATT&CK mapping**: Observed attacker tactics and techniques, mapped to the investigation findings.
- **Recommended response actions**: Prioritized containment and remediation steps, with rationale and operational considerations.

The report appears as a Markdown file in the **Artifacts** section of the session details. You can download the report to add to incident documentation or compliance records.

Important

Attack Investigation Agent output is AI-generated and grounded in data available through Defender APIs. Always review the findings for accuracy before you make remediation decisions or communicate the findings to stakeholders.

## Troubleshoot incident and alert retrieval

If a session reports that an incident or alert couldn't be found or accessed, the resource might still exist and be visible to you. Your access doesn't establish the agent's access, and the error alone doesn't identify the cause.

Before you begin troubleshooting:

1. In the Microsoft Defender portal agentic session page, locate the incident, case, or alert that triggered the agent. The agent can access an incident or case if it has read permission on one or more of its alerts.
2. In the Microsoft Defender portal, go to **Perception** &gt; **Agents** &gt; **Attack Investigation Agent**, open the agent, and use the identity details to identify the agentic user and its unified RBAC role. Select **View access**, and then select **View role details** to go to the role currently assigned to the agent.

    [![Screenshot of the Attack Investigation Agent details showing its permissions, View access button, and agentic user identity.](media/attack-investigation-agent/agent-permissions-and-identity.png)](media/attack-investigation-agent/agent-permissions-and-identity.png#lightbox)

| Finding | Check |
| --- | --- |
| The incident, case, or alert is more than 30 days old. | Incident age |
| One or more alert workloads aren't covered by the agent's role assignment. | Workload read access |
| The incident contains an alert from a Microsoft Sentinel workspace. | Microsoft Sentinel workspace access |
| The incident contains devices in Defender for Endpoint device groups. | Endpoint device-group access |
| The incident contains a Microsoft Purview Data Loss Prevention (DLP) or app governance alert. | Permissions outside unified RBAC |

Incidents can contain alerts from multiple workloads. Complete every applicable check.

### Check the incident age

The Attack Investigation Agent supports incidents, cases, and alerts that are up to 30 days old.

1. Open the incident, case, or alert in the Defender portal.
2. Review its age.

    [![Screenshot of an incident attack graph showing its first activity, last activity, and creation time.](media/attack-investigation-agent/incident-creation-time.png)](media/attack-investigation-agent/incident-creation-time.png#lightbox)
3. If it is more than 30 days old, use a newer seed. Data outside the supported window can't be accessed by the agent, even though it might still be available in the Microsoft Defender portal.

### Check workload read access

Use the alerts in the incident or case to identify every workload that the agent must access.

1. On the incident or case page, select the **Alerts** tab.
2. Open each alert and note the values of **Service sources**, **Detection sources**, and **Product names**. The agent will need to have read permission on the sources of at least one alert.

    [![Screenshot of an incident Alerts tab showing the alert's detection source and product name.](media/attack-investigation-agent/incident-alert-sources.png)](media/attack-investigation-agent/incident-alert-sources.png#lightbox)
3. Navigate to **Setup & configuration** &gt; **Settings** &gt; **Microsoft Defender XDR** &gt; **Permissions and roles**. Make sure the workloads relevant to the alert products are enabled for unified RBAC.

    [![Screenshot of unified role-based access control workload settings showing Defender for Office 365 and Exchange Online permissions active.](media/attack-investigation-agent/activate-unified-rbac-workload.png)](media/attack-investigation-agent/activate-unified-rbac-workload.png#lightbox)
4. Go to the agent unified RBAC role, which you located earlier from the agent page.
5. Verify that the assignment includes **Security data basics (Read)** for every relevant data source.
6. For every workload that uses scoping, verify that the agent is allowed access to all scopes that apply to the alerts it is investigating. For more information, see [Manage cloud scopes and unified RBAC in Microsoft Defender for Cloud](/en-us/azure/defender-for-cloud/cloud-scopes-unified-rbac?pivots=defender-portal) and [Configure scoped access for Microsoft Defender for Identity](/en-us/defender-for-identity/configure-scoped-access).

    [![Screenshot of an Investigation Agent role assignment showing the agentic user, data sources, and identity scope.](media/attack-investigation-agent/agent-role-assignment-data-sources.png)](media/attack-investigation-agent/agent-role-assignment-data-sources.png#lightbox)

### Check Microsoft Sentinel workspace access

If an alert comes from Microsoft Sentinel, identify its source workspace using Advanced Hunting. The workspace must be connected to the Defender portal and available to the agentic user.

1. To locate the Sentinel workspace, navigate to **Investigation & response** &gt; **Hunting** &gt; **Advanced hunting**, and execute the following query: `AlertInfo | where AlertId == '...' | project SentinelWorkspaceIds`. Make sure to adjust the time filter according to the selected alert.
2. Make sure the workspace is connected to Microsoft Defender in **Setup & configuration** &gt; **Settings** &gt; **Microsoft Sentinel** &gt; **SIEM workspaces**.
3. Make sure it is enabled for unified RBAC in **Setup & configuration** &gt; **Settings** &gt; **Microsoft Defender XDR** &gt; **Permissions and roles**. Expand the Microsoft Sentinel workload and verify that the exact workspace is activated. If it is not enabled for unified RBAC and you prefer it to stay this way, see note below.

    [![Screenshot of unified role-based access control workload settings showing one Microsoft Sentinel workspace activated.](media/attack-investigation-agent/activate-sentinel-workspace.png)](media/attack-investigation-agent/activate-sentinel-workspace.png#lightbox)
4. Go to the agent unified RBAC role, which you located earlier from the agent page. Verify that the agent's role assignment includes that workspace.

    [![Screenshot of an agent role assignment showing Microsoft Sentinel access to all available workspaces.](media/attack-investigation-agent/sentinel-workspace-scope.png)](media/attack-investigation-agent/sentinel-workspace-scope.png#lightbox)

Note

For workspaces that still use Azure RBAC, verify that the agentic user has the **Microsoft Sentinel Reader** role for the required workspace. Assign the role at the narrowest Azure scope that includes the workspace.

### Check endpoint device-group access

Defender for Endpoint device-group access is configured separately from unified RBAC role permissions.

1. On the incident or case page, identify every device associated with any of the included alerts.
2. Open each device page and note its device group.
3. Go to **Settings** &gt; **Endpoints** &gt; **Permissions** &gt; **Device groups**.
4. Open each required device group and review **User access**.
5. Verify that the device group allows a Microsoft Entra security group that contains the agentic user.

The complete access chain must exist: agentic user to Microsoft Entra security group to Defender for Endpoint device group. Unified RBAC permissions or membership in an unassigned security group alone don't grant device-group access. For more information, see [Create and manage device groups in Microsoft Defender for Endpoint](/en-us/defender-endpoint/machine-groups).

### Check permissions outside unified RBAC

Some alert types use permission models outside Defender unified RBAC.

#### DLP alerts

Microsoft Purview governs access to DLP alerts. Defender unified RBAC alone doesn't grant this access.

- If **Service sources**, **Detection sources**, or **Product names** identifies DLP, verify the agentic user's Microsoft Purview role-group membership. For more information, see [Roles for investigating DLP alerts in Defender XDR](/en-us/defender-xdr/dlp-investigate-alerts-defender#roles).
- If your organization uses Microsoft Purview administrative units, verify that the assignment's administrative-unit scope includes the affected data. For more information, see [Administrative units in Microsoft Purview permissions](/en-us/purview/purview-permissions#administrative-units).

#### App governance alerts

Microsoft Entra roles govern access to app governance alert and incident data. Defender unified RBAC alone doesn't grant this access.

1. If **Detection source** identifies app governance, assign the agentic user the **Security Reader** role in Microsoft Entra.
2. Start a new session after the role assignment propagates.

For more information, see [Required roles for app governance](/en-us/defender-cloud-apps/app-governance-get-started#required-roles) and [Microsoft Defender for Cloud Apps permissions in unified RBAC](/en-us/defender-xdr/compare-rbac-roles#microsoft-defender-for-cloud-apps).

### Retry after an access change

After an approved change, allow time for the permission update to propagate and start a new session. If retrieval still fails, provide Microsoft Support with the tenant, session, and incident or alert IDs.

## Privacy and data security

This agent stores Customer Data and pseudonymized personal data such as user prompts and Microsoft Entra Object IDs in the tenant Geo. If a customer provisions their tenant in the EU and is not opted in to [data sharing](/en-us/copilot/security/privacy-data-security#customer-data-sharing-preferences), all Customer Data will be stored at rest in the EU Data Boundary. Pseudonymized personal data may be stored outside of the EU.

Processing of prompts can occur in the designated Security GPU Geo. This agent uses Perception services Security GPU geography selection that is currently managed through Security Copilot. For more information, see [Get started with on boarding to Microsoft Security Copilot](/en-us/copilot/security/get-started-security-copilot#step-2-set-up-default-environment) or outside of the GPU Geo if the user has opted in to data sharing.

For more information on data sharing, see [Privacy and data security in Microsoft Security Copilot](/en-us/copilot/security/privacy-data-security#customer-data-sharing-preferences).
