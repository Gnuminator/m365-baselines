---
source: https://learn.microsoft.com/security/agentic-security/operations/supervise-and-measure
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "nHd2BV3RKSa0ZKgUwmfTAZSr9Uc="
last_modified: Wed, 09 Dec 2026 04:42:28 GMT
learn_updated_at: 2026-12-08T18:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/operations/supervise-and-measure
sha256: c6dc6a4d2efc22442a41a5d8d1cf82a3a8316df18f9462e3f0b837e80b1d9abc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Maintain control and measure impact with Microsoft Perception

Use this article to keep agent work supervised as coverage grows. It covers the operating rhythm and the scale controls that keep people in control, such as verdict sampling, overturn tracking, and per-alert-type pull-back. It also covers how to verify and dispute agent conclusions and how to measure outcomes.

Note

The linked Microsoft Learn articles document what the agents can do. Agent output can be wrong, so review the supporting evidence before acting on a conclusion. Run frequencies, owners, sample sizes, and review targets in this guide are recommendations, not product settings. Agree on these practices with the teams responsible for the work. To learn more, see the [Responsible AI documentation for Microsoft Perception](/en-us/security/agentic-security/agentic-security-application-card).

## Establish the operating rhythm

Calibrate this recommended operating practice to risk, material change, service criticality, provider responsibilities, and review capacity. The cadence doesn't establish native scheduling.

Agents take supported alerts and incidents as they arrive. People review a sample each shift, act on the highest-priority findings, and verify each outcome before closing it.
[![Diagram of the operating rhythm in six lanes across five cadences, from automatic triage to monthly review. The following tables give the full text.](media/supervise-measure/operating-rhythm.png)](media/supervise-measure/operating-rhythm.png)
The diagram separates playbook launch modes from people-only reviews. The lanes aren't a sequence, and the diagram shows no automatic chaining between playbooks. Its six lanes use the following continuous or event-driven work:

| Lane | Playbook or work and start mode | Trigger and owner |
| --- | --- | --- |
| Alert-led: triage | **Triage alert** / Triage Agent: **Automatic** for configured supported alerts | New eligible alerts; the SOC shift lead owns review and exceptions |
| Alert-led: investigation | **Investigate attack** / Attack Investigation Agent: **Manual / supported automation** | Eligible, accessible incidents; the incident lead assigns an investigator and prioritizes handling by risk. Use manual launch where supported automation doesn't cover the incident |
| Threat-led | **Extract threat intelligence** / Threat Intelligence Agent, or **Protect against a threat** / Threat Intelligence, Detection Authoring, Recon, and Posture Prioritization: **Person-started** | A relevant emerging threat; the intelligence analyst starts the appropriate playbook and routes findings to incident, detection, or exposure owners |
| Exposure-led | **Identify attack paths**, **Assess identity risks**, or **Plan for posture remediation**: **Person-started: choose by scope** | Material exposure, identity, network, or configuration change, or a new priority finding; the exposure lead selects the affected scope and routes recommendations to service owners |
| Hunt-led | Approved hunting process, with **Extract threat intelligence** when an article supplies the hypothesis: **Person-started** | Intelligence, an incident lesson, suspicious activity, or a telemetry gap; the hunting lead owns the question and follow-up |
| Validation-led | **Identify attack paths**, **Assess identity risks**, or **Investigate attack**: **Person-started: relevant rerun** | After a fix or attacker eviction, the outcome owner compares the applicable rerun with independent control and service-health checks. For detection changes, check rule behavior and alert volume instead |
| Oversight and improvement | Decisions, escalation, and operating-model changes: **People only** | Material changes in risk, services, staffing, or provider responsibilities; service and domain leads reassess affected work |

These recurring **People only** reviews apply across all six lanes. They aren't instructions to rerun unchanged comprehensive assessments.

| Cadence | Review and accountable owners |
| --- | --- |
| Each shift or daily | The SOC shift lead selects a risk-weighted sample, including resolved false positives, and reviews urgent or uncertain work. Correct unsafe closures and have the platform owner promptly reduce affected alert types when warranted. Domain leads prioritize new or changed findings; clear approvals, review containment decisions, and check failed or overdue work and unaccepted handoffs |
| Weekly | SOC and platform leads review coverage and overturns by alert type, exceptions, and evidence for approved restoration. Intelligence and detection leads review threat coverage and detection proposals, approve changes through the relevant authority, and verify outcomes; this isn't automated deployment. Exposure and hunting leads review accepted work and backlogs. Service leads review verified outcomes, open risk, handoffs, and coverage |
| Monthly | Service, assurance, and budget owners review quality, cost, risk reduction, and capacity. Agent operations and domain leads review new and upcoming agents for fit and readiness, and record evaluation decisions |
| Quarterly | Service, platform, and domain leads review authority, access, coverage, critical-scope validation, and expiring risk decisions |

