---
source: https://learn.microsoft.com/security/agentic-security/threat-intelligence-agent
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "KLRyqgyvfpISJPhnzrL2iWNuskY="
last_modified: Wed, 16 Dec 2026 00:13:51 GMT
learn_updated_at: 2026-11-25T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/threat-intelligence-agent
sha256: 22847b90ce2f2ae146b57986c15a2827d84e871b2e43c163b1609429440c1721
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Threat Intelligence Agent

Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, expressed or implied, with respect to the information provided here. Microsoft Perception is currently in Limited Public Preview. Limited Public Preview Program means Perception is available to a small, invitation-only set of customers for a defined preview window before broader public availability.

Threat intelligence reports are published constantly, but translating generic TI content into actionable, organization-specific guidance requires significant analyst effort. Teams struggle to keep up with the volume of intelligence and to understand its relevance to their specific environment. Extracting indicators, mapping them to MITRE ATT&CK, and generating hunting queries manually is time-consuming work that delays defensive action.

This agent analyzes threat intelligence articles and converts them into structured intelligence that security teams and other agents can consume. Rather than summarizing an article, the agent reasons over threat intelligence and environment context to extract actionable information, enriches findings with customer-specific context, and produces insights on how a specific threat applies to your organization.

The Threat Intelligence Agent serves as the entry point for the multi-agent **Protect against a threat** playbook, where its output feeds directly into the Recon Agent, Posture Prioritization Agent, and Detection Authoring Agent.

Use this article to review capabilities, prerequisites, and run steps.

## Key capabilities

The Threat Intelligence Agent runs multi-step, AI-orchestrated analysis of threat intelligence content.

- **Extracts structured intelligence objects**: Identifies IOCs, TTPs, malware families, CVEs, and threat actor information from unstructured threat intelligence reports.
- **Maps techniques to MITRE ATT&CK**: Identifies attacker techniques and maps them to the MITRE ATT&CK framework with evidence from the source intelligence.
- **Assesses relevance to your specific environment**: Analyzes how the threat maps to your organization's industry, technology stack, and environment.
- **Generates hunting queries scoped to your telemetry**: Creates KQL hunting queries tailored to your Defender XDR data sources to search for indicators of the threat.
- **Produces prioritized defensive recommendations**: Provides actionable defensive steps ranked by impact and feasibility for your environment.
- **Integrates with Microsoft Defender Threat Intelligence**: Enriches extracted IOCs with additional context from Microsoft Defender Threat Intelligence (MDTI) when available.
- **Feeds downstream agents**: Provides structured intelligence that the Detection Authoring Agent, Recon Agent, and Posture Prioritization Agent consume in multi-agent playbooks.

## Before you begin

### Prerequisites

The following products are required for the Threat Intelligence Agent:

- Microsoft Defender XDR
- Microsoft Defender Threat Intelligence (MDTI) for full TI data access and enrichment

### Permissions granted to the agent

During agent configuration, you grant the agent the following permissions:

- **Microsoft Defender XDR API permissions**:
    - ThreatIntelligence.Read.All
    - ThreatHunting.Read.All
    - AdvancedHunting.Read.All
- **Microsoft Defender Threat Intelligence API permissions**:
    - ThreatIntelligence.Read.All
- **Microsoft Graph API permissions:**
    - SecurityEvents.Read.All

## Set up the Threat Intelligence Agent

