---
source: https://learn.microsoft.com/microsoft-copilot-studio/requirements-sessions-management
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "jzt/pDYSjRf87AaIHF+VV2avl8A="
last_modified: Fri, 04 Dec 2026 02:35:22 GMT
learn_updated_at: 2026-08-03T14:59:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-sessions-management
sha256: 93f5c47ac0b725e20bea25f13aa8743749369c1c82d01a0b5664114d15618d9c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage sessions and capacity for the legacy Power Virtual Agents license - Microsoft Copilot Studio

Note

This section is for billed sessions in the legacy Power Virtual Agents license, which was available for purchase starting on December 1, 2023. This legacy license is no longer available for purchase starting on January 1, 2024.

A billed session is an interaction between a customer and an agent. It represents one unit of consumption. The purchase of a Copilot Studio license includes a specific number of billed sessions. Copilot Studio pools this capacity across the entire tenant. Your consumed capacity isn't reported at the tenant level. However, you can view consumption for individual agents.

A billed session begins when a user topic or premium functionality is triggered. A billed session ends when one of the following conditions is met:

- The user ends the chat session. When the agent doesn't receive a new message for more than 30 minutes, the session is considered closed.
- The session is longer than 60 minutes. The first message that occurs after 60 minutes starts a new session.
- The session has more than 100 turns. A turn is defined as one exchange between a user and the agent. The 101st turn starts a new session.
