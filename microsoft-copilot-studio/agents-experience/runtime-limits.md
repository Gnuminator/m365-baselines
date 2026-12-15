---
source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/runtime-limits
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Kq02cfVo+ZnhFMUS40pq8Dh7eSQ="
last_modified: Fri, 04 Dec 2026 03:38:37 GMT
learn_updated_at: 2026-11-27T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/runtime-limits
sha256: c5e1b7eb79a8fa527d892596af4360dbe1361233af62eca0cebe19804f3d9ea7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Agent runtime limits (Microsoft Copilot) - Microsoft Copilot Studio

Agents powered by the [Microsoft Copilot harness](../harnesses-overview#microsoft-copilot-harness) run each user message as a *turn*. A turn can include many model calls and tool calls. To keep turns reliable, the service applies limits to how long a turn runs, how many tool calls it makes, and how much conversation history the agent keeps. This article describes those limits and what you see when a limit is reached.

Note

The harness used to build this agent uses usage-based billing. Using, building, testing, and evaluating agents might consume Copilot Credits. Learn more in [Overview of usage-based billing](billing-credit-overview).

## Turn and tool time limits

The values in the following table are the service defaults. Microsoft manages these values and can change them.

| Limit | Default value | What happens when reached |
| --- | --- | --- |
| Turn duration | 90 minutes | About 60 minutes into a turn, the agent is steered to wrap up and give a final answer. At 90 minutes, the service stops the turn. |
| Tool calls per turn | 200 | The agent stops calling tools and the turn ends. |
| Tool call timeout | 120 seconds | The service cancels the tool call and returns an error result to the agent. |
| Workflow tool timeout | 300 seconds (5 minutes) | The workflow tool call times out and the agent receives an error. |
| Connected agent tool-result timeout | 600 seconds (10 minutes) | The tool call times out and the calling agent receives an error. The connected agent has 90 minutes to respond, but the tool-result timeout is 10 minutes. |
| Foundry agent timeout | 120 seconds | The call to the external agent times out and the agent receives an error. |
| Agents SDK agent timeout | 120 seconds | The call to the external agent times out and the agent receives an error. |
| A2A agent timeout | 120 seconds | The call to the external agent times out and the agent receives an error. If the task is still running after about 135 seconds of status checks, the agent receives a "still processing" status instead of an error. |
| Messages kept in the conversation window | 100 messages | The agent drops the oldest messages from its working history, so it can forget details from early in a long conversation. |

The tool call timeout is the default for an ordinary tool call, such as a connector call or a knowledge search. The timeouts for workflow tools, connected agents, and external agents are longer.

If a request regularly reaches one of these limits, break the work into smaller requests. To look up a reference code that appears with a failed turn, such as `MCS-4063`, see [Error codes reference for agents](troubleshooting-error-codes).

## Streaming limits in Microsoft Teams and Microsoft Copilot

Agents stream responses as the agent writes them. In Microsoft Teams, streaming has the following limits:

- **Personal chats only**: Streaming applies to one-on-one personal chats. In group chats and channels, the agent sends answers as ordinary messages.
- **Update rate**: Teams accepts about one streaming update per second. The service groups text together so each update stays within that limit.
- **Two-minute limit**: Teams ends a streamed response after two minutes, even if the agent is still working.
- **Stop**: If a user selects **Stop** on a streaming response, Teams ends the stream.

If a response runs past the two-minute limit, the service sends the complete answer as a regular message instead of finishing the stream. The text that already streamed can remain on screen, so the answer can appear twice. If a long tool call uses up the time before any answer text arrives, you might see a stopped response followed by the answer in a separate message. Either way, the full final message is still delivered.

Microsoft Copilot doesn't use the Teams streaming session, so the Teams limits in this section don't apply to it.

## Related information

- [Preview and test an agent](preview-overview)
- [Error codes reference for agents](troubleshooting-error-codes)
