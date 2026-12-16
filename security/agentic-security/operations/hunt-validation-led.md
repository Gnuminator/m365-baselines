---
source: https://learn.microsoft.com/security/agentic-security/operations/hunt-validation-led
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "P8mfJTc6MefijzvmIaNB9TndLS0="
last_modified: Wed, 09 Dec 2026 04:42:48 GMT
learn_updated_at: 2026-12-08T18:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/operations/hunt-validation-led
sha256: ac28df42c1c50191059f14b561659a74925be33daf3d985119fb4866f95c0537
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Hunt-led and validation-led: Hunt for threats and validate defenses - Microsoft Perception

Hunt-led work tests a hypothesis that comes from threat intelligence, an incident lesson, or missing telemetry. Validation-led work confirms that a fix, attacker eviction, or detection change worked before the outcome owner closes it. It also gathers runtime evidence for code scan findings. This article gives the entry point and a worked example for each flow, and the code scan findings operating card.

Note

The linked Microsoft Learn articles document what the agents can do. Agent output can be wrong, so review the supporting evidence before acting on a conclusion. Run frequencies, owners, sample sizes, and review targets in this guide are recommendations, not product settings. Agree on these practices with the teams responsible for the work. To learn more, see the [Responsible AI documentation for Microsoft Perception](/en-us/security/agentic-security/agentic-security-application-card).

## Hunt-led

