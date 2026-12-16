---
source: https://learn.microsoft.com/security/agentic-security/operations/exposure-led
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "uO/RAoZS2yzaJiIXj1OHj4jhGH4="
last_modified: Wed, 09 Dec 2026 04:42:43 GMT
learn_updated_at: 2026-12-08T18:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/operations/exposure-led
sha256: 34f3787b86523e31f08cf6418e1cea790a7d6290fed74623749f47f5f6471c7b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Exposure-led: Prioritize and reduce exposure - Microsoft Perception

This article covers exposure-led work: finding and reducing pre-breach risk with the Recon and Posture Prioritization agents. It gives an operating card for each agent and links to a worked walkthrough. Each card answers when and how often to run the agent, who uses it, what comes back, and what happens next.

Note

The linked Microsoft Learn articles document what the agents can do. Agent output can be wrong, so review the supporting evidence before acting on a conclusion. Run frequencies, owners, sample sizes, and review targets in this guide are recommendations, not product settings. Agree on these practices with the teams responsible for the work. To learn more, see the [Responsible AI documentation for Microsoft Perception](/en-us/security/agentic-security/agentic-security-application-card).

Exposure-led work extends Perception beyond the SOC. It moves from responding to alerts to pre-breach risk reduction. Its owners are the exposure lead and service owners, not the SOC.

**Entry point:** a material identity, network, posture, or configuration change, a new high-priority finding, onboarding, or an agreed risk-based review. The exposure lead chooses by scope. Use [**Identify attack paths**](/en-us/security/agentic-security/recon-agent#start-a-recon-agent-session) for an Azure subscription, or **Assess identity risks** for a subscription and managed identity. Use [**Plan for posture remediation**](/en-us/security/agentic-security/posture-prioritization-agent#plan-for-posture-remediation) for available posture findings, with no input required.

These produce read-only assessments or recommendations. Service owners accept and implement approved fixes.

## Recon Agent operating card

**When and how often**

- **Use it for:** finding attack paths and identity risks in critical Azure subscriptions, pre-breach.
- **Prerequisites:** setup needs Microsoft Entra ID P2, and a Privileged Role Administrator to grant the agent its Microsoft Graph permissions. It also needs Role Based Access Control Administrator on each target subscription. Identity and cloud platform owners usually hold these roles, so plan for their approval time. See [Set up access, approvals, and spend](plan-operating-model#set-up-access-approvals-and-spend).
- **Trigger and scope:** run [**Identify attack paths**](/en-us/security/agentic-security/recon-agent) with an Azure subscription, or **Assess identity risks** with a subscription and managed identity. Run at onboarding, after material identity, network, or configuration changes, and when new exposure evidence appears. Also run on a cadence calibrated to scope criticality and change rate. Rerun on the original scope after a fix.

**Who uses it**

- **Owner:** the exposure lead is accountable. The exposure analyst operates.

**What comes back**

- **Output:** point-in-time report that identifies the assessed scope, collected evidence, observed exposure, and coverage limitations. When the evidence supports path analysis, the report can include crown jewels, entry points, and attack paths with confidence levels. It can also include choke points, recommended fixes, and KQL queries when provided.
- **Check it:** confirm the assessed scope, collection time, unavailable data, and skipped analysis. For each path, check its confidence, required conditions, source evidence, effective permissions, reachability, architecture, and unresolved steps before you assign work. A public endpoint, responding probe, or permissive configuration is evidence of exposure, not proof of exploitability or compromise.

**What happens next**

- **Decision boundary:** The exposure lead prioritizes fixes or asks a risk owner to accept the risk.
- **Follow-up and owner:** the remediation coordinator sends each accepted fix to its service owner. The fix goes as a ticket or change request in the owner's system, with a due date. Service owners make changes through change approval. A verifier checks controls and service health alongside the rerun before closure.
- **Exceptions and feedback:** collection can be incomplete, path analysis can be skipped, or a permission, data, or capacity issue can block the run. Keep the assessment open, record the unassessed scope, and route the issue to the platform team. No reported path doesn't mean that no path exists.
- **Measure:** validated critical paths closed, time from accepted finding to verified fix, and the share of requested scope assessed without unresolved collection gaps.

[![Diagram of the Recon Agent operating card with separate lanes for Perception agents, people and decisions, and systems and integrations.](media/exposure-led/card-reconnaissance.png)](media/exposure-led/card-reconnaissance.png)
## Posture Prioritization Agent operating card

**When and how often**

- **Use it for:** deciding which posture fixes to make first across cloud and devices.
- **Prerequisites:** the agent is set up and can read the posture signals in Defender. See [Set up access, approvals, and spend](plan-operating-model#set-up-access-approvals-and-spend).
- **Trigger and scope:** run [**Plan for posture remediation**](/en-us/security/agentic-security/posture-prioritization-agent) when material posture changes or new high-priority recommendations appear. Also run it on a review cadence calibrated to risk, change rate, and team capacity. Run **Protect against a threat** when a relevant new threat arrives.

**Who uses it**

- **Owner:** the exposure lead is accountable. The exposure analyst operates.

**What comes back**

- **Output:** a read-only remediation plan that ranks exposure clusters or recommendation-asset pairs using available severity, impact, criticality, threat relevance, and evidence. It can include selected targets, reasons for the ranking, proposed actions, asset links, dependencies, uncertainty, and coverage limitations.
- **Check it:** confirm that each recommendation is current and applies to the selected assets. Review the ranking against business criticality, threat relevance, dependencies, ownership, maintenance windows, approved exceptions, and evidence limitations. A threat-related posture recommendation identifies relevant exposure. It isn't evidence that the threat actor or activity was observed.

**What happens next**

- **Decision boundary:** the agent recommends. The exposure lead confirms the order and owners.
- **Follow-up and owner:** the remediation coordinator splits an accepted exposure cluster into owner-specific tickets or change requests. Each item carries the selected assets, proposed action, dependencies, due date, rollback plan, and verification criteria. Service owners accept, approve, and implement changes. A qualified verifier checks the fixes and service health before closure.
- **Exceptions and feedback:** keep unresolved ownership, dependencies, maintenance windows, coverage gaps, and approved-exception questions with the work. If a service owner declines a fix, record the reason. Route the remaining risk to an authorized risk owner for an explicit decision with an expiry date.
- **Measure:** verified high-priority recommendation-asset pairs closed divided by accepted high-priority pairs, overdue accepted work, and time from owner acceptance to verified closure.

[![Diagram of the Posture Prioritization Agent operating card with separate lanes for Perception agents, people and decisions, and systems and integrations.](media/exposure-led/card-posture-prioritization.png)](media/exposure-led/card-posture-prioritization.png)
## Exposure-led walkthrough

See [Exposure-led: From exposure to remediation](scenarios/exposure-led) for an anonymized example of using a Posture Prioritization Agent response directly or through an approved customer-managed MCP integration. The walkthrough separates documented Perception output from customer-managed drafting and shows how accepted findings move to service-owner acknowledgement, approval, implementation, and verification.