The SOC manager calibrates sample sizes and action thresholds. Use [Triage scope settings](/en-us/security/agentic-security/triage-agent#edit-agent-settings) for targeted pullback and [Triage Pause](/en-us/security/agentic-security/triage-agent#performance-tab) for wider problems. Restore coverage after correction, supporting evidence, and lead approval. Keep human handling in place during exceptions.

Eligibility and trigger coverage apply. Configure [automation only where supported](/en-us/security/agentic-security/agentic-security-playbooks#view-add-or-modify-automation-rules-for-a-playbook), verify its trigger and scope, and name a reviewer. Triage doesn't automatically chain into investigation. Retain product-required approvals, and revisit the rhythm after material changes and at the quarterly authority review.

### Review new and upcoming agents

Each month, the agent operations lead and relevant domain leads look for capabilities that could improve the agentic security operating model. They check the [documented agent catalog](/en-us/security/agentic-security/agentic-security-agent-categories), [agents available to the organization](/en-us/security/agentic-security/agentic-security-agents), and official Microsoft announcements.

1. **Identify the fit.** Record each candidate's source and check date, release and tenant availability, supported playbooks, target entry flow, prerequisites, and expected benefit.
2. **Choose the next action.** Record **evaluate**, **defer**, or **reject**, with a reason, owner, and next review date. Keep announced capabilities on a watchlist until availability and requirements are documented. An announcement isn't evidence of tenant readiness.
3. **Evaluate before adoption.** Agree scope, permissions, cost, success criteria, and approval before setup. Use observed results to decide whether to add the agent to operating cards and the schedule.

## Keep people in control at scale

Turn the agents on across your supported scope. Put these controls in place at the same time, not as a gate in front of enablement. The Triage Agent resolves false positives on every alert type you select, and it has no documented recommendation-only mode. These controls are how you catch and correct errors. The sample sizes, thresholds, and cadences are recommended practice, not product settings.

- **Sample each shift.** The shift lead reviews a sample of agent verdicts across enabled alert types and records corrections. Weight the sample toward false-positive resolutions on high-severity alerts and critical assets. Include some cases where the reviewer records a verdict before seeing the agent's. If the analyst's notes are already in the incident, the agent might restate them, so agreement on those cases isn't an independent check. The SOC manager sets and calibrates the sample size.
- **Track overturns weekly.** The assurance reviewer reports corrected verdicts divided by reviewed verdicts for each alert type, with the sampling method. Agree the threshold that triggers a pull-back before you see results, not after. Treat a critical miss, such as a resolved alert that was a real threat, as grounds to pull back that alert type while you investigate.
- **Pull back one alert type, not the whole agent.** Name who decides to pull back an alert type or turn off an automation rule. Name the security administrator who applies the change, and who approves restoring it after the cause is fixed. To pull back, the administrator clears the alert type with **Edit agent** &gt; [**Edit supported alerts**](/en-us/security/agentic-security/triage-agent#edit-agent-settings), leaving the rest on. For a wider failure, they pause the agent. Stopping doesn't reverse earlier resolutions, so the shift lead preserves the evidence, corrects the classification, and reopens affected work through your incident procedure.
- **Review automation rules before you turn them on.** A security administrator adds or turns on an automation rule where the playbook [supports one](/en-us/security/agentic-security/agentic-security-playbooks#view-add-or-modify-automation-rules-for-a-playbook). Each playbook can have one active rule, and a recommended rule can be broad, so review its trigger and logic first.
- **Keep consequential approvals separate.** Accepting an investigation, approving containment, approving a permanent fix, and accepting remaining risk are separate decisions, and one approval doesn't grant another. Enabling an agent doesn't replace product-required approvals, such as approval requests for significant actions.

Use your organization's existing decision rights rather than a new approval process. Name the decision owner for each area, such as the SOC manager for Triage Agent coverage and verdict quality, and a deputy. Record the sample, threshold, pull-back owner, and reversal steps in the [assurance checklist](templates#scale-controls), and watch reviewer workload and cost in the weekly review.

### Know when an agent changes state

Agree who approved each of these behaviors before you rely on them:

- On the selected alert types, and on manual runs, the Triage Agent assigns the alert to itself, tags the incident **Agent**, and classifies the alert. It resolves false positives and leaves true positives open. A security admin can pause, run, or remove the agent.
- When an agent needs to take a significant action, such as disabling a user or isolating a device, the session waits for approval. A person with run access approves, rejects, or suggests an alternative. See [Approve, reject, or stop agentic work](/en-us/security/agentic-security/agentic-security-supervise-work).
- The Threat Intelligence Agent waits for a person to approve, redirect, or question its task plan before it continues.
- A rule that the Detection Authoring Agent proposes goes live only when a detection engineer saves it.
- The Recon Agent and the Posture Prioritization Agent are read-only. They don't change your environment.
- A person with run access can stop any session.

Containment and infrastructure changes often have different approvers. Name the incident commander for containment, and the service owner and change authority for infrastructure, before the run that might need them.

## Verify and dispute agent conclusions

Check the evidence before you act on any consequential conclusion, including a benign verdict.

For each verdict or finding, the reviewer checks:

- The users, devices, mailboxes, identities, and indicators the conclusion relies on, and whether they match the incident.
- Which data sources the agent used, and whether any it needed were missing. Missing data means an incomplete result, not a benign one.
- Whether the stated reasons follow from the evidence.

Where to find the evidence:

- For the Triage Agent, the card in the incident highlights the key evidence, and **View agent activity** shows the steps and evidence used.
- For the Attack Investigation Agent, use the report's timeline, affected entities, techniques with evidence, and indicators. The queries the agent ran aren't documented, so reproduce consequential findings with your own hunting queries.
- For the Threat Intelligence Agent and the Recon Agent, review and run the KQL they return before you rely on the result.
- For any agent, ask follow-up questions in the session. Add context the agent doesn't have, such as a known maintenance window or a sanctioned tool.

To dispute or correct a conclusion:

- For Triage Agent email and collaboration alerts, use **Change classification**, explain why, and optionally choose **Use this feedback to teach the agent**. Then select **Evaluate feedback** and **Save**. You can give feedback once per alert. Removing the agent deletes all feedback. See [Triage Agent](/en-us/security/agentic-security/triage-agent).
- For other alert types and other agents, correct the alert or incident, and record the reason in the [outcome record](templates#outcome-handoff-and-verification-record). If you correct a Defender alert from another system, use the [update alert API in Microsoft Graph](/en-us/graph/api/security-alert-update).
- The SOC assurance reviewer reviews recurring disputes weekly and decides whether to reduce the scope, change a rule, or add context.

## Measure operational outcomes

Count each verified outcome once in its [outcome record](templates#outcome-handoff-and-verification-record), linking the runs, handoffs, and changes that led to it. Review service results weekly: time to a decision, outstanding work, missed handoffs, verified fixes, workload, and cost.

Use these measures as starting points for the agents you use. Before reporting them, define the labels, sampling method, cohort, observation window, and cost boundary for your environment. Keep those definitions stable when comparing trends. The formulas don't establish universal quality thresholds.

| Measure | How to calculate it | Owner and review |
| --- | --- | --- |
| Alert coverage | Supported alerts with agent work ÷ supported alerts; state what you excluded, and count failed runs as attempted but not covered | SOC manager, weekly |
| Incident coverage | Incidents with an agent investigation ÷ supported incidents; record why an incident wasn't covered, such as incident age or access | SOC manager, weekly |
| Overturn rate | Corrected Triage Agent verdicts ÷ reviewed verdicts, by alert type and sampling method; it isn't a false-negative rate | SOC assurance reviewer, weekly |
| Time to decision | Alert or incident creation to an accepted response decision, with the count, median, and range; show unfinished cases separately | SOC manager, weekly |
| Detection precision | Useful alerts ÷ reviewed alerts from the deployed rule, with the window and sample size | Detection lead, weekly |
| Analyst agreement on sampled verdicts | Cases where the agent and an independent analyst verdict match ÷ compared cases, by alert or incident type; exclude cases where the analyst's notes were already in the incident | SOC assurance reviewer, weekly sample |
| Analyst time per alert | Divide total active analyst handling minutes by the number of alerts handled. Include review time and exclude waiting time. Compare with the baseline for the same alert types. | SOC shift lead: confirm the definition before reporting and review results monthly |
| Critical misses | Known malicious test cases the agent dismissed; keep test and production findings apart | Assurance lead, after each test exercise |
| Exposure reduced | Validated critical attack paths or high-priority posture findings closed and verified ÷ those accepted, in the period | Exposure lead, monthly |
| Cost per verified outcome | Usage cost for a defined group of work ÷ verified outcomes in that group; include the cost of unfinished items and label estimates | Budget owner, monthly |
| Cost compared with alternatives | Usage cost for a defined service ÷ the cost of the staff time or provider services it replaces or adds to, for the same scope | Budget owner, quarterly |

Coverage measures use, not quality, so always report it with the overturn rate. If the denominator is zero, report "not enough data" and the available counts, not a zero rate or zero cost.

To forecast consumption for your alert and incident volume, follow [Manage Perception costs](/en-us/security/agentic-security/agentic-security-manage-costs). It covers the cost estimate, budgets with email notifications, and spending review. A budget is a spending target, not a hard cap.

Then compare the cost of agent work with the same work done manually. Direct savings are only part of the value. Also count faster decisions on real threats and analyst time moved to deeper investigation and proactive work.