**Entry point:** a hypothesis based on threat intelligence, an incident lesson, or missing telemetry. Use the [Threat Intelligence Agent card](threat-led#threat-intelligence-agent-operating-card) when a relevant article is available. Otherwise, use your usual hunting process.

Use the [Detection Authoring Agent card](threat-led#detection-authoring-agent-operating-card) for detection gaps tied to an article. Send other gaps through your normal rule-engineering process. The hunting lead owns the work.

### Example of testing a hunting hypothesis

**Scenario:** an article suggests attackers are misusing application identities. The hypothesis is that this behavior shows up in **Application A**'s telemetry. Write down the hypothesis, entities, time window, data sources, and what evidence would prove or disprove it. Check the telemetry is current before you run queries.

**Done when:** the hunting lead accepts the conclusion and supporting evidence, and every follow-up team has accepted its work. If the hunt is inconclusive, keep it open or obtain a decision from the authorized risk owner.

1. Run **Extract threat intelligence** on the article for findings and starter queries, and review its task plan.
2. The hunter reviews each query's logic, fields, time range, and cost, and tests it first. For a query with no matches, check for missing data or query errors.
3. The hunting lead records the result as **supported**, **not observed in the scope checked**, or **inconclusive**, with the limits of the evidence. Confirmed malicious activity goes to the incident lead.
4. Detection engineering takes confirmed detection gaps. Telemetry owners take the work needed to restore missing data sources.
5. The hunting lead closes the hunt with links to the accepted follow-up work and its owners. Detection work closes separately, after deployment and testing.

**Measure:** time from hypothesis to conclusion, and open data gaps.

## Validation-led

**Entry point:** scanner findings need runtime validation. Other triggers are a completed fix, attacker eviction, or detection change, or an expiring risk acceptance. This flow isn't a prerequisite for security operations center (SOC) adoption. Use the code scan findings card for scanner findings.

For completed changes or expiring risk acceptance, independently check the control and service health first. Select a relevant follow-up. Run [**Identify attack paths** or **Assess identity risks**](exposure-led#recon-agent-operating-card) on the original subscription or subscription-and-managed-identity scope. Run [**Investigate attack**](alert-led#attack-investigation-agent-operating-card) after attacker eviction, with an eligible, accessible alert or incident.

These are recommended rerun options, not a sequence or a dedicated validation playbook. For detection changes, check [rule behavior and alert volume](threat-led#detection-authoring-agent-operating-card), not a **Protect against a threat** rerun. Rerun evidence alone isn't closure. The outcome owner compares it with independent checks and applies the [verification questions](templates#verification-questions).

### Validate code scan findings operating card

**When and how often**

- **Trigger.** Scanner findings need runtime evidence. Reassess after relevant fixes or deployments. The application security (AppSec) lead approves a proposed weekly intake review. The lead tunes it with the application owner to balance risk and test capacity. This is a customer cadence, not native scheduling.
- **Scope and inputs.** Use documented [**Run web pen test** code-finding validation](/en-us/security/agentic-security/web-app-pen-test-agent#validate-code-scanning-findings). Match the selected findings, repository, scan revision, and deployed target. Don't run if the inputs are stale or don't match. Don't run without authorization or an enforceable test boundary.

**Who uses it**

- **Owner.** The AppSec operator runs the assessment, and the AppSec lead is accountable. The receiving developer owner accepts the fix work. Follow [current setup and permissions](/en-us/security/agentic-security/web-app-pen-test-agent-setup). Human access and the agent's runtime identity permissions are separate. Run access doesn't grant the right to write to a repository.
- **Authorization.** Before launch, the application owner authorizes hosts, test accounts, data scope, test window, monitoring, and the stop procedure. The authorized AppSec reviewer checks the plan before active testing. Discovery can contact the app before the plan is approved.

**What comes back**

- **Evidence.** Check validation evidence and proposed fixes against the original findings and the deployed revision. Note access gaps and failed tasks. Reports can be wrong or incomplete. Unconfirmed findings aren't safe or fixed.
- **Boundary.** The [validation-led walkthrough](scenarios/validation-led) shows **Address code scan findings**. The red Web App Pen Test Agent validates first, and the green Risk Reduction Agent then prepares fixes. Proposed **Auto Fix** actions target a repository and branch, and approval requests a PR. This is observed demo behavior, not a public product contract. Approval isn't evidence of PR creation, merge, deployment, or closure. Persona letters name human functions, not agent ownership.

**What happens next**

1. The AppSec lead keeps ownership until the developer accepts the scope, due time, and verification plan in the [handoff record](templates#outcome-handoff-and-verification-record). Rejected or overdue handoffs escalate to the application service lead.
2. The change approver authorizes changes and rollback. Developers review pull requests (PRs), test, then merge and deploy through normal engineering controls. Approval isn't merge, deployment, or a fix.
3. A verifier other than the implementer checks the deployed fix, an authorized retest, and service health. The AppSec lead closes the finding only with accepted evidence. Failed or inconclusive checks stay open for correction.

**Measure:** each week, the AppSec lead reviews verified fixes ÷ accepted actionable findings from the same intake period. Report open work alongside the rate.
[![Diagram of the observed demo: the red Web App Pen Test Agent validates findings. The green Risk Reduction Agent prepares repository fixes and requests a PR on approval. Developers review, test, merge, and deploy. Independent verification precedes closure. F is the remediation coordinator. G is the red team or validation specialist.](media/hunt-validation-led/card-code-scan-validation.png)](media/hunt-validation-led/card-code-scan-validation.png)
### Example of verifying a fix before closure

**Scenario:** an approved change has been implemented, actions to remove the attacker have been taken, or a new detection has been deployed. After attacker-eviction actions, check for remaining access and signs of continued activity over an agreed window. For example, check after 7 and 30 days.

**Done when:** control checks, service-health checks, and a rerun on the same scope where applicable show that the fix worked and reduced the risk. The outcome owner reviews that evidence and approves closure.

1. Using the [verification questions](templates#verification-questions), the verifier checks the control first. That means effective access, network behavior against the test plan, code and pipeline state, or the deployed rule. Then check service health.
2. Use the relevant follow-up option above and compare the original scope and findings. After attacker-eviction actions, also hunt for signs of continued or renewed activity using the incident's indicators and techniques. An investigation result doesn't guarantee the attacker's absence.
3. Record **pass**, **fail**, or **not enough evidence**. If a check fails, reopen the item and send it back to the person who made the change.
4. The outcome owner closes only on a pass. Repeated failures go to the weekly review.

**Measure:** work that passed verification, how often it has to be reopened, and time from change to verification.
