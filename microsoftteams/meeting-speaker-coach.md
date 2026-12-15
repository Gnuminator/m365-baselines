---
source: https://learn.microsoft.com/microsoftteams/meeting-speaker-coach
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "BcRYMCGE6NpVQ6WJfPL8wSx+sVE="
last_modified: Fri, 04 Dec 2026 08:59:12 GMT
learn_updated_at: 2026-07-09T19:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/meeting-speaker-coach
sha256: 46b1f29802c34d4f39cb02e0b2fdd3374504dbfbe930117c6ed916b8726a583f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Speaker Coach in Microsoft Teams meetings and events - Microsoft Teams

**APPLIES TO:**![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Meetings ![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Events

## Overview

Speaker Coach in Teams meetings and events processes a user's audio while they present, as well as the audio of all unmuted participants, providing private real-time feedback and suggestions for improvement. The user who turns on Speaker Coach receives a summary report of the feedback after the meeting or event, which only they can view. You don't have access to this data.

Note

In Teams events, Speaker Coach applies only to organizers, co-organizers, and presenters.

As an admin, you can manage whether users in your organization can use Speaker Coach during meetings and events.

To learn more about how your users use Speaker Coach, see [Speaker Coach in Microsoft Teams meetings](https://support.microsoft.com/teams/meetings-events/speaker-coach-in-microsoft-teams-meetings).

## Manage Speaker Coach by using PowerShell

You use PowerShell to manage Speaker Coach through the **`-AllowMeetingCoach`** parameter within the [Set-CsTeamsMeetingPolicy](/en-us/powershell/module/teams/set-csteamsmeetingpolicy) cmdlet. Or, you can create a new Teams meeting policy by using the [New-CsTeamsMeetingPolicy](/en-us/powershell/module/teams/new-csteamsmeetingpolicy) cmdlet and assign it to users.

Speaker Coach is on by default. To turn off Speaker Coach, run the following command:

```powershell
Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowMeetingCoach False
```
