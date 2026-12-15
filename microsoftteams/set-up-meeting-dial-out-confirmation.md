---
source: https://learn.microsoft.com/microsoftteams/set-up-meeting-dial-out-confirmation
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "TS4i0PxqUY8KqLeWjghZo6TTbKQ="
last_modified: Fri, 04 Dec 2026 08:59:41 GMT
learn_updated_at: 2025-03-04T21:26:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/set-up-meeting-dial-out-confirmation
sha256: a47c4044cffef9943dd0de07145d8c414dad19b2a48cac148ac5ad3cc76d50d2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up meeting dial-out-confirmation for your users in Microsoft Teams - Microsoft Teams

Sending meeting invitations through dial outs and Call me calls is an effective way to invite participants to join a meeting, whether they're new or existing participants, using either a traditional or mobile phone. However, if the person being called doesn't pick up and a voicemail system answers instead, the voicemail system joins the meeting. This results in participants having to listen to the voicemail until someone removes it from the meeting.

To prevent this, you can configure Teams to request a confirmation from the called person before they join the meeting. When a meeting dial out goes to a phone number and the person can't answer, the voicemail system can't connect because it can't provide the required confirmation.

This policy requires anyone receiving dial outs or Call me calls to accept the meeting invitation by pressing 1 on their phone keypad or saying "Okay." This confirmation step ensures that voicemail systems don't join the meeting.

## Set up meeting dial-out confirmation for your users with PowerShell

To enable this policy for all meetings in your organization, set the **`-EnableDialOutJoinConfirmation`** parameter of the [Set-CsOnlineDialInConferencingTenantSettings](/en-us/powershell/module/teams/set-csonlinedialinconferencingtenantsettings) cmdlet to `true`. To set this parameter, run the following command:

```PowerShell
Set-CsOnlineDialInConferencingTenantSettings -EnableDialOutJoinConfirmation $true
```
