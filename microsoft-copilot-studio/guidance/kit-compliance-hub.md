---
source: https://learn.microsoft.com/microsoft-copilot-studio/guidance/kit-compliance-hub
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "sRghBAp5K14eLooXSGTNJZ1+eUg="
last_modified: Fri, 04 Dec 2026 11:27:36 GMT
learn_updated_at: 2026-09-18T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/kit-compliance-hub
sha256: 40288d5421159759e3071efe29ba2ce6a7c3252c8e646e354bb22c0a58493be9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Define and enforce agent compliance with Copilot Agent Kit Compliance Hub - Microsoft Copilot Studio

The Compliance Hub helps organizations using Copilot Studio balance innovation with compliance. Compliance Hub provides visibility, automated compliance enforcement, and clear workflows for both administrators and makers. The system implements continuous compliance monitoring. Makers can freely create agents within product guardrails that administrators configure in the Power Platform admin center.

Compliance is enforced after creation based on configurable risk thresholds. If compliance isn't achieved within a defined SLA (service level agreement), automated enforcement actions (such as quarantine or delete) are applied.

[![Screenshot of the Compliance Hub dashboard showing agent compliance status, open cases, and key performance indicators.](media/copilot-studio-kit/compliance-hub-dashboard.png)](media/copilot-studio-kit/compliance-hub-dashboard.png#lightbox)

## Key features

- **Continuous compliance monitoring**: Agents are created without friction within allowed limits configured by Power Platform admin center controls. Compliance is enforced post-creation if risk thresholds are breached.
- **Compliance case creation**: The system automatically creates cases when agents breach a risk threshold. Compliance cases track remediation, SLA, and enforcement.
- **SLA**: The time window for makers to remediate compliance issues before enforcement actions trigger.
- **Enforcement actions**: Automated actions applied if compliance isn't achieved within the SLA. Actions include:

    - **Manual review**: Admin receives notification to review and take action. No automated enforcement.
    - **Quarantine**: Agent is automatically disabled and can't be invoked by end users. The agent owner can still edit and fix compliance issues.
    - **Delete**: Agent is permanently deleted from the environment. This action can't be undone.

## Prerequisites

- **Copilot Agent Kit prerequisites**: All [prerequisites for the Copilot Agent Kit](kit-prerequisites).
- **Permissions (for admin)**:

    - System Administrator role in the target environment.
    - Ability to create and configure cloud flows.
    - Microsoft Entra ID (Azure AD) permissions to retrieve group IDs.
- **Dependencies**:

    - [Agent Inventory](kit-agent-inventory) must be installed and configured first.
    - Microsoft Teams for notification functionality.
    - Outlook for additional notification channels.
- **Data policy** must allow the following connectors:

    - Microsoft Dataverse
    - Power Platform for Admins V2
    - Microsoft Teams
    - Office 365 Groups
    - Office 365 Users
    - Office 365 Outlook
    - Approvals

    Note

    Agent Inventory is a prerequisite for Compliance Hub, so the connectors it requires (**Power Platform for Admins** and **Microsoft Dataverse**) must also be allowed. See [Connector requirements](kit-prerequisites#connector-requirements) for the full list across the kit.

## Roles and responsibilities

Two main personas are involved in the main agent compliance workstream: agent administrator and agent maker.

### Administrator

The scope of the agent admin depends on the organization. However, the admin responsibilities for managing compliance commonly fall under the responsibility of either the Microsoft tenant admin, Power Platform admin, or the Center of Excellence team.

Administrators:

- Configure compliance thresholds, risk levels, enforcement actions, and SLA timers.
- Monitor agent inventory and compliance posture.
- Review, approve, or reject compliance cases.
- Maintain audit trails and documentation.

### Maker

A maker is any user who creates a Copilot Studio agent in the organization's tenant. The agent creator is the owning maker of the agent.

Makers:

- Receive notifications when compliance thresholds are breached.
- Provide business justification and confirm ownership for non-compliant agents.
- Remediate compliance issues within the SLA.
- View compliance status and receive reminders.

Note

If the user who created the agent leaves the company, the environment system administrator automatically reassigns agent ownership.
