---
source: https://learn.microsoft.com/microsoftteams/voice-isolation
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "nLQzrfeH54w2K/LvRV6/C2yR/T0="
last_modified: Fri, 04 Dec 2026 05:27:00 GMT
learn_updated_at: 2026-07-09T19:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/voice-isolation
sha256: 904f28a4ff9415594dc166f66de87e6cd9f96447ae3cbeea78f1ed59fb215afe
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage voice isolation for your users' Microsoft Teams calls and meetings - Microsoft Teams

**APPLIES TO:**![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png) Meetings ![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png) Events ![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png) Calls

Voice isolation reduces noise and uses the personalized deep voice quality enhancement artificial intelligence (AI) model to separate the user's voice from other sounds and voices in Microsoft Teams calls and meetings. As an admin, you can control whether your users can use voice isolation in calls and meetings.

The voice isolation feature relies on the voice profile, stored on the user's local device, to remove any sounds or voices during a call or meeting that don't match the profile. Your users' voice profiles are only used for the reason they gave their permission for; Microsoft doesn't use their voice profiles for anything else. To use the voice isolation feature, your users must have a voice profile. To learn about how your users can set up a voice isolation profile, see [Create your Microsoft Teams recognition profile](https://support.microsoft.com/office/create-recognition-profiles-for-microsoft-intelliframe-f0084478-52a7-4c52-bcdc-9063ed0e0bc0).

To learn about enrollment, see [Overview of voice and face enrollment](/en-us/microsoftteams/rooms/voice-and-face-recognition).

To learn more about voice isolation troubleshooting, setup, and the experience for your users, see [Voice isolation in Microsoft Teams calls and meetings](https://support.microsoft.com/office/voice-isolation-in-microsoft-teams-calls-and-meetings-a9756ea9-4cec-44c4-aefb-6f5d17c89427).

## Manage whether your users can use voice isolation

You must set the **`-VoiceIsolation`** parameter within the PowerShell [**CsTeamsMeetingPolicy**](/en-us/powershell/module/teams/set-csteamsmeetingpolicy) and **`-EnrollVoice`** and/or the **`-PassiveVoiceEnrollment`** parameter within the [CsTeamsAIPolicy](/en-us/powershell/module/teams/set-csteamsaipolicy) cmdlet to manage whether your users can use voice isolation.

| **`-VoiceIsolation`** parameter value | Behavior |
| --- | --- |
| Enabled | **This is the default value.** Users with this policy can use voice isolation in Teams calls and meetings. |
| Disabled | Users with this policy can't use voice isolation in Teams calls and meetings. |

| **`-EnrollVoice`** parameter value | Behavior |
| --- | --- |
| Enabled | **This is the default value.** Users with this policy can set the voice profile capture and enrollment through the **Recognition** tab in their Teams client settings. |
| Disabled | Users with this policy can't use or access the voice profile capture or enrollment. |

| **`-PassiveVoiceEnrollment`** parameter value | Behavior |
| --- | --- |
| Enabled | **This is the default value.** Users with this policy can set the voice profile capture and enrollment via Express enrollment or through the **Recognition** tab in their Teams client settings. |
| Disabled | Users with this policy can't use or access the voice profile capture or enrollment. |

Before you can run these cmdlets, you must be connected to Microsoft Teams PowerShell. For more information, see [Manage Teams with Microsoft Teams PowerShell](/en-us/microsoftteams/teams-powershell-managing-teams).

For more information on PowerShell cmdlets for Teams meetings, see the Related topics section.

### Allow users to use voice isolation

To allow users with this policy to use voice isolation, use the following scripts:

```powershell
Set-CsTeamsAIPolicy -Identity <policy name> -EnrollVoice Enabled
```

```powershell
Set-CsTeamsAIPolicy -Identity <policy name> -PassiveVoiceEnrollment Enabled
```

```powershell
Set-CsTeamsMeetingPolicy -Identity <policy name> -VoiceIsolation Enabled
```

### Prevent users from using voice isolation

To prevent users with this policy from using voice isolation, use the following script:

```powershell
Set-CsTeamsMeetingPolicy -Identity <policy name> -VoiceIsolation Disabled
```
