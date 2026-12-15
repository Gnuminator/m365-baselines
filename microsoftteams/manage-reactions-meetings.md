---
source: https://learn.microsoft.com/microsoftteams/manage-reactions-meetings
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "4rwjhm0s6XyJuFGL+Yi7m5nwzL4="
last_modified: Fri, 04 Dec 2026 08:59:09 GMT
learn_updated_at: 2026-07-09T19:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/manage-reactions-meetings
sha256: 5a92fe9386b468d68042a1af0c78d7cbc641c80db0fe020a4e1988f7628f594b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage reactions in Teams meetings and events - Microsoft Teams

**APPLIES TO:**![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Meetings ![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Events

## Overview

Reactions in Microsoft Teams meetings and events enhance communication and engagement by allowing participants to express their feedback in real time.

As an admin, you can use the Teams admin center or PowerShell to set the default value for reactions in your organizers' **Meeting options**. Organizers can change the setting for each meeting and event they create.

For more information about how users can use reactions, see [Express yourself in Microsoft Teams meetings with live reactions](https://support.microsoft.com/office/express-yourself-in-microsoft-teams-meetings-with-live-reactions-a8323a40-3d07-4129-934b-305370a36e21).

## Manage reactions

By default, meeting reactions are set to **On** in your organizers' **Meeting options**.

### Using the Teams admin center

To manage the default value for meeting reactions, follow these steps:

1. In the left navigation of the Teams admin center, go to **Meetings** &gt; **Meeting policies**.
2. Select the policy that you want to edit.
3. Under **Meeting engagement**, turn the **Reactions** toggle **On** or **Off**.
4. Select **Save**.

### Using PowerShell

To manage the default value for meeting reactions, use the **`-AllowMeetingReactions`** parameter within the [Set-CsTeamsMeetingPolicy](/en-us/powershell/module/teams/set-csteamsmeetingpolicy) cmdlet.

To set the default value for meeting reactions to **Off** for organizers with the policy, run the following command:

```powershell
Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowMeetingReactions Disabled
```
