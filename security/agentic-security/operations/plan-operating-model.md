---
source: https://learn.microsoft.com/security/agentic-security/operations/plan-operating-model
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "pfemgGYPDaQIAYf1YO9wN7mFHqc="
last_modified: Wed, 09 Dec 2026 04:42:28 GMT
learn_updated_at: 2026-12-08T18:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model
sha256: cb607d43efba2cbba546054fc3a12e7d84f65b77a35b7b0d2c448ff842ab040b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Plan and operationalize Perception - Microsoft Perception

Use this article to plan how your security teams work with Perception as you turn the agents on. It lists the decisions to agree on, such as where results land, who owns follow-up, and who can approve changes and spend. For how agentic security work progresses and who works with which agent, see [Understand the agentic security operating model](agentic-operating-model).

## How to use the operations guide

Use the [operations guide](overview) to operate Perception in daily security work. Choose a supported playbook for the objective, review the agent findings, route the work, and verify the result. It's for security operations center (SOC) teams, incident responders, threat intelligence analysts, threat hunters, detection engineers, and exposure teams. It also covers handoffs to identity and access management (IAM), network, application, and cloud owners.

Turn on the Triage and Attack Investigation agents for every supported alert type and incident, and use them every shift. Then add the Threat Intelligence and Detection Authoring agents. Next, add the Recon and Posture Prioritization agents for exposure work. Then run the full **Protect against a threat** playbook, which brings threat, exposure, and detection work together.

Keep people in control with a shift sample and a weekly overturn review. Name an owner who can pull back an alert type where quality drops. People choose the objective and playbook, set the scope and approvals, and verify the outcome. The playbook coordinates the agent work.

For teams using Microsoft Defender, you set up Perception agents, start playbooks, and review agent results in the Microsoft Defender portal. The sections on external case systems, REST API, and MCP describe how to connect that work to the tools your teams already use.

Perception is generally available. Individual agent pages on Microsoft Learn can still carry a preview label. Confirm each agent's status, your licensing, and your supported alert types before you plan coverage.

