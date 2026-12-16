---
source: https://learn.microsoft.com/copilot/manage/manage-access-wfi-agent
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "6z9L3wzOFEfaqPvuLrE0VmXXvFw="
last_modified: Fri, 04 Dec 2026 04:22:17 GMT
learn_updated_at: 2026-11-18T21:30:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/manage/manage-access-wfi-agent
sha256: 6d9816f9c746504cccd5c90c25d01631f9662ffc812e88116ff2a311e65a854c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage access to Workforce Insights Agent

## Understand access requirements

To use the agent, a user needs a license, access to the agent, and rights to see the data. Changing agent access doesn't change a user's data access in other apps. For how agent access and data access work together, see How administrators govern data access.

## Agent admin controls

Use these controls to pilot, deploy, or block the agent:

| Control | Description |
| --- | --- |
| Pilot with a few users | Limit the agent to certain users or groups. Use this to test before a wider rollout. |
| Pre-install or pin the agent (recommended) | Install the agent for intended admin users for faster accessibility. |
| Remove or block the agent | Block the agent for all users or remove it from your list of agents. |

To learn more about managing agents, see [Manage agents for Microsoft 365 Copilot in the Microsoft 365 admin center](/en-us/microsoft-365/admin/manage/manage-copilot-agents-integrated-apps?toc=%2Fcopilot%2Fmicrosoft-365%2Ftoc.json&amp;bc=%2Fcopilot%2Fmicrosoft-365%2Fagent-framework%2Fbread%2Ftoc.json).

## Give a user access to a leader's team data

An admin can let a user see insights for a leader's team. Use this when a trusted user needs to review insights for the leader. The user still needs a license and access to the agent.

Before you begin

- Install Exchange Online PowerShell version 3.9.2-Preview1 or later.
- Run the cmdlet as an AI Administrator or Global Administrator in Microsoft Entra ID. Use AI Administrator when you can. Save Global Administrator for rare cases.
- Get the Microsoft Entra object IDs for the user and for the leader.

Manage access to insights

- Use the Add-WorkforceInsightsDelegationAccess cmdlet to let a user see a leader's insights.
- Use the Get-WorkforceInsightsDelegationAccess cmdlet to see who has access to a leader's insights.
- Use the Remove-WorkforceInsightsDelegationAccess cmdlet to remove a user's access to a leader's insights.

## Compare access capabilities across surfaces

**Features and surfaces**

| Feature | Surface | Scope |
| --- | --- | --- |
| Grant extended data access to manager-confidential data | Workforce Insights Agent (Frontier) | Leaders or managers give access to people they choose on their data scope. |
| Assign data access to someone's scope | PowerShell scripts | Admins can give someone access to a team's data. |
| Analyze a team's organizational data | Copilot Chat | People with access can ask organizational questions about the team, including manager-only fields. |
| Query an individual's confidential data | Workforce Insights Agent (Frontier) | People with access can ask about single employees on the team. Note: Leaders and managers can ask about single employees on their own teams. People who were given access can't ask these questions in Copilot Chat. |

**Example: Weekly onsite days**

If weekly onsite days is a custom manager-only field:

- **Copilot Chat aggregate:** "How many people in John Doe's organization have weekly onsite days of three or fewer?"
- **Workforce Insights Agent (Frontier):** supports individual questions: “How many days a week does Dan come into the office?” if Dan is in the user’s data access scope.
- **Not enabled in Copilot Chat by this access grant:** The question about Dan's onsite days.

**Customer value:** Trusted partners can use Copilot Chat for team-wide insights and the agent for questions about single employees, all within their scope.
