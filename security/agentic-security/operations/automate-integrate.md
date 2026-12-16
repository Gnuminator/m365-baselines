---
source: https://learn.microsoft.com/security/agentic-security/operations/automate-integrate
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "zolsQBGRc3fIfzddtkRKD4qTNWM="
last_modified: Tue, 08 Dec 2026 19:00:40 GMT
learn_updated_at: 2026-12-08T18:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/operations/automate-integrate
sha256: b2d111d4e42073729b99fa1de6d6519cc7875015939de03dace52e01ab6dc6fd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Automate and integrate Microsoft Perception with third-party tools

Use this article to connect Perception results to the automation and tools your teams already use. It covers improving existing automation, automating your own rules and responses, and connecting SOC tools through the Perception REST API and MCP.

Note

The linked Microsoft Learn articles document what the agents can do. Agent output can be wrong, so review the supporting evidence before acting on a conclusion. Run frequencies, owners, sample sizes, and review targets in this guide are recommendations, not product settings. Agree on these practices with the teams responsible for the work. To learn more, see the [Responsible AI documentation for Microsoft Perception](/en-us/security/agentic-security/agentic-security-application-card).

## Improve existing automation with Perception

Use Perception to make existing rules, playbooks, and response workflows more effective. Use insights that improve decisions and reduce noise, and automate the responses whose conditions and authority you've agreed.

