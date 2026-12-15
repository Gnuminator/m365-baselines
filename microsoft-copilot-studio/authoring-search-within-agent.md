---
source: https://learn.microsoft.com/microsoft-copilot-studio/authoring-search-within-agent
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "vrArxG2GS/kS380br0ctWKi3jhQ="
last_modified: Fri, 04 Dec 2026 11:27:19 GMT
learn_updated_at: 2026-10-15T01:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-search-within-agent
sha256: eea4712b4935b7122a4203dfc6ebc3a4fcc4d36d71e7b18fcb7907d06f661ecf
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Search within your agent - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

Important

This article includes information about *Azure Bot Service skills*, a code-based way to extend the capabilities of an agent in the standard harness. Azure Bot Service skills are different from:

- *Agent skills*, instruction-based skills that you add to agents powered by the GitHub Copilot or Customer Conversation harness. Learn more in [Skills overview for agents](agents-experience/skills-overview).
- *Plugin skills*, a capability that a Microsoft Copilot plugin can include. Learn more in [Skills as plugin capabilities](/en-us/microsoft-365/copilot/extensibility/plugin-type-skills).

You remember adding a specific message somewhere but you don't remember where? Instead of inspecting your topics and nodes one by one, use the search feature to locate elements within your agent.

## Open the search panel

Select the **Search your agent** icon ![](media/authoring-fundamentals/icon-search-20-pixels.png) at the top of most pages. Alternatively, use **Ctrl+J** (Windows) or **Command+J** (Mac). The search panel appears, listing recently updated elements of your agent. You can select any element from the list to go directly to the page where you created or used it in Copilot Studio. For example, selecting a topic takes you directly to the authoring canvas for this topic. Selecting a tool takes you directly to the configuration page for this tool.

## Search for an element by name

Enter the name of the element you're looking for, or part of its description, in the search box. For example, the name of a topic, the name of a variable, something you remember from a text or voice message in a node. When the element you're looking for appears in the search results, select it to go directly to the page where you created or used it. You can use the arrow keys on your keyboard to go up and down the list of results, and press Enter to go to the desired element.

## Use search filters

To limit the scope of your search, select the **Filter** icon ![](media/authoring-fundamentals/icon-filter.png) next to the search box, and select the types of element you're looking for:

- Knowledge
- Topics
- Tools
- Skills
- Entities

## Limitations

The global search feature doesn't yet support the following elements:

- Settings (except for Azure Bot Service skills and custom entities)
- Custom entity values, synonyms, and display name
- Agent details, such as the agent name, description, and instructions
- Agent triggers
- Trigger node name and topic trigger types
- Suggested prompts
- Child agents and connected agents
- Comments
