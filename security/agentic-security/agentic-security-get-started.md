---
source: https://learn.microsoft.com/security/agentic-security/agentic-security-get-started
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "94jbNHv6E7zmLNDg71MA/X3qvR8="
last_modified: Wed, 16 Dec 2026 00:03:28 GMT
learn_updated_at: 2026-12-01T13:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-get-started
sha256: fd3f0146c3a73398d42b3d0a0f77dac39ad56ac77fe422ce1fe1d0609d5c4779
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Get started with Microsoft Perception

This article walks you through setting up Microsoft Perception for your organization and starting your first session.

Setup is a short guided flow: set up pay as you go, connect security workloads, and set up agents. Once it's complete, you can start working with chat, agents, or playbooks.

## Prerequisites

- A Microsoft 365 E5 or E7 license. In eligible tenants, **Perception** appears in the Microsoft Defender portal navigation pane.
- The **Security Administrator** role in Microsoft Entra ID, to complete Perception setup.

## Set up Perception

If you leave before you finish, setup opens again the next time you go to Perception.

### Where Perception stores and processes data

Setup doesn't ask you to choose a region. If your organization already uses Microsoft Security Copilot, Perception uses the same geography as your Security Copilot workspace, where supported. Otherwise, Perception uses the supported geography closest to your tenant's location in Microsoft Defender. Perception stores your data in that geography. To meet capacity needs, Perception might process data in another geography. If your data is stored in the European Union (EU), processing stays in the EU.

### Get started

