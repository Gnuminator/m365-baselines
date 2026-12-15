---
source: https://learn.microsoft.com/microsoft-agent-365/observe-agents-microsoft-365-copilot
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "n840985alygupjrYpOJmN7bWUdc="
last_modified: Fri, 04 Dec 2026 05:00:59 GMT
learn_updated_at: 2026-10-02T01:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-agent-365/observe-agents-microsoft-365-copilot
sha256: dd4961378ed6211050607f75288aeacb26229133ba564e012d2eb12ea5b80493
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# View agent activity in Microsoft Copilot

Important

- This is a preview feature.
- Preview features aren't meant for production use and might have restricted functionality. These features are subject to [supplemental terms of use](/en-us/legal/microsoft-365/supplemental-terms), and are available before an official release so that customers can get early access and provide feedback.

The *all-agents* activity view provides a single place to review agent activity, helping track progress, review outcomes, and identify issues. The all-agents activity view has these key capabilities:

- Track progress across agents
- Review results and outputs in one place
- Identify issues and follow up faster

The All-agents activity view provides a single place to review agent activity beyond chat history. It shows what agents are working on, whether tasks are complete, and what outcomes are produced. Use the activity view to:

- Check the status of recent agent tasks
- Review how an agent completed a request
- Understand when an agent needs your input

## Where to find the activity view

1. In Microsoft Copilot, open Copilot.
2. Go to **All agents**, and then select **Agent activity** on the top right. [![Agent activity button from all agents in Microsoft Copilot](media/observe/agent-activity-button.png)](media/observe/agent-activity-button.png#lightbox)
3. Select an agent to see its recent activity. [![Agents activity list in Microsoft Copilot](media/observe/agent-activity-list.png)](media/observe/agent-activity-list.png#lightbox)
4. Select an activity to view details.

## What you observe in the activity view

Depending on the agent and task, the activity view can show the following information:

- Activity list
    - A summary of recent tasks or conversations for each agent.
- Status and timing
    - Whether the activity is in progress, completed, failed, or waiting for your input, along with timestamps.
- Inputs and outputs
    - What you asked the agent to do and the response it produced.
- Actions taken
    - Tools or actions the agent used while completing the task.
- Results
    - Content created by the agent. This information helps you understand outcomes without reviewing the full conversation history.

## Agent types included

The all-agents activity view covers all agents, no matter where you create them or how you publish them.

### Microsoft‑built agents

These agents are provided by Microsoft and available directly in Microsoft Copilot.

Examples include:

- Researcher
- Analyst

### Copilot Studio agents

These agents are created by using Microsoft Copilot Studio and published to Microsoft Copilot. Use them to automate specific business tasks or workflows.

### Microsoft 365 Agents Toolkit agents

These agents are built by using the Microsoft 365 Agents Toolkit and published to Microsoft Copilot. They typically support more customized or developer‑driven scenarios.

### Azure AI Foundry agents

These agents are built by using Azure AI Foundry and integrated with Microsoft Copilot. Use them for advanced or specialized workloads. You see activity for agents you interact with, depending on how the agent is configured and published.

### Non-Microsoft agents

Some agents are built outside Microsoft platforms and integrated into Microsoft Copilot through supported integration paths. You can see activity for non-Microsoft agents you interact with, depending on the agent's capabilities. For more information about how to extend agents, see [Microsoft Agent 365 SDK and CLI](developer/).

## Visibility and access

Activity visibility is user‑scoped:

- You see activity for agents you interact with.
- You don't see activity for other users' interactions.
- Administrators and IT staff don't see detailed activity timelines in this view. Their access is limited to high‑level usage information in admin tools.

## Limitations and considerations

- The activity view is read‑only and intended for review and understanding.
- You can't rerun tasks directly from the activity view.
- Activity history is retained for a limited time (30 days).
- The level of detail can vary by agent type.

## Frequently asked questions

*Why don't I see an agent on my activity list?*

>
> You might not have interacted with that agent, or the agent might not currently surface activity details in Microsoft Copilot.

*Is this the same as chat history?*

>
> No. Chat history shows messages. The activity view shows what the agent did, including actions, progress, and results.

*Can other people see my agent activity?*

>
> No. The activity view shows only your own interactions with agents.
