---
source: https://learn.microsoft.com/microsoftteams/block-external-content-share
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "bZmozvbz+lHdC3rAQnUOmDZu9BE="
last_modified: Fri, 04 Dec 2026 08:58:14 GMT
learn_updated_at: 2026-07-09T19:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/block-external-content-share
sha256: e6ee4a3d6b09eb5eea4affe6a7e3e37da0f667acce484aa7b3c82c39df6be52a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Prevent users from sharing content in external Teams meetings - Microsoft Teams

![Information icon.](media/info.png)**Some features described in this article require [Teams Premium](/en-us/MicrosoftTeams/enhanced-teams-experience).**

**APPLIES TO:**![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png) Meetings ![Image of a x for no](/en-us/office/media/icons/cancel-teams.png) Events

## Overview

If you enabled content sharing for users in your org, they can present a screen, window, or app in Microsoft Teams meetings. When users from your org attend external meetings, they can share content if the organizer of that meeting set **Who can present** to **Everyone** or **Specific people**. However, you might want to prevent some of your users from sharing sensitive information when attending external meetings.

As an admin, you can control whether users in your org with a Teams Premium license can share content when attending external Teams meetings.

## Manage the types of meetings your users can share content in

You can use the Teams admin center or the **`-ContentSharingInExternalMeetings`** parameter in PowerShell to manage the types of meetings your users can share content in.

| Teams admin center policy option | PowerShell value | Behavior |
| --- | --- | --- |
| Any org | EnabledForAnyone | **This is the default value.** Users with this assigned policy can share content when attending meetings that any org hosts. |
| Trusted orgs and guests | EnabledForTrustedOrgs | Users with this assigned policy can only share content when attending meetings that trusted orgs and guests that you defined in your [External access policy](trusted-organizations-external-meetings-chat) host. |
| No other orgs | Disabled | Users with this assigned policy can’t share content when attending any external meetings. |

### Prevent users from sharing content in external meetings in the Teams admin center

Follow these steps in the Teams admin center to manage the types of meetings your users can share content in:

1. In the left navigation of the Teams admin center, go to **Meetings** &gt; **Meeting policies**.
2. Either select an existing policy or create a new one.
3. Navigate to the **Content sharing** section.
4. Set **Participants can share content in external meetings hosted by** to your chosen value of either **Any org** (default), **Trusted orgs and guests**, or **No other orgs**.
5. Select **Save**.

### Prevent users from sharing content in external meetings using PowerShell

You can use the **`-ContentSharingInExternalMeetings`** parameter in the [**CsTeamsMeetingPolicy**](/en-us/powershell/module/teams/set-csteamsmeetingpolicy) cmdlet to manage which external meetings your users can share content in.

To prevent users with this policy from sharing content in any external meetings, use the following script:

```powershell
Set-CsTeamsMeetingPolicy -Identity <policy name> -ContentSharingInExternalMeetings Disabled
```

For users with this policy to only share content in meetings that trusted orgs and guests host, use the following script:

```powershell
Set-CsTeamsMeetingPolicy -Identity <policy name> -ContentSharingInExternalMeetings EnabledForTrustedOrgs
```

## Platform support

To view the list of platforms that support this feature, see [Microsoft Teams Premium - Overview for admins](enhanced-teams-experience#platform-support-for-advanced-management-for-meetings).

This policy doesn't prevent your users from sharing content in external meetings anonymously when they aren't signed into Teams.
