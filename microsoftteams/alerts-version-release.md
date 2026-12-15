---
source: https://learn.microsoft.com/microsoftteams/alerts-version-release
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "YvgdFOtgcwyN2s/hx7bqBQN9l5w="
last_modified: Wed, 09 Dec 2026 14:36:54 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/alerts-version-release
sha256: dc9b4e3814d7faf87e278e3d3ef4ad282c15a0fa103a8bfb6fb5616644d7f360
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Alerts for new Teams desktop client releases - Microsoft Teams

Adopting the latest updates is critical to keeping the Teams desktop client running in a healthy state. This feature allows admins to stay informed on when a new desktop client version is released, and helps them identify and mitigate any issues that impact the version rollout.

When this alert is active, notifications are sent to admins when the desktop client version begins to release in their tenant. Admins can choose to receive these alerts in a Teams channel, or integrate with other tools using a provided webhook URL.

### Set up alerts for Teams client version rollout

1. In the left navigation in Microsoft Teams admin center, select **Notifications and alerts** then **Rules.**
2. From the rules page, select the Teams client update rollout alert rule.
3. Select the preferred options as described in the following table, and then select **Save.**

    | Field | Description |
    | --- | --- |
    | **Conditions** | Choose the **Ring** to specify which ring the alert monitors for a new client version release. Choose the **Platform** to specify which platforms you want to monitor for a new client version release. |
    | **Scope** | This rule is evaluated daily, and an alert is sent if the selected conditions are met. |
    | **Actions** | Choose if you want to send alerts to a specific Teams channel or to a webhook URL. |
    | **Status** | Choose if the rule is active and alerts should be sent. |
