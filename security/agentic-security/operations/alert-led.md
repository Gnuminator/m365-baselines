---
source: https://learn.microsoft.com/security/agentic-security/operations/alert-led
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "rMhbNcC5AuVTBu4FMUdi0afRxnQ="
last_modified: Wed, 09 Dec 2026 03:48:21 GMT
learn_updated_at: 2026-12-08T18:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/operations/alert-led
sha256: faaa660bd1854f53d7b00fd5a7e5a0d75301aa2bde1232f41b832e709ea454e2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Alert-led: Triage alerts and investigate attacks - Microsoft Perception

Alert-led work starts with a supported alert or incident in Microsoft Defender. This article gives the operating cards for the Triage and Attack Investigation agents, the agents to turn on first. Each card answers when and how often to run the agent, who uses it, what comes back, and what happens next.

Note

The linked Microsoft Learn articles document what the agents can do. Agent output can be wrong, so review the supporting evidence before acting on a conclusion. Run frequencies, owners, sample sizes, and review targets in this guide are recommendations, not product settings. Agree on these practices with the teams responsible for the work. To learn more, see the [Responsible AI documentation for Microsoft Perception](/en-us/security/agentic-security/agentic-security-application-card).

**Entry point:** an alert arrives or a case needs investigation. Supported alerts go to the Triage Agent automatically. For a deeper look, start **Investigate attack** from the incident or with an alert or incident ID. The SOC shift lead keeps ownership until the incident lead accepts the case.

## Triage Agent operating card

**When and how often**

- **Use it for:** a first pass on every supported alert type, so analysts spend their time on true positives.
- **Prerequisites:** the agent is set up with every supported alert type your licenses cover. Confirm the supported types in your tenant. Its agent identity can read the device groups and data behind those alerts. Follow the [Triage Agent setup guidance](/en-us/security/agentic-security/triage-agent) for built-in alert-tuning rules on the selected types. See [Set up access, approvals, and spend](plan-operating-model#set-up-access-approvals-and-spend).
- **Trigger and scope:** runs automatically on new alerts of the types selected at setup. A security administrator changes the selection with **Edit supported alerts**. Already-resolved alerts aren't triaged. For a manual check, run [**Triage alert**](/en-us/security/agentic-security/triage-agent) with a supported Defender alert ID.

**Who uses it**

- **Owner:** the SOC shift lead is accountable. The triage analyst (SOC reviewer) checks results each shift.

**What comes back**

- **Output:** a verdict and its explanation on the Triage Agent card in the incident, with the key evidence highlighted. **View agent activity** shows the steps and evidence the agent used.
- **Check it:** each shift, the shift lead reviews a risk-weighted sample of verdicts set by the SOC manager, including false-positive resolutions. The lead confirms the entities and evidence they cite. The assurance reviewer tracks the overturn rate by alert type weekly, and the SOC manager pulls back an alert type that crosses the agreed threshold. See [Keep people in control at scale](supervise-and-measure#keep-people-in-control-at-scale) and [Verify and dispute agent conclusions](supervise-and-measure#verify-and-dispute-agent-conclusions).

**What happens next**

- **Decision boundary:** the agent assigns the alert to itself and tags the incident **Agent**. It classifies false positives and resolves them. It classifies true positives and leaves the incident open. It doesn't contain or remediate. See [Know when an agent changes state](supervise-and-measure#know-when-an-agent-changes-state).
- **Follow-up and owner:** the incident lead takes confirmed threats in the existing incident. If your team works from an external ticket, write the verdict and session link there through your integration.
- **Exceptions and feedback:** reopen an unsafe closure, correct the classification, and record why. For email and collaboration alerts, use **Change classification** to give the agent feedback. If a session fails or returns incomplete results, check the agent identity's access.
- **Measure:** overturned verdicts ÷ reviewed verdicts by alert type, and analyst time per alert compared with your baseline, reviewed weekly.

[![Diagram of the Triage Agent operating card with separate lanes for Perception agents, people and decisions, and systems and integrations.](media/alert-led/card-triage.png)](media/alert-led/card-triage.png)
## Attack Investigation Agent operating card

**Attacker eviction** means removing an attacker's access and persistence from a compromised environment.

**When and how often**

- **Use it for:** a structured first investigation of a significant alert or incident. Use it also for a second look at a questioned verdict, or a follow-up investigation to verify attacker eviction.
- **Prerequisites:** the agent identity can read the endpoint, identity, email, and cloud data the incident touches. Some evidence, such as data loss prevention and app governance data, needs Microsoft Purview or Microsoft Entra roles that other teams grant. Arrange them before you rely on the agent. See [Set up access, approvals, and spend](plan-operating-model#set-up-access-approvals-and-spend).
- **Trigger and scope:** an investigator runs [**Investigate attack**](/en-us/security/agentic-security/attack-investigation-agent) with one Defender alert or incident ID, up to 30 days old. Review active investigations each shift. To run it on new incidents, a security administrator turns on the recommended rule. They can also add a rule in the playbook's **Automation** section, where one is offered. Review the rule's trigger and logic first: a recommended rule can be broad, and only one rule can be active per playbook. See [automation rules for a playbook](/en-us/security/agentic-security/agentic-security-playbooks#view-add-or-modify-automation-rules-for-a-playbook). For incidents the rule doesn't cover, start the playbook on demand.

**Who uses it**

- **Owner:** the incident lead is accountable. The incident responder operates.

**What comes back**

- **Output:** an investigation report with an executive summary, a verdict and its reasoning, a timeline, and affected entities. It also maps techniques with evidence, lists indicators with threat intelligence context, and recommends next steps.
- **Check it:** confirm the timeline and affected entities against the incident, and check which data sources the agent couldn't reach.

**What happens next**

- **Decision boundary:** the agent recommends a response. The incident commander authorizes it.
- **Follow-up and owner:** authorized responders take response tasks in the existing incident or case. The incident lead closes after response and recovery are verified.
- **Exceptions and feedback:** if the agent couldn't reach data, ask the platform team to resolve the access and continue manually. Record disagreements in the outcome record and ask follow-up questions in the session.
- **Measure:** time from start to an accepted scope, and findings the incident lead overturned.

[![Diagram of the Attack Investigation Agent operating card with separate lanes for Perception agents, people and decisions, and systems and integrations.](media/alert-led/card-attack-investigation.png)](media/alert-led/card-attack-investigation.png)
