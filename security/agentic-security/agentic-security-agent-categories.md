---
source: https://learn.microsoft.com/security/agentic-security/agentic-security-agent-categories
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "H+36KWZHnSw2uirQCD8PE0j6S24="
last_modified: Wed, 16 Dec 2026 00:10:41 GMT
learn_updated_at: 2026-11-18T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-agent-categories
sha256: b42fde946d3a6a992634060b3e173f6799f0ba66d42e8a7de93607d58e035bed
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Agent categories in Project Perception

Each agent in Project Perception belongs to one of the following categories, identified by color: red team, blue team, or green team. The category reflects the agent's role in a coordinated defense system. Red team agents find and expose gaps. Blue team agents detect, triage, and investigate. Green team agents remediate and harden your posture. Together, they form a multi-agent defense that responds continuously to threats.

![Illustration of the categories of agents](media/red-blue-green-agents.png)

## Red team agents

Red team agents simulate attacker behavior to expose vulnerabilities before adversaries can exploit them. They map your environment, identify attack paths, and surface gaps in your defenses so you can act before a real attack occurs.

| Agent | What it does |
| --- | --- |
| [**Recon Agent**](recon-agent) | Performs attacker scouting activities to map your environment, surface attack paths, choke points, valuable assets, configuration issues, and excess permissions. |

## Blue team agents

Blue team agents detect, triage, and investigate threats. They operationalize threat intelligence, close coverage gaps, triage alerts, reconstruct attack stories, and author new detections to keep your defenses current.

| Agent | What it does |
| --- | --- |
| [**Triage Agent**](triage-agent) | Classifies and resolves alerts as true or false positives, with detailed explanations behind its conclusions. It learns from context and feedback to improve accuracy over time. |
| [**Threat Intelligence Agent**](threat-intelligence-agent) | Extracts attack patterns, indicators, and key threat intelligence objects, then analyzes them to identify how to defend against or respond to a threat. |
| [**Attack Investigation Agent**](attack-investigation-agent) | Reconstructs the full attack story by correlating alerts, incidents, and security signals. It provides analyst-ready insights, including verdicts, timelines, techniques, indicators of compromise, and affected entities. |
| [**Detection Authoring Agent**](detection-authoring-agent) | Identifies gaps in threat coverage and creates detection rules to improve defenses as threats evolve. |

## Green team agents

Green team agents remediate and harden your security posture. They evaluate exposure, prioritize fixes by real-world risk, and surface the actions that reduce risk most effectively.

| Agent | What it does |
| --- | --- |
| [**Posture Prioritization Agent**](posture-prioritization-agent) | Ranks posture issues by real-world risk, exposure, exploitability, and asset criticality. It provides focused guidance on what to fix first and why. |
| [**Identity Risk Reduction Agent**](identity-risk-reduction-agent) | Identifies gaps in user identity protection and recommends Conditional Access changes for administrators to review and approve through Perception. |

## How agent categories work together

These categories are designed to be able to work as a coordinated system, not only as independent tools. For example, the Protect Against a Threat playbook moves through all of them:

1. **Blue team agents gather intelligence.** The Threat Intelligence Agent analyzes campaigns and threat actors relevant to your environment.
2. **Red team agents map the exposure.** The Recon Agent simulates attacker movement, mapping attack paths against what blue team intelligence surfaced.
3. **Green team agents prioritize remediation.** The Posture Prioritization Agent evaluates exploitability and surfaces the highest-value fixes.
4. **Blue team agents close coverage gaps.** The Detection Authoring Agent creates detections for newly discovered techniques, and the Attack Investigation Agent investigates any incidents that surfaced during the workflow.

Throughout this process, agents pause and request your approval before taking high-impact actions. You review, approve, or reject each proposed action before the agent proceeds.