1. Sign in to the [Microsoft Defender portal](https://security.microsoft.com).
2. In the navigation pane, select **Perception**.
3. On the **Get Perception ready for your team** page, select **Set up Perception**.

[![Screenshot of the Get Perception ready for your team page in the Microsoft Defender portal, with the Set up Perception button.](media/agentic-security-get-started/perception-setup-welcome.png)](media/agentic-security-get-started/perception-setup-welcome.png#lightbox)

### Step 1: Set up pay as you go

Perception is billed on a pay-as-you-go basis, and you set it up without leaving the setup flow. You don't need billing permissions.

1. Review the **Pay as you go setup name**, which is filled in for you. To review the cloud subscription and billing account, expand **Advanced details**.
2. To estimate costs based on your expected usage, select **Estimate costs**.
3. Select **Enable pay as you go**. When the confirmation appears, select **Next**.

[![Screenshot of the Set up pay as you go step, showing the Pay as you go setup name field, Advanced details, Estimate costs, and Enable pay as you go.](media/agentic-security-get-started/perception-setup-step-1-pay-as-you-go.png)](media/agentic-security-get-started/perception-setup-step-1-pay-as-you-go.png#lightbox)

If pay as you go isn't set up, Perception is blocked across all its experiences, including chat, sessions, the API, and the MCP server.

To estimate costs, set a budget, and review spending, see [Manage Perception costs](agentic-security-manage-costs).

### Step 2: Connect security workloads

Perception resolves permissions through Microsoft Defender unified role-based access control (RBAC), so agents can only work with data from workloads where Defender RBAC is turned on. This step lists each workload with its **Defender RBAC status**, either **Active** or **Not active**. To turn it on for more workloads, select **Manage Defender RBAC**, then select **Next**.

- You need Defender RBAC active for at least one workload to continue setup.
- For the best experience, turn it on for all workloads.

[![Screenshot of the Connect security workloads step, listing each workload with its Defender RBAC status of Active or Not active.](media/agentic-security-get-started/perception-setup-step-2-connect-workloads.png)](media/agentic-security-get-started/perception-setup-step-2-connect-workloads.png#lightbox)

For more information, see [Activate Microsoft Defender unified RBAC](/en-us/defender-xdr/activate-defender-rbac).

### Step 3: Set up agents

This step lists all available agents, all selected by default. Select an agent to see its description, the permissions it requires, and the data it accesses. Clear any agent you don't want to set up now. You can set it up later from the **Agents** page.

[![Screenshot of the Set up agents step, listing available agents with all agents selected.](media/agentic-security-get-started/perception-setup-step-3-set-up-agents.png)](media/agentic-security-get-started/perception-setup-step-3-set-up-agents.png#lightbox)

#### User and agent permissions

These settings apply to blue and green team agents only. Red team agents are configured after setup. For details, see Red team agents.

| Setting | What it does | If you clear it |
| --- | --- | --- |
| **Dynamically grant run access to qualified users** | Users who hold all the permissions an agent requires can run it, based on their existing unified RBAC permissions. Access updates automatically as permissions change. | Select each agent and choose users and groups under **View access for users and groups** and **Run access for users and groups**. You can skip this and assign access later from the agent's page, but until you do, no users can use that agent. |
| **Allow agents to access all device groups** | Gives agents access to data from all devices in Microsoft Defender for Endpoint. | Agents can access data from ungrouped devices only. |
| **Allow agents to access Sentinel data** | Gives agents access to data in your primary Microsoft Sentinel workspace. | Agents can't access Microsoft Sentinel data. |

[![Screenshot of the User and agent permissions settings in the Set up agents step.](media/agentic-security-get-started/perception-setup-step-3-permissions.png)](media/agentic-security-get-started/perception-setup-step-3-permissions.png#lightbox)

For details about how access works, see [Permissions and access in Perception](agentic-security-permissions).

#### Start setup

1. Select **Set up agents**. Agents are set up one at a time, and each agent shows its status.
2. To stop, select **Stop setup**.
3. If an agent can't be set up, a message names it. To try again, select the agent and then select **Set up agents**.
4. When setup finishes or is stopped, and at least one agent is set up, select **Start Perception**.

#### Red team agents

Red team agents need additional setup after Perception setup. In the agent list, they show an information icon, and after setup their status is **Configuration needed**. A message lists the agents to set up from the **Agents** page. For setup steps, required roles, and access, see [Set up and manage the Recon Agent](recon-agent-setup) and [Set up the Web App Pen Test Agent (preview)](web-app-pen-test-agent-setup).

[![Screenshot of the Set up agents step after setup, with agents marked Ready, a red team agent marked Configuration needed, and the Start Perception button.](media/agentic-security-get-started/perception-setup-step-3-setup-complete.png)](media/agentic-security-get-started/perception-setup-step-3-setup-complete.png#lightbox)

Important

Setup creates Microsoft Entra agent identities and agent users in your tenant, and Perception agents run under them. Make sure no policy in Microsoft Entra ID or another identity governance service disables, deletes, or blocks these identities. For example, check for:

- Conditional Access policies that target all agent identities or all agent users.
- Cleanup or lifecycle automation that disables inactive or unrecognized identities, including the Microsoft Entra Agent ID default inactivity policy.

If an agent's identity is disabled or blocked, the agent's sessions fail. For more information, see [Manage agent identities in your organization](/en-us/entra/agent-id/manage-agent-identities-admin).

Note

Some agents might require access to additional resources that setup doesn't grant. For example, if you use Microsoft Purview data loss prevention (DLP) alerts, any agent with alert access needs access to those alerts. After setup, make sure each agent identity has access to any additional resource your organization uses with that agent.

## What you see when you arrive

After setup, you land on the Perception home page, where you can access the chat experience or run a playbook.

- The **Agents** page lists deployed agents with their status and playbook counts, and any agents that still need setup.
- The **Playbooks** page shows playbooks as ready for use, or as needing setup if a required agent isn't deployed.
- The **Sessions** list shows recent and active sessions. It's empty until the first session starts.

## Getting started paths

There are three ways to start using Perception. Choose the one that fits your workflow, or try more than one.

### Path 1: Use chat

Chat is the fastest way to get started. Describe what you want to investigate or accomplish in natural language, and Perception identifies the right agents and playbooks, pre-populates the required inputs, and runs the workflow for you.

Chat uses the agents you have access to. For more information, see [Interact with Perception using chat](agentic-security-chat).

### Path 2: Run an agent

Use this path when you want to run a specific agent directly.

1. In the Perception navigation, select **Agents**.
2. Open the agent's detail page and select **New session**.
3. Provide any required input and select **Start session**.

The session appears in the **Sessions** list with an **In progress** status.

To run an agent, you need run access to it. For more information, see [Permissions and access in Perception](agentic-security-permissions).

To set up an agent that wasn't deployed during setup, see [Work with agents](agentic-security-agents).

Tip

If you're choosing which agents to start with, the Threat Intelligence Agent and Triage Agent are good first choices. They require limited permissions and provide immediate value.

### Path 3: Run a playbook

Playbooks coordinate multiple agents in sequence, with each agent's output feeding the next. Use this path when you want to run an end-to-end workflow.

All agents a playbook requires must be deployed before you can run it. To set up a missing agent, see [Work with agents](agentic-security-agents).

To select a playbook, review its required agents and inputs, and start a session, see [Start a session from a playbook](agentic-security-playbooks).

Note

Playbooks are managed by Microsoft. You can't create, edit, or delete them.

## Monitor and interact with a session

These steps apply whether you started a session from chat, an agent, or a playbook.

1. On the session detail page, view the agent's conversation and any artifacts it produces.
2. If the agent requests approval before taking an action, select **Approve**, **Reject**, or suggest an alternative.
3. When the session completes, review artifacts in the **Outputs** section.

For more information, see [View and manage sessions](agentic-security-sessions).
