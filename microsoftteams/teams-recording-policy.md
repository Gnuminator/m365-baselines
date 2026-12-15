---
source: https://learn.microsoft.com/microsoftteams/teams-recording-policy
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "GEI/TQ1HgDb1k/Gp6DJX5BPJt6g="
last_modified: Fri, 04 Dec 2026 02:37:02 GMT
learn_updated_at: 2026-11-17T03:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/teams-recording-policy
sha256: a86602e1541af5a4202e60f4fec623338027c67ed3b62c56305b9523c35fe1d2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Introduction to recording Microsoft Teams calls, meetings, and events - Microsoft Teams

**APPLIES TO:**![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Meetings ![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Events ![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png) Calls

## Overview

In Microsoft Teams, your users can record calls, meetings, and events to reference later and share with others. Communications can also be automatically preserved for industry compliance reasons. Recordings capture media shared during the session (audio, video, and screen sharing activity), and are stored according to your policies.

There are two recording features that can be enabled with policy:

- **Convenience recording**: An ad-hoc recording of a call, meeting, or event that a user starts and manages. For an overview of convenience recording, see [Overview- Recording and transcription for Teams meetings and calls](recording-transcription-overview).
- **Compliance recording**: Calls, meetings, and events that are automatically recorded without user intervention and owned by the company, using a third-party solution.

The following table compares convenience and compliance recording.

| Property | Native convenience recording | Third-party compliance recording |
| --- | --- | --- |
| Recording initiator | Licensed Teams user, enabled with meeting / calling policy | Admin (system) |
| Storage and access owner | [Meeting storage and permissions](tmr-meeting-recording-change) | Admin / compliance officer |
| Participant notification enforced | Yes | Yes |
| Participant consent supported | Yes | No |
| Media recorded | Voice, video, screen share, PPT Live | Voice, video, screen share |
| Retention policy | [Meeting storage and permissions](tmr-meeting-recording-change) | Configurable with partner solution |
| Recording policy | Configurable with Teams admin center (Meeting, Calling, and Events policy settings) | Configurable with user policy |
| Audio only supported | Yes | No |

#### Considerations

- Guests can't initiate convenience recordings.
- Users in trusted organizations can't initiate convenience recordings when they join meetings in your organization.
- Users in trusted organizations can initiate convenience recordings of unscheduled, 1:1 calls originated by either party. If they initiate, the recording adheres to the calling policy defined in the trusted organization's tenant.
- Users assigned with Edu A1 license only, can record manually but can't use meeting options to auto-record.

Meeting recordings don't capture:

- More than four people's video streams at once
- Whiteboards and annotations
- Shared notes
- Content shared by apps
- Videos or animations embedded in PowerPoint Live presentations
- Multi-screen share
- Attendee video streams in events [optimized for large audiences](plan-events) and in live events

Calls in Teams are unscheduled, peer-to-peer Teams client sessions (encompassing internal and external Teams users). In convenience recording, policy scope for calls includes Teams PSTN calls, if the user has one of the following licenses: Microsoft 365 E5, Office 365 E5, or Microsoft/Office 365 E3 with Teams Phone Add-on license.

Tip

To learn more about recording options that you might allow your users to control, see [Record a meeting in Microsoft Teams](https://support.microsoft.com/office/record-a-meeting-in-microsoft-teams-34dfbe7f-b07d-4a27-b4c6-de62f1348c24).

## Audio announcements for recording and transcription

For recording and transcription in Teams meetings and VoIP calls, you can enable audio announcements to notify participants when recording or transcription starts. These policy-controlled announcements are off by default. Whether a user hears an announcement depends on that user's assigned meeting or calling policy.

You can configure the policies for your organization or assign custom policies to specific users or groups. For configuration steps, supported clients, and PSTN exclusions, see [Audio announcements for recording and transcription](manage-meeting-recording-options#audio-announcements-for-recording-and-transcription).

## Managing recording policies

For more specific details on convenience and compliance recording, see the following resources.

| Meeting convenience recording | Call convenience recording | Meeting and call compliance recording |
| --- | --- | --- |
| [Manage Teams recording policies for meetings and events](meeting-recording) | [Manage Teams recording policies for calls](call-recording-transcription-captions) | [Third-party compliance recording for Microsoft Teams calls, meetings and, call queues](teams-recording-compliance) |

### Related articles

- [Teams settings and policies reference](settings-policies-reference)
- [Overview- Recording and transcription for Teams meetings, events, and calls](recording-transcription-overview)
