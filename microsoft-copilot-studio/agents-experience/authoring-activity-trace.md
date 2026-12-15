---
source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-activity-trace
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "AatyKh92N9Qt4GJxmet7ox8M+C4="
last_modified: Fri, 04 Dec 2026 02:39:55 GMT
learn_updated_at: 2026-11-19T19:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-activity-trace
sha256: 3b76390583ee2c1295538c4433642e552c55f08d2eb66dfc9d64c715790b6382
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use the activity trace to debug your agent (Microsoft Copilot) - Microsoft Copilot Studio

The activity trace in agents powered by the Microsoft Copilot harness in Microsoft Copilot Studio shows you exactly how your agent processes each message. Use it to understand your agent's chain-of-thought reasoning, verify knowledge source attribution, confirm tool execution, and troubleshoot errors.

Note

The harness used to build this agent uses usage-based billing. Using, building, testing, and evaluating agents might consume Copilot Credits. Learn more in [Overview of usage-based billing](billing-credit-overview).

## Prerequisites

- An agent created with the Microsoft Copilot harness
- At least one test conversation in the **Preview** tab

## Open the activity trace

1. Open your agent in Copilot Studio and select the **Preview** tab.
2. Ensure the **Debug mode** toggle is on (the default maker view). The activity trace appears alongside the chat pane, showing processing details for each message.
3. Send a message to your agent. The trace updates in real time as the agent processes the message.

## Understand the trace

The activity trace displays a chain-of-thought (CoT) view of your agent's processing. Each step in the trace appears as a node that shows what the agent did and why.

### Node types

The trace can include the following node types:

| Node type | What it shows |
| --- | --- |
| **User message** | The message you sent to the agent. |
| **Agent response** | The agent's generated response. |
| **Knowledge** | A knowledge source the agent consulted for grounding. Rendered as a **Searched knowledge** collapsible card showing sources for each knowledge source accessed, and citation links when available. |
| **Ran action** | A connector or tool invocation rendered as a collapsible card showing the connector, filled input parameters, and delivery duration. |
| **Tool** | A tool the agent invoked to perform an action or retrieve data. |
| **Connector** | A connector the agent used to access external data. |
| **Flow** | An agent flow that was triggered. |
| **Skill** | A skill that was executed. |
| **Error** | An error that occurred during processing. |
| **Complete** | A green checkmark indicator shown at the bottom of the trace when all tool calls finish. |

### View node details

1. Select any node in the trace to expand its details.
2. Review the information shown, which can include:

    - The input the agent sent to the step
    - The output or result returned
    - Processing time and metrics
    - Error details if the step failed

## Debug knowledge source issues

When your agent uses knowledge to answer a question, the trace shows which sources it consulted:

1. Find the **Knowledge** node in the trace.
2. Review the source to see which knowledge sources the agent accessed.
3. Select a source to see the specific content retrieved.
4. Verify that the agent used the correct source and that the retrieved content is relevant.

If the agent used the wrong source or returned inaccurate information, check your knowledge configuration in the **Build** tab.

## Debug tool execution

When your agent invokes a tool, the trace shows the execution details:

1. Find the **Tool**, **Connector**, **Flow**, or **Skill** node in the trace.
2. Review the execution details, including the input parameters and output results.
3. Verify that the correct tool was invoked and that the results are as expected.
4. If a tool execution failed, review the error details in the node.

To reconfigure a tool, open the **Build** tab and locate the tool in your agent's configuration.

## Troubleshoot errors

When errors occur during processing, the trace highlights them:

1. Look for nodes marked with an error indicator in the trace.
2. Select the error node to view the error details, including the error message and context.
3. Common issues include:

    - Authentication failures for tools or connectors
    - Knowledge source access errors
    - Timeout errors for long-running tool calls
    - Content moderation flags
4. Address the root cause in the **Build** tab or **Settings**, then retest.

## Navigate from trace to the Build tab

The activity trace integrates with the **Build** tab for quick editing.

1. Select any source, tool, or component in the trace.
2. Copilot Studio navigates to the corresponding component in the **Build** tab.
3. Make your changes and return to the **Preview** tab to retest.

## Related information

- [Preview and test an agent](preview-overview)
- [Test an agent](authoring-test-bot)
- [Share your agent with others](authoring-share-agent)
- [Manage preview conversations](preview-history)
- [Monitor an agent](analytics-overview)
