---
source: https://learn.microsoft.com/microsoftteams/turn-on-or-off-entry-and-exit-announcements-for-meetings-in-teams
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "vOviWN9Kx0uSS55QQvE7/RKwZJ0="
last_modified: Fri, 04 Dec 2026 09:00:12 GMT
learn_updated_at: 2026-10-23T08:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/turn-on-or-off-entry-and-exit-announcements-for-meetings-in-teams
sha256: 23c00642a884fbf283e3ecc2c436a10c8a727835799c0705f91420c0cb474545
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Turn on or off entry and exit announcements for meetings in Teams - Microsoft Teams

When you set up Audio Conferencing in Microsoft 365 or Office 365, you provide users with phone numbers through an audio conferencing bridge. This bridge can have one or more phone numbers, which are included at the bottom of the meeting invite. These numbers allow users to join Microsoft Teams meetings by dialing in.

As an admin, you can control whether an entry and exit announcement is played when participants who dialed into the meeting join or leave.

Note

We are frequently updating how you can manage features, so the steps here might be a little different from what you see.

## Setting meeting join options using the Microsoft Teams admin center

1. Expand **Meetings** &gt; **Conference Bridges**.
2. At the top of the **Conference Bridges** page, select **Bridge Settings**.
3. In the **Bridge settings** pane, enable or disable **Meeting entry and exit notifications**. This setting is enabled by default. If you disable it, participants in the meeting aren't notified when someone enters or leaves.
4. Under **Entry/exit announcement type**, select **Names or phone numbers** or **Tones**.

    Note

    By default, external participants can't see the phone numbers of dialed-in participants. If you want to maintain the privacy of these phone numbers, select **Tones** for **Entry/exit announcement type** (this prevents the numbers from being read out by Teams).
5. If you chose **Names or phone numbers**, enable or disable **Ask callers to record their name before joining the meeting**.
6. Select **Save**.

## Turn on or off entry and exit announcements with PowerShell

To turn entry and exit announcements on or off with PowerShell, use the **`-EnableEntryExitNotifications`** parameter within the PowerShell [CsOnlineDialInConferencingTenantSettings](/en-us/powershell/module/teams/set-csonlinedialinconferencingtenantsettings) cmdlet.

### Turn off entry and exit announcements

To turn off entry and exit announcements, use the following script:

```powershell
Set-CsOnlineDialInConferencingTenantSettings -EnableEntryExitNotifications $false
```

### Turn on entry and exit announcements

To turn on entry and exit announcements, use the following script:

```powershell
Set-CsOnlineDialInConferencingTenantSettings -EnableEntryExitNotifications $true
```

## Related topic

- [Audio Conferencing common questions](audio-conferencing-common-questions)
