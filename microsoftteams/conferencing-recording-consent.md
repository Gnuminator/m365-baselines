---
source: https://learn.microsoft.com/microsoftteams/conferencing-recording-consent
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "HPLvBFSq/krtCdUFfrQnSiwrLJY="
last_modified: Fri, 04 Dec 2026 08:58:17 GMT
learn_updated_at: 2026-10-29T14:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/conferencing-recording-consent
sha256: 1e659f9f29ad3a19ed6e37fc798ab748a08a640bb97d96f9086c46c173c99bb1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Explicit recording and transcription consent for Audio Conferencing - Microsoft Teams

Explicit recording and transcription consent for Microsoft Teams Audio Conferencing lets you, as an admin, control whether meetings created by organizers with this policy can require participants to explicitly consent to being recorded and transcribed.

When the explicit recording and transcription policy is enabled, all participants are muted once the meeting recording or transcription starts. Once a participant decides to un-mute, they’re prompted to provide consent. To consent to be recorded and transcribed, participants can select controls on their dial pad.

## Recording types

Explicit recording consent includes two recording types:

**Compliance recording:** Compliance recording is a policy-based feature that requires users with an assigned admin recording policy to have all their calls and meetings recorded. To learn more about compliance recording, see [Introduction to Teams policy-based recording for calling and meetings](teams-recording-policy).

**Convenience recording:** Users initiate convenience recording, which is the regular meeting recording. To learn more about convenience recording, see [Record a meeting in Microsoft Teams](https://support.microsoft.com/office/record-a-meeting-in-microsoft-teams-34dfbe7f-b07d-4a27-b4c6-de62f1348c24).

## Configure explicit recording and transcription consent for Audio Conferencing

You must use PowerShell to configure explicit recording and transcription consent for users or groups in your organization. PowerShell must be installed on your machine to manage this policy. For instructions on installing PowerShell on Windows, Mac, or Linux for the first time, see [Install PowerShell on Windows, Linux, and macOS - PowerShell](/en-us/powershell/scripting/install/installing-powershell).

For scripts to enable explicit recording and transcription consent for Audio Conferencing, see [Manage explicit recording and transcription consent through PowerShell](meeting-recording#manage-whether-meetings-require-participant-agreement-for-recording-and-transcription).

## Recording consent dial pad controls

To select their recording and transcription preferences, your users can use the following selections on their dial pad:

**1** - Give consent to being recorded and transcribed in a call and un-mute their microphone.

**2** – Deny recording and transcription, and remain muted.

\***5** – Raise Hand in Meeting

\***6** – Unmute themselves

### Example scenarios

This list provides examples of how your users can apply the recording and transcription consent dial pad controls, depending on their scenario:

**Scenario 1:** Recording or transcription starts before the user joins the meeting (as a participant or meeting organizer)

- The user can press **1** to consent to being recorded or transcribed and join the meeting unmuted, or press **2** to decline consent and join the meeting muted.

**Scenario 2:** Recording or transcription starts after the user joins the meeting (as a participant or meeting organizer)

- The user becomes muted and can press **1** to consent to being recorded or transcribed and become unmuted, or press **2** to decline consent and remain in the meeting while muted.

**Scenario 3:** Recording or transcription starts before or after joining the meeting (as a participant or meeting organizer)

- If the user previously declined consent but later wants to unmute and speak, they can press \***6** to unmute. They are prompted to provide consent before they can speak.

Note

If you use a policy to mute all participants upon joining a meeting, participants must press \*5 to raise hand before providing consent again.
