---
source: https://learn.microsoft.com/security/agentic-security/operations/overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "xwjqbWrdh8GR3puw8mBZ5zFnJxU="
last_modified: Tue, 08 Dec 2026 21:09:10 GMT
learn_updated_at: 2026-12-08T18:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/operations/overview
sha256: 26c378cbfd38d0f65ffabd64ab5bf90838cf6341a9e0ac09d7e6631f10affccb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Perception operations guide

Microsoft Perception helps security operations center (SOC) teams use agents to investigate security objectives, not just individual alerts. This guide helps security teams run Perception agents every day, assign follow-up work, and verify outcomes.

New to Perception? Start with [Get started with Perception](/en-us/security/agentic-security/agentic-security-get-started), then turn the agents on with the [Operations quickstart](../perception-soc-quickstart).

Use the table to find the entry point that fits your needs.

| I want to… | Go to |
| --- | --- |
| Agree on ownership, access, approvals, and spend as a security leader | [Plan and operationalize Perception](plan-operating-model) |
| Understand how agentic security work progresses and who works with which agent as a security leader or practitioner | [Understand the agentic security operating model](agentic-operating-model) |
| Act on triage verdicts and investigate incidents as a triage analyst or incident responder | [Alert-led: Triage alerts and investigate attacks](alert-led) |
| Turn relevant threat intelligence into reviewed detections as a threat intelligence analyst or detection engineer | [Threat-led: Turn threat intelligence into action](threat-led) |
| Prioritize exposures and route fixes to their owners as an exposure analyst or service owner | [Exposure-led: Prioritize and reduce exposure](exposure-led) |
| Set the shift rhythm, verdict sampling, and alert-type pull-back as a SOC manager | [Maintain control and measure impact](supervise-and-measure) |

## What the operations guide helps you do

Perception agents work alongside every role on the security team, post-breach in detection and response and pre-breach in exposure reduction. The operations guide helps you:

- Fit Perception into existing work by deciding where results land and who owns them.
- Turn on the Triage and Attack Investigation agents across your supported scope first, and run the scale controls from day one. Sample verdicts each shift, track the overturn rate, and pull back a specific alert type if quality drops. Actions that change your environment still need a person's approval.
- Review the evidence behind verdicts that lead to action, including benign ones. Correct a verdict or add context as described in [Verify and dispute agent conclusions](supervise-and-measure#verify-and-dispute-agent-conclusions).
- Carry findings through to closure. Keep the work open until the service owner completes the fix or an authorized risk owner accepts the remaining risk, and someone verifies it.
- Define agent access, setup and run permissions, and approval rights before rollout.
- Track outcomes that match your goal, such as analyst time, verdict quality, detection coverage, or reduced exposure. Include the cost of delivering each security service.

## Run an entry flow

Next, follow the workflow that matches your starting point.

- [Alert-led work](alert-led) starts from a supported alert or incident, with the Triage and Attack Investigation agents.
- [Threat-led work](threat-led) starts from a relevant threat intelligence article, with the Threat Intelligence and Detection Authoring agents.
- [Exposure-led work](exposure-led) reduces pre-breach risk with the Recon and Posture Prioritization agents.
- [Hunt-led and validation-led work](hunt-validation-led) tests a hypothesis, or confirms that a fix or detection change worked.

Note

The linked Microsoft Learn articles document what the agents can do. Agent output can be wrong, so review the supporting evidence before acting on a conclusion. Run frequencies, owners, sample sizes, and review targets in this guide are recommendations, not product settings. Agree on these practices with the teams responsible for the work. To learn more, see the [Responsible AI documentation for Microsoft Perception](/en-us/security/agentic-security/agentic-security-application-card).
