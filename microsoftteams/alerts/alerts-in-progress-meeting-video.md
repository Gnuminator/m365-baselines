---
source: https://learn.microsoft.com/microsoftteams/alerts/alerts-in-progress-meeting-video
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "3Yjx5mvzRIrr9fbpDmhAZqqK0gA="
last_modified: Fri, 04 Dec 2026 03:14:26 GMT
learn_updated_at: 2026-04-14T06:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/alerts/alerts-in-progress-meeting-video
sha256: 7767bdf0a4638050ad8b541c205547e2245f0f48b485d879300de9d772f230c4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Alerts for in-progress meeting video quality issues - Microsoft Teams

![Information icon.](../media/info.png)**Some features described in this article require [Teams Premium](/en-us/MicrosoftTeams/enhanced-teams-experience).**

Connectivity issues in Microsoft Teams can significantly impact video experiences. As an admin, you can set up alerts for in-progress meeting video issues and be informed immediately when the users you specify experience issues.

Notifications are available for source freeze count, loss recovery attempt rate, and video encoder hardware failure. You can customize the threshold for each parameter and set the frequency of notifications to suit your needs. These alerts will help diagnose symptoms such as video freezing, video lag, and choppy video.

Notifications can be sent to a Teams channel or a web hook URL.

To be monitored, meeting attendees must have a Teams Premium or Teams Rooms Pro license.

## Set up alerts for video quality issues

1. In the left navigation of the Microsoft Teams admin center, select **Notifications & alerts** &gt; **Rules**.
2. In the **Rules** Page, select **Audio quality for in-progress meetings**.
3. Select the options as described in the following table, and then select **Save**.

    | Field | Description |
    | --- | --- |
    | **Video conditions** | Choose the video issues that you want to monitor for. |
    | **Monitoring settings** | Choose the **Notification threshold** and **Monitoring window** to specify how long the condition should exist before an alert is sent. Choose the **Notification waiting period** to specify how often an alert is sent. |
    | **Scope** | Choose the users whose meeting audio quality you want to monitor. |
    | **Subnet notifications** | Select which networks you want to get alerts for. You can select either 'Internal subnets' or 'Internal and external subnets'. If 'Internal subnets' is selected, some [common](../quality-of-experience-review-guide#common-subnets) external subnets for homes, hotels, and similar areas are excluded. |
    | **Actions** | Choose if you want to send alerts to a specific channel or to a web hook URL. |
    | **Status** | Choose if the rule is active and alerts should be sent. |

## Platform support

To view the list of platforms that support this feature, see [Microsoft Teams Premium - Overview for admins](../enhanced-teams-experience).
