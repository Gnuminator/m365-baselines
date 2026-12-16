---
source: https://learn.microsoft.com/security/agentic-security/operations/scenarios/validation-led
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Ul+S8rp6X2p/1rWyqvxmEuRuQoQ="
last_modified: Wed, 09 Dec 2026 04:42:48 GMT
learn_updated_at: 2026-12-08T18:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/operations/scenarios/validation-led
sha256: e4cd24cecec26c63df1c31847ab9703cdb7a64fe6bb42bf096be2721abce441b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Validation-led: From code scan findings to verified fixes - Microsoft Perception

Use this walkthrough to review how an application security (AppSec) team moved from scanner leads to runtime evidence and proposed fixes in Perception. It preserves an author-supplied demo against the OWASP Juice Shop sample target on **December 1, 2026**. It is also a demo script, not a record of production fixes.

Note

The linked Microsoft Learn articles document what the agents can do. Agent output can be wrong, so review the supporting evidence before acting on a conclusion. Run frequencies, owners, sample sizes, and review targets in this guide are recommendations, not product settings. Agree on these practices with the teams responsible for the work. To learn more, see the [Responsible AI documentation for Microsoft Perception](/en-us/security/agentic-security/agentic-security-application-card).

The session started with **877 leads**, selected **56 High-severity, Likely-confidence leads**, and reported **10 confirmed**. It then proposed **10 Auto Fix actions ready for approval**. The supplied evidence doesn't show pull requests (PRs) being created, merged, deployed, or verified. The other **46 selected leads weren't confirmed**. That doesn't make them safe, false positives, or fixed.

Important

