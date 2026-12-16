---
source: https://learn.microsoft.com/security/agentic-security/operations/agentic-operating-model
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "sI+DtxjJB4jUUSVU6tlBqAG70Dk="
last_modified: Wed, 09 Dec 2026 04:41:15 GMT
learn_updated_at: 2026-12-08T18:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/operations/agentic-operating-model
sha256: e238d7f6e21f0c7994249535d00a10682ff05cd41106d03ccf11f62baa64f729
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Understand the agentic security operating model - Microsoft Perception

[Microsoft Perception](/en-us/security/agentic-security/agentic-security-overview) helps security operations center (SOC) teams use agents to investigate security objectives, not just individual alerts. This article describes how that work progresses, who works with which agent, what to record, and the operating rules that keep people in control.

Starting the Attack Investigation Agent on every supported incident is something you set up yourself, not a native chain from triage. The Triage Agent changes alert state, and stopping it doesn't reverse earlier resolutions, so name an owner and a reversal procedure.

Perception is a multi-agent security system for every role on the security team. Its agents support security operations, incident response, threat intelligence, detection engineering, exposure management, and posture improvement. They help you work post-breach on detection and response, and pre-breach on reducing exposure. Microsoft-preset [playbooks](/en-us/security/agentic-security/agentic-security-concepts#playbook) each define a security objective and coordinate specialized agents to achieve it. Every playbook run creates a session that records activities, findings, decisions, and approvals.

As [attacks become faster and cheaper to carry out](https://blogs.microsoft.com/blog/2026/07/27/rethinking-security-for-the-age-of-ai/), defenders need to coordinate intelligence and response across people and agents. This operating model ties that work to outcomes you can check, such as attacks stopped, attack paths interrupted, and responses verified. That helps you respond faster and change the economics of defense. Perception still depends on your existing processes, responsibilities, and approval structures to turn findings into measurable risk reduction.

To turn the agents on, follow the [Operations quickstart](../perception-soc-quickstart). To agree on owners, access, approvals, and spend, see [Plan and operationalize Perception](plan-operating-model).

Note

The linked Microsoft Learn articles document what the agents can do. Agent output can be wrong, so review the supporting evidence before acting on a conclusion. Run frequencies, owners, sample sizes, and review targets in this guide are recommendations, not product settings. Agree on these practices with the teams responsible for the work. To learn more, see the [Responsible AI documentation for Microsoft Perception](/en-us/security/agentic-security/agentic-security-application-card).

## How agentic security work progresses

Agentic security work can be alert-led, threat-led, exposure-led, hunt-led, or validation-led. In this recommended customer operating model, business objectives set direction for protection against evolving threats. People define the business goals, security objective, scope, priorities, success criteria, and owner. Agents help with triage, analysis, and preparation. People decide, respond, and verify the result.

Select the diagram to view it full size.

[![Diagram of the recommended operating model showing personas A to G, five entry flows, and an agentic workstream followed by decision, mitigation, verification, recording, and improvement.](media/plan-operating-model/agentic-security-workflow.png)](media/plan-operating-model/agentic-security-workflow.png)

Work enters as an objective through one of the five entry flows, and you set scope and owner before you start. The **agentic workstream** then carries out the **Discover**, **Understand**, and **Engineer** activities, coordinated by a playbook and performed by red, blue, and green agents. It sends **findings and review requests** to **Decide** and receives **decisions and direction** in return.

**Decide** keeps a human in the loop. Approved scope passes to **Mitigate**, where authorized owners and existing tools carry out the work and return **action evidence** to **Verify**. Validation-led work enters directly at **Verify**. Confirmed results pass to **Record the outcome** and then to **Improve the whole flow**, which informs the next objective.

This is a recommended customer operating model, not a fixed sequence of agent runs or automatic integration of every activity. Perception coordinates agent work through Microsoft-preset playbooks. People keep control of business objectives and decision rights. Product-required approvals and agent-specific behavior still apply. **Engineer** prepares changes and **Mitigate** executes them outside the preparing agents, while **Discover** retains the Triage Agent's documented automatic alert-state changes.

### Who works with which agent

In the diagram, the **Personas** strip and the letters **A** to **G** identify practitioner roles. **A** to **E** show typical, non-exclusive pairings with agents. **F** and **G** work with agent findings but don't operate a matching Perception agent.

- A is the triage analyst, who works with the Triage Agent.
- B is the incident responder, who works with the Attack Investigation Agent.
- C is the threat intelligence analyst, who works with the Threat Intelligence Agent.
- D is the detection engineer, who works with the Detection Authoring Agent through playbooks such as **Detect emerging threats** and **Protect against a threat**.
- E is the exposure analyst, who works with the Recon Agent and the Posture Prioritization Agent.
- F is the remediation coordinator, who receives accepted remediation proposals. The coordinator identifies the service owner, secures acknowledgement and required change approval, and tracks the work through verification.
- G is the red team or validation specialist, who uses Recon findings to plan separately authorized path or control testing under approved rules of engagement. Validation evidence returns to **Verify**. G doesn't mean that Recon performs active testing, and it doesn't establish the availability or scope of a web application penetration-testing agent.

These practitioners shape **Set the objective** and bring results to **Decide** and **Mitigate**. Service owners remain responsible for approved remediation. The letters identify roles and illustrative associations, not a sequence, reporting lines, portal roles, or new approval authority.

For who approves what, use your organization's existing decision rights. Agree who approves [each agent behavior that changes state](supervise-and-measure#know-when-an-agent-changes-state), and [who holds run and approval rights](plan-operating-model#set-up-access-approvals-and-spend). Managers and the chief information security officer (CISO) don't approve every change.

### Activities and what to record

Each activity in the diagram carries a human responsibility and produces evidence worth recording.

You don't have to pass through every activity. For example, the exposure analyst can take a Recon finding from **Discover** straight to **Decide**, skipping **Engineer**. After approval, an accepting service owner carries out the remediation through **Mitigate**. This is something you set up yourself, not a native agent chain.

Follow the operating rules, including product-required approvals and the conditions for preauthorized customer automation. Send findings and proposals to decision owners as they're ready. Don't wait for every agent to finish.

| Activity | Work and human responsibility | What to record |
| --- | --- | --- |
| **Set the objective** | You translate business objectives into the security objective, approved scope, priorities, success criteria, and accountable owner that direct the work, and you choose the entry flow | Business objectives, security objective, scope, priorities, success criteria, owner, entry flow |
| **Discover** | After setup, the [Triage Agent](/en-us/security/agentic-security/triage-agent#agent-trigger-and-flow) automatically reviews and classifies relevant supported alerts, resolves false positives, and leaves true-positive incidents open for investigation. The operator owns follow-up. The exposure analyst uses the [Recon Agent](/en-us/security/agentic-security/recon-agent#key-capabilities) for read-only, point-in-time Azure attack-path and exposure findings, and checks the source evidence. | Source, objective, scope, urgency, owner; verdict and alert-state change; discovery evidence and missing information |
| **Understand** | The Attack Investigation Agent and Threat Intelligence Agent support analysis, and reviewers check source evidence. | Reviewed findings and missing information |
| **Engineer** | The [Detection Authoring Agent](/en-us/security/agentic-security/detection-authoring-agent#review-the-detection-coverage-report) proposes detections; a person reviews and saves a rule to activate it. The [Posture Prioritization Agent](/en-us/security/agentic-security/posture-prioritization-agent#data-coverage-and-limitations) provides ranked remediation advice and is read-only. Engineers test proposals and plan recovery | Proposals and ranked advice; test results and recovery plan |
| **Decide**: human in the loop | You review, approve, redirect, or stop the work. Review requests and decisions can pass both ways while agents run | Decision, approved scope, receiving owners, due dates |
| **Mitigate** | The remediation coordinator routes work to service owners, who accept the handoff. Authorized owners and existing tools execute approved incident containment and [planned remediation](exposure-led), such as patching and configuration changes, outside the preparing agents, and return action evidence to **Verify** | Acceptance, approval reference, action, executor, time, action evidence |
| **Verify** | The outcome owner checks the result against the agreed scope and success criteria, confirms the fix and service health, and reviews evidence before closure. Validation-led work can start here | Pass, fail, or insufficient evidence against success criteria |
| **Record the outcome** | The outcome owner records results, including unsuccessful work and human corrections | Findings, decisions, actions, verification |
| **Improve the whole flow** | Owners use recorded outcomes to improve priorities, agent use, decisions, automation, and verification | Follow-up work and its owner |

Activities can overlap. Findings from any activity can go to **Decide**. People keep decision rights, playbooks coordinate agent work, and service owners carry out approved changes.

### Operating rules

Organizations build trust in AI agents through evidence from their own environment. Because agent reasoning is [non-deterministic](/en-us/azure/architecture/ai-ml/guide/agentic-behavior-engineering), teams evaluate accuracy, failure modes, and verified outcomes over repeated runs, not a single test. The leaders accountable for each affected area review that evidence through [shift sampling, overturn tracking, and pull-back of any alert type where quality drops](supervise-and-measure#keep-people-in-control-at-scale). They also decide which consequential actions need a person's approval.

- **Record work in the existing system.** The outcome owner records decisions, handoffs, response actions, and verification results in the existing incident case or change-management record. Use the [outcome record template](templates#outcome-handoff-and-verification-record), update it as work progresses, and review open items in regular operational reviews.
- **Keep handoffs owned.** The sender stays responsible until the receiving owner accepts the work. An authorized risk owner can accept remaining risk.
- **Keep automation within approved conditions.** Preauthorized agent verdicts can go directly to existing automation without a fresh review for each run. Verdicts outside the approved conditions need human review. This pattern is a recommended customer practice, not native Perception response execution. Product-required approvals still apply.
- **Keep unverified work open.** If verification fails or evidence is insufficient, return to the relevant activity.
- **Fund usage and review time.** Per-run consumption and spend limits aren't documented. Name a budget owner and watch usage against your expected volume. See [Set up access, approvals, and spend](plan-operating-model#set-up-access-approvals-and-spend).
- **Don't wait for agents in an emergency.** Urgent response follows your existing incident process.

For integration options, see [Connect SOC tools with REST API and MCP](automate-integrate#connect-soc-tools-with-rest-api-and-mcp).

## The work is changing

Here's a simplified example of how the shift to objective-led work can look. A threat intelligence analyst starts the day with an objective: strengthen protection for a selected Azure-hosted service against a newly reported threat. They agree the scope, responsible owners, and evidence needed to show that the response worked.

In a manual workflow, the analyst reads the article, extracts indicators and attack techniques, checks relevance, and writes hunting queries. Exposure analysts trace attack paths and prioritize remediation. Detection engineers assess coverage, draft rules, and estimate alert volume. The analyst brings these results together for a response decision, identifies receiving owners, and prepares change requests and notifications.

With Perception, the analyst supplies the article to [Protect against a threat](threat-led#protect-against-a-threat) and approves the task plan. Threat intelligence feeds directly into the other agents' work. The team receives threat analysis and hunting queries, attack-path findings, ranked remediation recommendations, and detection proposals with estimated alert volumes. This can shorten the time to a response decision by reducing manual research, drafting, and context-sharing between analysis tasks.

The team can extend this workflow through [approved tool integrations](automate-integrate#choose-rest-api-or-mcp) to help identify receiving owners and draft change requests, notifications, and implementation guidance. These drafts carry the relevant findings, proposed action, and verification criteria to the people implementing the change.

The analyst, exposure and detection teams, and service owners validate the findings and proposals, carry out the authorized response, and verify that the response worked. The analyst remains responsible for each handoff until the receiving owner accepts the work.
[![Diagram comparing a classic SOC, where alerts move through one queue from L1 to L3, with an agentic SOC that starts from an objective.](media/plan-operating-model/classic-vs-agentic-soc.png)](media/plan-operating-model/classic-vs-agentic-soc.png)
Note

An [automation rule](/en-us/security/agentic-security/agentic-security-playbooks#view-add-or-modify-automation-rules-for-a-playbook) starts a playbook that offers one, on a related event or, for playbooks that take no input, on a schedule. For API and MCP launches, see [Connect SOC tools with REST API and MCP](automate-integrate#connect-soc-tools-with-rest-api-and-mcp). Handoff routing is a customer-managed workflow, not an automatic external integration. Prior authorization and product-required approvals still apply.

Measure the change across similar work before and after introducing agents. The threat intelligence analyst records elapsed time from accepting the article to a response decision, and to a verified outcome. They also record total staff effort and cost. Include review, duplicate checks, handoffs, and follow-up. Use the results to assess savings and staffing needs.

The next section explains how to keep this work connected.

## Keep findings and follow-up together

Keep the finding, the decision, and the work it creates connected:

- **Use one work record.** Link reviewed findings, missing information, approvals, changes, and verification results in the [outcome record](templates#outcome-handoff-and-verification-record). Teams should be able to see what has already been done and what remains open.
- **Get the right approval.** An agent's confidence score is not permission to change a service or accept risk.

Put this model into practice with the [Perception operations guide](overview), which explains when to run agents, who reviews their findings, and what to do next.
