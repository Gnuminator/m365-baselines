---
source: https://learn.microsoft.com/security/agentic-security/agentic-security-overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ooeZKn9XoUJznnRJfYOK6pvw5MY="
last_modified: Wed, 16 Dec 2026 00:10:41 GMT
learn_updated_at: 2026-12-03T18:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-overview
sha256: baca8922305c038bf518e414a115f51f14cc8ee07589d33798ff256ec3ca87b6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# What is Microsoft Perception?

Microsoft Perception is a new multi-agent security system designed for the realities of AI. Perception brings together signals, context, models, and specialized agents into a continuously learning system of defense. It can reason, prioritize, and act at machine speed while keeping humans firmly in control and empowering them with powerful new workflows.

Perception is based on a simple idea: effective defense requires continuously understanding how an attacker sees the world, how a defender evaluates risk, and how protections are improved over time.

Perception brings together three categories of specialized security agents: **red team agents** that expose vulnerabilities before attackers can exploit them, **blue team agents** that detect, triage, and investigate threats, and **green team agents** that remediate and harden your posture. Working together, they form a closed-loop system that continuously discovers, evaluates, and improves an organization's security posture.

For a full breakdown of each category and the agents within it, see [Agent categories in Perception](agentic-security-agent-categories).

## How does Perception work?

Perception uses coordinated agent playbooks to achieve specific security outcomes. A playbook assigns a team of specialized agents a set of objectives and orchestrates their actions throughout the workflow. Each agent has a distinct role, but they work together by sharing intelligence, findings, and security context to drive coordinated defense. Throughout the workflow, agents surface recommendations and request approvals when needed, keeping security teams in control of critical decisions.

To see how the agents work together in a complete workflow, see [Agent categories in Perception](agentic-security-agent-categories).

## Working with Perception agents

With Perception, you can:

### Configure agents

View all agents enabled for your organization, enable or disable specific agents, and configure agent identity, roles, and custom settings. You control which users can execute or view agent sessions, ensuring that access aligns with your organization's security policies.

For more information, see [Work with agents](agentic-security-agents).

### Delegate work to agents

Initiate agentic work using playbooks. Playbooks are reusable templates that define how agents should respond to specific scenarios. You can run all playbooks manually, and some playbooks support running via automation rules too.

You can also use **Chat** to ask questions, start a session using natural language, monitor its progress, and continue working with its results. Describe the task you want to perform and Perception can identify the appropriate playbook, pre-populate available inputs, and run it inline. As outputs become available, you can review them and continue the conversation without restating the session context. For more information, see [Interact with Microsoft Perception using chat](agentic-security-chat).

For more information on playbooks, see [Work with playbooks](agentic-security-playbooks).

### Supervise agentic work

Monitor work happening now or recently completed. Understand what initiated each session, approve or reject agent actions when they request input, stop sessions that are headed in the wrong direction, and provide alternative guidance when agents need redirection.

For more information, see [Approve, reject, or stop agentic work](agentic-security-supervise-work).

## Navigate Perception

Perception is organized into the following primary sections in the Microsoft Defender portal: **New Chat**, **Sessions**, **Agents**, **Playbooks**, and **Insights**. For details on what each section contains and how to navigate between them, see [Use the Perception overview and navigation](agentic-security-dashboard).
