---
source: https://learn.microsoft.com/microsoftteams/native-chat-for-external-users
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "b8oRGnak8//qBZuSPuCQEA8wZzI="
last_modified: Wed, 09 Dec 2026 13:19:18 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/native-chat-for-external-users
sha256: e5b8b2e4a7d3bcdf75db6b5cae8f92a7ebabe76bd89d977a780d649047fbd90d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Teams chat experience when communicating with people outside the organization - Microsoft Teams

When a Microsoft Teams user is chatting with someone outside the organization, there are two possible chat experiences:

- Native chat - a chat experience that includes formatting, @mentions, emojis, etc.
- Text-only chat

Native chat is available when communicating with people in other Microsoft 365 organizations, provided both users are in [Teams only coexistence mode](setting-your-coexistence-and-upgrade-settings) and both are in the same cloud environment. It's also available when communicating with Teams users not managed by an organization (those using Microsoft accounts).

Text-only chat is available in all other chat experiences, including:

- Communicating with Skype for Business users
- Communicating with Skype users
- Communicating between cloud environments, such as GCC High to commercial cloud

The following table shows the chat experience users get when communicating between organizations, across clouds, and with unmanaged Teams accounts (people with personal accounts).

| Chat experience | Commercial | GCC | GCC High | DoD |
| --- | --- | --- | --- | --- |
| **Commercial** | Native | Native | Text only | Text only |
| **GCC** | Native | Native | Text only | Text only |
| **GCC High** | Text only | Text only | Native | Text only |
| **DoD** | Text only | Text only | Text only | Native |
| **Skype** | Text only | Not available | Not available | Not available |
| **Skype for Business Server** | Text only | Text only | Text only | Text only |
| **Unmanaged Teams accounts** | Native | Not available | Not available | Not available |

Note

In the 21Vianet environment, external chats between organizations within 21Vianet cloud are supported as native chats. Cross‑cloud chats between 21Vianet and Commercial organizations are supported as text‑only 1:1 chats.

## Teams chat experience while migrating from Skype for Business Server

Teams periodically checks the upgrade mode for people in other organizations, and when it finds them running Teams in the `TeamsOnly` upgrade mode, it prompts you to switch to a native Teams chat and lock the original chat.

When you switch to a native Teams chat, Teams doesn't merge the two conversations. Instead, you'll see both of the chats in your chat feed. The new, native-Teams chat is active, but the old, text-only chat is locked.

If you were having a native Teams chat with people in other organizations and then one of you gets switched out of the `TeamsOnly` upgrade mode, Teams locks the native Teams chat and gives you a link for a limited, text-only chat. You won't be able to continue in the native Teams chat. You can still read the native Teams chat, but you can't continue the conversation there.

If Teams finds an old text-only chat with this person, it revives that chat. Otherwise, Teams creates a new text-only chat.
