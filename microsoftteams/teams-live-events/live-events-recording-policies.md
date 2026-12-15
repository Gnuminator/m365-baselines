---
source: https://learn.microsoft.com/microsoftteams/teams-live-events/live-events-recording-policies
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "BTvwYbMqzJOK+ZUhex8XMd7oweo="
last_modified: Fri, 04 Dec 2026 08:59:57 GMT
learn_updated_at: 2026-02-03T14:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/teams-live-events/live-events-recording-policies
sha256: b29f90088eca7371699ab9c3215a25cd1d80e358e71e2e01f1899ee286f33d40
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Live events recording policies - Microsoft Teams

Important

Teams live events retired on June 30, 2026. Events scheduled before June 30, 2026 are supported through February 28, 2027. [Learn more about Teams live events retirement](https://go.microsoft.com/fwlink/?linkid=2347480).

We recommend transitioning to the unified Teams events experience, which provides a centralized way to set up and manage digital and hybrid events at scale. Organizers can use templates to schedule town halls and create events from scratch to tailor the experience. To learn more, see [Plan for Teams events](/en-us/microsoftteams/plan-events).

There are multiple ways for your users to record a Microsoft Teams live event. The recording policies that you, as an admin manage, determine the available recording options for your users. This article explains the different settings.

The recording options are set using the PowerShell command [Set-CsTeamsMeetingBroadcastPolicy](/en-us/powershell/module/teams/set-csteamsmeetingbroadcastpolicy).

## Scheduling and option behaviors

There are two organizer options while scheduling a live event recording:

- **Recording available for producers and presenters**

    - Recording file: Provides a recording file that producers and presenters can download after the event is over.
- **Recording available for attendees**

    - DVR: A digital video recorder (DVR) allows attendees to rewind and pause during the event
    - VOD: A video on demand (VOD) allows attendees to watch after the event is over

## Broadcast recording policy setting

As part of the broadcast policy, there's a setting that you can toggle to turn recording on or off for a live event.

| - | Recording available for producers and presenters | Recording available for attendees |
| --- | --- | --- |
| Always record | Disabled and selected | Enabled and selected |
| Organizer can record or not | Enabled and selected by default | Enabled and selected by default |
| Never record | Disabled and not selected | Disabled and not selected |

## Storage and persistence behavior

| Option | State | DVR | VOD | Recording |
| --- | --- | --- | --- | --- |
| Recording available for attendees | Selected | DVR is available and the Azure Media Services (AMS) asset is stored for 180 days | Attendee can access and watch the event |  |
|  | Not Selected | DVR is available and the AMS asset is stored for 180 days | Attendee won't get access into the event after it's over |  |
|  | Disabled (Not selected) | DVR is available and the AMS asset is deleted after the event | Attendee won't get access into the event after it's over |  |
| Recording available to producers and presenters | Selected |  |  | An MP4 is created and stored for 180 days |
|  | Not Selected |  |  | No file is created |

### Related topics

- [What is Teams live events?](what-are-teams-live-events)
- [Plan for Teams live events](plan-for-teams-live-events)
- [Configure live events settings in Teams](configure-teams-live-events)
- [Teams clouds meeting recording](../meeting-recording)
