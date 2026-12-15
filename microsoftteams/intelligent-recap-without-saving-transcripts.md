---
source: https://learn.microsoft.com/microsoftteams/intelligent-recap-without-saving-transcripts
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Fa9cm3QaoIQvkhKg4vqTC9dILPs="
last_modified: Fri, 04 Dec 2026 05:21:18 GMT
learn_updated_at: 2026-12-02T01:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/intelligent-recap-without-saving-transcripts
sha256: e1a6a3cb0d4bea565347b6b490ba192d5940200dc42999b9b6be7c8a6815cb43
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Intelligent recap in Teams meetings without saving transcripts - Microsoft Teams

**APPLIES TO:**![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Meetings ![Image of an x for No](/en-us/office/media/icons/cancel-teams.png)Events ![Image of an x for No](/en-us/office/media/icons/cancel-teams.png)Calls

## Overview

Intelligent recap without saving transcripts provides AI-generated meeting summaries for organizations that don't allow meeting transcripts or recordings, or that need to limit transcript and recording retention for compliance reasons. Organizers with a Microsoft Copilot license can generate AI summaries of Teams meetings without saving a recording or persistent transcript.

When the prerequisites are met, an AI summary can be generated without saving a meeting recording or transcript. Organizers in your organization with a Copilot license can generate the summary, and attendees in your organization who have a Copilot license can view it on the **Recap** tab after the meeting. No meeting transcript or recording is saved as part of this experience. The AI summary is stored as a read-only Word document in the organizer's OneDrive. For more information about the user experience, see [Use intelligent recap in Microsoft Teams meetings without transcription](https://support.microsoft.com/teams/meetings/use-intelligent-recap-microsoft-teams-meetings-without-transcription).

Note

This article covers intelligent recap without transcript retention. For information about the full intelligent recap experience that includes transcription and recordings, see [Intelligent recap for Teams calls, meetings, and events](intelligent-recap-calls-meetings).

## Prerequisites

To use intelligent recap without saving a recording or transcript, all of the following conditions must be met:

- The meeting is a scheduled Teams meeting.
- The meeting organizer has a Microsoft Copilot license.
- The organizer's assigned Teams meeting policy allows Copilot without a saved transcript and intelligent recap for meetings without a saved transcript. For more information about recap policy controls, see [Manage intelligent recap for Teams meetings](manage-intelligent-recap-meetings).
- In **Meeting options**, **Allow Copilot** is set to **Only during the meeting**.
- Intelligent recap is turned on for the meeting.
- Recording and transcription aren't started, either automatically or manually. In **Meeting options**, **Record and transcribe automatically** is turned off.

    **Only during the meeting** is required for this experience, but selecting it doesn't prevent a participant with permissions from starting recording or transcription. If transcription starts, a persistent transcript is saved rather than using only temporary transcription data. For organizations that need to prohibit saved recordings and transcripts, see Can I allow intelligent recap while keeping recording and transcription turned off?.

## Default behavior

When the prerequisites are met, intelligent recap without saving transcripts is available to eligible meeting organizers.

When intelligent recap without saving transcripts is available and the meeting policy allows changes:

- Organizers with a Copilot license can turn it on or off in **Meeting options** before the meeting.
- Organizers, co-organizers, and presenters with a Copilot license can turn it on or off during the meeting by using the meeting controls.

## Compliance

- AI summary documents support Microsoft Purview eDiscovery. The document title, keywords, and content are indexed for search.
- AI summary documents support Microsoft Purview legal hold.

## FAQ

### How can I enable or disable this feature?

For more information about how to manage intelligent recap availability and default settings, see [Manage intelligent recap for Teams meetings](manage-intelligent-recap-meetings).

### Can I allow intelligent recap while keeping recording and transcription turned off?

Yes. First check the prerequisites, then configure the organizer's policy to prevent saved recordings and transcripts.

1. In the Teams admin center:
    1. Go to **Meetings** &gt; **Meeting policies**, and select the policy assigned to the organizer.
    2. Set **Meeting recording** to **Off**, set **Transcription** to **Off**, and set **Copilot** to **On** (instead of **On with saved transcript required**).
    3. Make sure the policy [allows intelligent recap](manage-intelligent-recap-meetings#enable-intelligent-recap), including for meetings without a saved transcript where the meeting type controls are available.
2. In **Meeting options**, set **Allow Copilot** to **Only during the meeting**.

These settings allow temporary speech-to-text processing for the AI summary without enabling a saved meeting recording or transcript. Verify that the meeting policy is assigned to the organizer, because changes to one policy don't affect other policies. For more information, see [Manage recording](meeting-recording#allow-or-prevent-users-from-recording), [Manage transcription](meeting-transcription-captions#live-transcription), and [Manage Copilot for Teams meetings and events](copilot-teams-transcription#manage-copilot-for-teams-meetings-and-events).

### Why doesn't "During and after the meeting" work when transcription is turned off?

**During and after the meeting** requires a saved transcript and doesn't meet the prerequisites for this experience. Selecting a meeting option doesn't override the transcription policy. For more information, see [Copilot and transcription](copilot-teams-transcription#transcription).

### Can I turn off Copilot and keep intelligent recap without saving transcripts?

This experience requires Copilot to be enabled. **Only during the meeting** limits when Copilot is available. It doesn't turn off in-meeting Copilot. The intelligent recap policy controls recap generation and doesn't independently block Copilot chat. For the supported Copilot settings, see [Manage Copilot for Teams meetings and events](copilot-teams-transcription#manage-copilot-for-teams-meetings-and-events).

Intelligent recap also has its own meeting policy controls, which are separate from the **Copilot** setting. The meeting type controls are rolling out and might not be available in your tenant yet. Where available, admins can go to **Meetings** &gt; **Meeting policies** &gt; **Copilot and other AI** in the Teams admin center, and choose an **Intelligent recap** setting. The `-IntelligentRecapForEphemeralMeetings` PowerShell parameter configures recap for meetings without a saved transcript independently of recap for transcribed meetings. These controls don't remove the Copilot prerequisite for this experience. For more information, see [Configure intelligent recap by meeting type](manage-intelligent-recap-meetings#configure-intelligent-recap-by-meeting-type).

### How can I set expiration for AI summary documents?

To set when AI summary documents expire, see [Configure expiration for AI summary documents](manage-intelligent-recap-meetings#configure-expiration-for-ai-summary-documents).

### Is an AI summary generated for scheduled meetings, unscheduled meetings, and calls?

AI summaries are generated for scheduled meetings only.

### While a recap is being generated from live meeting data, where is the transcription data temporarily stored?

The intelligent recap service uses temporary transcription data, also called an *ephemeral transcript*, to generate the AI summary. The data is held in a service-managed cache and automatically purged within 24 hours. Meeting participants can't access the cache, and no persistent meeting transcript is saved for viewing, downloading, or exporting.

The AI summary is saved separately as a Word document in the organizer's OneDrive. The 24-hour limit applies to the temporary transcript cache, not the summary document. For more information about Microsoft Purview support, see Compliance.

### Does not saving a transcript also anonymize the AI summary?

No. Not saving a transcript is a retention choice, not an anonymization control. The AI summary can still contain participant names and identify who said or agreed to something. Turning off **Automatically identify me in live captions and live transcripts** doesn't guarantee that the AI summary will omit names, speaker labels, or other identifying details.

If your organization requires summaries without participant attribution, assess that requirement separately from transcript retention before enabling this feature.

### Who can access the AI summary?

Attendees in the same organization as the meeting organizer who have a Copilot license can access the AI summary. Guests and external attendees can't access it.

### Can organizers delete an AI summary?

Yes. Meeting organizers can delete the AI summary from the **Recap** tab or the corresponding Word document in OneDrive. Deleting the AI summary from either location also deletes it from the other location.
