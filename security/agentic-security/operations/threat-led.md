---
source: https://learn.microsoft.com/security/agentic-security/operations/threat-led
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "etn2AeotHazeqTHPIdXE4A2crEg="
last_modified: Wed, 09 Dec 2026 04:42:43 GMT
learn_updated_at: 2026-12-08T18:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/operations/threat-led
sha256: ba16695a2f947278aca8c2aff698b2559203053bb413497cfa7e1578c649f963
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Threat-led: Turn threat intelligence into action - Microsoft Perception

Threat-led work starts when a threat intelligence analyst accepts a threat intelligence article as relevant. This article gives the operating cards for the Threat Intelligence and Detection Authoring agents. You add them after alert-led work. It also covers **Detect emerging threats** and includes a worked **Protect against a threat** example. Each card answers when and how often to run the agent, who uses it, what comes back, and what happens next.

Note

The linked Microsoft Learn articles document what the agents can do. Agent output can be wrong, so review the supporting evidence before acting on a conclusion. Run frequencies, owners, sample sizes, and review targets in this guide are recommendations, not product settings. Agree on these practices with the teams responsible for the work. To learn more, see the [Responsible AI documentation for Microsoft Perception](/en-us/security/agentic-security/agentic-security-application-card).

**Entry point:** the threat intelligence analyst accepts a threat intelligence article as relevant to a critical service. They start **Extract threat intelligence**, **Detect emerging threats**, or **Protect against a threat** with it. All three playbooks take a threat intelligence article as input.

**Protect against a threat** also runs the Recon Agent and Posture Prioritization Agent. Their cards are under [Exposure-led: Prioritize and reduce exposure](exposure-led). The threat intelligence analyst owns the outcome.

## Threat Intelligence Agent operating card

**When and how often**

