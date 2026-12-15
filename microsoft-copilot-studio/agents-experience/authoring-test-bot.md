---
source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-test-bot
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "yCHse3jECRX0JsKZnlC82FZXqRE="
last_modified: Fri, 04 Dec 2026 02:39:35 GMT
learn_updated_at: 2026-11-19T19:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-test-bot
sha256: 734dd15d00c0ea24d1c0609d90b10329a8a1148e4658ca0769cb646386303baa
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Test your agent (Microsoft Copilot) - Microsoft Copilot Studio

Use the **Preview** tab in agents powered by the Microsoft Copilot harness in Microsoft Copilot Studio to interactively test your agent before you publish it. Interactive testing lets you verify your agent's responses, check knowledge source accuracy, and confirm that tools and skills work correctly.

Note

The harness used to build this agent uses usage-based billing. Using, building, testing, and evaluating agents might consume Copilot Credits. Learn more in [Overview of usage-based billing](billing-credit-overview).

## Prerequisites

- An agent powered by the Microsoft Copilot harness
- At least basic instructions configured for your agent

## Start a test conversation

1. Open your agent in Copilot Studio.
2. Select the **Preview** tab.
3. Type a message in the chat input at the bottom of the preview pane and press **Enter** or select the send button.
4. Review the agent's response. The agent processes your message using its instructions, knowledge sources, and available tools.
5. Continue the conversation to test multi-turn interactions.

Tip

Use the suggested prompts that appear in the preview pane to quickly test common scenarios. These prompts are derived from the conversation starters configured in your agent's settings.

## Test specific capabilities

### Test knowledge responses

1. Ask your agent a question that it can answer by using one of its knowledge sources.
2. Review the response for accuracy and completeness.
3. Turn **Debug mode** off and on to switch between the maker view and the end user view of the preview.
4. Check that citations and source attributions are correct.

### Test tool invocations

1. Ask your agent to perform a task that requires a tool (for example, looking up data or performing an action).
2. Review the response to confirm the agent invoked the tool correctly.
3. In the activity trace, verify the tool execution node to see the tool that was called and the result it returned.

## Edit your agent while testing

You don't need to stop a conversation in the **Preview** tab to change your agent. When you edit your agent in the **Build** tab during an active conversation:

- The turn in progress continues to use the agent's previous configuration until it finishes.
- The next turn automatically picks up your changes. You don't need to start a new conversation.
- On the next turn, structural changes such as adding a new tool, changing the model, or turning on Memory apply the same way.

Use this pattern to iterate quickly: send a message, review the response, make a small change in the **Build** tab, send a follow-up message, and compare. If a change ever fails to take effect after a couple of turns, start a new conversation to ensure you're testing against a fresh state.

## Turn on debug mode

To see detailed information about how your agent processes each message:

1. In the **Preview** tab, turn on **Debug mode** to use the maker view. The reasoning card appears within the chat messages, showing the agent's chain-of-thought processing steps for each interaction. The reasoning card is expanded by default in the maker view.
2. Select the reasoning card within a chat message to expand or collapse the chain-of-thought details for that response.

## Provide feedback on responses

1. Below any agent response, select the thumbs up or thumbs down icon to open the feedback popover.
2. Enter a written comment describing the issue or positive behavior.
3. Submit the feedback. Use this feedback to track quality patterns as you iterate on your agent.

## Start a new conversation

To reset the conversation context and start fresh:

1. Select **New chat** in the preview header.
2. The current conversation is saved to your conversation history.
3. A fresh conversation starts with no prior context.

## Related information

- [Preview and test an agent](preview-overview)
- [Use the activity trace to debug your agent](authoring-activity-trace)
- [Manage preview conversations](preview-history)
- [Evaluate an agent](analytics-agent-evaluation-intro)
- [Share your agent with others](authoring-share-agent)
- [Preview and test an agent (Customer Conversation)](preview-test-customer-conversation)
