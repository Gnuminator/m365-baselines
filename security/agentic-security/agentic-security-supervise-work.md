---
source: https://learn.microsoft.com/security/agentic-security/agentic-security-supervise-work
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "vvCIZ78rrPsCU4HE4gYSTfCYROA="
last_modified: Wed, 16 Dec 2026 00:14:07 GMT
learn_updated_at: 2026-12-03T18:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-supervise-work
sha256: 41de85ba34d6685a7476f073fb208147a92dd5bc5eb86fa30f2fc39a1c4f120a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Approve, reject, or stop agentic work in Microsoft Perception

Supervising agentic work in Microsoft Perception ensures agents operate within appropriate boundaries and take actions aligned with your security objectives. This article explains how to respond to agent requests, provide alternative guidance, and stop sessions when necessary.

## Understand waiting for input status

When an agent needs your input or approval before proceeding, the session status changes to **Waiting for input**. This status indicates that one or more agents have paused their work and are requesting:

- **Approval**: Permission to take a significant action, such as disabling a user account or isolating a device.
- **Additional information**: Clarification or additional context to continue the investigation.
- **Guidance**: Direction on which approach to take when multiple options are available.

Agents request input to ensure high-impact actions are reviewed by humans before execution and to stay aligned with your intent when uncertainty arises.

## Find sessions waiting for input

You can identify sessions waiting for input on the **Sessions** page:

1. Go to **Perception** &gt; **Sessions**.
2. Apply the **Status** filter and select **Waiting for input**.
3. The list displays all sessions in this state.

Tip

Check for sessions waiting for input regularly to avoid delays. Agents remain paused until you respond to their requests.

## Respond to an approval request

When an agent requests approval:

1. Go to the session detail page by selecting the session name from the **Sessions** list.
2. Select an **Agent task** with the waiting for input attention icon next to it in the session tasks list.
3. Review the agent's request message. The request includes:
    - **Action description**: What the agent wants to do.
    - **Context**: Why the agent is recommending this action.
    - **Response options**: Options to approve, reject, or otherwise direct the agent.

### Approve the action

If you agree with the agent's recommendation:

1. Select **Approve** in the conversation.
2. The agent proceeds with the action.
3. The session status returns to **In progress**.

### Reject the action

If you disagree with the agent's recommendation:

1. Select **Reject** in the conversation.
2. (Optional) Provide a reason for the rejection. This feedback helps the agent understand your decision.
3. The agent skips the proposed action and continues with other tasks.
4. The session status returns to **In progress**.

### Suggest an alternative

If you want the agent to take a different approach:

1. Select **Suggest an alternative** in the conversation.
2. Enter your alternative guidance. Be specific about what you want the agent to do instead. For example:
    - "Isolate the device instead of disabling the user account."
    - "Focus on investigating lateral movement before taking containment actions."
    - "Query logs from the past 14 days instead of the past 7 days."
3. Select **Submit**.
4. The agent evaluates your suggestion and determines how to proceed.

## How agents handle alternative suggestions

When you suggest an alternative:

1. The agent evaluates whether your suggestion is feasible given its capabilities and available data.
2. If the agent can implement your suggestion, it creates an updated plan and requests approval again. The new approval request includes the updated action based on your guidance.
3. If the agent cannot implement your suggestion (for example, it lacks the necessary tools or data), it explains why and may propose a different approach or request additional clarification.

You can continue providing guidance until the agent's plan aligns with your intent.

Tip

Be specific in your alternative suggestions. Vague guidance such as "try something else" makes it difficult for agents to understand your intent.

## Ask questions without changing active work

Use session chat to ask for clarification or additional details about existing work. Asking a follow-up question doesn't change the agent's current plan or rerun the playbook.

To change how an agent should proceed, respond to its request for input or use the available guidance controls:

- **Question**: Requests an explanation or additional detail about existing work.
- **Guidance**: Asks an agent to adjust its approach or continue in a different direction.
- **Approval**: Responds to an explicit request before an agent takes an action.

## Stop a session

If you determine a session is not progressing appropriately or is no longer needed, you can stop it.

To stop a session:

1. Open the session detail page.
2. Select **Stop**.
3. Review the warning message. Stopping a session:
    - Terminates all ongoing agent work immediately
    - Changes the session status to **Stopped**
    - Marks all unfinished agent activities as **Stopped**
    - Prevents the session from being resumed
4. Select **Stop session** to confirm.

Warning

Stopping a session cannot be undone. Use this action only when the session is no longer needed or is headed in the wrong direction.

### When to stop a session

Consider stopping a session when:

- **The agent is pursuing the wrong objective**: The agent misunderstood the initial instructions and is investigating an unrelated issue.
- **The session is redundant**: You discover another session or manual investigation already addressed the same issue.
- **The agent is stuck**: The agent repeatedly requests the same information or fails to make progress.
- **Priorities changed**: The incident or threat is no longer relevant due to new information or resolution through other means.

Warning

Stopping a session cannot be undone. Agents cannot resume their work after you stop a session. If you want the agent to try a different approach, suggest an alternative instead of stopping the session.

## Best practices for supervising agentic work

Follow these practices to supervise agents effectively:

### Respond promptly to approval requests

Agents remain paused until you respond. Delays in approval can slow down incident response and investigation timelines. Set up notifications or check the **Sessions Waiting on Input** widget regularly.

### Provide specific feedback

When you reject an action or suggest an alternative, include clear reasoning. Specific feedback helps agents learn and adjust their behavior.

### Use rejection sparingly

Frequent rejections may indicate the agent needs configuration changes or additional training. If you find yourself rejecting most requests from an agent, review the agent's settings or consult the agent's documentation.

### Trust high-performing agents

Agents with high approval rates and low error rates can be trusted with more autonomy. Consider reducing approval gates for these agents by working with your administrator to adjust agent settings.

### Review completed sessions

After a session completes, review the summary and artifacts to ensure the agent's work meets your standards. Use this review to identify patterns and improvement opportunities.