- **Use it for:** deciding whether a threat applies to your environment, and getting starter hunting queries and defensive recommendations.
- **Prerequisites:** the agent is set up, and the analyst has run access to it. See [Set up access, approvals, and spend](plan-operating-model#set-up-access-approvals-and-spend).
- **Trigger and scope:** the analyst starts a playbook with a threat intelligence article. Run [**Extract threat intelligence**](/en-us/security/agentic-security/threat-intelligence-agent) for analysis, **Detect emerging threats** for tailored detection proposals, or **Protect against a threat** for multi-agent protection. Analyze high-impact articles the same day, and select routine articles weekly.

**Who uses it**

- **Owner:** the threat intelligence analyst is accountable and approves the task plan. The analyst or a threat hunter operates.

**What comes back**

- **Output:** a threat analysis report with indicators, mapped techniques, relevance to your environment, hunting queries in Kusto Query Language (KQL), and defensive recommendations.
- **Check it:** the hunter reviews each query for potential findings. The hunter sends confirmed findings to the incident lead or detection engineer.

**What happens next**

- **Decision boundary:** the agent drafts a task plan and waits. The analyst approves it, denies and redirects it, or asks the agent a question.
- **Follow-up and owner:** the incident lead accepts confirmed matches. Detection and exposure owners accept follow-up work in their own backlogs. Reviewed queries can run on a schedule through the [advanced hunting API in Microsoft Graph](/en-us/graph/api/security-security-runhuntingquery).
- **Exceptions and feedback:** if the article's source is weak or the plan targets the wrong scope, deny and redirect the plan. Record a "doesn't apply" decision with its reason.
- **Measure:** time from article to a relevance decision, and the share of queries that needed correction.

[![Diagram of the Threat Intelligence Agent operating card with separate lanes for Perception agents, people and decisions, and systems and integrations.](media/threat-led/card-threat-intelligence.png)](media/threat-led/card-threat-intelligence.png)
## Detection Authoring Agent operating card

**When and how often**

- **Use it for:** proposing detections for gaps tied to a threat article, including gaps a hunt confirmed. Route other gaps through your normal rule engineering.
- **Prerequisites:** the permissions in the agent's prerequisites are in place, including custom detection rule read and write, advanced hunting read, and security data basics read. See [Set up access, approvals, and spend](plan-operating-model#set-up-access-approvals-and-spend).
- **Trigger and scope:** runs as part of [**Protect against a threat**](/en-us/security/agentic-security/detection-authoring-agent) or **Detect emerging threats** with a relevant threat intelligence article. Review the detection backlog weekly.

**Who uses it**

- **Owner:** the detection engineering lead is accountable. The detection engineer operates.

**What comes back**

- **Output:** a coverage report with proposed detections, historical replay results, tuning parameters, known benign sources, limitations, and links to review proposals in the Detection Wizard.
- **Check it:** review the query, data assumptions, validator warnings, tuning placeholders, known benign sources, potential misses, and overlap with active rules. A **Ready to deploy** label or zero historical hits isn't approval or proof that the detection works.

**What happens next**

- **Decision boundary:** a proposed rule becomes active only when a detection engineer saves it in the rule wizard after the lead approves it.
- **Follow-up and owner:** if you manage detections as code, put the approved rule into source control. Deploy it with your pipeline through the [detection rules API in Microsoft Graph](/en-us/graph/api/resources/security-detectionrule), which is documented as beta and isn't supported for production applications. The detection lead verifies deployed behavior and real alert volume.
- **Exceptions and feedback:** return proposals with unresolved warnings, missing telemetry, excessive volume, or incomplete tuning to the detection engineer.
- **Measure:** detection precision after deployment, and time from accepted gap to a tested rule.

[![Diagram showing the Detection Authoring Agent operating card as swimlanes and its role in the Protect against a threat playbook.](media/threat-led/card-detection-authoring.png)](media/threat-led/card-detection-authoring.png)
## Detect emerging threats

Run [**Detect emerging threats**](/en-us/security/agentic-security/agentic-security-playbooks) to get detection proposals tailored to your environment. The playbook runs the Threat Intelligence Agent and the Detection Authoring Agent on a threat intelligence article. It recommends tenant-aware KQL detections. Detection engineers review and test each proposed rule, check its expected alert volume, and save the rules they approve. Use the Detection Authoring Agent operating card for the checks, decision boundary, and follow-up.

## Protect against a threat

**Scenario:** the threat intelligence analyst accepts a high-impact article as possibly relevant to **Service A**. They start **Protect against a threat** straight away, without waiting for the weekly review.
[![Diagram of the Protect against a threat example for Service A, with separate lanes for agents, people and decisions, and systems.](media/threat-led/threat-led-sample.png)](media/threat-led/threat-led-sample.png)
*The initial playbook combines threat intelligence, attack-path analysis, posture priorities, and detection proposals. Verification uses a separate Recon Agent run after containment or exposure mitigation.*

**Done when:** the team has decided whether the threat applies. Each detection or fix is verified, declined with a reason, or covered by an approved risk acceptance with an expiry date.

**Decision boundary:** the playbook analyzes and proposes. The operator answers its approval requests, and no agent in it changes your environment. Detections go live only when an engineer saves them, and fixes go through each owner's change process. Infrastructure changes and incident containment usually have different approvers. Name both before the run.

1. **Accept the article.** The threat intelligence analyst confirms that the article is relevant and names possible targets. The operator checks that the playbook's agents are set up.
2. **Run the playbook.** The operator starts **Protect against a threat** and answers its approval requests.
3. **Check the findings.** Exposure, IAM, network, AppSec, and detection owners review their findings and remove duplicates. Anything that looks like active compromise goes to the incident lead.
4. **Prepare the changes.** The detection engineer tests the rules. Service, IAM, and network owners plan the fixes, each with its own approval and rollback plan.
5. **Make the changes.** Engineers deploy through your normal change process.
6. **Verify.** After containment or exposure mitigation, the exposure analyst starts a separate follow-up Recon Agent run. That run is **Identify attack paths** for the original subscription, or **Assess identity risks** for the original subscription and managed identity. The exposure lead compares it with the initial findings. Someone other than the implementer checks the controls, service health, and detection behavior.
7. **Close or reopen.** The outcome owner checks each detection and fix. Unfinished work stays open.

If one agent in the run fails, the combined report is incomplete. Keep what worked, find what's missing, and fill the gap by hand or with a targeted rerun.

**Measure:** time from accepting the article to confirming that the protections work, including waiting time and failed runs.
