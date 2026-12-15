---
source: https://learn.microsoft.com/microsoft-copilot-studio/authoring-instructions
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "5TAGXYC97EdNqbrTI+eNBCVvWkE="
last_modified: Fri, 04 Dec 2026 03:02:30 GMT
learn_updated_at: 2026-12-04T01:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-instructions
sha256: 69fee505c5dc7b26b4fa49a36d26c6e165635090cb1dd274052226f2624e9cf1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Write agent instructions - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

Instructions are the central directions and parameters an agent follows. Agents depend on instructions to:

- Decide what resources (tools, knowledge, topics, or other agents) to call to address a user query or autonomous trigger.
- Fill inputs for any tool based on the available context.
- Generate a response to the end user.

An agent can't act on instructions to use tools, knowledge sources, other agents, or topics it doesn't have. You must first configure your agent with the appropriate tools, agents, and knowledge sources. For example, if you give an instruction for your agent to search a website's FAQ, the agent can't follow that instruction unless you add that FAQ as a knowledge source. Ensure that any instructions you give your agent are grounded in capabilities and knowledge you configured for your agent.

Important

Don't modify, override, or interfere with the system-defined citation format or behavior.

Avoid instructions that attempt to alter how citations are generated, structured, or displayed, including terms such as "citation" or "reference."

If you change or suppress citations, the orchestrator might not recognize them, might treat the response as model knowledge, and can omit results when [model knowledge is turned off](knowledge-source-settings#allow-ungrounded-responses). This behavior can cause valid outputs to be discarded and make it seem like the system isn't functioning.

## Add or change agent instructions

When you first [create an agent](authoring-first-bot), you configure instructions.

If you create an agent by using the natural language experience, Copilot Studio uses your description to generate relevant instructions for you. If you start with a blank agent, you can write instructions for your new agent directly.

You can also add and change instructions after creating an agent:

1. On the **Overview** page for your agent, find the **Instructions** section, and select **Edit**.
2. Add or change instructions. You can type instructions in plain text. At any point within the instructions, type a slash (`/`) to add a reference to a specific resource, such as a tool, a topic, another agent, a variable, or a Power Fx expression.

    [![Screenshot of the menu that appears when you type a slash in agent instructions.](media/authoring-instructions/instructions-add-object.png)](media/authoring-instructions/instructions-add-object.png#lightbox)
3. Test the changes by using the [test pane](authoring-test-bot) or [test payloads for triggers](authoring-trigger-event#test-a-trigger) for agents with triggers.
4. If you already published your agent, select **Publish** to update the published version.

## Writing great instructions

Note

- Avoid periods (`.`) in topic names that you use as tools.
- In agent instructions, select the topic you want from the slash (`/`) menu or from the matching suggestions instead of manually entering the name of a topic.

The agent orchestrator uses the names and descriptions of tools, topics, agents, and knowledge sources to determine which ones to call and when. Before you add instructions to call tools and knowledge sources for your agent, make sure you follow the [best practices for authoring descriptions](advanced-generative-actions#authoring-descriptions) for each tool, agent, topic, and knowledge source.

If your agent needs to call a specific agent object, you can name the object in your agent instructions. You can reference the following objects:

- [Knowledge sources](knowledge-copilot-studio)
- [Tools](add-tools-custom-agent)
- [Topics](analytics-topic-details)
- [Agents](authoring-add-other-agents)
- [Variables](authoring-variables)
- [Power Fx expressions](advanced-power-fx)

Type a slash (`/`), and then select the object from the menu that appears. You can also start typing the name of the object to see matching suggestions.

How you write instructions depends on the type of agent and your goals for the agent. Learn more in [Configure high-quality instructions for generative orchestration](guidance/generative-mode-guidance).