**Evidence boundary:** the screenshots show **Address code scan findings** and a **Risk Reduction Agent**. Public documentation checked on December 2 describes code-finding validation through [Run web pen test](/en-us/security/agentic-security/web-app-pen-test-agent#validate-code-scanning-findings), not this exact playbook or its Auto Fix-to-PR path. The eight steps below describe the supplied session, not instructions to invoke undocumented capabilities. For a new assessment, use the documented workflow and confirm current eligibility, inputs, and permissions with your administrator.

This validation-led example adds to the alert-led and threat-led work in the [operations guide](../overview). It isn't a prerequisite for security operations center (SOC) adoption.

## Before you start

These are recommended customer operating checks unless linked as documented product requirements.

| Owner | Check | Verification |
| --- | --- | --- |
| AppSec lead, accountable for the outcome | Trigger a review when code findings need runtime evidence for a deployed application. Review intake weekly and reassess after a relevant deployment or fix. This proposed cadence balances risk and test capacity. The lead calibrates it with the application owner. It isn't native scheduling. | Record the objective, repository, deployed revision, target, and reason for this assessment. Skip duplicate work or findings that don't map to the target. |
| Platform administrator and operator | Confirm licensing, eligibility, agent activation, and [current setup and permissions](/en-us/security/agentic-security/web-app-pen-test-agent-setup#required-permissions). Setup, operator access, and runtime identity permissions are distinct. A playbook requires **Run** access to every participating agent. | Administrator confirms the required agent access and approved scope. Don't infer repository-write permissions from permission to run a session. |
| Application owner and test operator | Agree on authorized exact hosts, testing window, test accounts, data scope, monitoring, and stop procedure. Use a controlled nonproduction application for evaluation. Testing can affect availability, data, and user workflows. | Confirm target reachability and application monitoring before launch. Don't run without authorization or an enforceable boundary. |
| Repository owner | Confirm access to the code findings and a successful scan that corresponds to the deployed application. See [Codename MDASH findings](/en-us/security-exposure-management/mdash-initiative). | Compare repository, branch, scan revision, and deployment revision. Resolve stale or mismatched evidence before relying on validation. |
| AppSec lead and receiving developer owner | Name the operator, application-health contact, developer owner, change approver, independent verifier, and escalation contact. Agree on acknowledgement and action due times with timezone. | Open an [outcome handoff record](../templates#outcome-handoff-and-verification-record) with those names, due times, and protected evidence links. The AppSec lead retains ownership until the receiver acknowledges acceptance. |

For your own target, follow the [approved-target setup](/en-us/security/agentic-security/web-app-pen-test-agent-setup#step-2-define-the-approved-testing-boundary). Domain verification doesn't replace authorization. A verified parent domain doesn't authorize or enable every subdomain. Redirects don't expand scope, and free-text exclusions aren't enforced URL-level access controls.

## Walkthrough

UI labels, status behavior, counts, and output names below come from this demo unless a public source is linked. Screenshots are retained as supplied. Don't reuse their repository, domain, header, or finding identifiers as inputs.

### 1. Open the playbook

In the recorded session, the operator opened **Perception** &gt; **Playbooks** in the Microsoft Defender portal and selected **Address code scan findings**. Its detail pane listed **Code findings source**, **Target domain**, and two agent cards. It stated that automation rules weren't supported. The operator selected **New session**.

![Screenshot of the Address code scan findings playbook pane showing required inputs, two participating agents, and no automation-rule support.](../media/validation-led-scenario/01-playbook.png)

*Figure 1. The playbook and inputs shown in the demo.*

**Owner check:** the operator records the playbook and its agents. If this exact experience isn't available, don't assume another one does the same work. Use the documented [playbook launch procedure](/en-us/security/agentic-security/agentic-security-playbooks#start-a-session-from-a-playbook) for a supported test.

### 2. Choose the code findings and repositories

The **New session** pane showed **Codename MDASH** as connected. The operator opened **Source repositories** and chose the Juice Shop demo repository.

| Status in the supplied picker | Observed behavior |
| --- | --- |
| **Succeeded** | Findings were available from the successful scan. |
| **Failed · Using the previous successful scan** | A prior successful scan was offered, with branch and timestamp. |
| **No scan** | The repository wasn't selectable. |

![Screenshot of the source repository picker showing successful scans, a failed scan with a previous successful scan available, and a repository without a scan.](../media/validation-led-scenario/02-repositories.png)

*Figure 2. Repository and scan choices in the demo.*

**Owner check:** the repository owner checks the selected scan against the deployed code. The picker isn't evidence that an older scan still represents the application. Resolve a mismatch or unavailable scan before interpreting later results.

### 3. Focus the leads and pick the target

The selected repository card displayed branch, scan time, and findings availability. The operator used **Severity** = **High** and **Confidence** = **Likely**. That selected **56 of 877 leads**, then the operator chose the **OWASP Juice Shop** sample target and selected **Start session**.

![Screenshot of session inputs showing High severity and Likely confidence, 56 of 877 leads, and OWASP Juice Shop under sample targets.](../media/validation-led-scenario/03-filters-and-target.png)

*Figure 3. The filters and sample target used in this session.*

**Owner check:** the operator records the filters and target. The AppSec lead checks that they fit the test objective. These filters describe the demo selection, not a claim that lower-priority findings can be dismissed. Public guidance supports [Severity and Confidence filters for code-finding validation](/en-us/security/agentic-security/web-app-pen-test-agent#validate-code-scanning-findings).

### 4. Watch the orchestration begin

The activity view listed the two tasks. It showed the Web App Pen Test Agent preparing a profile and plan, followed by intended remediation planning. The session displayed **Waiting for input** when a response was needed.

The visible task text instructed the agent to treat scanner fields as untrusted data and retain finding identifiers. That text describes this run's instructions, not proof of a product-wide prompt-injection defense or a guaranteed fail-closed check.

![Screenshot of session activity listing validation and remediation tasks alongside the pen-test agent's planning activity.](../media/validation-led-scenario/04-session-activity.png)

*Figure 4. Task sequence and planning activity in the supplied session.*

**Owner check:** the operator records the session link and checks discovery, access failures, and target scope. The app-health contact monitors the app from launch. [Discovery can contact the app before plan approval](/en-us/security/agentic-security/web-app-pen-test-agent#start-a-run-web-pen-test-session). Approval isn't a “nothing touches the app” boundary.

### 5. Review and approve the pen test plan

In the demo, **Needs attention** led to **Review** and the **Pen Test Plan**. The operator reviewed the plan and responded **Yes**, then **Submit**. Other displayed choices were **No** and **Ask for something else**.

| Plan item | Observation from this session |
| --- | --- |
| Target and authentication | A fixed Juice Shop hostname, anonymous testing, and no additional hosts or path exclusions. |
| Test scope | 30 proposed attack classes, with the selected code findings as initial leads and wider discovery also proposed. |
| Proposed limits | The plan stated a maximum of 10 requests per second, limited probing, and stopping on blocking or rate-limiting. These aren't verified product-wide limits or guarantees. |
| Further approvals | The plan said risky-but-recoverable actions needed later approval and destructive actions were blocked. This is plan text, not independently verified enforcement. |
| Attribution | A custom request-attribution header appeared. Treat its value as sensitive, and don't copy it into other assessments. |

![Screenshot of the Pen Test Plan showing proposed risky-action handling, safety limits, the attribution header, selected leads, and approval choices.](../media/validation-led-scenario/05-plan-approval.png)

*Figure 5. The plan-review checkpoint shown in the demo.*

**Owner check:** the authorized test approver checks scope, accounts, proposed tests, and limits before active vulnerability testing. Reject or redirect a plan that exceeds the approved scope. Public guidance requires [plan review before active testing](/en-us/security/agentic-security/web-app-pen-test-agent#review-the-plan-before-active-testing). It doesn't make the displayed limits universal guarantees.

The operator uses the agreed stop procedure if health degrades, the testing window ends, or scope exceeds what was approved. The documented [session stop workflow](/en-us/security/agentic-security/agentic-security-supervise-work#stop-a-session) can't resume a stopped session. Stopping doesn't undo requests or app changes. The application owner handles recovery.

### 6. Review the pen test results

The demo's **Contents** panel listed **13 outputs**. The AppSec reviewer checks scope and completion first, then evidence and impact. Don't rely on the severity label alone.

**Web Executive Summary.** The summary presented top risks, supporting evidence, and recommended actions. In this run, it reported login authentication bypass and a registration-role issue among the top risks.

![Screenshot of the Web Executive Summary showing the top-risks table and the session's output list.](../media/validation-led-scenario/06-executive-summary.png)

*Figure 6. Leadership summary from the supplied run.*

**Web Vulnerability Report.** The supplied report was **50 pages**. It recorded **1 hour 44 minutes 13 seconds** and **67 findings: 6 Critical, 4 High, 36 Medium, and 21 Unscored**. Those counts and times describe this run. They don't predict the length, severity mix, or output size of another run.

![Screenshot of the technical report overview showing the assessment duration and severity totals of 6 Critical, 4 High, 36 Medium, and 21 Unscored.](../media/validation-led-scenario/07-technical-report.png)

*Figure 7. Technical-report overview and severity counts.*

**Web Remediation Plan.** The plan linked findings to proposed fixes and verification tests. One finding had a proposed 24-hour target. The application owner must set the actual due date from business impact and change policy. The report isn't the approval authority.

![Screenshot of the Web Remediation Plan showing a finding's priority, affected asset, proposed fix, and verification test.](../media/validation-led-scenario/08-remediation-plan.png)

*Figure 8. Finding-level remediation guidance.*

**Exploit Validation Report.** The report showed **56 selected leads** and **10 confirmed**. Its rows linked validation status to source findings and code locations. The 67 technical-report findings and the 56 selected scanner leads are different sets. Don't equate them or assume a one-to-one mapping.

![Screenshot of the Exploit Validation Report showing 56 selected leads, 10 confirmed, validation filters, and source-finding details.](../media/validation-led-scenario/09-exploit-validation.png)

*Figure 9. Validation outcomes for selected code scan leads.*

**Owner check:** the AppSec reviewer checks the target, deployed revision, authentication coverage, failed tasks, and evidence behind each actionable conclusion. Preserve uncertainty for the **46 not confirmed** and any unassessed areas. Don't run report-supplied reproduction or verification commands without separate authorization and technical review.

Tip

**Say this:** “The session reported 10 confirmed leads from the 56 selected. We'll review the evidence and retain the other results as unresolved unless a reviewer has grounds for a different disposition.”

### 7. Review the proposed fixes

The demo's **Risk Reduction Agent** produced two remediation artifacts. These show proposals, not executed changes.

**Remediation Plan (Unified Risk Reduction Plan).** Its summary proposed **10 approval-gated Auto Fix actions**, mapped to source findings and code locations. It described approval as requesting a PR, not merging or verifying one. Related findings marked report-only weren't separate proposed PRs in this plan.

![Screenshot of the Unified Risk Reduction Plan mapping 10 proposed Auto Fix actions to source-code locations and identifying the required approval.](../media/validation-led-scenario/10-risk-reduction-plan.png)

*Figure 10. The proposed remediation actions.*

**MDASH Changes Preview.** The preview recorded a funnel of **56 inputs, 10 confirmed, 46 excluded, and 10 remaining suggestions**. “Excluded” here refers to this fix-generation set, not a security disposition. Each proposed change carried a repository, branch, scan commit, code scope, rationale, and source-finding references.

![Screenshot of the MDASH Changes Preview showing the 56-to-10 selection funnel and proposed changes with repository, branch, commit, scope, and source references.](../media/validation-led-scenario/11-changes-preview.png)

*Figure 11. Proposed change scope and traceability.*

**Owner check:** the receiving developer owner checks that each suggestion addresses the finding and applies to the current branch and deployment. The AppSec lead links the protected evidence and requests explicit acknowledgement of scope, action due time, and verification plan.

The public [Web App Pen Test Agent guidance](/en-us/security/agentic-security/web-app-pen-test-agent#mitigate-weaknesses-with-configuration-changes) describes **Protect web app** and the **Web App Risk Reduction Agent**. Code recommendations need separate review and changes by your team. That guidance doesn't establish this demo's agent identity, Auto Fix eligibility, repository permissions, or PR execution contract. Don't infer those from similar names.

### 8. Approve supported changes and verify closure

**The supplied evidence ends with actions ready for approval.** It doesn't demonstrate their approval or any resulting PR. The following is a recommended customer handoff, not additional observed product behavior or undocumented Auto Fix instructions.

1. **Obtain acceptance.** The developer owner acknowledges the finding, repository, scope, due time, and verification plan in the handoff record. If rejected or overdue, the AppSec lead retains ownership and escalates to the application service lead.
2. **Authorize the specific change.** The change approver reviews the proposed diff, tests, deployment impact, and rollback plan. Until the exact Auto Fix path is documented and confirmed, route code recommendations through the team's existing engineering workflow.
3. **Implement through normal engineering controls.** Developers review and test the change, then merge and deploy only with the required approvals. Record the PR, commit, deployment, and actual execution result. A request to create a PR isn't evidence that one exists.
4. **Verify independently.** A qualified reviewer other than the implementer checks the deployed fix, authorized security retest, and service-health regression results. The repository owner obtains a new authorized code scan for the relevant revision. A missing scanner finding alone doesn't prove the runtime issue is fixed.
5. **Close on evidence.** The AppSec lead accepts the verifier's evidence and residual-risk disposition. Failed or incomplete checks keep the item open for correction or approved recovery. Only the designated risk authority can accept residual risk, with a reason and expiry, under your organization's decision rights.

For this workflow, the AppSec lead can review **verified closure rate** weekly. Divide fixes with independent verification by accepted actionable findings from the same intake period. Report the counts and open work. The lead approves and adjusts this proposed customer measure. It isn't a product metric or a conversion rate from scanner leads.

Tip

**Say this:** “The demo reached proposed fixes ready for approval. Closure still needs developer acceptance, authorized changes, and independent verification.”

## Session outputs at a glance

This inventory describes the supplied session, not a guaranteed output schema or count.

| Observed output | How the reviewer uses it |
| --- | --- |
| Web Executive Summary | Brief stakeholders after checking scope, evidence, and impact. |
| Web Vulnerability Report, Markdown and PDF | Inspect technical findings and assessment limitations. |
| Web Remediation Plan | Review suggested fixes, priorities, and verification methods. |
| Exploit Validation Report | Relate runtime validation outcomes to selected code findings. |
| Report Findings | Inspect structured findings alongside the narrative. |
| Report Initial Screenshot, Report Screenshot 1 and 2 | Review captured visual evidence under restricted access. |
| Finalization Status, file and Markdown | Check recorded completion. Don't equate completion with remediation. |
| Remediation Plan (Unified Risk Reduction Plan) | Review proposed actions and their finding mappings. |
| MDASH Changes Preview | Check proposed code scope before handing work to developers. |

The session also recorded inputs such as repository, target, authentication choice, exclusions, selected tests, attribution header, and the displayed autonomous-mode setting. These support review of this run. They don't establish universal approval or audit guarantees. Store reports in the approved evidence system with restricted access and customer retention rules.

## Handle gaps and incomplete runs

| Observation | Operator or owner action |
| --- | --- |
| Repository unavailable or scan failed | Repository owner checks scan status, freshness, and deployed revision. Don't assume the previous successful scan is adequate. |
| Target missing or unreachable | Administrator checks approved exact hosts, verification, agent access, and network reachability against the setup guidance. Don't substitute a different host without authorization. |
| **Waiting for input** | Operator reads the actual request. It can ask for approval, context, or guidance. Don't approve merely to clear the status. |
| Failed task, blocked testing, or missing evidence | Operator records the gap. AppSec lead requests correction or a separately authorized reassessment. Keep affected findings unresolved. |
| Fewer suggested changes than findings | AppSec reviewer checks eligibility, grouping, and report-only entries. A missing suggestion isn't a benign verdict. Route actionable findings to the developer owner manually. |
| No confirmed findings | AppSec reviewer records assessed scope and limitations. No findings doesn't establish that the application is secure. |
