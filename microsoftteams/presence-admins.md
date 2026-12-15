---
source: https://learn.microsoft.com/microsoftteams/presence-admins
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "zPr6xTxAIDFLIqI1faVYzaPsMgY="
last_modified: Wed, 09 Dec 2026 13:05:13 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/presence-admins
sha256: 349c9685db5e747084b7859197a3103275d4e939167ada09fd3b401fe5bf5e21
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# User presence in Teams - Microsoft Teams

Presence is part of a user's profile in Microsoft Teams (and throughout Microsoft 365). Presence indicates the user's current availability and status to other users. By default, anyone in any organization using Teams can see (in nearly real time) if other users are available online.

For details about Teams user profiles on different platforms, see also [Teams features by platform](https://support.microsoft.com/office/teams-features-by-platform-debe7ff4-7db4-4138-b7d0-fcc276f392d3).

## Presence states in Teams

| User-configured | App-configured |
| --- | --- |
| ![Solid green check mark, indicates Presence Available.](media/presence_available.png) Available | ![Solid green check mark, indicates Presence Available](media/presence_available.png) Available |
|  | ![Open green check mark, indicates available oof.](media/presence_available_oof.png) Available, Out of Office. Note: Out of office is automatically set for the periods of time where the user sets "automatic replies." If the user is using Teams during these periods of time, the user's presence is shown alongside the Out of Office indicator. |
| ![Solid red circle, indicates Busy.](media/presence_busy.png) Busy | ![Solid red circle, indicates Busy](media/presence_busy.png) Busy |
|  | ![Solid red circle, indicates Busy in a call.](media/presence_busy.png) In a call |
|  | ![Solid red circle, indicates Busy in a meeting.](media/presence_busy.png) In a meeting |
|  | ![Open red circle, indicates Busy.](media/presence_busy_oof.png) In a call, out of office |
| ![Red circle with white line, indicates Do Not Disturb.](media/presence_dnd.png) Do not disturb |  |
|  | ![Red circle with white line, indicates Presenting.](media/presence_dnd.png) Presenting |
|  | ![Red circle with white line, indicates Focusing.](media/presence_dnd.png) Focusing. Focus occurs when users schedule focus time in MyAnalytics/Insights in their calendars. |
| ![Yellow clock icon, indicates away.](media/presence_away.png) Away | ![Yellow clock icon, indicates away.](media/presence_away.png) Away |
|  | ![Yellow clock icon, indicates away](media/presence_away.png) Away Last Seen *time* |
| ![Yellow clock icon, indicates away, be right back.](media/presence_away.png) Be right back |  |
| ![Gray circle with x, indicates Offline.](media/presence_offline.png) Appear offline | ![Gray circle with x, indicates Offline](media/presence_offline.png) Offline. When users aren't logged in on any of their devices for a few minutes, they appear offline. |
|  | ![Open gray circle, indicates status unknown.](media/presence_unknown.png) Status unknown |
|  | ![Purple circle with arrow, indicates Out of office.](media/presence_oof.png) Out of Office. Out of Office is used when an automatic reply is set or your calendar has an event set to show as "Out of Office." |

The order of statuses, from most available to least available, is:

1. Available
2. Busy
3. In a meeting
4. In a call
5. Do not disturb
6. Be right back
7. Away
8. Offline

Note

For users whose mailbox is hosted on-premises, presence delays of one hour (maximum) are expected.

## Automatic status settings

Normally, a user's status is based on user activity (whether they're **Available** or **Away**); on the state of the Teams app (for example, whether they're **In a call** or **Presenting**); and on their Outlook calendar (for example, whether they're **In a meeting**).

A user who isn't logged in to Teams on any device is **Offline**. Otherwise, their presence depends on whether they're logged in on a computer or on a mobile device:

- On a computer, a user's presence becomes **Away** automatically if they're inactive for a few minutes or if the computer is locked; and it becomes Offline when the computer enters sleep mode.
- On a mobile device, a user's presence becomes Away whenever the Teams app is in the background, and then becomes **Offline** after 24 hours of inactivity.

If a user is logged in to Teams on two or more devices (for example, on both a desktop computer and on a phone), then the device where they were active most recently determines their presence. Imagine a user is on both a computer and a mobile device, and they're currently working on the computer. Their presence comes from the computer. When they disconnect on the computer, their presence then comes from the status of the mobile device.

Call queues can use presence to route calls to agents. For more information, see [Create a Call Queue in Microsoft Teams](aa-cq-setup-call-queue).

## Manual status settings by users

Users can manually select a status as follows:

- Users in a call or in a meeting can select any status, and it lasts during the call or the meeting.
- Otherwise, users can select any status that is less available than the automatically calculated status. (For example, if a user's calculated status is **Do not disturb**, they could choose a status of **Away** but not **Available**.)

Users can set a duration for the presence that they set manually. If a user doesn't set a duration, their presence remains manually set as follows:

- Indefinitely if it's **Appear offline**
- For 1 day if it's **Busy** or **Do not disturb**
- For 7 days if it's any other status

## Notifications and Do not disturb

Users receive all chat messages regardless of their presence. If a user is offline when someone sends them a message, the chat message appears in Teams the next time they come online. If a user is in a **Do not disturb** state, they still receive chat messages, but banner notifications aren't displayed.

Users receive calls in all presence states except for Do not disturb, in which case incoming calls go to voicemail.

Users can add people to a priority access list by going to **Settings** &gt; **Privacy** in Teams. If they do, messages from these people display banner notifications as normal for that user. Even if the user is in a **Do not disturb** state, the user still receives calls from these people.

## Privacy settings

By default, your presence status is visible to all users globally.

You can customize [external access settings](trusted-organizations-external-meetings-chat) to control whether users can collaborate and share presence information with all external organizations, only specific organizations, or no external organizations.

Additionally, you can enable privacy mode. When privacy mode is enabled, presence is never shared outside your organization, regardless of your external access settings.

Privacy mode can be managed using the [Microsoft Teams PowerShell Module](teams-powershell-overview). To enable privacy mode, run the following command:

```powershell
Set-CsPrivacyConfiguration -Identity global -EnablePrivacyMode $True
```

To disable privacy mode, use the following command:

```powershell
Set-CsPrivacyConfiguration -Identity global -EnablePrivacyMode $False
```

Changes to privacy mode settings may take several hours to propagate.

## Admin settings in Teams compared to Skype for Business

The following admin settings Skype for Business are different in Teams:

- Client Do Not Disturb and Breakthrough features are always enabled for users in Teams.
- Calendar integration (includes out of office and other calendar information) is always enabled for users when Teams is integrated with Outlook.
- The *Last seen* or *Away since* indicator is always enabled for users in Teams if the organization also uses Skype for Business.

Note

The ability of a Teams admin to customize these settings isn't currently supported.

## Admin settings in Teams compared to Microsoft Outlook

Teams presence in Outlook is supported on the Outlook 2013 desktop app and later for contacts in the same organization.

If the upgrade mode policy of the user account is set to TeamsOnly, Outlook talks to Teams to get presence. If the user account isn't set to TeamsOnly, then Outlook talks to Skype for Business.

## Coexistence with Skype for Business

See [Coexistence with Skype for Business](coexistence-chat-calls-presence) for details on how Teams presence functions when your organization also uses Skype for Business.
