---
source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-instructions
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "xJMu8zHygnCHbD4TdN1y6N93ZxA="
last_modified: Fri, 04 Dec 2026 02:39:14 GMT
learn_updated_at: 2026-11-18T19:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-instructions
sha256: 24b5a4ab67d2dcef73b3a0d67d179fd65dfce7e124964b005639a2d11079eb22
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure agent details and instructions (Microsoft Copilot) - Microsoft Copilot Studio

The details and instructions you specify for an agent define the agent and its behavior. This definition shapes the agent's tone, scope, and response style.

Agents powered by the Microsoft Copilot harness use instructions as the primary mechanism for controlling agent behavior. The enhanced orchestration runtime interprets these instructions when responding to users. Instructions tell the agent what to do, how to respond, and what to avoid.

Configure the following elements from the **Build** tab:

- Agent name: An editable name field where you set the agent's display name.
- Agent icon: An icon for your agent. You can replace the default icon and its color with something more representative.
- Instructions: Natural language guidance that shapes the agent's behavior, tone, and scope.

## Configure your agent's details and instructions

1. Open your agent in Copilot Studio.
2. Select the **Build** tab.
3. To update the agent name, select the name field and enter the name you want.
4. To replace or customize the agent icon, select the existing icon.

    1. In the **Change agent icon** dialog, select a new icon from the catalog or upload the icon you want. The icon must be in PNG format, and its size must be 100 KB or less.
    2. Select **Colors** to choose a different color or add an accent color.
    3. Select **Apply** to save your changes.
5. In the **Instructions** section, select the space under **Instructions** and begin typing. Enter natural language instructions that guide the agent's behavior. Be specific about the agent's purpose, tone, and boundaries.
6. Select **Save**.

## Write effective instructions

Instructions are the most important tool for shaping agent behavior. Well-written instructions help the agent stay on topic, respond in the right tone, and handle edge cases appropriately.

Consider including:

- The agent's primary role and purpose.
- The tone and style the agent should use (formal, friendly, concise).
- Subjects or tasks the agent should decline or redirect.
- How the agent should handle unclear or ambiguous user input.
- Any escalation or handoff triggers.

Tip

Start with a clear, simple description of the agent's purpose and expand from there. You can update instructions iteratively as you test the agent's behavior.

Learn more in [Write agent instructions](../authoring-instructions). Some guidance in that article is specific to the standard harness's topic-based model.

You can also use instructions to help your agent decide whether it should delegate work to task agents or handle requests directly, and which model to use for delegated work. Learn more in [Use task agents](task-agents-overview).
