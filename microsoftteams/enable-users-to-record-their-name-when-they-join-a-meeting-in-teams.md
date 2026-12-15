---
source: https://learn.microsoft.com/microsoftteams/enable-users-to-record-their-name-when-they-join-a-meeting-in-teams
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "z23LjAWaSbaWTX71h8pLGo/JRkg="
last_modified: Fri, 04 Dec 2026 08:58:49 GMT
learn_updated_at: 2026-10-23T11:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/enable-users-to-record-their-name-when-they-join-a-meeting-in-teams
sha256: 2a27527db0f0a97749e02dfccff861f29690a8a95ce111d45a397f2d38d70360
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Allow users to record their name for a meeting - Microsoft Teams

When you set up Audio Conferencing in Microsoft 365 or Office 365, you get phone numbers for your users through an audio conferencing bridge. A conferencing bridge can have one or more phone numbers that are included at the bottom of the meeting invite. These phone numbers allow users to join Microsoft Teams meetings by dialing in.

As an admin, you can manage whether callers who dial in can record their name before joining a meeting.

## Allow callers to record their name in the Teams admin center

Using the Microsoft Teams admin center:

1. In the left navigation, select **Meetings** &gt; **Conference Bridges**.
2. At the top of the **Conference Bridges** page, select **Bridge settings**.
3. Toggle **Meeting entry and exit notifications** to on.
4. For **Entry/exit announcement type** select **Names or phone numbers** from the dropdown.
5. Toggle **Ask callers to record their name before joining a meeting** to **On**.
6. Select **Save**.

Note

We are frequently updating how you can manage features, so the steps here might be a little different from what you see.

## Manage whether callers can record their names with PowerShell

To manage whether callers can record their names with PowerShell, use the **`-EnableNameRecording`**. **`-EntryExitAnnouncementsType`**, and **`-EnableNameRecording`** parameters, within the PowerShell [Set-CsOnlineDialInConferencingTenantSettings](/en-us/powershell/module/teams/set-csonlinedialinconferencingtenantsettings) cmdlet. For script examples, see [Set-CsOnlineDialInConferencingBridge](/en-us/powershell/module/teams/Set-csonlinedialinconferencingtenantsettings).
