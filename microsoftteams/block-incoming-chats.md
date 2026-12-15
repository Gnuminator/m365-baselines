---
source: https://learn.microsoft.com/microsoftteams/block-incoming-chats
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "T53KIdP/0V3M0sE1L0yCwguIarM="
last_modified: Fri, 04 Dec 2026 03:14:26 GMT
learn_updated_at: 2026-02-04T04:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/block-incoming-chats
sha256: f090278f8337801d66c3e7aa6caa3894b99462084d43a944aec5764fee274e76
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Allow users to block Microsoft Teams chat messages - Microsoft Teams

![Information icon.](media/info.png)**Some features described in this article require [Teams Premium](/en-us/MicrosoftTeams/enhanced-teams-experience).**

You can allow users to block new incoming chats from people in your organization. When someone initiates a chat, users who have this policy assigned to them can block that person. That person then can't communicate with the user. Users can also unblock people from their chat history.

This feature only affects 1:1 chats from other people inside your organization. (All users can [block chats from people outside your organization](https://support.microsoft.com/office/5b590992-c938-4ed9-933b-37ee1fb84d32).) This feature doesn't affect channel or meeting chats.

Users must be using the [Teams desktop client](teams-client-desktop-admin) or the web client to use this feature.

This feature requires Teams Premium.

Note

There is a known issue where blocking a user does not currently hide your presence status from the blocked user. While the blocked user cannot send messages, they may still be able to see presence information, such as Available or Away. We are actively working on a fix and will update this documentation as the improvement rolls out.

## Manage who can block new incoming chats

Configuring internal message blocking requires two admin controls:

- The **Priority account chat control** messaging setting determines if message blocking is available in your organization.
- The **Priority account chat control** messaging policy control determines if a user assigned to that policy can block new incoming chats.

To manage internal message blocking for your organization:

1. In the Teams admin center, expand **Messaging** and select **Messaging settings**.
2. Under **Advanced collaboration management**, set **Priority account chat control** to **On** or **Off**.
3. Select **Save**.

To manage internal message blocking for specific users or groups:

1. In the Teams admin center, expand **Messaging** and select **Messaging policies**.
2. Select the policy that you want to update or create a new one.
3. Set **Priority account chat control** to **On** or **Off**.
4. Select **Save**.

The messaging setting and the messaging policy must both be enabled for a user to be able to block new incoming chats.
