---
source: https://learn.microsoft.com/microsoftteams/manage-meeting-recaps-app
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "g9WHUCUSj4mDl+otYgGKmEndWAc="
last_modified: Fri, 04 Dec 2026 03:11:28 GMT
learn_updated_at: 2026-08-18T22:08:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/manage-meeting-recaps-app
sha256: 5b883ac75492fe3d6351876ccc75d9975613cd120a2a5a65af52f4eba72085d9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage the Meeting Recaps app for your organization in Microsoft Teams - Microsoft Teams

## Overview

The Meeting Recaps app in Microsoft Teams provides a centralized view of meeting recaps, making it easier for users to find, filter, and catch up on their recent meetings. The app supports multiple recap modalities, including intelligent text recap, video recap, and audio recap. Audio recap can combine content from multiple meetings into a single podcast-style summary, helping users stay up to date across meetings.

To learn more about the user experience, see [Get started with the Meeting Recaps app](https://support.microsoft.com/teams/meetings/meeting-recap-app-teams).

[![Screenshot of the Meeting Recaps app homepage.](media/manage-meeting-recaps-app.png)](media/manage-meeting-recaps-app.png#lightbox)

The app is preinstalled in Teams but isn't pinned by default. Users can pin the app themselves, or admins can pin the app for users through an app setup policy in the Teams admin center.

## Key considerations

- Only recorded or transcribed meetings appear in the Meeting Recaps app.
- The Meeting Recaps app displays recaps for meetings that occurred within the previous 30 days.
- The app is available in Teams desktop for Windows and Mac and Teams web clients. Mobile support is coming soon.
- All Teams users can access the Meeting Recaps app homepage. Users can view meetings in a list or grid layout and use search and filters to find meeting recaps.

    Some recap experiences require additional licenses. For more information, see Licensing in this article.
- The accuracy of the **Missed** status on the Meeting Recaps homepage depends on the availability and completeness of Teams meeting attendance report data. If attendance reporting is disabled by policy or for a meeting, or if an attendee isn't included in the report, the status might be inaccurate.

    To learn more about attendance reports, see [Manage the attendance and engagement report for meetings and events in Microsoft Teams](teams-analytics-and-reports/meeting-attendance-report) (admins) and [Manage meeting attendance reports](https://support.microsoft.com/teams/meetings/manage-meeting-attendance-reports-in-microsoft-teams) (meeting organizers).

## Licensing

- AI-generated recap experiences, including audio recap and video recap, require a Microsoft Copilot license.
- Intelligent text recap requires a Teams Premium or Microsoft Copilot license.
- Users without a Microsoft Copilot license can still access meeting transcripts that they have permission to view.

## Pin the Meeting Recaps app for your users

By using [app setup policies](teams-app-setup-policies), you can customize Teams to pin apps for users in your organization. The apps you add to a policy are pinned to the Teams app bar, where users can quickly access them.

You can edit the global (Org-wide default) policy or create and assign a custom app setup policy.

To pin the Meeting Recaps app for users, follow these steps:

1. In the left navigation of the Teams admin center, go to **Teams apps** &gt; **Setup policies**.
2. Select the **Global (Org-wide default)** policy or select **Add** to create a new policy.
3. Under **Pinned apps**, select **Add apps**.
4. Search for and select **Meeting Recaps**, and then select **Add**.

    [![Screenshot showing how to add the Meeting Recaps app to an app setup policy in the Teams admin center. ](media/manage-meeting-recaps-app-pin.png)](media/manage-meeting-recaps-app-pin-expand.png#lightbox)
5. Select **Save**.
