---
source: https://learn.microsoft.com/microsoftteams/see-a-list-of-audio-conferencing-numbers-in-teams
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "qhwhrjD0yyduiUcraVXcIzRwEDk="
last_modified: Fri, 04 Dec 2026 08:59:39 GMT
learn_updated_at: 2026-10-23T11:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/see-a-list-of-audio-conferencing-numbers-in-teams
sha256: f5f6e57fd49ba43db5c40657604e5b69bad169c9c7929f3164f0f462d7f55d97
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# See a list of Audio Conferencing numbers - Microsoft Teams

When you set up Audio Conferencing for your Microsoft Teams users, you can see the phone numbers that are available to them for audio conferencing. This list has all the audio conferencing phone numbers that are available to your organization.

**Looking for prices?** Review the **Audio Conferencing rates** section in [Audio Conferencing](https://www.microsoft.com/microsoft-teams/audio-conferencing).

When there's only one phone number available in your organization, it serves as the default number for all of your users. When multiple phone numbers are available, you can select the default phone number for each user. The default number is included in Microsoft Teams meeting invitations.

To change the dial-in phone number for a single user, see [Set the phone numbers included on invites](set-the-phone-numbers-included-on-invites-in-teams).

Note

We are frequently updating how you can manage features, so the steps here might be a little different from what you see.

## See your audio conferencing phone numbers in the Teams admin center

Using the Microsoft Teams admin center:

1. In the left navigation, go to **Meetings** &gt; **Conference bridges**.
2. View the phone numbers that are available for audio conferencing.

    - You can also see the location and primary language that the audio conferencing auto attendant uses.

## See your audio conferencing phone numbers using PowerShell

To see your audio conferencing phone numbers with PowerShell, use the PowerShell [Get-CsOnlineDialInConferencingServiceNumber](/en-us/powershell/module/teams/get-csonlinedialinconferencingservicenumber) cmdlet.

To see all the audio conferencing phone numbers in your organization, use the following script:

```powershell
Get-CsOnlineDialInConferencingServiceNumber | fl
```

For more examples, see [Get-CsOnlineDialInConferencingServiceNumber](/en-us/powershell/module/teams/get-csonlinedialinconferencingservicenumber).

## Related topic

- [Change the settings for an audio conferencing bridge](change-the-settings-for-an-audio-conferencing-bridge)
