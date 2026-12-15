---
source: https://learn.microsoft.com/microsoftteams/alerts/teams-admin-alerts
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "PCBAWjdei/OtJzaR1xLywKz5pJc="
last_modified: Wed, 09 Dec 2026 14:55:15 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/alerts/teams-admin-alerts
sha256: 1908ff1104efb6abb7b8b263fba5812f43aea03d631cf01914006c35bf112e4f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Teams Monitoring and Alerting - Microsoft Teams

Monitoring and alerting capabilities for Microsoft Teams are available in the Teams admin center. Use different sets of rules available under the **Notifications & alerts** section in the Teams admin center to monitor Teams capabilities and receive alerts. For example, you can actively monitor the health of Teams devices such as IP Phones, Teams Rooms on Android, and others if they unexpectedly go offline.

You can use Teams monitoring and alerting to do the following items:

- Automatically manage Teams capabilities
- Be alerted if they show something unexpected.
- Take corrective actions to get things back on-track.

Note

The alert functionality in the Teams admin center is only available in commercial and GCC cloud environments.

## How to manage monitoring and alerting

You must be a Teams service admin to configure alerting rules. See [Use Teams administrator roles to manage Teams](../using-admin-roles) to learn more about Teams admin roles and which reports each admin role can access.

1. Sign in to the Teams admin center.
2. From the left navigation, select **Notifications & alerts**.
3. Choose the rule you want to configure from **Rules**.

## Teams monitoring rules reference

The following is a list of the Teams monitoring rules available in the Teams admin center.

| Rule | Monitoring capability | What's monitored? |
| --- | --- | --- |
| [App submissions](../submit-approve-custom-apps) | Teams Apps | Proactively monitor Teams apps if they're submitted for approval. |
| [Device state rule](device-health-status) | Teams Devices | Proactively monitor Teams devices if they go offline. |
| [Audio quality for in-progress meetings](alerts-in-progress-meeting-audio) | Teams meetings | Specified users' audio quality for in-progress meetings |
| [Video quality for in-progress meetings](alerts-in-progress-meeting-video) | Teams meetings | Specified users' video quality for in-progress meetings |
| [Screen sharing quality for in-progress meetings](alerts-in-progress-meeting-screen-sharing) | Teams meetings | Specified users' app sharing quality for in-progress meetings |
