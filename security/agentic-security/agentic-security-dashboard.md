---
source: https://learn.microsoft.com/security/agentic-security/agentic-security-dashboard
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "1LJ62IKgiqEImobRt/Y/dZnvZJY="
last_modified: Wed, 16 Dec 2026 00:10:47 GMT
learn_updated_at: 2026-12-03T18:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-dashboard
sha256: fd0360e3ef8008d72764240fb295d14170746b29729ae20cb809c51045b7734a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Perception navigation

Microsoft Perception contains the following sections:

| Section | Description |
| --- | --- |
| **New Chat** | Landing page containing a conversational interface for asking questions, starting and monitoring playbooks, reviewing outputs, continuing work with session results, and viewing recommended next actions personalized to your role. |
| **Sessions** | List of all sessions across all agents, organized by status. |
| **Agents** | List of all agents available in your environment. |
| **Playbooks** | List of all playbooks available in your organization, with their descriptions, agent counts, required inputs, and trigger type. |
| **Insights** | List of available dashboards to view related to Perception. Each item will have a specific focus suggested by its title. |

## Access the new chat page

1. Sign in to the [Microsoft Defender portal](https://security.microsoft.com).
2. Select **Perception** in the navigation pane.
3. The New Chat page is the first page that loads.

## New Chat

The **New Chat** page contains a chat input where you can ask a security question or describe a task in natural language. Perception can answer supported questions, identify and start an appropriate playbook, show session progress, and let you continue working with the resulting outputs.

Below the chat input, you can also find suggested actions to get the most out of Perception. These are contextualized to your tenant and role and might include making configuration changes to set up new agents or add automation rules to playbooks, reminders to review sessions waiting for input, or suggestions to run a playbook.

For more information, see [Interact with Microsoft Perception using chat](agentic-security-chat).

## Sessions

The **Sessions** page lists all sessions across all agents. You can apply filters or toggle between a Kanban board view (organized by status) and a list view.

Select any session to open the session detail view, which shows agent activity, pending approval requests, and output files produced during the session.

Users with **Run** access can chat within a session, respond to a request for input from an agent, or select **Stop** to force a session to end. Stopping a session terminates all ongoing agent work and changes the session status to **Stopped**.

For more information, see [View and manage sessions](agentic-security-sessions).

## Agents

The **Agents** page lists all agents available in your environment. Agents are grouped into **Ready for setup** and **Agents in use**.

Select an agent to open its detail view, which shows the agent's description, identity, permissions, associated playbooks, and recent activity.

For more information, see [Work with agents](agentic-security-agents).

## Playbooks

The **Playbooks** page lists all playbooks available in your organization. Use it to find playbooks, review their required inputs and agents, and start sessions.

For more information, see [Work with playbooks](agentic-security-playbooks).

## Insights

The **Insights** page lists dashboards available in your environment. Depending on your role, you might see **Agent Activity** and **Cost and Usage**. Select a dashboard to view it.

## Ways to start a session

For a full overview of the ways to start a session, see [Start a new session](agentic-security-sessions#start-a-new-session).
