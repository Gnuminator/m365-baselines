---
source: https://learn.microsoft.com/security/agentic-security/agentic-security-chat
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "AvEJgysQSszStw2LsSJSJqF1F28="
last_modified: Wed, 16 Dec 2026 00:10:47 GMT
learn_updated_at: 2026-12-03T18:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-chat
sha256: 78223290595605dd5ffbaa2cc54216617e51122937d9dd21f1ae86b59a2f1e6f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Interact with Microsoft Perception using chat

Chat is the conversational interface for working with Microsoft Perception. You can ask questions, start and monitor playbook sessions, review their outputs, and continue a session-specific conversation.

Chat is available in the following contexts:

- **Perception Chat** provides the full conversational experience for asking questions, starting playbooks, and tracking sessions started from the conversation.
- The **context-aware side panel** lets you open Chat while viewing a risk, session, alert, or other supported content. Perception can use the content in view as context.
- **Session chat** provides one conversation for continuing work on a specific session and its outputs. For more information, see [Work with a session](agentic-security-session-details).

## Access chat

You can access Perception chat in the following ways:

- In the navigation pane, select **Perception** &gt; **New Chat** to open a full-page chat view.
- Select the **Perception** icon at the top right of the screen from a supported portal page to open the context-aware side panel.

Chat provides a single entry point, with no switch between Microsoft Security Copilot and Perception. Direct questions and capabilities that were previously available in Copilot Chat don't consume security compute units (SCUs). When Chat suggests a Perception playbook, you choose whether to start it. SCUs are consumed only after you explicitly start the playbook, which creates agentic work in a separate session. Before you start, Chat identifies the playbook as a Perception capability that consumes SCUs.

## The New Chat screen

When you open chat, a welcome screen appears with:

- **A free-text input field** - ask a question or describe the task you want to perform in plain language. For example: *"Find the most important incident that hasn't been investigated yet and investigate it."*
- **Suggestion cards** - a set of cards representing suggested actions and available playbooks, each with a short description of what it does. Select a card to use it directly without typing.
- **Show more** - expands the full list of suggestion cards.

Note

AI-generated content may be incorrect. Check for accuracy.

## How Perception identifies a playbook

When your request requires agentic work, Perception identifies the most appropriate playbook. It presents a **playbook card** in the chat that includes:

- The matched playbook name and the number of agents involved
- A description of what the playbook does
- An **Input selected** section showing any inputs Perception identified or inferred from your message - for example, a related threat intelligence article or outbreak

## Run the playbook

After you select **Run playbook**, the session starts and Perception displays live progress inline in Chat:

- The playbook name and elapsed time
- The current step (for example, *Step 1/5: Threat Intelligence*)
- Agent activity showing which agents are queued or running

When the session is underway, Perception provides a confirmation message that includes the **Session ID** and a link to the session.

The session appears in the conversation while it runs. The session card shows current progress, participating agents, and available outputs. You can remain in Chat while the session runs or open the full session page for additional details.

## View and discuss playbook outputs

When a playbook produces an output, you can open and review it directly from Chat. The output appears alongside the conversation, so you can continue asking questions without leaving Chat or restating its content. Perception uses the selected output and session history as context for the conversation.

## Follow up with Ask anything

While the session is running or after it completes, use the **Ask anything** field at the bottom of Chat to continue the conversation. Ask about progress, findings, recommendations, or a selected output.

Only some participating agents support follow-up questions. When a supported question requires input from a participating agent, Perception sends it to the relevant agent and identifies which agent provided the response.

If a question isn't supported or falls outside the session context, Perception explains the limitation or asks you to clarify the request.
