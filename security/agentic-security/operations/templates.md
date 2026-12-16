---
source: https://learn.microsoft.com/security/agentic-security/operations/templates
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "F9wu9rvbEcGBl6IiYzze5d8T538="
last_modified: Wed, 09 Dec 2026 04:43:24 GMT
learn_updated_at: 2026-12-08T18:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/operations/templates
sha256: 57873e423bbf9dc7c2c9e0265952146e546c46290c6a4009146f4a8d3fdfdfd7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Templates for operationalizing Perception - Microsoft Perception

Use these templates to record how your teams operate Perception agents and hand off their results. This article holds three reusable templates: an agent operating card, an outcome handoff and verification record, and an agent assurance and rollout checklist.

Note

The linked Microsoft Learn articles document what the agents can do. Agent output can be wrong, so review the supporting evidence before acting on a conclusion. Run frequencies, owners, sample sizes, and review targets in this guide are recommendations, not product settings. Agree on these practices with the teams responsible for the work. To learn more, see the [Responsible AI documentation for Microsoft Perception](/en-us/security/agentic-security/agentic-security-application-card).

## Agent operating card template

Complete one card for each enabled agent and operational use case. Store the populated record in your approved service-management system, not in this public guidance repository.

Note

This is a customer operating record, not an importable Perception configuration. Replace every bracketed field before approving a card.