| Opportunity | How to use Perception | Owner and expected result |
| --- | --- | --- |
| Reduce false-positive workload | Use an AI client connected to the MCP server to compare runs with reviewed alert outcomes, find recurring false-positive patterns, and propose rule changes. | Detection engineer tests changes; SOC shift lead approves closure criteria. Existing [alert-tuning rules](/en-us/defender-xdr/investigate-alerts#tune-an-alert) automatically resolve matching benign alerts. |
| Improve detections and hunting | Use threat intelligence and detection proposals to refine queries, close coverage gaps, and improve signal quality. | Detection lead approves tested changes; the engineer measures useful alerts and noise. |
| Extend response playbooks | Pass verdicts, affected entities, and response recommendations into existing [Sentinel playbooks](/en-us/azure/sentinel/automation/automate-responses-with-playbooks), Defender, or other response workflows. | Incident lead reviews proposed actions; the existing workflow executes them under the agreed authority. |

These are customer-built workflows. The AI client analyzes results, while existing rule and response systems apply approved changes.

### Automate your own rules and responses

These steps apply to your own rules and response workflows, not to enabling the agents. Apply the same [scale controls](supervise-and-measure#keep-people-in-control-at-scale): sampling, overturn tracking, and a named owner who can pull a change back.

1. **Observe.** The domain lead and SOC reviewer compare suggestions with reviewed benign, malicious, and ambiguous cases. Agree success criteria and a review window.
2. **Tune.** Test and approve rule changes, then measure useful alerts, false-positive closures, and incorrect closures. Keep rollback ready.
3. **Automate responses.** Once results meet those criteria, the decision owner preapproves the conditions, actions, scope, and exclusions for each automated response. The workflow executes eligible actions automatically and sends exceptions for review. Retain any required case-by-case or product approvals.

## Connect SOC tools with REST API and MCP

Start with the Microsoft Defender integration. When a supported alert or incident exists in Defender, run Perception on that Defender object through the native experience or supported automation. If your analysts work primarily in another system, return the Perception results to the corresponding record in that system.

Many organizations work primarily in another product. Examples are ServiceNow, Splunk, Google Security Operations, CrowdStrike Falcon, Jira, other SOAR and case-management platforms, or home-grown tools. In this model, the external system doesn't replace the supported input required by a Perception playbook. Your integration identifies or retains the matching Defender alert, incident, threat article, or other supported input. It starts the appropriate work, and writes the available results back to the analyst's existing record.

Choose the pattern that matches where the alert or incident exists:

- When the alert or incident exists in Defender, run Perception natively and review the output in Defender.
- When the analyst works from an external record that corresponds to a Defender alert or incident, run Perception against the supported Defender object. Return the verdict, findings, session reference, and Defender record ID to the external system.
- When the alert or incident exists only in another product, it can't be submitted to Perception as an arbitrary external alert or incident. First route the relevant data through a supported Microsoft security integration or otherwise supply an input supported by the selected playbook.

Don't describe Perception as running on top of Splunk, ServiceNow, Google Security Operations, CrowdStrike Falcon, Jira, or another third-party product. These systems can start customer-managed orchestration, maintain the primary case, and use Perception results. The selected Perception playbook still operates on its documented supported inputs.
[![Diagram showing how a supported Defender object starts a Perception run and how REST API, MCP, and customer integrations return results to the analyst's SOC tool.](media/automate-integrate/third-party-tools.png)](media/automate-integrate/third-party-tools.png)
*Run Perception on a supported Defender object, then return the results to the system where analysts work.*

### Alert-led and threat-led integration flows

The diagram above shows which interfaces connect the systems. The next two show how the work runs for the [entry flows](plan-operating-model#route-work-by-entry-flow) most teams integrate first. The sequences are customer-built integration patterns. Use the [agent operating cards](plan-operating-model#run-each-entry-flow) for supported inputs, owners, approvals, and verification.

Note

[Microsoft Graph](/en-us/graph/api/resources/agenticsecurity-apioverview) requires delegated access on behalf of a signed-in user. App-only access isn't supported. An authorized reviewer handles task-plan approval in Defender. Polling doesn't satisfy that approval.

Alert-led work starts from a Defender alert that already exists. Where automatic triggering is enabled for that alert type, the Triage Agent runs and records a verdict. The Discover flow reads that verdict after it is available.

- **Discover.** The analyst opens the linked record, then follows the link into Defender or reads the existing verdict over the REST API. No new run starts, and the verdict and its reasoning arrive beside the ticket.
- **Understand.** The integration posts the incident ID and keeps the Perception session ID. It follows the Attack Investigation Agent run and writes the available findings, reasoning, and recommendations back to the originating record. No handoff from triage to investigation is documented, so the integration starts it.

[![Diagram showing two alert-led flows: the analyst reads an existing Triage Agent verdict, or the integration starts an attack investigation and writes the results back to the record.](media/automate-integrate/third-party-alert-led.png)](media/automate-integrate/third-party-alert-led.png)
*Alert-led: analysts stay in their own tool while Perception work happens on the linked Defender object.*

Threat-led work needs no Defender alert. Both flows start in the third-party system and reach Perception through a customer-built integration that calls the documented APIs.

- **Protect against a threat.** The integration posts a supported threat article to start the playbook and follows its Perception session. Threat Intelligence, Recon, Detection Authoring, and Posture Prioritization run as one playbook. The task plan pauses for approval, and a person reviews and saves any detection rule.
- **Use the results.** The integration sends a Perception session ID over the REST API or MCP and retrieves the prioritization report for that session. The customer's own AI client maps the recommendations to local controls that Microsoft doesn't own.

[![Diagram showing two threat-led flows that need no Defender alert: a threat article starts a playbook, and a session ID retrieves the prioritization report.](media/automate-integrate/third-party-threat-led.png)](media/automate-integrate/third-party-threat-led.png)
*Threat-led: the third-party system starts a playbook from a threat article, with no Defender alert involved.*

### Example: enrich a Splunk or ServiceNow record

A Defender alert creates or updates a record in the organization's primary SOC system. The integration retains the Defender alert or incident ID and can then:

1. Allow Perception to triage the supported alert automatically, or start a supported playbook through REST API or MCP.
2. Associate the external record ID with the Perception session ID.
3. Follow the run and surface approval requests, failures, or missing-data conditions.
4. Retrieve the available Perception verdict, findings, reasoning, report link, and recommendations.
5. Write the results back to the original record before or during analyst review.

Where supported and approved, automate this enrichment. Analysts then get the Perception output in their normal queue, instead of starting every run manually.

### Choose REST API or MCP

Both interfaces can start supported Perception work, follow the session, and retrieve results. They don't expand the inputs supported by the selected playbook.

For documentation, see [Use Perception in Microsoft Graph (beta)](/en-us/graph/api/resources/agenticsecurity-apioverview) and [What is Perception MCP?](/en-us/security/agentic-security/agentic-security-mcp).

Perception in Microsoft Graph is documented as beta. Confirm the current status of both interfaces on Microsoft Learn before you build a production integration on either one.

- Use the REST API for deterministic, code-defined orchestration when the playbook and sequence are known. For example, use the Defender incident ID associated with a ServiceNow case to start an investigation. Wait for completion, then write the available report and session reference back to the case.
- Use MCP for AI-integrated orchestration. It suits an approved AI client or custom agent that selects among allowed tools. The client can also combine Perception results with authorized organizational context, or recommend the next step. Keep Perception's original output visibly separate from context or recommendations added by the AI client.

Use REST API for predictable system-to-system integration and reporting. Use MCP when an AI client or custom agent needs to reason across approved tools and data. You can also combine them, using deterministic integration for the core run and write-back while an MCP-connected client adds authorized contextual assistance.

| Use | Best fit | Why |
| --- | --- | --- |
| Start a known playbook and return its verdict, report, and recommendations to a ticket | **REST API** | Code controls the sequence, the integration supplies a documented supported input, and the available Perception results return without another AI model interpreting them. |
| Export session data for reporting | **REST API** | It's plain data retrieval. |
| Let an AI agent select the playbook for a supported incident or threat input | **MCP** | The AI client or agent selects among allowed tools and determines their order, within its approved scope and permissions. |
| Find recurring false-positive patterns and tuning opportunities | **MCP with approved outcome data** | The AI client or agent compares results across runs with alert and review history to propose improvements to existing rules and workflows. |
| Suggest an owner and next steps for an incident or playbook output using details about your environment | **MCP with approved lookup tools** | The AI client or agent selects which approved service inventory, asset records, or repository ownership data to check instead of following one fixed lookup path. |
| Draft remediation code suggestions for the affected service | **MCP with approved environment and repository tools** | The AI client or agent combines Perception findings with local configuration, dependencies, and code to propose a change for engineering review. |
| Prioritize remediation using known-exploited vulnerability intelligence | **MCP with approved vulnerability-intelligence and change-management tools** | The AI client or agent compares Perception posture findings with trusted known-exploited vulnerability sources and records prioritized findings in an existing change request for customer review and approval. |

These are customer-built integration patterns. Validate the input, authorization, approval, retention, and write-back behavior for every connected product.

Keep Perception's original results separate from AI-added context, owner suggestions, and next steps. Include sources and note anything uncertain. A suggested owner must accept the handoff. Check missing or conflicting ownership records. Remediation code stays a draft until the receiving engineer reviews and tests it and the change authority approves its use.

### Start work and return results

Use the below steps to keep the original record linked to the Perception session from request through review.

| Integration step | Interface | What your integration does |
| --- | --- | --- |
| **Request work from the existing system** | The external system's supported events, automation, or API | Start from the tool your team uses, such as ServiceNow, Splunk, Google Security Operations, CrowdStrike Falcon, Jira, another SOAR or case-management platform, or a home-grown system. Keep the originating record ID. Resolve or retain the corresponding supported Perception input, such as the matching Defender alert or incident ID, before starting the playbook. |
| **Start and follow agent work** | Perception REST API, or MCP tools invoked by an approved AI client or custom agent | Start a supported playbook with its documented input and store the Perception session ID with the originating record. Follow progress, surface approval requests and failed or incomplete steps, and retrieve the available results. |
| **Write results back** | The external system's supported API | Check each agent's status even when the session is complete. Attach the available verdict, findings, report links, Defender record ID, and Perception session reference to the originating record. Keep Perception's output separate from additional context or recommendations generated by an AI client. Keep the record's owner and due dates. |
| **Preserve human control** | Your organization's existing approval path | Route consequential actions through your organization's existing approval path; Perception results don't authorize remediation by themselves. Keep failed, incomplete, and approval-pending work visible, and keep the originating record, Defender object, and Perception session traceable to each other. |

Once results are back in the original record, [check the evidence behind consequential findings](supervise-and-measure#verify-and-dispute-agent-conclusions) before acting on them.

Tip

Use verified outcomes and analyst corrections to improve your rules and workflows over time. See [what to record in the operating model](agentic-operating-model#activities-and-what-to-record) to track each follow-up action and its owner.
