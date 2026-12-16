---
source: https://learn.microsoft.com/security/agentic-security/operations/scenarios/alert-led
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ZZgpXiXPG9yynUJFk3toPXbv8sk="
last_modified: Wed, 09 Dec 2026 04:43:15 GMT
learn_updated_at: 2026-12-08T18:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/operations/scenarios/alert-led
sha256: e979ca70e7f444409209e443acd7c2dd072f6c42921b0cd1c36a89b36cd9b41c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Alert-led: From alert to response - Microsoft Perception

This alert-led walkthrough follows an identity incident through a security operations center (SOC) shift with Microsoft Perception. The Triage Agent classifies two related alerts differently.

Note

The linked Microsoft Learn articles document what the agents can do. Agent output can be wrong, so review the supporting evidence before acting on a conclusion. Run frequencies, owners, sample sizes, and review targets in this guide are recommendations, not product settings. Agree on these practices with the teams responsible for the work. To learn more, see the [Responsible AI documentation for Microsoft Perception](/en-us/security/agentic-security/agentic-security-application-card).

Use the [Operations quickstart](../../perception-soc-quickstart#step-1-enable-your-alert-led-work) for enablement, licensing, eligibility, and access. Confirm the [current supported alerts and prerequisites](/en-us/security/agentic-security/triage-agent#before-you-begin), including unified role-based access control (RBAC), tuning rules, and agent-identity data scope. A human's portal access doesn't establish the agent identity's access or grant authority to accept risk.

## Who does what

These are responsibilities for this example, not technical portal roles. Agree organizational authority under your incident process. Use the [agent operating cards](../alert-led) for handoffs.

| Role | Responsibility in this example |
| --- | --- |
| SOC manager | Approves and calibrates the sample size, overturn threshold, and pull-back authority. |
| SOC shift lead | Owns the incident until the incident lead accepts it, applies the shift sample, and escalates overdue work. |
| Triage analyst (SOC reviewer) | Reads the alert evidence, flags the apparent conflict, and records corrections. |
| Incident investigator | Starts **Investigate attack**, reviews the report, and coordinates its next steps. |
| Incident lead | Accepts the handoff, assigns follow-up work, and decides closure after verification. |
| Incident commander | Decides containment and routes residual-risk decisions to the authorized risk owner. |
| Identity and platform owners | Accept validation tasks and confirm user activity, tooling ownership, and authorized identity use. |
| Independent verifier | Checks supporting evidence and saved closure without relying only on the agent's conclusion. |
| Assurance lead | Reports overturns by alert type and improvement evidence at the weekly review. |

For team practice, use this prompt:

- Tabletop exercises on decision rights: who can accept an agent's "False positive" verdict, and what evidence they need first.

## Walkthrough

### 1. An identity incident arrives, and the Triage Agent takes its alerts

In the supplied example, Microsoft Entra ID Protection raises two alerts for user edu175, about 20 minutes apart:

- **Unfamiliar sign-in properties** at 16:01.
- **Anomalous Token** at 16:21.

The demo shows them in a medium-severity incident named **Initial access incident involving one user**. The attack graph links the user to IP address 4.213.94.156.

The SOC shift lead opens the incident from the case queue and records its owner. The **Agent** tag shows triage activity. In the demo's **Tasks** pane, **Triage Alerts** is complete. **Contact user**, **Threat Overview Profile: Cloud identity**, and **Technique Profile: Using token theft** are also visible. Their presence doesn't establish that the Triage Agent created them.
[![Incident page with two identity alerts for edu175, the Agent tag, an IP address in the attack graph, and triage tasks.](../media/alert-led-scenario/figure-1.png)](../media/alert-led-scenario/figure-1.png)
*Figure 1. The supplied incident view after triage activity. A completed triage task isn't a verified incident outcome.*

The [Triage Agent documentation](/en-us/security/agentic-security/triage-agent#automatic-triggering-of-the-triage-agent) describes automatic triggering for selected supported alert types. It also documents tagging, classification, and false-positive resolution. Its supported-alert list currently includes both example alerts with preview markers. Confirm availability in your tenant rather than inferring support from the screenshot.

### 2. Read each verdict and its evidence

The triage analyst opens **Triage Agent classifications**. In the demo, **See more** expands the reasoning. The documented **View agent activity** control shows the steps behind a classification.

The two cards give different verdicts:

- **Unfamiliar sign-in properties.** Classified **False Positive**. The agent says the sign-in used a previously registered mobile device in the normal region. It cites established usage patterns, multifactor authentication (MFA), and no post-sign-in indicators of compromise.
- **Anomalous Token.** Classified **True Positive**. The agent describes attacker-controlled use of credentials and tokens from suspicious IP addresses. It cites scripted `python-requests` access outside the user's normal behavior.

These are the agent's assessments, not independently established findings. Read the underlying evidence before accepting either explanation.
[![Triage cards showing Unfamiliar sign-in properties as False Positive and Anomalous Token as True Positive, with supporting reasoning.](../media/alert-led-scenario/figure-2.png)](../media/alert-led-scenario/figure-2.png)
*Figure 2. Different alert-level verdicts in the demo. Correlate their evidence before drawing an incident-level conclusion.*

The demo cards show **Change classification** and thumbs-up or thumbs-down controls. Rating a card isn't a substitute for correcting the record. As [documented](/en-us/security/agentic-security/triage-agent#agent-trigger-and-flow), Triage resolves false positives and leaves true-positive incidents open for analysts. It doesn't perform the customer's containment or remediation work.

### 3. Recognize the apparent conflict and decide to go deeper

The alerts concern the same user and IP address within about 20 minutes. The triage analyst flags their different explanations to the SOC shift lead. Different alert verdicts can coexist. This combination calls for checking their relationship, not assuming one must be wrong.

The shift lead requests an investigation and retains ownership until the incident lead acknowledges acceptance in the [outcome record](../templates#outcome-handoff-and-verification-record). Record the input IDs, evidence links, decision needed, and due time under your incident severity targets.

Tuning your shift sample: If two related alerts get opposite verdicts, don't skip past them. They're a good clue about where to look more closely, so include them in your sample

Also sample resolved false positives, especially on high-severity alerts and critical assets. For some cases, record the reviewer's assessment before revealing the agent's verdict to reduce anchoring.

The SOC manager approves and calibrates sample sizes and overturn trip wires. Record them in the [scale controls](../templates#scale-controls). Sampling is a customer practice, not a product setting or a requirement to approve each verdict.

### 4. Start the Investigate attack playbook

The incident investigator starts **Investigate attack** manually. The [documented incident launch path](/en-us/security/agentic-security/agentic-security-integration-scenarios#example-run-an-agentic-playbook-from-an-incident) is **Run Agentic Playbook**, choose the playbook, then **Start session**. Alternatively, start a session in Perception with the verified alert or incident ID.
[![Investigate attack dialog with an incident input, the Attack Investigation Agent, and Start session.](../media/alert-led-scenario/figure-3.png)](../media/alert-led-scenario/figure-3.png)
*Figure 3. The supplied investigation input is incident 626271. Verify the input against the intended case before starting.*

Note

Figures 1 and 4 show outer case ID 647242. The investigation input and report use 626271. This example doesn't establish their relationship. Reconcile the IDs before using the example operationally.

Before selecting **Start session**, check two things:

- **Check eligibility and access.** The incident is no more than 30 days old. Confirm agent-identity access to the relevant workloads and scopes using the [investigation prerequisites and retrieval checks](/en-us/security/agentic-security/attack-investigation-agent#troubleshoot-incident-and-alert-retrieval).
- **Check existing work.** Check the incident and session list for a running investigation. Record the session link and avoid an unintended duplicate.

The output is an investigation report. Prior triage isn't required. This manual handoff is a customer procedure, not evidence of a native Triage-to-investigation chain or a guaranteed automatic trigger.

### 5. Read the investigation report, and go to Next steps

The investigator checks session status and opens the report. A failed or incomplete session stays open for investigation. The [documented report](/en-us/security/agentic-security/attack-investigation-agent#review-the-output) includes a verdict, supporting evidence, and recommended response actions. Human accuracy review is required before remediation decisions or stakeholder communication.

The demo displays **Verdict**, **Summary**, **Key findings**, and **Next steps**. Its verdict is:

| Field | Value in this report |
| --- | --- |
| Incident classification | False positive |
| Incident determination | Not malicious |
| Confidence | Medium |

The report states that it reviewed the following evidence:

- Original alerts and related incidents 626275, 626232, and 630338.
- Scoped sign-in and session telemetry, a 30-day prior baseline, and seven days of follow-up activity for the user.
- Activity for two related accounts, alert sweeps, cloud app events, Microsoft Graph API audit activity, and identity directory events.
- OAuth and app-consent indicators, mailbox rules, forwarding and delegation, role changes, and Privileged Identity Management (PIM) changes.
- Authentication-method changes and password and MFA reset evidence.

That list describes this report's claims, not guaranteed query coverage for every investigation. It doesn't independently prove that every relevant source was accessible.

The report favors sanctioned security or administrative tooling over attacker-controlled access. It cites security and admin app use from 4.213.94.156 across 51 users, plus prior same-IP activity for two related accounts. It reports no telemetry-supported post-authentication abuse for edu175. Neither that absence nor medium confidence proves there was no compromise.
[![Investigation report showing False Positive, Not malicious, Medium confidence, and its stated evidence coverage.](../media/alert-led-scenario/figure-4.png)](../media/alert-led-scenario/figure-4.png)
*Figure 4. The supplied report's conclusion and supporting narrative. Validate its claims against available evidence.*

Go to **Next steps**, at the end of the summary. It lists three actions: validate the sign-in pattern, confirm sanctioned tooling, and keep related incidents tied to the determination.
[![Next steps asking for administrative validation of the sign-in pattern, sanctioned-tooling confirmation, and links to three related incidents.](../media/alert-led-scenario/figure-5.png)](../media/alert-led-scenario/figure-5.png)
*Figure 5. Each next step needs an owner and evidence, not just acknowledgement that the report was read.*

### 6. Work the next steps before you accept the verdict

The incident lead records each next step as an owned task in the incident or customer work queue. Use the **Tasks** pane where available. Each receiving owner acknowledges the task, acceptance criteria, and due time in the outcome record. The sender retains ownership until that acceptance.

- **Validate the sign-in pattern administratively.** The identity owner reviews the user's sign-ins and token activity for the alert window. Complete **Contact user** through a trusted channel and compare the user's account with the recorded activity. User recognition alone doesn't establish that token use was authorized.
- **Confirm sanctioned tooling.** The platform or tooling owner verifies that 4.213.94.156 mapped to approved tooling at the time of the alerts. Check the tool's execution logs, purpose, and authorization to use this user's identity or tokens. A familiar IP address or Azure hosting alone isn't sufficient.
- **Tie the related incidents to the determination.** The incident investigator links incidents 626275, 626232, and 630338 in the outcome record and notifies their owners. Each owner acknowledges the relationship and checks whether the evidence supports the same determination. Don't force matching classifications or assume native linked closure or reopening.

Then complete the independent checks:

- Compare the report's timeline and affected entities with the incident. Identify unavailable sources and unresolved questions.
- Have a verifier reproduce the decisive finding from source telemetry with an approved read-only hunting query. For this example, check sign-ins and token use from the IP across users over the stated baseline.
- Record the query, time range, results, access gaps, and verifier. The supplied report doesn't establish the exact queries executed.
- Ask follow-up questions in the session and add confirmed context, such as a maintenance window or tooling change. Validate any revised answer too.

If a task is rejected, overdue, or unanswered at handover, escalate to the incident lead and receiving team's lead. Keep the case open with a named owner and next review time. Follow your severity-based escalation targets rather than waiting for the weekly review.

If the user doesn't recognize the activity or the tooling owner can't confirm it, preserve the uncertainty. Don't automatically accept either the true-positive alert or the false-positive report. The incident commander decides risk and containment under approved response procedures. Authorized responders execute any approved actions. Residual risk goes to the authorized risk owner, not to the agent.

### 7. Reconcile the verdicts and close the incident

The supplied narrative takes the false-positive branch: the identity team and user confirm the sign-in pattern, and the platform team confirms sanctioned tooling. The related incidents are linked. The screenshots don't prove those confirmations or a saved closure. In operational use, require their evidence before taking this branch.

After independent verification, the incident lead accepts or rejects the conclusion. For this branch, the triage analyst corrects **Anomalous Token** to false positive and records why. The demo offers **Change classification** on its card. If that path isn't available, use your authorized alert-management procedure.

Cite the investigation, independent check, and tooling-owner confirmation in the outcome record. The demo's thumbs-down control can rate the original response, but doesn't replace the saved correction. [Teaching through feedback](/en-us/security/agentic-security/triage-agent#teach-the-agent-your-organizations-context-through-feedback) is documented only for email and collaboration alerts. Don't assume an identity correction teaches the agent. Count it toward that alert type's overturn rate.

The demo's **Manage case** pane shows these closure fields:

- **Select status** is **Closed**.
- **Classification** is **False Positive - Not Malicious**.
- **Closing notes** is empty in the image. In operational use, record the reason, report link, completed next steps, receiving owners' confirmations, validation evidence, and alert correction.

[![Manage case with Closed status, False Positive - Not Malicious classification, empty closing notes, and Generate analyst notes enabled.](../media/alert-led-scenario/figure-6.png)](../media/alert-led-scenario/figure-6.png)
*Figure 6. A closure form, not proof of saved closure. Complete and verify the outcome record before closing.*

**Generate analyst notes** is enabled in the supplied image. If your environment offers a draft, review and edit it against the evidence. The image alone doesn't establish generation or save behavior. Confirm **Assigned to** and **Owning Team** against the accepted owner, not the demo values. Add an appropriate tooling tag if useful.

The incident lead closes only after required next steps and independent checks pass. Record any declined recommendation with its reason and authorized decision. An unresolved security check isn't a completed validation. The verifier then confirms the saved status, classification, notes, alert correction, and related-record links.

The image also shows **ServiceNow sync profile**, with none available for this case type. It doesn't demonstrate synchronization. For an external ticket, use only your verified customer integration or manually attach the downloaded report and session link.

The demo offers **Download** and **Export PDF**. The agent documentation confirms report download. Have the receiving ticket owner acknowledge receipt and verify the recorded outcome.

### 8. Turn the lesson into an improvement

At the proposed weekly review, the assurance lead brings the overturn and evidence to detection engineering and identity owners. They decide whether to document the tooling, provide approved context, or restrict its behavior. Assign an owner, due time, change approval, and independent verification to any accepted improvement.

Don't assume the alert will recur or suppress it solely because the IP is familiar. Review tuning rules carefully. [Triage doesn't process resolved alerts](/en-us/security/agentic-security/triage-agent#prerequisites), so a broad auto-resolution rule can remove relevant alerts from triage.

If overturns cross the agreed trip wire, or a critical miss warrants action, the SOC manager authorizes targeted pull-back. A platform owner with **Security Administrator** access changes the affected alert type through [**Edit agent** &gt; **Edit supported alerts**](/en-us/security/agentic-security/triage-agent#edit-agent-settings). Other types remain enabled, and analysts handle the removed type.

Pull-back doesn't reverse earlier resolutions. The shift lead finds affected records using the **Agent** tag and run history. An authorized analyst reopens unsafe closures, corrects classifications, and verifies the saved state under the customer's reversal procedure. This isn't a product undo. Restore the type after correction, a fresh sample, assurance evidence, and SOC manager approval.

## Cover out-of-hours work and small teams

Configured automatic triage can continue out of hours, and an investigation can finish overnight. The shift lead arranges reachable platform administration and an on-call incident commander. Don't wait for the next shift to escalate urgent evidence or an unsafe closure.

At handover, the receiving shift lead acknowledges open investigations, unaccepted tasks, outstanding next steps, and questionable verdicts. The sending owner remains accountable until acceptance. A false-positive investigation conclusion doesn't bypass those checks.

In a small team, one person might act as triage analyst and incident lead. Keep identity or tooling confirmation independent, and use a verifier who didn't make any resulting changes.

## Measure the flow

The assurance lead reports these weekly, with the cohort, observation window, and sampling method. The SOC manager calibrates the proposed review cadence and targets. Compare like-for-like identity cases, and report coverage with overturns: usage isn't quality.

| Measure | Calculation or evidence |
| --- | --- |
| Alert and incident coverage | Alerts touched by Triage ÷ eligible supported alerts, and incidents touched by Attack Investigation ÷ eligible incidents. Report exclusions and failures separately. |
| Overturn rate by alert type | Corrected Triage verdicts ÷ reviewed verdicts, separately for each alert type. Report corrections found outside the sample separately. |
| Different verdicts on related alerts | Count cases flagged for correlation and record how evidence resolved each one. Difference alone isn't an error. |
| Time to decision | Time from incident intake to the incident lead's recorded disposition. Also track investigation start to accepted or rejected scope. |
| Investigation conclusions overturned | Rejected or corrected conclusions ÷ reviewed investigation conclusions, with reasons and missing evidence. |
| Analyst time | Active analyst minutes ÷ reviewed alerts, compared with the manual baseline. Track time per incident separately. |
| Next steps accounted for before closure | Closed incidents with evidence for every next step, or a documented authorized decision not to take it, ÷ closed investigated incidents. |

For ongoing controls, see [Keep people in control at scale](../supervise-and-measure#keep-people-in-control-at-scale). For measurement definitions, see [Check your first week](../../perception-soc-quickstart#check-your-first-week).
