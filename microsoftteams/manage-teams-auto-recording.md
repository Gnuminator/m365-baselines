---
source: https://learn.microsoft.com/microsoftteams/manage-teams-auto-recording
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "q/LyFYI/P7ShsQIrvt3RWv0AYjs="
last_modified: Fri, 04 Dec 2026 02:53:12 GMT
learn_updated_at: 2026-05-11T18:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/manage-teams-auto-recording
sha256: 2c50f90e9dd4c63e890db95b58119d8afcb7be851c298be573aa784ed5badb90
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage Teams meeting auto recording - Microsoft Teams

You can control whether organizers have access to the **Record and transcribe automatically** setting in meeting options, webinars, and town halls. You can only apply this policy setting to users and groups.

When you turn on the auto recording policy for an organizer, the meeting option for **Record and transcribe automatically** is **Off** by default. Organizers must manually enable **Record and transcribe automatically** setting for each meeting they want recorded and transcribed automatically. If you turn off auto recording, organizers don't see **Record and transcribe automatically** in meeting options and can’t set meetings to record automatically.

For webinars and town halls, the setting is **On** by default.

Note

This setting doesn't apply to transcripts.

You must use PowerShell or a meeting template to manage this setting for organizers.

To manage this setting with meeting templates, see [IT admins - Create a custom meeting template in Microsoft Teams](create-custom-meeting-template). Only organizers with a Teams Premium license can use assigned meeting templates. If you prefer to prevent the organizers from changing your settings, you can lock the value you selected. Once the template is activated, users see it when scheduling meetings. If they choose to use this template, recording and transcription starts automatically without any user interaction.

To manage this setting using PowerShell, use the **`-AutoRecording`** parameter in [Set-CsTeamsMeetingPolicy](/en-us/powershell/module/teams/set-csteamsmeetingpolicy). For details, see the PowerShell section in this article.

### Manage auto recording in PowerShell

To give organizers with this policy the option to record their meetings, webinars, and town halls automatically, follow this script:

```PowerShell
Set-CsTeamsMeetingPolicy -Identity <policy name> -AutoRecording Enabled
```

To prevent organizers with this policy from recording their meetings, webinars, and town halls automatically, follow this script:

```PowerShell
Set-CsTeamsMeetingPolicy -Identity <policy name> -AutoRecording Disabled
```
