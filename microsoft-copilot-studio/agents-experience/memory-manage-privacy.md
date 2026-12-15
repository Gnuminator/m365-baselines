---
source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/memory-manage-privacy
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "gkLqv/HJyh/Y+pv7D8Kz8FphcA4="
last_modified: Fri, 04 Dec 2026 04:00:08 GMT
learn_updated_at: 2026-11-27T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/memory-manage-privacy
sha256: 14de9ce2cf39327c0d8e7dd72f7a4ddd062c03d18137dd7a5797156f08f63783
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Memory management and privacy (Microsoft Copilot) - Microsoft Copilot Studio

Note

Memory is rolling out for general availability. Memory might still be in preview in some regions.

Makers control whether an agent uses Memory. Makers and users can both review and remove what the agent remembers about them in the memory portal. This article explains how makers and users manage memory, what the memory portal does, and how memories are stored and retained.

Note

The harness used to build this agent uses usage-based billing. Using, building, testing, and evaluating agents might consume Copilot Credits. Learn more in [Overview of usage-based billing](billing-credit-overview).

## Manage memory as a maker

You control whether an agent uses Memory. You can review and manage the memories it stores while you build and test the agent.

### Turn Memory on or off

To turn **Memory** on or off:

1. Create or open the agent in Copilot Studio.
2. Select the **Build** tab.
3. In the components panel, use the **Memory** toggle to turn the feature on or off.

    ![Screenshot of the Memory toggle in Copilot Studio.](media/memory-overview/turn-memory-on.png)

Important

Turning **Memory** off stops the agent from saving or using memories. It doesn't delete stored memories right away.

### Review memories while you build

You can review what the agent remembers about you in the memory portal or in the test chat.

- **Memory portal**: Open the memory portal to see what the agent remembers about you while you build and test. You can open it from:

    - **Memory component**: In the **Build** tab, open the memory portal from the **Memory** component.
    - **First-run notice**: The first time you talk to the agent in the **Preview** tab, select **Manage memories** in the notice.

        [![Screenshot of the first-run memory notice with the Manage memories button.](media/memory-overview/memory-first-run-notice.png)](media/memory-overview/memory-first-run-notice.png#lightbox)
    - **Memory activity**: In the **Preview** tab, select **Memory portal** in the **Searched your memory** activity.

        [![Screenshot of the Searched your memory activity with the Memory portal link.](media/memory-overview/memory-portal-activity.png)](media/memory-overview/memory-portal-activity.png#lightbox)
- **Chat**: In the **Preview** tab, you can see, correct, or remove memories in chat the same way users do. Learn more in Manage memory as a user.

## Manage memory as a user

As a user, you can manage your memories through the memory portal and chat interactions.

- **Memory portal**: Open the memory portal to view, search, and delete your memories. You can open it from:

    - **First-run notice**: In Teams and Microsoft Copilot, the first time you talk to the agent, select **Manage memories** in the notice. The notice appears again if you reinstall the agent. It doesn't appear in Outlook email, Word, PowerPoint, or Excel.
    - **Memory activity**: In Microsoft Copilot, select **Memory portal** in the **Searched your memory** activity.
- **Chat**: In any channel, you can:

    - **See what the agent remembers**: Ask "Show me my memories," "What do you remember about me?", or "How do you know that?" The agent replies with an outline of the memories. If you want to see the specific file saved ask, "show me the specific text saved".
    - **Correct a memory**: Say specifically what changed. For example: "My usual board is now the release board. The old board is no longer current."
    - **Remove a memory**: Ask the agent to forget it.

After a correction or removal in chat, check the memory portal. If the outdated memory is still there, delete it in the portal. Deleting a memory doesn't delete the conversation history, so the original messages can still affect the current conversation.

## Memory portal

The memory portal shows the memories that an agent stored for the signed-in person. Makers and users use the same portal, and each person sees only their own memories. In the portal, you can:

- **View** the memories that the agent stored.
- **Search** for a specific memory.
- **Delete** an individual memory that is outdated or incorrect.
- **Delete all** memories that the agent stored for you.

[![Screenshot of the saved memories in the memory portal.](media/memory-overview/saved-memories.png)](media/memory-overview/saved-memories.png#lightbox)

## Data privacy and retention

- **User-level privacy**: Personal memories are visible only to that user. Makers and other users can't see them. Agents that have their own account use shared memory instead, which is available to everyone who works with the agent. Learn more in [Memory for agents with an account](authoring-agent-account#memory).
- **Storage isolation**: Memories are kept in Microsoft-managed storage, separated by tenant, environment, agent, and user.
- **Cross-channel availability**: Memory carries across supported channels for the same agent and user account.
- **Agent isolation**: One agent's memory isn't available to another agent. Memories can't be exported, imported, or moved between agents.
- **Retention**: Memories are deleted after 28 days of inactivity. The period starts from the last time the agent used a user's memories. Viewing memories in the portal doesn't reset the period. The retention period can't be extended, so users who use an agent infrequently should restate important context.

Note

To view users' memories, admins can submit a support ticket. Learn more in [Get support for Microsoft Copilot Studio](../fundamentals-support).

## Limitations and troubleshooting

Memory doesn't guarantee that the agent saves or recalls every detail, and Memory has no specific latency commitment. Verify important information against authoritative sources.

**Responses reflect information that doesn't appear in the memory portal**: The response might come from conversation history rather than memory, or the save might have failed. To investigate:

1. Confirm that **Memory** is turned on, and that you're checking the right user and agent.
2. Share a test preference that isn't sensitive.
3. Confirm that the preference appears in the portal.
4. Start a new conversation and confirm that the agent recalls it.

**Report an issue**: Record the environment, date, agent, channel, expected behavior, actual behavior, and whether the memory appears in the portal. Provide a minimal example that contains no sensitive content, and share it only through approved support channels.

## Related information

- [Memory (GitHub Copilot)](memory-overview)
- [How agents determine what to remember](memory-what-agents-remember)
- [Guide memory with agent instructions](memory-instructions)