To set up this agent, follow the steps in [Set up an agent](agentic-security-get-started#path-2-set-up-and-run-an-agent).

## Start a Threat Intelligence Agent session

For ways to start a session, see [Start a new session](agentic-security-sessions#start-a-new-session).

This agent runs through the following playbooks:

| Playbook | Required input |
| --- | --- |
| **Extract threat intelligence** | A threat intelligence article URL, threat actor profile, or TI report. You can provide a URL from Microsoft Defender Threat Intelligence or select an article from the Defender portal. |
| **Protect against a threat** | A threat intelligence article. |

Note

You can also start this agent directly from a threat intelligence article in the Defender portal. For more information, see [Run playbooks from incidents and threat intelligence](agentic-security-integration-scenarios).

## Supported domains for external article analysis (preview)

The Threat Intelligence Agent can analyze threat articles from non-Microsoft sources. This capability is in preview and uses the same analysis logic as Microsoft Threat Analytics reports.

Provide the URL of the threat report as input to the agent. For external article analysis, only URLs from the domains in the following allowlist are supported. URLs from other domains aren't supported.

Domains are listed alphabetically from left to right across each row.

| Supported domain | Supported domain | Supported domain |
| --- | --- | --- |
| apisecurity.io | asec.ahnlab.com | baesystemsai.blogspot.com |
| blog.checkpoint.com | blog.eclecticiq.com | blog.gdatasoftware.com |
| blog.google | blog.sucuri.net | blog.talosintelligence.com |
| blogs.jpcert.or.jp | cert.gov.ua | cert.pl |
| cloud.google.com | cofense.com | cyberscoop.com |
| cyble.com | fortiguard.fortinet.com | gbhackers.com |
| intezer.com | isc.sans.edu | lab52.io |
| labs.nettitude.com | news.drweb.com | objective-see.org |
| redcanary.com | research.checkpoint.com | research.intezer.com |
| securelist.com | securitylab.github.com | thedfirreport.com |
| unit42.paloaltonetworks.com | https://www.akamai.com | https://www.bankinfosecurity.com |
| https://www.bleepingcomputer.com | https://www.cisa.gov | https://www.clearskysec.com |
| https://www.crowdstrike.com | https://www.cybereason.com | https://www.darkreading.com |
| https://www.elastic.co | https://www.epicturla.com | https://www.f5.com |
| https://www.forcepoint.com | https://www.gendigital.com | https://www.group-ib.com |
| https://www.ic3.gov | https://www.infoblox.com | https://www.levelblue.com |
| https://www.malware-traffic-analysis.net | https://www.malwarebytes.com | https://www.mcafee.com |
| https://www.microsoft.com | https://www.ncsc.gov.uk | https://www.netscout.com |
| https://www.proofpoint.com | https://www.recordedfuture.com | https://www.rockwellautomation.com |
| https://www.security.com | https://www.sentinelone.com | https://www.stepsecurity.io |
| https://www.telekom.com | https://www.trendmicro.com | https://www.verfassungsschutz.de |
| https://www.virusbulletin.com | https://www.welivesecurity.com | https://www.wiz.io |
| https://www.zscaler.com |  |  |

## Approve the task plan

After generating its initial task plan, the agent pauses and displays a message indicating that your input is needed. The session status changes to **Waiting for input**.

You have three options:

| Option | What it does |
| --- | --- |
| **Approve** | Confirms the plan. The agent proceeds with its work. |
| **Deny and redirect** | Rejects the current plan and lets you provide different instructions. The agent generates a revised plan for your review. |
| **Ask a question** | Lets you ask about the plan without committing. Use this to understand what the agent will access before approving. |

## Monitor session progress

While the session runs, the session detail panel shows:

- **Summary**: Current session status and a summary of work done.
- **Progress**: Tracks completed steps in the threat intelligence analysis.
- **Agents**: The Threat Intelligence Agent assigned to this session.
- **Inputs**: The threat intelligence source you provided.
- **Artifacts**: Output files generated so far, updated as the session progresses.

### Session status values

| Status | Description | What happens next |
| --- | --- | --- |
| **In progress** | One or more agents are actively working. | The session continues until agents complete their work or request input. |
| **Waiting for input** | One or more agent tasks are paused and need user input to continue. | Review the agent's request and provide approval, rejection, or alternative guidance. |
| **Completed** | All agent tasks finished successfully. | Review the session summary and artifacts. |
| **Ended with Failures** | All agent tasks have finished running, but one or more failed. | Review the session summary and artifacts. A new session may need to be started to complete failed tasks. |
| **Stopped** | A user manually forced the session to terminate by selecting **Stop**. | Any unfinished agent activities are also marked **Stopped**. The session can't be resumed and is archived. |

## Review the output

The Threat Intelligence Agent produces a comprehensive threat intelligence analysis report containing the following sections:

- **Executive summary**: A concise overview of the threat, its targeting patterns, and key risks to your organization.
- **Threat actor profile**: Summary of the threat actor's TTPs, known targeting patterns, and historical activity if analyzing an actor-focused report.
- **Extracted IOCs**: A structured list of indicators of compromise including:
    - IP addresses
    - Domain names
    - File hashes (MD5, SHA-1, SHA-256)
    - URLs
    - Email addresses
    - Each IOC includes enrichment data from Microsoft Defender Threat Intelligence where available.
- **MITRE ATT&CK mapping**: Observed threat techniques mapped to the MITRE ATT&CK framework with evidence from the source intelligence.
- **Environmental relevance assessment**: Analysis of how the threat maps to your organization's industry, technology stack, and environment. This section answers: "Should we be concerned about this threat?"
- **KQL hunting queries**: Ready-to-use KQL queries scoped to your Microsoft Defender XDR telemetry to search for indicators of the threat in your environment.
- **Defensive recommendations**: Prioritized actions for detection, prevention, and mitigation ranked by impact and feasibility. Recommendations may include:
    - Detection rule updates
    - Configuration hardening
    - IOC blocking
    - User awareness guidance
    - Hunting activities

The report output appears as a markdown file in the **Artifacts** section of the session detail view. The KQL hunting queries are also provided as separate text files for easy execution in the Microsoft Defender portal.

Important

Threat Intelligence Agent outputs are AI-generated and grounded in data available through threat intelligence sources and Defender XDR APIs. Always review findings for accuracy and validate hunting queries in a test environment before running them in production.

## Run hunting queries

After reviewing the output, you can execute the hunting queries:

1. Copy the KQL query from the output artifacts.
2. In the Microsoft Defender portal, go to **Hunting** &gt; **Advanced hunting**.
3. Paste the KQL query in the query editor.
4. Review the query logic and adjust time ranges or filters as needed.
5. Select **Run query** to search for indicators in your environment.
6. Review results and escalate any confirmed matches to your incident response process.
