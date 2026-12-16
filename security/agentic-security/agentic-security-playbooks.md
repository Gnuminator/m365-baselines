---
source: https://learn.microsoft.com/security/agentic-security/agentic-security-playbooks
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "IyW2MKZOvGCbkb7CEJ+C/8nG4ug="
last_modified: Wed, 16 Dec 2026 00:13:57 GMT
learn_updated_at: 2026-11-22T13:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-playbooks
sha256: 23e800919958ce427b9f8ebdbe36915663762710d2f8bdeb2947f5ac1e1c174f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Work with playbooks in Perception

The **Playbooks** page lists all playbooks available to your organization. Use it to browse available playbooks, review what each one does and what agents it uses, and start new sessions.

## Available playbooks

| Playbook | Description | Participating agents |
| --- | --- | --- |
| Triage alert | Validates an alert for false positives so real threats get further attention. | Triage Agent |
| Protect against a threat | Multi-agent workflow that takes a threat intelligence source and produces attack path analysis, posture findings, prioritized remediation, and detection recommendations. | Threat Intelligence Agent, Recon Agent, Posture Prioritization Agent, Detection Authoring Agent |
| Detect emerging threats | Analyzes a threat intelligence article and recommends tenant-aware Kusto Query Language (KQL) detections for emerging threats. | Threat Intelligence Agent, Detection Authoring Agent |
| Investigate attack | Performs an autonomous tier-2 investigation of a Defender incident and produces a complete attack story with verdict, timeline, and remediation actions. | Attack Investigation Agent |
| Extract threat intelligence | Analyzes a threat intelligence article and produces structured intelligence objects, including tactics, techniques, and procedures (TTPs), indicators of compromise (IOCs), Common Vulnerabilities and Exposures (CVE) identifiers, and KQL hunting queries. | Threat Intelligence Agent |
| Identify attack paths | Maps how an attacker could move through your Azure environment and reach valuable assets, with choke-point analysis and remediation recommendations. | Recon Agent |
| Plan for posture remediation | Builds a prioritized remediation plan across clouds, devices, and AI. This playbook weighs exposure, exploitability, and asset context to target the highest-risk posture gaps. | Posture Prioritization Agent |
| Assess identity risks | Evaluates identity exposure and lateral movement risks in your Azure environment, with identity-focused attack path analysis and remediation guidance. | Recon Agent |
| Reduce credential phishing risk | Assesses readiness for phishing-resistant authentication and recommends a Conditional Access policy for users who are ready. | Identity Risk Reduction Agent |
| Close identity attack paths used in your environment | Uses identity risk detections to identify gaps in Conditional Access coverage for users targeted by device code phishing or AiTM attacks. | Identity Risk Reduction Agent |

## Access the Playbooks page

To open the list of playbooks available to your organization, follow these steps:

1. Sign in to the [Microsoft Defender portal](https://security.microsoft.com).
2. Select **Perception** in the navigation pane.
3. Select **Playbooks**.

The page displays a flat list of playbooks.

## Browse the playbooks list

Each row in the list shows:

| Column | Description |
| --- | --- |
| **Playbook name** | The name of the playbook. Select the name to open the playbook detail pane. |
| **Description** | A brief summary of what the playbook does. |
| **Agents** | The number of agents that run as part of the playbook. |
| **Required inputs** | The input the playbook needs before it can run, such as a threat intelligence article, incident, or Azure subscription. If no input is required, this field is empty. |
| **Automation** | Whether this playbook is triggered by any automation rules. All playbooks can be triggered manually regardless of whether any automation is set up or not. |

### Filter the list

- Use the **Search playbooks** bar to find a playbook by name.
- Use the **Agents** filter to narrow the list to playbooks that use a specific agent.

## View playbook details

Select any row in the list to open the playbook detail pane on the right side of the screen. The pane shows the playbook name and the following sections:

### Automation

If the playbook supports automation, an option to view and enable or disable an automation rule is displayed at the top.

### Description

A full description of what the playbook does and what output it produces.

### Required inputs

The input the playbook needs to run. For example, a playbook might require a threat intelligence article or an incident. Provide this input when you start a session.

### Agents

The agents that execute this playbook, listed as cards. Each card shows:

- Agent name and publisher
- A short description of what the agent does in the context of this playbook
- A **View details** link to open the agent detail page

## Start a session from a playbook

To run a playbook with the required input, follow these steps:

Note

Starting a session from a playbook requires **Run** access to all agents the playbook uses. If you don't have the required access, select another playbook or contact your administrator.

1. Select a playbook row to open its detail pane.
2. Review the **Required inputs** and **Agents** sections to confirm the playbook meets your needs.
3. Select **New session** at the top of the detail pane.
4. Provide the required input (for example, select a threat intelligence article or enter an incident ID).
5. Select **Start session**.

The session appears in the **Sessions** list with an **In progress** status.
