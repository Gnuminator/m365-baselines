---
source: https://learn.microsoft.com/security/agentic-security/perception-soc-quickstart
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "rh/VwXvgledKRUzXYF1rRFNOE4s="
last_modified: Wed, 09 Dec 2026 03:48:21 GMT
learn_updated_at: 2026-12-08T18:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/perception-soc-quickstart
sha256: f1b14085d004397d5c66b8107364a5c04d685c62e8f521c599610d06cfae4a48
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Perception operations quickstart

Start where the pressure is highest: your security operations center (SOC). Turn on the Triage Agent for every supported alert type, and run the Attack Investigation Agent on your incidents. Your analysts then review verdicts and attack stories instead of triaging by hand. Then add threat-led work, and extend to continuous risk reduction.

Do the three things in the next section first, then use steps 1, 2, and 3 as your rollout roadmap. Each step names who does the work and what to verify before you move on. It's written for security leaders, SOC analysts, detection engineers, and service owners. Confirm your licensing and supported alert types before you plan coverage. Treat the cadences, sample sizes, and thresholds here as recommended practice, not product settings.

## Do these three things first

These three actions put the agents to work in your first week. An administrator with the **Security Admin** role sets up the agents, and Before you begin lists the licenses and access you need.

1. **Turn on alert-led work.** Turn on the Triage Agent for every supported alert type your licenses cover. Set up the Attack Investigation Agent, and if the **Investigate attack** playbook shows an **Automation** section, turn on its recommended rule. If you use Microsoft Defender for Endpoint device groups, add the agent identity to a Microsoft Entra security group. Assign that group to every device group, because the agent doesn't inherit analyst access. Without this access, sessions can fail or return incomplete results. See Step 1.
2. **Sample verdicts every shift.** The shift lead samples Triage Agent verdicts each shift and records corrections. If quality drops for an alert type, the SOC manager decides to pull it back. The administrator turns off only that alert type with **Edit agent** &gt; **Edit supported alerts**, and the rest stay on. See Check your first week.
3. **Run one threat article through Protect against a threat.** In your first week, the administrator sets up the Threat Intelligence, Recon, Detection Authoring, and Posture Prioritization agents. All four list **Protect against a threat** as a playbook, and starting a playbook needs **Run** access to every agent it uses. A detection engineer then runs it on one current threat intelligence article. The engineer tests each proposed rule, and the detection lead approves it before it's saved, because saving activates the rule. See Step 2.

## What you turn on, and who uses it

