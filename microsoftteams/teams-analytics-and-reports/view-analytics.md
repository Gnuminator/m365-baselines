---
source: https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/view-analytics
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "euAB9PpundHBz4cB8lHotZn872s="
last_modified: Wed, 09 Dec 2026 23:20:12 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/teams-analytics-and-reports/view-analytics
sha256: b820417f8ac46d61ac54779f38a39d86c89c45f1ed2c1464c30d2131417d1244
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# View analytics in Teams - Microsoft Teams

In Microsoft Teams, users can view analytics for teams and channels that they're part of. This information gives users insight into usage patterns and activity on their teams. Users can see data such as the number of active users, posts, replies, and more at three levels.

- **Cross-team analytics** gives users a broad overview of usage data for all teams that they're a member or owner of in a single list view.
- **Per-team analytics** gives users a more granular view, showing usage data for a specific team.
- **Per-channel analytics** gives users an even more granular view, showing usage data for a specific channel.

Users can filter any of these views to see data for a specified time period.

Note

Team and channel analytics isn't supported in GCCH and DoD environments.

## View cross-team analytics

1. In Teams, at the bottom of the teams list, next to **Join or create a team**, select **Manage teams**.
2. Select the **Analytics** tab.
3. Select a date range to show usage data for all teams that you're a member or owner of.

    ![Screenshot of cross-team analytics view.](../media/view-analytics-cross-team.png)

    | Item | Description |
    | --- | --- |
    | **Name** | Name of the team. |
    | **Active users** | Number of active users on the team and trend line of team activity during the specified time period. |
    | **People** | Total number of people on the team in the specified time period. This includes team owners, team members, and guests. |
    | **Guests** | Number of guests on the team during the specified time period. |
    | **Posts** | Number of new messages posted in team chat during the specified time period. |
    | **Replies** | Number of replies in team chat during the specified time period. |
    | **Type** | Whether the team is a private team or public team. |

## View per-team analytics

1. In Teams, go to the team that you want, select **More options (...)**, and then select **Manage team**.
2. Click the **Analytics** tab.
3. Select a date range to show usage data for the team.

    ![Screenshot of per-team analytics view.](../media/view-analytics-per-team.png)

    | Item | Description |
    | --- | --- |
    | **Summary** | Summary of team activity including the following:<br>    - **Users**: Total number of users in the specified time period. This includes team owners, team members, and guests.<br>    - **Posts**: Number of new messages posted in team chat during the specified time period.<br>    - **Replies**: Number of replies in team chat during the specified time period.<br>    - **Apps**: Number of apps added to the team.<br>    - **Meetings**: Number of Teams meetings organized at the team level. |
    | **Active users** | Number of active and inactive users. |
    | **Role** | Numbers of users by role, including team owners, team members, and guests. |
    | **Active users** chart | Number of daily active. Hover over the dot on a given date to see the number of active users on that date. |
    | **Messages** chart | Total number of messages posted in team chat by date. Hover over the dot on a given date to see the number of new posts and replies posted on that date. |

Tip

You can also view per-team analytics by clicking a team in list in the cross-team analytics view.

## View per-channel analytics

1. In Teams, go to the channel that you want, select **More options (...)**, and then select **Manage channel**.
2. Select the **Analytics** tab.
3. Select a date range to show usage data for the channel.

    ![Screenshot of per-channel analytics view.](../media/view-analytics-per-channel.png)

    | Item | Description |
    | --- | --- |
    | **Summary** | Summary of channel activity including the following:<br>    - **Users**: Total number of users in the specified time period. This includes team owners, team members, and guests.<br>    - **Posts**: Number of new messages posted to the channel during the specified time period.<br>    - **Replies**: Number of replies in the channel during the specified time period.<br>    - **Apps**: Number of apps added to the channel. |
    | **Messages** chart | Total number of messages posted to the channel chat by date. Hover over the dot on a given date to see the number of new posts and replies posted on that date. |

Tip

You can also view per-channel analytics by selecting a channel in the drop-down list box in the per-team analytics view.

Note

We define active users as users who perform an intentional action in the desktop client, mobile client, and web client. Examples of an intentional action include starting a chat, placing a call, sharing a file, editing a document within teams, participating in a meeting, and so on. We strip out passive actions like auto boot, minimizing a screen, or closing the app. We also de-dupe all actions across a single user ID.