Select a diagram to view it full size.
[![Diagram showing personas A through G above five entry flows, from alert-led to validation-led, with a trigger and completion point for each flow.](media/plan-operating-model/entry-flows-through-the-loop.png)](media/plan-operating-model/entry-flows-through-the-loop.png)
Choose one of five entry flows based on what starts the work. The trigger is an alert, a threat report, an exposure, a hunting question, or a fix that needs checking. Each uses relevant activities in the [operating model](agentic-operating-model#how-agentic-security-work-progresses) and has its own completion criteria.

- **Starting out?** Begin with the [Operations quickstart](../perception-soc-quickstart). Enable your supported scope, name the owner who can pull back an alert type, and set the shift sample. Then see [Keep people in control at scale](supervise-and-measure#keep-people-in-control-at-scale).
- **New to the operating model?** Work through the operating-model checklist so results land with an owner, follow-up has a receiver, and you can measure value from the first week.
- **Running a flow?** Go to Run each entry flow. Each flow identifies the relevant playbooks and agent operating cards and includes a worked example. Every card answers the same four questions: when and how often, who uses it, what comes back, and what happens next.
- **Working with a service provider?** See Work with a managed security service provider.
- **Connecting tools?** See [Improve existing automation with Perception](automate-integrate#improve-existing-automation-with-perception) and [Connect SOC tools with REST API and MCP](automate-integrate#connect-soc-tools-with-rest-api-and-mcp).

## Operating-model checklist

Use this checklist to confirm the product basics and decide how your teams will handle agent work. The agent operating cards in the [alert-led](alert-led), [threat-led](threat-led), and [exposure-led](exposure-led) articles build on these decisions.

Know these product basics first:

- Perception runs Microsoft-provided **playbooks**. You can't create your own playbooks yet. Every agent a playbook uses must be set up before the playbook runs. See [key concepts](/en-us/security/agentic-security/agentic-security-concepts).
- Every playbook can be started by hand. A security admin can also attach one [automation rule](/en-us/security/agentic-security/agentic-security-playbooks#view-add-or-modify-automation-rules-for-a-playbook) to a playbook that supports it. The rule is triggered by a related event, or on a schedule for playbooks that take no input. The Triage Agent also runs automatically on the alert types selected at setup.
- To start and follow runs from your own tools, see [Connect SOC tools with REST API and Model Context Protocol (MCP)](automate-integrate#connect-soc-tools-with-rest-api-and-mcp).

Then agree how your teams will run the work:

- **Where results land.** Name the incident, case, or ticket where each agent's results are reviewed, and how a link or summary gets there. Analysts shouldn't need to check a separate place. See Fit Perception into your security operations.
- **What starts each run, and on what scope.** Decide which alert types, articles, or subscriptions go to which playbook, and whether a person or an automation rule starts it.
- **When an agent can change state.** Know which agents classify, resolve, or activate anything, and who approved that scope. See [Know when an agent changes state](supervise-and-measure#know-when-an-agent-changes-state).
- **How reviewers check and dispute results.** Agree what evidence a reviewer checks before acting, including on benign verdicts, and how to correct a verdict or add context. See [Verify and dispute agent conclusions](supervise-and-measure#verify-and-dispute-agent-conclusions).
- **Who owns the follow-up.** Name the receiving owner and destination for each kind of result: incident response, detection engineering, exposure remediation, or a risk decision. Use the [outcome record](templates#outcome-handoff-and-verification-record) to track it to closure.
- **Access, approvals, and spend.** Separate setup, run, view, and approval rights. Check the agent identity's access, and name a budget owner. See Set up access, approvals, and spend.
- **Who else does this work.** A managed security service provider (MSSP) or another tool might already handle the same alerts. Decide who does what, so you don't pay for the same work twice. See Work with a managed security service provider.
- **How you'll measure value.** Pick measures that match the job you want to improve and record a baseline first. See [Measure operational outcomes](supervise-and-measure#measure-operational-outcomes).
- **How exceptions come back.** Name who handles failed or incomplete runs, disputed verdicts, and overdue handoffs, and where feedback is recorded.

## Fit Perception into your security operations

Perception is part of the Microsoft Defender portal. Analysts can start and follow agent work from these pages:

- **Start from the item you're looking at.** Incidents, alerts, cases, and threat intelligence articles have a **Run Agentic Playbook** action. It lists only the playbooks that accept that item as input. See [run playbooks from incidents and threat intelligence](/en-us/security/agentic-security/agentic-security-integration-scenarios).
- **See agent work on the incident.** A session started from an incident, alert, or article appears on that item's page as well as in **Perception &gt; Sessions**. Anyone who opens the incident can see the agent work and open the session.
- **Find alerts handled by the Triage Agent.** When the agent picks up an alert, it assigns the alert to itself and adds an **Agent** tag to the incident. Its verdict and reasoning appear on the Triage Agent card in the incident's side panel, and you can filter the incident queue by the tag. See [Triage Agent](/en-us/security/agentic-security/triage-agent).

Before you start a run, check the incident or article page for agent work already in progress.

Your team might work from another case or ticket system, such as ServiceNow, a security orchestration, automation, and response (SOAR) platform, or a provider's queue. Plan how agent results reach that record:

- **Keep one owner.** The case owner stays the same when an agent contributes. A verdict in a session doesn't reassign or close the external case.
- **Send every supported alert type to agent work.** Turn on the Triage Agent for every supported alert type your licenses cover. Use the weekly overturn review to pull back an alert type where quality drops.
- **Match run time to the decision.** If a decision is needed before containment, don't wait for a run to finish. Follow your incident process. Longer runs suit retrospective review, exposure work, and threat research.

## Route work by entry flow

Pick the flow before you start a session.

| Entry flow | Start with | Owner | Done when |
| --- | --- | --- | --- |
| **Alert-led:** an alert arrives or a case needs investigation | [Triage Agent](alert-led#triage-agent-operating-card) for supported alerts; [Attack Investigation Agent](alert-led#attack-investigation-agent-operating-card) for an alert or incident ID | SOC shift lead, until the incident lead accepts the case | The verdict and scope are reviewed, and the response and recovery are verified, or the case is closed as not an incident with evidence |
| **Threat-led:** a threat intelligence article may affect a critical service | [Threat Intelligence Agent](threat-led#threat-intelligence-agent-operating-card), or the [Protect against a threat](threat-led#protect-against-a-threat) playbook | Threat intelligence analyst; the incident lead owns any incident that results | The team has decided whether the threat applies, and each detection or fix is done, declined with a reason, or covered by an approved risk acceptance |
| **Exposure-led:** a material change, new high-priority finding, onboarding event, or agreed risk-based review calls for an exposure check | [Recon Agent](exposure-led#recon-agent-operating-card) and [Posture Prioritization Agent](exposure-led#posture-prioritization-agent-operating-card) | Exposure lead | Each accepted fix is verified, or a risk owner accepts the risk with an expiry date |
| **Hunt-led:** a hypothesis needs testing | [Threat Intelligence Agent](threat-led#threat-intelligence-agent-operating-card) for starter queries, or your normal hunting process | Hunting lead | The hunting lead has accepted the conclusion and its limits, and follow-up owners have accepted their work |
| **Validation-led:** a fix, action to remove the attacker, or detection change needs checking | The [verification questions](templates#verification-questions), then a rerun of the playbook that found the risk | The outcome owner | Checks show that the work met its original goal; a failed or incomplete check keeps the item open |

Track three milestones:

- Analysis is complete when the agent run has finished and someone has reviewed it.
- A handoff is accepted when a receiving owner has taken the work, with a due date.
- An outcome is closed when the fix is verified, or a named risk owner has accepted the risk with an expiry date. Count accepted risk separately from verified fixes.

## Run each entry flow

Start in the SOC and add flows in this order:

1. Alert-led work with the Triage and Attack Investigation agents.
2. Threat-led work with the Threat Intelligence and Detection Authoring agents.
3. Exposure-led work with the Recon and Posture Prioritization agents, which extends Perception beyond the SOC to exposure teams and service owners.
4. The full [Protect against a threat](threat-led#protect-against-a-threat) playbook, once the teams that own each part of it are ready to act on its findings.

Hunt-led and validation-led work can start whenever hunters and outcome owners are ready.

## Set up access, approvals, and spend

Treat access, approvals, and budget as prerequisites, not tasks for the first failed run. Requests to other teams can take longer than setup itself. Examples are cloud platform owners for Recon Agent roles, and Microsoft Purview and Microsoft Entra administrators for investigation data.

Separate these rights, and grant each to the smallest group that needs it:

- Setting up and configuring agents needs Security Administrator. Configuring the Triage Agent needs Microsoft Entra Security Administrator.
- Running playbooks and steering sessions needs Security Reader or Security Administrator, plus run access to every agent in the playbook. An admin chooses, for each agent, which roles can run or steer sessions and which can only view them.
- Anyone with run access can approve, reject, or stop in response to an approval request. No separate approver role is documented, so limit run access to people who may make those decisions. Record significant approvals in the case or change record.
- Only a Security Administrator can create or edit automation rules. All users can view them.
- Viewing sessions needs Security Reader. Viewing automatic Triage Agent sessions also needs the agent's unified RBAC permissions.

Security Administrator, Privileged Role Administrator, and Role Based Access Control Administrator are broad roles that people need only for setup and rule changes. As a recommended practice, make them eligible rather than permanent assignments. Use [Microsoft Entra Privileged Identity Management (PIM)](/en-us/entra/id-governance/privileged-identity-management/pim-configure) for Microsoft Entra roles and Azure roles, so people activate them just in time. Daily users run and review sessions with Security Reader and run access.

Each agent works through its own agent identity. If the identity has less access than the people who use the agent, sessions fail or return incomplete results. Check the identity's access before you enable each agent, and again when you add alert types or scopes.

For spend:

- Perception uses **consumption-based pricing**. The [pricing overview and FAQ](https://www.microsoft.com/en-us/security/business/microsoft-perception-agentic-system) list two purchase options: pay as you go or the AI Flex Plan. Usage under either counts toward an active Microsoft Azure Consumption Commitment (MACC).
- Depending on their role, users can see **Cost and Usage** and **Agent Activity** dashboards on the [**Insights**](/en-us/security/agentic-security/agentic-security-dashboard#insights) page. Per-run consumption and cost at full scale aren't documented yet, so confirm with your Microsoft account team before you set a budget.
- Name a budget owner and review spend monthly with the runs, playbooks, and automation rules that drove it.

## Work with a managed security service provider

Organizations using managed security service providers can adopt Perception in different ways. Customers may use Perception for security activities they keep in house. They can also use its findings to support or validate outsourced operations, or authorize providers to include Perception in their managed services.

The operating arrangement determines who starts agent work, reviews findings, approves actions, and verifies outcomes. Perception operates within a single customer tenant. Providers work in each customer's tenant through the access that customer grants.

- **Decide who does what.** For each playbook, name whether the customer or the provider runs it and reviews it. For example, the provider triages alerts in its queue while the customer runs exposure and threat playbooks. Don't run agent work on alerts the provider already handles under contract unless both parties agree it adds value.
- **Give provider staff only the access they need.** Provider analysts who work in your tenant get the run, view, or approval rights in Set up access, approvals, and spend. Grant them through your access process, with a review date.
- **Send results to the provider's queue.** Use an integration to put the session link, the verdict or findings, and the Defender incident ID in the provider's ticket. Agree which record is authoritative, and keep cross-references in both.
- **Keep approvals separate.** The provider can contain only within its contracted authority. Infrastructure and configuration changes stay with the customer's service owners and change authority.
- **Use one dispute route.** Either party can dispute a verdict. Record the correction and reason where both can see it, and review recurring disputes together.
- **Measure the arrangement.** Track handoff acceptance time, overdue work, disputed verdicts, and duplicated work and cost at the customer–provider boundary.

## Choose your next step

Start with the guide that matches your role. Each stands on its own. Start with the Triage and Attack Investigation agents across your supported scope. Then add the other agents.

### Next steps for security leaders

Decide who owns the work, who can approve it, and how much time and budget to set aside:

- [Name the owners](../perception-soc-quickstart#before-you-begin) for coverage, verdict quality, spend, and pull-back before setup, and agree the [first-week checks](../perception-soc-quickstart#check-your-first-week).
- Separate setup, run, and approval rights, and name a budget owner, and agree who approves each [agent behavior that changes state](supervise-and-measure#know-when-an-agent-changes-state).
- [Set scale controls: sampling, overturn thresholds, and pull-back](supervise-and-measure#keep-people-in-control-at-scale), and set the [operating rhythm](supervise-and-measure#establish-the-operating-rhythm) that keeps it supervised.
- [Review results, workload, and cost](supervise-and-measure#measure-operational-outcomes). If a managed security service provider is involved, agree who does what.

**You should have:** named owners, approval authority for each consequential action, time and budget for review, and agreed conditions for holding or pulling back.

### Next steps for practitioners

Turn the agents on across your supported scope, confirm you can run each flow, and agree who takes the results:

- Check that you have the access needed for your role, and that the agent identity can reach the data your work needs.
- Work through the operating-model checklist: where results land, what starts each run, who owns the follow-up, and how you'll measure value. If a managed security service provider is involved, agree who does what.
- Work through each flow you run, complete its [operating card](templates#agent-operating-card-template), and monitor sessions and handle problems.
- Enable your supported scope, then [set the operating rhythm](supervise-and-measure#establish-the-operating-rhythm) that keeps it supervised, and [know when an agent changes state](supervise-and-measure#know-when-an-agent-changes-state) before you add automation rules.
- [Improve existing rules and automation](automate-integrate#improve-existing-automation-with-perception), agree the handoff with the receiving team, and [check that the work achieved its goal](templates#verification-questions).

**You should have:** a flow someone monitors, and follow-up work accepted by its owners. You also need evidence that the work is done, or a recorded decision about the remaining risk.

Note

The linked Microsoft Learn articles document what the agents can do. Agent output can be wrong, so review the supporting evidence before acting on a conclusion. Run frequencies, owners, sample sizes, and review targets in this guide are recommendations, not product settings. Agree on these practices with the teams responsible for the work. To learn more, see the [Responsible AI documentation for Microsoft Perception](/en-us/security/agentic-security/agentic-security-application-card).
