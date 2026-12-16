---
source: https://learn.microsoft.com/security/agentic-security/risk-reduction-agent
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Pw/WGgeYL7AHFdcYPOezPlUvBew="
last_modified: Fri, 04 Dec 2026 04:03:06 GMT
learn_updated_at: 2026-11-18T13:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/risk-reduction-agent
sha256: ce2249595b606760b6521530439914794847c7ea0156a86a9f7a24fc3fdd46be
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Risk Reduction Agent

**Applies to:** Project Perception

Important

Some information in this article relates to a prereleased product that might be substantially modified before commercial release. Microsoft makes no warranties, expressed or implied, with respect to the information provided here. Project Perception is currently in Limited Public Preview. Limited Public Preview means Perception is available to a small, invitation-only set of customers for a defined preview period before broader public availability.

The Risk Reduction Agent helps security teams reduce exposure risk faster by turning security findings into actionable, evidence-backed remediation plans. It supports both remediation and protection planning (shielding), with human approval for high-impact actions.

Use this article to understand the Risk Reduction Agent's capabilities, use cases, prerequisites, permissions, setup, session flow, and output.

## Key capabilities

The Risk Reduction Agent runs multi-step, AI-orchestrated analysis to support risk reduction decisions and execution workflows.

- **Evidence-backed remediation planning:** Translates selected exposures into concrete action options.
- **Risk and impact context:** Explains expected risk-reduction value and potential business impact.
- **Action orchestration support:** Supports execution workflows for supported scenarios after approval.
- **Cross-team collaboration support:** Helps security teams and fixer teams align on what to do, why it matters, and what success looks like.
- **Progress visibility:** Provides session-level transparency into plan status and outcomes.

## Why use the Risk Reduction Agent?

Security teams are managing increasing volumes of exposures, while remediation often requires coordination across multiple operational teams. This creates delays between discovery and risk reduction.

The Risk Reduction Agent helps reduce that delay by:

- Focusing on exposures.
- Providing clear remediation options and tradeoffs.
- Supporting approval-governed execution for supported actions.
- Improving visibility across security and operational teams.

## Use cases

| Use case | Risk Reduction Agent |
| --- | --- |
| Risk reduction planning | Converts prioritized findings into recommended remediation or protection options. |
| Remediation guidance | Provides scope, prerequisites, and suggested implementation path. |
| Shielding | Proposes Temporary protection planning for eligible scenarios to reduce risk immediately. |
| Intune patching workflows | Supports application/Windows patch planning for supported scenarios. |
| Cross-team execution tracking | Helps track remediation workflow status and outcomes across involved teams. |

## Before you begin

Confirm product readiness, data availability, and required permissions before using the Risk Reduction Agent.

### Prerequisites

To use the Risk Reduction Agent, you need:

- Access to Project Perception.
- A supported prioritized exposure input (for example, selected recommendations/CVEs or threat-scoped prioritized results).
- Required product dependencies for your selected scenario.

### Licensing and product prerequisites

Scenario dependencies are scenario-specific (not every run requires every product).

| Scenario / data | Product dependency |
| --- | --- |
| Cloud posture findings and evidence | Microsoft Defender for Cloud / Defender CSPM |
| Device posture findings and evidence | Microsoft Defender Vulnerability Management (MDVM) |
| Application patching and deployment | Microsoft Intune + Microsoft Entra |

## Permissions required

### User roles required

| Scenario | Required role | Permission system |
| --- | --- | --- |
| Set up the agent | Security Administrator | Entra RBAC |
| Run and interact with the agent | Security Reader | Entra RBAC |
| Approve a plan (prerequisite) | Approve hard actions | Defender URBAC |
| Approve and execute an Intune application-patching plan | Intune Administrator + Groups Administrator | Entra RBAC |

These requirements are cumulative. Scenario-specific roles are required in addition to baseline run/approval permissions.

### Agentic user roles required

#### Automatically assigned during setup

| Permission | Permission system |
| --- | --- |
| Security data basics (read) | Defender URBAC |
| Posture management - Vulnerability management (read) | Defender URBAC |
| Posture management - Secure Score (read) | Defender URBAC |
| Execute query actions | Defender URBAC |
| Execute soft actions | Defender URBAC |
| Execute hard actions | Defender URBAC |

#### Required manual assignment

| Permission | Permission system |
| --- | --- |
| Security Reader | Entra RBAC |

Note

The manual Security Reader assignment must be granted to the agent identity itself.

## Set up the Risk Reduction Agent

To set up this agent, follow the standard setup flow in Project Perception: [Set up an agent](agentic-security-get-started#set-up-an-agent).

During setup, confirm:

1. The agent identity is created or selected.
2. Required permissions are assigned.
3. Scenario-relevant data sources are accessible.
4. The agent appears under **Perception &gt; Agents**.

## Start a Risk Reduction Agent session

For ways to start sessions, see [Start a new session](agentic-security-sessions#start-a-new-session).

The Risk Reduction Agent can run in supported risk-reduction playbooks where prioritized exposures are provided as input.

Typical flow:

1. Go to **Perception &gt; Playbooks**.
2. Select the relevant risk-reduction playbook.
3. Select the prioritized exposure scope/input.
4. Select **Start session**.
5. Review the generated plan and choose next action (for example, approve, deny, or request a revision).

## Risk Reduction Agent principles

- **Human-in-the-loop:** High-impact actions require explicit approval.
- **Transparency:** The agent explains reasoning, tradeoffs, and status.
- **Safety-first execution:** Supports controlled execution for supported scenarios.
- **Operational continuity awareness:** Includes potential business impact in plan guidance.

## Monitor session progress

While the session runs, the details panel shows:

- **Overview:** Current status and summary
- **Progress:** Completed vs pending tasks
- **Agent:** Active assigned agent
- **Inputs:** Selected scope/context
- **Outputs:** Generated artifacts as work progresses

## Understand the report

A completed report can include:

- Selected risk and affected scope
- Recommended remediation/protection options
- Expected risk reduction and operational impact
- Prerequisites and dependencies
- Validation and rollback guidance (where applicable)
- Evidence gaps or unsupported-scope notes

Important

Risk Reduction Agent output is AI-generated and depends on available data and permissions. Review recommendations before implementation.

## View Risk Reduction Agent output

Session artifacts are available in the **Outputs** section as Markdown files. For execution-capable scenarios, planning artifacts and execution outcomes can progress independently and should be reviewed separately.

## Known limitations

| Area | Limitation |
| --- | --- |
| Scenario coverage | Support is scoped to supported scenarios and continues to expand over time. |
| Planning vs execution | Plan creation does not guarantee execution or completed remediation. |
| Data dependency | Output quality depends on available telemetry, selected input quality, and granted access. |
| Approval model | High-impact actions require appropriate approval permissions. |

## Monitor and manage the Risk Reduction Agent

From **Perception &gt; Agents**, open the Risk Reduction Agent page to:

- **Pause/Run** agent activity
- **Edit** identity and permissions
- **Review sessions** and outputs
- **Remove** the agent configuration