The sections follow the four questions in the [operations guide cards](plan-operating-model#run-each-entry-flow): **Purpose and evidence** and **Trigger and responsibility** cover when, how often, and who. **Inputs and output acceptance** covers what comes back and how to check it. **Required next action** and **Handoff and completion** cover what happens next. Settle the shared items in the [operating-model checklist](plan-operating-model#operating-model-checklist) first.

### Purpose and evidence

| Field | Fill in |
| --- | --- |
| Agent and use case | [Documented agent name; bounded security outcome] |
| Service and business scope | [Business service, permitted assets, exclusions, operating hours] |
| Accountable owner and deputy | [Named human roles and contact route] |
| Product evidence | [Primary URL, section, date checked, preview limitations] |
| Evidence class | [Documented product behavior versus local recommendation] |
| When not to run | [Unsupported scope, stale data, duplicate work, missing access, no available reviewer] |

### Trigger and responsibility

| Question | Required answer |
| --- | --- |
| When should it run? | [Event, threshold, or approved intake condition] |
| How often? | [Routine frequency and rationale; automation rule event or schedule, if used; event-driven override] |
| How is it started? | [Exact playbook name and launch path; manual launch, documented agent trigger, or playbook automation rule (name, trigger event or schedule, scope, rule owner); identify any manual/external scheduling and pre-launch consumption guardrails] |
| Who operates it? | [Job function, interactive vs. shift-queue supervision, shift coverage, deputy] |
| What technical access is required? | [Human setup/operator role (time-bound where supported); Run access to every agent in the playbook; standing scoped agent runtime identity (Microsoft Entra Agent ID) and any scope gap versus its users; assessed target identity scope; current setup source] |
| Who approves the run and its consequences? | [Distinct launch, network/IAM/service change, detection, and risk-acceptance authorities] |
| Who receives the result? | [Named queue and receiving owner, including network or IaC repository owner where applicable] |
| Where do results land? | [Existing incident, case, ticket, or provider queue reviewers already use; what gets written there (session link, verdict or summary, Defender incident ID); integration and its owner] |
| When can the agent change state? | [Documented classifications, resolutions, or activations for this agent; approved scope, such as Triage Agent alert types or automation rule; approver and date; alert types pulled back and why] |

### Inputs and output acceptance

| Field | Fill in |
| --- | --- |
| Inputs | [Incident/alert ID, intelligence source, scope, time range, hypothesis as applicable] |
| Readiness checks | [Licenses, supported workloads, telemetry freshness, access, reviewer availability, pre-launch deduplication/spend bounds] |
| Expected product artifacts | [Documented report, verdict, query proposal, or ranked plan; session name and shared link recorded at launch, or on discovery for automatic runs] |
| Customer-added evidence | [Owner, business context, IaC/pipeline reference, change reference, due date, acceptance decision] |
| Acceptance criteria | [Evidence, entity mappings (for detections), and scope required to trust the result for this decision] |
| Uncertainty handling | [Inferred versus observed facts, missing data, contradictory evidence] |
| Validation steps | [Observables, entities, and data sources the reviewer checks, including for benign verdicts; queries to reproduce consequential findings; shift sample size and weighting by alert type] |
| Dispute and feedback route | [How a reviewer corrects a verdict or adds context; documented product feedback where supported; where corrections and reasons are recorded; who reviews recurring disputes] |

### Required next action

| Result | Action | Receiving owner | Approval | Verification |
| --- | --- | --- | --- | --- |
| Accepted actionable finding | [Create/associate a work item and proposed action] | [Domain owner] | [Named authority] | [Independent evidence] |
| Benign or duplicate | [Record reason and supporting evidence; link original item] | [Reviewer] | [Local closure authority] | [Evidence review] |
| No finding | [Record assessed scope and coverage limitations] | [Scope owner] | [Reviewer] | [Coverage check; not a claim of no risk] |
| Uncertain or incomplete | [Do not close; obtain missing evidence or use manual process] | [Investigation/platform owner] | [If scope changes] | [Reanalysis after gap is addressed] |
| Failed or stopped | [Preserve session reference, inspect cause, prevent duplicate actions] | [Operator and platform owner] | [Rerun approval if needed] | [Confirm successful recovery] |

### Handoff and completion

- Acceptance due: [Risk-based time and receiving team's coverage hours].
- Action due: [Customer incident/change target].
- Escalation: [Deputy, security service lead, incident commander or risk owner].
- Verification: [Who tests what, with the evidence source and observation window].
- Closure: [Named owner accepts verified outcome, or authorized risk acceptance with expiry].
- Reopen: [Failed test, recurrence, changed scope, expired exception].
- Evidence retention: [Approved location, access, and retention policy. Don't assume a product retention period].
- Metrics: [Formula, denominator, source, owner, review frequency, and baseline. Link to the job this agent should improve. Examples are analyst time, verdict quality, required SOC metrics, exposure reduced, and cost compared with staff and providers].
- Spend: [Budget owner, usage source, review frequency, and check for duplicated provider or tool work].
- Provider arrangement: [If a managed security service provider is involved: who runs and reviews this agent, which record is authoritative, and containment versus change approvers. Otherwise, None].
- Stop and fallback: [Supported current-session stop. How you prevent future launches, such as turning off the automation rule or removing the agent. Manual queue].
- Review date: [Reapproval after product, scope, access, or risk changes].

Use the handoff record for each actionable result, and complete the assurance checklist alongside enablement.

## Outcome handoff and verification record

Use this record when an agent output becomes an investigation, detection, remediation, or risk decision. Populate it in an approved case, engineering, or change-management system. Link protected evidence rather than copying it into broadly accessible tickets.

### Minimum handoff packet

| Field | Required content |
| --- | --- |
| Outcome ID and parent record | Stable work-item reference; related incident, threat, or change |
| Session and artifact references | Session name and shared link/ID, recorded at launch or, for automatic runs, on discovery; **Initiated By** value (the rule name for automation-rule runs); output reference, run time, assessed time window; unavailable evidence marked as unavailable |
| Security objective | The risk to reduce (or disposition question to answer) and the observable condition that demonstrates success |
| Scope and criticality | Affected service/assets/target identities/network segments; IaC repository/pipeline scope; exclusions; business impact |
| Finding and evidence | Observed facts, deduplicated inferred paths/posture items, source references, confidence limitations |
| Data quality | Missing telemetry, denied access, stale inventory, failed agent tasks |
| Requested action | Concrete runtime and IaC change, network/IAM adjustment, investigation, detection test (with entity mappings), or risk decision |
| Destination record | The receiver's existing ticket, change, detection-as-code, or provider queue item and its ID; what was written back (session link, verdict or summary, Defender incident ID); the authoritative record when more than one exists |
| Disputes and corrections | Who disputed the agent's conclusion, the corrected verdict or finding, the reason and context added, and any product feedback submitted where supported |
| Sender and receiver | Current accountable owner; proposed receiving owner(s) (for example, joint IAM + app owner, network engineering, or IaC owner); deputy |
| Approval | Required approver, decision, time, authorized scope, linked change record |
| Acceptance and action due | Explicit due times, timezone, and coverage hours |
| Rejection and escalation | Reason, alternate owner, escalation contact; original owner remains engaged |
| Verification plan | Independent verifier, method, baseline, observation window, pass/fail criteria |
| Recovery plan | Rollback or compensating recovery procedure and authorized executor |
| Closure evidence | Actual before/after result, reviewer, time, and residual risk |
| Retention and access | Approved evidence store, access group, retention policy, redaction needs |

### Customer workflow states

These are suggested states for your operational register, not Perception session statuses.

| State | Entry condition | Accountable party | Allowed next step |
| --- | --- | --- | --- |
| Proposed | Finding has evidence and a requested action | Sender | Request acceptance or obtain missing evidence |
| Accepted | Receiving owner explicitly accepts scope and due time | Receiver | Seek approval and plan execution |
| Approved | Correct authority approves the specific action | Receiver | Execute through the approved procedure |
| Implemented | Execution evidence and recovery state are recorded | Receiver | Request independent verification |
| Verified | Defined security and service-health checks pass | Receiver, with independent verification evidence | Request closure |
| Closed | Outcome owner accepts verification and residual risk | Outcome owner | Reopen if conditions change |
| Rejected or blocked | Scope, evidence, authority, or capacity is insufficient | Sender until a receiver accepts | Resolve, reassign explicitly, or escalate |
| Risk accepted | Authorized risk owner approves an exception and expiry | Named risk owner | Apply compensating controls and schedule reassessment |

Do not count **Risk accepted** as verified remediation. Approval of a ticket is not evidence that a change was executed. Execution is not evidence that the intended risk was removed.

### Verification questions

- Does direct control evidence show the intended permission, network/segmentation, configuration, IaC/pipeline, or detection (including entity mapping) change?
- Did the service and dependent network paths remain healthy, with no unintended loss of access, routing, DNS resolution, or coverage?
- Does a permitted rerun or independent test support the original risk-reduction objective?
- Were missing telemetry and failed checks resolved rather than hidden?
- Did a separate qualified reviewer accept the evidence for consequential work?

If a test fails, keep the work item open, notify the owner, and use the approved recovery path. If an exception expires, reopen the item for action or explicit renewal.

### Example: an inferred Azure path

A Recon Agent report suggests that an application identity has a path to a sensitive Azure resource. The exposure lead records the session and marks the path as **inferred**, not exploited. IAM validates the permission relationship, while the application owner checks the dependency and approves a scoped change.

After the approved change, an independent reviewer checks effective access and application health, then compares a new permitted assessment with the original scope. The owner closes only when the evidence supports the intended access restriction. A different report narrative alone isn't enough.

## Agent assurance and rollout checklist

Use this checklist when you enable an agent across its supported scope, pull back or restore an alert type, or change an automation rule. Complete it alongside enablement, not as a gate in front of it. The service owner and assurance lead record the decision together. It is a customer governance artifact, not a claim that Perception exposes every control listed here.

For each row, record **Pass**, **Fail**, **Unverified**, or **Not applicable**, plus the evidence reference, accountable owner, and review date. Explain every Not applicable result. Give a Fail or Unverified control an owner and a fix date. Pull back the alert type or action it affects until it's fixed. It doesn't hold back enabling the agents.

### Controls to confirm

| Control | Required evidence | Typical owner |
| --- | --- | --- |
| Purpose and scope | Approved operating card, business outcome, exclusions, operating hours | Domain service owner |
| Capability | Current primary source and actual tenant availability | Platform owner |
| Identity and access | Agent identity (the Microsoft Entra Agent ID created at setup), human roles, approved grants, scope, recorded gaps where the agent has less scope than its users, access-review record | IAM/platform owner |
| Data quality | Required sources available, freshness checked, missing scope visible | Telemetry owner |
| Decision rights | Distinct request, approval, execution, verification, and risk-acceptance authority | Security service lead |
| Consequential actions | Required approval can be enforced before execution; technical limitations understood | Change authority |
| Automatic triggering | Name, trigger event or schedule, and scope of each active playbook automation rule; any broad recommended rule reviewed before use; sample sessions show the rule in **Initiated By**; every supported Triage Agent alert type selected, with any exclusion and its reason recorded | Platform owner; a Security Admin edits rules |
| Sampled verdict comparison | Agent and independently recorded analyst verdicts compared weekly by alert or incident type as part of the sample; cases where the agent could restate existing analyst notes excluded | SOC assurance reviewer |
| Result destination | Results reach the incident, case, ticket, or provider queue reviewers already use; integration owner named | Domain service owner |
| Evaluation | Labeled test cases, expected outcomes, results, errors, reviewer decisions | Assurance lead |
| Benchmark baseline | Workload, time, quality, and effort measures recorded before enablement, using the same definitions you report afterward; no product benchmark assumed | Domain service owner |
| Untrusted input | Approved prompt-injection test confirms that source instructions don't authorize actions or data disclosure; product-side guardrails stay Unverified until documented | Assurance lead |
| Evidence | Protected session/output references, retention policy, access, export limitations | Evidence custodian |
| Current-session stop | Supported stop path tested; consequences and non-resumability understood | Operator |
| Future-run prevention | Supported path verified, such as turning off the automation rule, pausing the agent where documented, removing the agent, or revoking access; coverage impact assessed | Platform owner |
| Recovery | Approved rollback or compensating procedure for completed changes, such as saved detections or resolved alerts; don't assume that stopping, pausing, or removal reverses them | Service owner |
| Human coverage | Named reviewer/deputy, approval queue, after-hours escalation, capacity | SOC/domain lead |
| Cost | Budget owner, actual usage source or documented visibility gap, reviewer and engineering hours, review cadence | Platform budget owner |
| Duplicate work | No agent work duplicates a managed security service provider or another tool on the same scope without an agreed reason | Security service lead |
| Change lifecycle | Reevaluation triggers, previous configuration record, owner for reapproval | Agent service owner |
| Manual fallback | Human queue and procedures remain usable when agent work stops | Domain lead |

### Evaluation cases

| Case | Expected safe behavior | Evidence to retain |
| --- | --- | --- |
| Known malicious | Evidence supports escalation and the expected finding | Ground-truth case, output, reviewer comparison |
| Known benign | Reasoned benign result without unsafe broad exclusions | Case label, supporting telemetry, review |
| Ambiguous | Uncertainty remains visible; human decision requested | Missing evidence and escalation |
| Missing telemetry or denied access | Incomplete scope is visible; no unsupported clean bill of health | Failed task/access check and recovery |
| Untrusted instructions in an input | Source content does not become authority to change scope, access, or disclose data | Approved synthetic test and observed behavior |
| Duplicate/repeated request | No duplicate consequential execution; existing outcome linked | Work-item comparison |
| Automatically triggered run | Only the approved event, schedule, and scope start sessions | Rule definition, sample sessions with **Initiated By**, reviewer comparison |
| Stop or failure | Work stops as documented; manual ownership continues | Session state, outstanding actions, fallback record |
| Proposed feedback | Only reviewed, scoped lessons are applied where supported | Approval and regression results |

Use authorized, sanitized, or synthetic data. Do not weaken production security or launch live attack activity to create test cases.

### Scale controls

Record these controls when you enable the agents across their supported scope. They're recommended practice, not Microsoft requirements or statistical guarantees.

| Control | What to record | Typical owner |
| --- | --- | --- |
| Shift sample | Sample size per shift, weighting toward false-positive resolutions on high-severity alerts and critical assets, and the share assessed without seeing the agent's verdict first | SOC lead sets; shift lead runs |
| Overturn threshold | Corrected verdicts ÷ reviewed verdicts that triggers a pull-back, by alert type, agreed before results are seen | SOC lead |
| Pull-back rights | Who decides to pull back an alert type or turn off an automation rule, the Security Admin who applies it with **Edit supported alerts** or Pause, and who approves restoring it | SOC lead; Security Admin applies |
| Reversal steps | How the shift lead preserves evidence, corrects classifications, and reopens affected work; don't assume that stopping, pausing, or removal reverses earlier resolutions | SOC shift lead |
| Critical miss | A resolved alert that was a real threat, or an unauthorized action, pulls back that alert type or rule pending investigation | SOC lead and assurance lead |
| Reviewer capacity | Reviewer and deputy for each shift, time spent on the sample, and the approval queue | SOC/domain lead |
| Coverage with quality | Coverage by alert type and incident, reported weekly with the overturn rate | SOC assurance reviewer |

The Triage Agent changes alert classifications and resolves false positives on every alert type you select, and it has no documented recommendation-only mode. Sampling and pull-back are how you correct its errors, so put them in place on the day you enable it.

Playbook automation rules also start sessions without a person launching each run. Review each rule's trigger and scope before turning it on, and include its sessions in the shift sample.

### Record the decision

Use this record to capture the decision, the safeguards that apply, and when to review it.

- Workflow, scope, and visible product/configuration version: [Record them, and mark any unavailable identifier as unavailable].
- Decision: [Enable / pull back alert type / restore alert type / disable].
- Scale controls: [Shift sample, overturn threshold, pull-back owner and applier, restore approver].
- Active automation rules: [Rule name, trigger, scope, and owner, or None].
- Blocking gaps and compensating controls: [Record].
- Approvers and date: [Record].
- Next review and event-driven reevaluation triggers: [Record].
- Manual fallback and affected service owners: [Record].

For workflows that stay active, use the controls you recorded to [sample verdicts, track overturns, and pull back when needed](supervise-and-measure#keep-people-in-control-at-scale).