| Agent | What it does | How it starts | Who works with it |
| --- | --- | --- | --- |
| Triage Agent | Evaluates each [supported alert](/en-us/security/agentic-security/triage-agent#supported-alerts) and classifies it in Defender as a true positive or a false positive, with step-by-step reasoning and evidence | After automatic triggering is configured, the agent runs on new alerts of the selected supported types. Analysts can also run it on demand with the **Triage alert** playbook. | Triage analysts |
| Attack Investigation Agent | Reconstructs the attack story across endpoints, identities, and cloud: scope, initial access, progression, impact, and recommended next steps | Automatically on new incidents after an administrator turns on the **Investigate attack** playbook's recommended automation rule, or adds their own. Analysts can also run it on demand from an incident, case, or alert up to 30 days old, including incidents the rule doesn't cover. | Analysts and incident responders |
| Threat Intelligence Agent | Checks a threat article or campaign for relevance to your environment and produces hunting queries that analysts review and run | **Extract threat intelligence** from an article URL, threat actor profile, or report, or **Detect emerging threats** from a threat intelligence article | Threat intelligence analysts |
| Detection Authoring Agent | Proposes new or improved detection rules with estimated alert volume; a human in the loop reviews and saves each rule | **Detect emerging threats** or **Protect against a threat**, from a threat intelligence article | Detection engineers |

### Turn on the Triage and Attack Investigation agents from day one

Turn on the Triage and Attack Investigation agents from day one. Cover all supported alert types and all supported incidents, rather than expanding coverage one alert type at a time:

- Run the Triage Agent automatically on every supported alert type your licenses cover. Confirm the supported types in your tenant.
- Run the Attack Investigation Agent automatically on new incidents through the **Investigate attack** automation rule, and on demand for incidents the rule doesn't cover.
- Add the Threat Intelligence Agent and the Detection Authoring Agent next, to detect emerging threats before they reach your queue.

Your SOC handles high alert volumes across many workloads, and filtering that noise by hand slows your response to real threats. With agents on every supported alert, false positives are closed with their reasoning recorded. Real threats reach an incident responder with the evidence already gathered. Agents start on their own where automation is on, but actions that change your environment still need a person's approval.

Each step below builds on the one before. **Protect against a threat** isn't a fourth step. You can run it as soon as its four agents are set up in step 2. Select the diagram to view it full size.
[![Diagram showing adoption from alert-led to threat-led security operations, then exposure-led work for pre-breach risk. Protect against a threat brings red, blue, and green agents together.](media/perception-soc-quickstart/perception-adoption-map.png)](media/perception-soc-quickstart/perception-adoption-map.png)
## Before you begin

Confirm each item with your administrator before setup. Missing access can cause sessions to fail or return incomplete findings.

- **Portal access and roles.** Check the [Perception prerequisites](/en-us/security/agentic-security/agentic-security-get-started#prerequisites): Microsoft Defender portal access and unified role-based access control (RBAC) enabled across your deployed Defender workloads. Setting up an agent needs the **Security Admin** role. Using agents needs at least **Security Reader**. See [Required permissions](/en-us/security/agentic-security/agentic-security-get-started#required-permissions).
- **Agent-specific requirements.** Review the [Triage Agent prerequisites](/en-us/security/agentic-security/triage-agent#prerequisites) for the workload licenses behind each alert type, and for tuning rules that resolve alerts before the agent sees them. The Attack Investigation Agent needs Microsoft 365 E5, Microsoft Defender XDR, and onboarding to the Microsoft Defender data lake and the unified security experience. See the [Attack Investigation Agent prerequisites](/en-us/security/agentic-security/attack-investigation-agent#prerequisites).
- **Scoped resources.** If you use Microsoft Defender for Endpoint device groups, add the agent identity to a Microsoft Entra security group. Assign that group to every device group the agent needs. Setup doesn't do this for you, and the agent doesn't inherit analyst access.
- **Oversight permissions.** Analysts who review automatically triggered sessions need at least the [agent's own permissions](/en-us/security/agentic-security/triage-agent#permissions-required). Compare them on the **Permissions** page after setup.
- **Named owners.** Agree who owns coverage and verdict quality (usually the SOC manager), who owns spend, and who may pull back an alert type. Use your existing decision rights instead of creating new ones.

## Step 1: Enable your alert-led work

Put your SOC agents to work in week one. The SOC manager owns coverage, verdict quality, and pull-back.

1. **Administrator: set up the Triage Agent.** In the [Microsoft Defender portal](https://security.microsoft.com), select **Perception** &gt; **Agents**, find the agent under **Ready for setup**, and select **Set up**. Whether agents appear there automatically isn't documented, so ask your administrator to check your tenant if the agent isn't listed. In the wizard, select every supported alert type your licenses cover. Permissions and data scopes follow that selection. Let the wizard create the Microsoft Entra Agent ID, assign the required permissions, grant the identity access to scoped resources, and select **Finish setup**. The agent status changes to **Enabled**. See [Set up an agent](/en-us/security/agentic-security/agentic-security-get-started#set-up-an-agent).
2. **Administrator: set up the Attack Investigation Agent**, then open **Perception** &gt; **Playbooks** and select **Investigate attack**. If the detail pane has an **Automation** section, turn on the recommended rule or add your own so investigations start on the incidents you choose. Review the trigger and logic first: a recommended rule is typically broad, and only one rule can be active per playbook. See [automation rules for a playbook](/en-us/security/agentic-security/agentic-security-playbooks#view-add-or-modify-automation-rules-for-a-playbook).
3. **Analysts: work the triaged queue.** The Triage Agent assigns each supported alert to itself and adds an **Agent** tag to the incident. It resolves false positives with its reasoning recorded, and leaves true positives open for an incident responder to investigate. Filter the incident queue by the **Agent** tag, then open the Triage Agent card in the incident. Select **View agent activity** to check the evidence behind a verdict.
4. **Incident responders: investigate every supported incident.** Start **Investigate attack** from the incident or alert page, or from **Perception** &gt; **Playbooks**. Review **Required inputs** and **Agents**, select **New session**, enter one alert or incident ID, and select **Start session**. The input must be agent-accessible and [no more than 30 days old](/en-us/security/agentic-security/attack-investigation-agent#check-the-incident-age). Prior triage isn't required.
5. **Incident responder: decide, then verify.** Check the report's verdict, timeline, affected entities, and gaps in evidence before any response decision or stakeholder communication. Assign authorized response work, and verify recovery before closing the incident.

**Verify:** every alert type you enabled is producing triage sessions, and the **Agent** tag filter works for each shift. Each supported incident has an investigation report, or a recorded reason why not, such as device-group access, incident age, or a workload permission gap.

## Step 2: Add threat-led work

Turn threat intelligence into tested detections before a campaign reaches you. Your threat intelligence work can start from intelligence feeds, threat actor profiles, emerging campaigns, or findings from your own investigations. Perception playbooks take a threat article, URL, threat actor profile, or report as input. The detection lead reviews gaps weekly, and urgent threats take priority.

1. **Administrator: set up the Threat Intelligence Agent and the Detection Authoring Agent**, using the same wizard and each agent's own requirements ([Threat Intelligence](/en-us/security/agentic-security/threat-intelligence-agent#before-you-begin), [Detection Authoring](/en-us/security/agentic-security/detection-authoring-agent#before-you-begin)). Starting a playbook needs **Run** access to every agent it uses. **Protect against a threat** is listed as a playbook of the Threat Intelligence, Recon, Detection Authoring, and Posture Prioritization agents. Set up [Recon](/en-us/security/agentic-security/recon-agent#before-you-begin) and [Posture Prioritization](/en-us/security/agentic-security/posture-prioritization-agent#before-you-begin) now and confirm the playbook's **Agents** section in the portal. You run their own playbooks in step 3.
2. **Intelligence analyst: assess the threat.** Start **Extract threat intelligence** with an article, URL, or report, following the [playbook launch steps](/en-us/security/agentic-security/agentic-security-playbooks#start-a-session-from-a-playbook), and approve the task plan. Check relevance, indicators, and hunting queries. Test the queries before using them in production.
3. **Detection engineer: prepare detections.** Start **Detect emerging threats** with the article for tenant-aware detection proposals. Start **Protect against a threat** instead when you also want attack paths and posture risks. Approve the task plan, as in step 2. **Protect against a threat** returns threat analysis, attack paths, detection proposals, and ranked posture risks from one article. Test each proposed rule, its estimated alert volume, and its tuning. After the detection lead approves, select **Open in wizard**, review the prefilled rule, and save it. Saving activates the rule, so the detection lead checks live behavior and volume and owns rollback.

**Verify:** relevance decisions and detection test results are recorded, accepted rules are live and watched, and rejected proposals have a stated reason. Route investigation findings to the incident responder and exposure findings to service owners.

## Step 3: Reduce risk continuously

Exposure leads and service owners use these agents to identify and prioritize pre-breach security risks. Review findings weekly and after significant changes to your environment. That cadence is a recommendation, not a product schedule.

1. **Exposure analyst: find attack paths.** Run [**Identify attack paths**](/en-us/security/agentic-security/recon-agent#start-a-recon-agent-session) on an approved Azure subscription, or **Assess identity risks** for a subscription and managed identities. Check the evidence behind each inferred path. An inferred path isn't a proven exploit.
2. **Exposure lead: prioritize fixes.** Run [**Plan for posture remediation**](/en-us/security/agentic-security/posture-prioritization-agent#plan-for-posture-remediation), which needs no input. Review the ranked risks against the Defender signals available to you. Both agents are read-only, so nothing changes until a service owner acts.
3. **Service owners: fix and prove it.** Accept the finding and a due date, obtain change approval, make the change, and return before-and-after control and service-health evidence.

**Verify:** the exposure lead accepts verification evidence before closing a finding, and no finding sits without a named owner and a due date.

Keep every [handoff](operations/templates#outcome-handoff-and-verification-record) with its sender until the receiving owner accepts it, and escalate rejected or overdue work to the SOC manager or exposure lead. A report with no findings isn't proof of safety, and urgent response always follows your existing incident process rather than waiting for an agent.

## Check your first week

Set up oversight alongside enablement, not as a gate in front of it:

- Each shift, the shift lead samples agent verdicts across enabled alert types and records corrections. Weight the sample toward false-positive resolutions on high-severity alerts and critical assets, and assess some cases without seeing the agent's verdict first. The SOC manager approves and calibrates the sample size and the overturn threshold.
- When quality drops, the administrator turns off a specific alert type with **Edit agent** &gt; [**Edit supported alerts**](/en-us/security/agentic-security/triage-agent#edit-agent-settings), leaving the rest on. For a wider failure, the administrator pauses the agent. Stopping doesn't reverse earlier resolutions, so the shift lead preserves the evidence, corrects the classification, and reopens affected work through your normal incident procedure. Restore coverage after the cause is fixed and the SOC manager approves.
- Analysts give feedback as part of every review, not only when they disagree. Where the controls are available, they use thumbs up or thumbs down to mark output as useful, inaccurate, or incomplete. For email and collaboration alerts, they can also change a classification. Then they select **Use this feedback to teach the agent**, **Evaluate feedback**, and **Save**.
- At the end of each week, the SOC manager reviews coverage by alert type, the overturn rate, and open handoffs. The budget owner checks the role-dependent **Agent Activity** and **Cost and Usage** dashboards under [**Perception** &gt; **Insights**](/en-us/security/agentic-security/agentic-security-dashboard#insights). Per-run consumption and spend limits aren't documented, so watch usage against your expected volume.
- Perception uses **consumption-based pricing**. The [pricing overview and FAQ](https://www.microsoft.com/en-us/security/business/microsoft-perception-agentic-system) list two purchase options: pay as you go or the AI Flex Plan. Usage under either counts toward an active Microsoft Azure Consumption Commitment (MACC). Confirm cost at full scale with your Microsoft account team before you set a budget.

Record baselines for analyst time per alert and time to decision before you turn agents on, then track these five measures from week one. Coverage measures use, not quality, so always report it with the overturn rate.

| Measure | How to calculate it |
| --- | --- |
| Alert coverage | Supported alerts the Triage Agent processed successfully, divided by all supported alerts. Count failed runs as attempted but not covered, and record what you excluded |
| Incident coverage | Supported incidents the Attack Investigation Agent investigated successfully, divided by all supported incidents. Count failed runs as attempted but not covered, and record what you excluded |
| Analyst time per alert | Active handling minutes, including review time, divided by alerts handled. Compare the same alert types and, where practical, similar severity and complexity, so a change in alert mix doesn't distort the result |
| Overturn rate | Corrected verdicts divided by reviewed verdicts, reported by alert type with the sampling method |
| Time to decision | Alert or incident creation to an accepted response decision, reported with the count, median, and range, and with unfinished cases shown separately |

For the wider service scorecard and review cadence, see [Measure operational outcomes](operations/supervise-and-measure#measure-operational-outcomes).
