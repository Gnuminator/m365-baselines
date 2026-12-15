---
source: https://learn.microsoft.com/microsoftteams/teams-real-time-text
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "MgjGuOUkfKutQ8Kqpd1KeV51h94="
last_modified: Fri, 04 Dec 2026 09:00:00 GMT
learn_updated_at: 2026-07-09T19:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/teams-real-time-text
sha256: 75dec7312b14ad909612e0d63963d7494f378c5ef04593da0cc8e21167d51748
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage real-time text (RTT) in Teams for users in your organization - Microsoft Teams

**APPLIES TO:**![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png) Meetings ![Image of a x for no](/en-us/office/media/icons/cancel-teams.png) Events ![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png) 1:1 and group VoIP calls

## Overview

Real-Time Text (RTT) in Microsoft Teams allows participants to instantly send and see written messages on the screen during calls and meetings. RTT displays each character while participants type, which is beneficial for participants with accessibility needs and in situations where voice communication isn’t practical. Unlike chat, RTT messages are sent and received immediately, without participants taking any extra action to send. As an admin, you can manage whether your users can use RTT in Teams meetings, group calls, and 1:1 VoIP calls.

[![Screenshot of a Teams meeting where participants are using RTT.](media/real-time-text-meetings-small.png)](media/real-time-text-meetings-expand.png#lightbox)

## How it works

RTT messages are transmitted over dedicated data channels, allowing each character to be sent and received instantly. This real-time flow is essential for maintaining conversational fluidity. These data channels remain active throughout a call or meeting, ensuring continuous delivery of text. The user interface displays RTT content on the meeting screen, manages the message list, and handles input interactions based on when messages are finalized. When a call is placed on hold, the data channel is paused and resumes once the call continues. This setup ensures RTT messages are always visible and delivered in real time to all participants.

## Manage whether your users can use RTT in Teams meetings and group calls

You can use the Teams admin center or PowerShell to manage whether your users can use RTT in Teams meetings and group calls. **This policy setting is on by default.**

### Teams admin center for meetings and group calls

1. Open the Teams admin center.
2. Expand **Meetings** from the navigation pane.
3. Under **Meetings**, select **Meeting policies**.
4. Either select an existing policy or create a new one.
5. Navigate to the **Recording and transcription** section.
6. Toggle the **Real-time-text (RTT)** setting **On** (default) or **Off** .
7. Select **Save**

### PowerShell

To manage how users in your org use RTT in Teams meetings and group calls, use the **`- RealTimeText`** parameter within the PowerShell [**CsTeamsMeetingPolicy**](/en-us/powershell/module/teams/set-csteamsmeetingpolicy) cmdlet. To prevent users with this policy from using RTT in Teams meetings and group call, use the following script:

```PowerShell
Set-CsTeamsMeetingPolicy -Identity <policy name> -RealTimeText Disabled
```

## Manage whether your users can use RTT in Teams 1:1 VoIP calls

You can use the Teams admin center or PowerShell to manage whether your users can use RTT in Teams 1:1 VoIP calls. **This policy setting is on by default.**

### Teams admin center for 1:1 VoIP calls

1. Open the Teams admin center.
2. Expand **Voice** from the navigation pane.
3. Under **Voice**, select **Calling policies**.
4. Either select an existing policy or create a new one.
5. Toggle the **Real-time-text (RTT)** setting **On**(default) or **Off** .
6. Select **Save**

### PowerShell for 1:1 VoIP calls

To manage how users in your org use RTT in Teams meetings and group calls, use the **`- RealTimeText`** parameter within the PowerShell [**CsTeamsCallingPolicy**](/en-us/powershell/module/teams/set-csteamscallingpolicy) cmdlet. To prevent users with this policy from using RTT in Teams 1:1 VoIP calls, use the following script:

```PowerShell
Set-CsTeamsCallingPolicy -Identity <policy name> -RealTimeText Disabled
```

## User experience

- To see RTT in recordings, users must turn on captions.
- Users joining meetings from Microsoft Teams Rooms, can see, but can’t send RTT on the screen.

To learn more about the RTT experience for your users, see [Real-Time Text (RTT) In Microsoft Teams](https://support.microsoft.com/office/real-time-text-rtt-in-microsoft-teams-bd56f3ce-1ed6-4521-94a1-7244304b67f6).

## Feature support

### Supported

RTT is supported on the following platforms and types of meetings and calls:

- Meetings
- Group calls
- 1:1 VoIP calls
- Microsoft Teams Rooms meetings (Windows and Android)
- Mobile devices (iOS and Android)
- Compliance recordings
- Teams phone devices only in read-only mode.

### Not supported

RTT isn’t supported on the following platforms and types of meetings and calls:

- PSTN calls
- Emergency calling
- Events
- End to end encrypted meetings

## Data storage

RTT follows the same storage as transcription. To learn more, see [Teams meeting recording and transcript storage and permissions in OneDrive and SharePoint](tmr-meeting-recording-change).
