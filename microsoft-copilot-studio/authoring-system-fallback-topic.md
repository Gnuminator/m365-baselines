---
source: https://learn.microsoft.com/microsoft-copilot-studio/authoring-system-fallback-topic
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ViSJPu5G7uQlLRr7twUI1TMMCW8="
last_modified: Fri, 04 Dec 2026 02:42:02 GMT
learn_updated_at: 2026-11-14T01:05:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-system-fallback-topic
sha256: 6b3dee595d0bc7a837d729327781a07e4fc16b53650344452b415f33e2450026
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure the system fallback topic - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

Important

This article includes information about *Azure Bot Service skills*, a code-based way to extend the capabilities of an agent in the standard harness. Azure Bot Service skills are different from:

- *Agent skills*, instruction-based skills that you add to agents powered by the GitHub Copilot or Customer Conversation harness. Learn more in [Skills overview for agents](agents-experience/skills-overview).
- *Plugin skills*, a capability that a Microsoft Copilot plugin can include. Learn more in [Skills as plugin capabilities](/en-us/microsoft-365/copilot/extensibility/plugin-type-skills).

During a conversation, a Microsoft Copilot Studio agent [triggers the appropriate topic](authoring-create-edit-topics) based on the user's input. If the agent can't determine the user's intent, it prompts the user again. After two prompts, the custom agent escalates to a live representative through a system topic called **Escalate**.

You can customize how the agent behaves when user input doesn't trigger any topic. For example, you can build a catchall topic to capture unrecognized user intent, create a topic to call back-end systems, or route a topic to existing services.

Customize the fallback topic and behavior in the default system **Fallback** topic.

A fallback topic triggers **On Unknown Intent** to capture the unrecognized input.

## View the default system fallback topic

1. Open your agent in Copilot Studio.
2. At the top of the page, select **Topics** &gt; **System**, then open the **Fallback** topic. The topic has a condition to ask the user no more than twice to rephrase their question. If the agent still doesn't understand the question, the conversation is redirected. The redirection causes the **Escalate** system topic to trigger.

    [![Screenshot showing the fallback topic flow.](media/authoring-system-fallback-topic/fallback-topic-flow.png)](media/authoring-system-fallback-topic/fallback-topic-flow.png#lightbox)

Note

In classic agents (Teams plan), there's no default system fallback topic. But you can always create one.

## Customize the system fallback topic

You can customize this topic like any other [system topic](authoring-system-topics). You can also use [variables](authoring-variables), such as `UnrecognizedTriggerPhrase`, that store the user's input if the agent can't understand.

For example, you can use a variable as an input and pass it to a [Power Automate flow](advanced-flow) or [Azure Bot Service skill](advanced-use-skills).

Note

Since the fallback topic captures unknown content from the user, it doesn't have any trigger phrases.
