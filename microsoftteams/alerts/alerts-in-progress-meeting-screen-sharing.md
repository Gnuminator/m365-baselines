---
source: https://learn.microsoft.com/microsoftteams/alerts/alerts-in-progress-meeting-screen-sharing
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ERotMq49C2bGu/t9RqFClDIkZqQ="
last_modified: Fri, 04 Dec 2026 03:14:26 GMT
learn_updated_at: 2026-04-13T15:05:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/alerts/alerts-in-progress-meeting-screen-sharing
sha256: 45655fda2332ac034c04fd90c8733b99fd4b0b1f23672d24b11f22bf7d23dafc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Alerts for in-progress meeting screen sharing issues - Microsoft Teams

![Information icon.](../media/info.png)**Some features described in this article require [Teams Premium](/en-us/MicrosoftTeams/enhanced-teams-experience).**

Connectivity issues in Microsoft Teams can significantly impact screen sharing experiences. As an admin, you can set up alerts for in-progress meeting screen sharing (also known as application sharing) issues and be informed immediately when the users specify experience issues.

Notifications are available for freeze, frame rate, sync, hardware failures, and loss recovery attempts. You can customize the threshold for each parameter and set the frequency of notifications to suit your needs. These alerts will help diagnose symptoms such as screen sharing freezing and lag or delay in screen updating.

Notifications can be sent to a Teams channel or a web hook URL.

To be monitored, meeting attendees must have a Teams Premium or Teams Rooms Pro license.

## Set up alerts for screen sharing issues

1. In the left navigation of the Microsoft Teams admin center, select **Notifications & alerts** &gt; **Rules**.
2. In the **Rules** Page, select **Audio quality for in-progress meetings**.
3. Select the options as described in the following table, and then select **Save**.

    | Field | Description |
    | --- | --- |
    | **Application sharing (VBSS) conditions** | Choose the screen sharing issues that you want to monitor for. |
    | **Monitoring settings** | Choose the **Notification threshold** and **Monitoring window** to specify how long the condition should exist before an alert is sent. Choose the **Notification waiting period** to specify how often an alert is sent. |
    | **Scope** | Choose the users whose meeting audio quality you want to monitor. |
    | **Subnet notifications** | Select which networks you want to get alerts for. You can select either 'Internal subnets' or 'Internal and external subnets'. If 'Internal subnets' is selected, some [common](../quality-of-experience-review-guide#common-subnets) external subnets for homes, hotels, and similar areas are excluded. |
    | **Actions** | Choose if you want to send alerts to a specific channel or to a web hook URL. |
    | **Status** | Choose if the rule is active and alerts should be sent. |

## Platform support

To view the list of platforms that support this feature, see [Microsoft Teams Premium - Overview for admins](../enhanced-teams-experience).
