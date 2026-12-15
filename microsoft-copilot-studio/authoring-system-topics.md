---
source: https://learn.microsoft.com/microsoft-copilot-studio/authoring-system-topics
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "eNMdZkD1Mv95wECam9Plt5bWy50="
last_modified: Fri, 04 Dec 2026 02:30:09 GMT
learn_updated_at: 2026-11-14T01:05:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-system-topics
sha256: d2c3e95ea5c0fa63dc1f9ea9411ead02172e257f53bce6b4777142fd27313169
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use system topics - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

System topics are common topics used in conversations with an agent.

System topics are configured to trigger at appropriate times in response to related events. However, you can manually trigger system topics by [redirecting](authoring-create-edit-topics#redirect-to-another-topic) a conversation to them. Some system events have trigger phrases that you can customize to fit your needs.

## System topics

# [Web app](#tab/webApp)
Unlike the topics you create, system topics are built into Copilot Studio. When you create an agent, the system automatically adds these topics to it. System topics help your agent respond to common events like escalation and provide essential behaviors like ending a conversation. You can't delete system topics, but you can turn off the ones you don't need.

Don't customize system topics until you're comfortable creating an end-to-end agent conversation.

#### System topic conditions and behaviors

This list describes the available system topics and explains what triggers them.

##### Conversation Start

- Greets users and introduces the agent and its capabilities.
- Triggers when an agent first engages with a user in conversation.

Note

For agents published to the Microsoft Teams channel, the **Conversation Start** topic runs *only once:* the first time a user adds the agent to Teams, even if they remove it and add it back. The reason for this behavior is that Teams uses the same conversation ID for every session with the agent.

##### Conversational boosting

- Creates generative answers from external data sources.
- Triggers when the agent can't find a match for the user query.

##### End of Conversation

- Confirms with customers that their query is answered.
- Triggers from a redirection. Call this topic from a custom topic when you're ready to end a conversation.

##### Escalate

- Informs customers if they need to speak with a human.
- Triggers when "talk to agent" is matched or the **Escalate system event** is called. For example, **Question** nodes can be configured to escalate if they don't receive a valid answer from the customer.

Note

For a Copilot Studio agent configured to [hand off to OmniChannel](configuration-hand-off-omnichannel), follow the instructions in [Hand off to a live agent](advanced-hand-off#configure-the-escalate-system-topic) to ensure proper handoff to Dynamics 365 Customer Service.

##### Fallback

- Informs users their query couldn't be matched to a topic and asks them to try again.
- Triggers when the agent can't match the user's question or message to a topic.

##### Multiple Topics Matched

- Also known as "did you mean".
- Prompts users to choose their intended topic and sets a system variable to identify the topic triggered.
- Triggers when a user's message closely matches multiple topics.

##### On Error

- Informs customers that a user error occurred. (This system topic doesn't handle *system* errors.) The message includes an error code, the conversation ID, and the error timestamp. Use these values later for debugging. If the conversation takes place in the test panel, a detailed [error message](/en-us/troubleshoot/power-platform/copilot-studio/authoring/error-codes) appears to help you diagnose the issue.
- Triggers when an error occurs during a conversation.

##### Reset Conversation

- Resets the conversation by clearing variable values and forcing the agent to use its latest published version.
- Triggers with a redirection.

Note

By default, this topic *doesn't* clear the conversation history. Some channels, such as Microsoft Teams, maintain extensive conversation history. If you want to clear the conversation history at some point in the conversation, you must use a **Clear variable values** node with the option **Conversation history for the current session**, in addition to the **Clear variable values** node that's already part of the **Reset Conversation** system topic. Learn more in [More control options for generative orchestration](advanced-generative-actions#more-control-options-for-generative-orchestration).

##### Sign in

- Prompts users to sign in when user authentication is enabled. Learn how to [add user authentication to topics](advanced-end-user-authentication).
- Triggers at the beginning of the conversation when users need to sign in, or when the conversation reaches a node that uses authentication variables.

# [Teams plan](#tab/teamsPlan)
The following table lists all system topics included in classic chatbots, their intended purpose, and a sample of their trigger phrases.

To see all trigger phrases for a system topic, open the topic to view them in the **Trigger phrases** panel.

| System topic | Trigger phrases | Purpose |
| --- | --- | --- |
| Greeting | hey, hello, good morning | Greet the user when a chat begins. |
| Thank you | thank you, thanks, ty | Acknowledge when the user thanks the bot. |
| Goodbye | goodbye, bye, have a great day | End the conversation when the user bids the bot farewell. |
| Start over | start over, restart, let's begin again | Start the conversation over and reset all [bot variables](authoring-variables-bot). |
| Escalate | talk to agent, escalate, can I talk to a human | Escalate to a live agent. Learn more in [Hand off to a live agent](advanced-hand-off). |
| End of Conversation | None | [Redirect](authoring-topic-management#redirect-to-another-topic) to this topic at the end of a conversation to give the user a [satisfaction survey](analytics-csat). |
| Confirmed Success | None | When the user responds "yes" to the end-of-conversation [satisfaction survey](analytics-csat). |
| Confirmed Failure | None | When the user responds "no" to the end-of-conversation [satisfaction survey](analytics-csat). |

Important

If the bot triggers any of these system topics, the conversation ends:

- End of Conversation
- Confirmed Success
- Confirmed Failure
- Goodbye
- Escalate
- Start over

---
