---
source: https://learn.microsoft.com/security/agentic-security/operations/scenarios/exposure-led
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "r1hJ0D7q/R26QZVcE2gtUqyaIV0="
last_modified: Wed, 09 Dec 2026 04:43:15 GMT
learn_updated_at: 2026-12-08T18:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/operations/scenarios/exposure-led
sha256: 182329936edf032915a96108b9541b2dc37a2b8a6ff134b9085ff5515744de2a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Exposure-led: From exposure to remediation - Microsoft Perception

This walkthrough shows how an exposure team can use a **Posture Prioritization Agent** response to organize remediation work. It shows two ways to work with the same session. You can review the response in Microsoft Perception. You can also use an approved customer-managed MCP integration to draft follow-up across more resources.

Note

The linked Microsoft Learn articles document what the agents can do. Agent output can be wrong, so review the supporting evidence before acting on a conclusion. Run frequencies, owners, sample sizes, and review targets in this guide are recommendations, not product settings. Agree on these practices with the teams responsible for the work. To learn more, see the [Responsible AI documentation for Microsoft Perception](/en-us/security/agentic-security/agentic-security-application-card).

The **green agent** here is an example customer-managed AI client, connected to Perception through MCP. It isn't a separate Perception agent. The Perception session response is documented product output. The cross-resource summaries, owner lookup, email, and script are customer workflow, and a person reviews each one.

To follow up on a single finding, use the remediation report links. When many teams own the fixes, this workflow helps you find and contact owners at scale.

Use synthetic placeholders for session identifiers, asset names, and contact information in demonstrations. Protect those values in operational use.

## Walkthrough

### 1. Start with the Posture Prioritization Agent response

Use the response as your source for ranked findings, the reasons behind them, and the recommended action.
[![Screenshot of an anonymized Posture Prioritization response showing ranked risks, supporting rationale, threat relevance, and recommendations.](../media/exposure-led-scenario/green-agent-step-01-native-response.png)](../media/exposure-led-scenario/green-agent-step-01-native-response.png)
### 2. Query the same session through MCP

If your approved integration supports it, use the session ID to get the same output through MCP.
[![Screenshot of an anonymized MCP request for prioritization results using a Perception session ID.](../media/exposure-led-scenario/green-agent-step-02-mcp-session.png)](../media/exposure-led-scenario/green-agent-step-02-mcp-session.png)
### 3. Scale the response into a cross-resource action queue

Turn the session output into ranked work across services. Keep the threat relevance and the limits of the evidence.
[![Screenshot of an anonymized queue ranking six exposure categories with recommended actions and their relevance to threat intelligence.](../media/exposure-led-scenario/green-agent-step-03-ranked-queue.png)](../media/exposure-led-scenario/green-agent-step-03-ranked-queue.png)
### 4. Ask for detail about one priority

Expand an accepted high-priority group into scope, exposure, control gaps, and where the resources sit.
[![Screenshot of an anonymized MCP response detailing exposure signals, networking state, distribution, and protection coverage for a Key Vault priority.](../media/exposure-led-scenario/green-agent-step-04-priority-detail.png)](../media/exposure-led-scenario/green-agent-step-04-priority-detail.png)
### 5. Enumerate affected resources and preserve the mitigation sequence

Get the inventory you need to route the work. Exposure isn't proof of a breach.
[![Screenshot of an anonymized inventory of affected resources grouped by subscription, with the recommended mitigation sequence and a limitation of the evidence.](../media/exposure-led-scenario/green-agent-step-05-resource-inventory.png)](../media/exposure-led-scenario/green-agent-step-05-resource-inventory.png)
### 6. Locate accountable owners

Find candidate contacts from ownership tags on the resource and on its resource group.
[![Screenshot of an anonymized MCP search for the owner of an affected resource.](../media/exposure-led-scenario/green-agent-step-06-owner-search.png)](../media/exposure-led-scenario/green-agent-step-06-owner-search.png)
### 7. Map resources to candidate contacts

Check who owns each workload. Keep people separate from service principals.
[![Screenshot of an anonymized list matching candidate contacts and email addresses to affected vaults, including a vault with only a service principal listed as owner.](../media/exposure-led-scenario/green-agent-step-07-candidate-contacts.png)](../media/exposure-led-scenario/green-agent-step-07-candidate-contacts.png)
### 8. Add fallback routing for resources without workload owners

When no resource owner is listed, use the subscription contact. Label that route as a fallback.
[![Screenshot of an anonymized table showing subscription-level fallback contacts and an ownership tag that didn't resolve to a directory contact.](../media/exposure-led-scenario/green-agent-step-08-fallback-routing.png)](../media/exposure-led-scenario/green-agent-step-08-fallback-routing.png)
### 9. Generate a consistent remediation package

Create reusable outreach and a script that assesses first. Use them to follow up and confirm owners.
[![Screenshot of an anonymized draft email and a PowerShell remediation script that starts with an assessment for Key Vault private endpoint work.](../media/exposure-led-scenario/green-agent-step-09-remediation-package.png)](../media/exposure-led-scenario/green-agent-step-09-remediation-package.png)
## Approve changes and verify remediation

Before outreach or any change, the exposure lead accepts the priority. The receiving service owner acknowledges the work, and the required approver authorizes the change. After the change, a qualified verifier checks the control and service health. This drafting workflow doesn't make the change, prove ownership, or close the work.
