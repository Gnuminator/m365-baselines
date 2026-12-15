---
source: https://learn.microsoft.com/windows-365/enterprise/alerts
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "3M755HzzOcVgbq4/m6Fc93iSvTo="
last_modified: Fri, 04 Dec 2026 08:55:01 GMT
learn_updated_at: 2026-05-07T22:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/alerts
sha256: 5a556d29d7c80dd072364d90e82c9734d68984aa1d005f5fbfa331060070b4f1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Alerts in Windows 365

The Windows 365 Alerts system notifies you when specific events occur in your Cloud PC environment, like connection, provisioning, or image upload failures. There are also alerts to notify you when you've reached or passed the maximum concurrency threshold for Windows 365 Flex Cloud PCs or when pooled user storage is running low for User Experience Sync. By default, alerts appear in the Microsoft Intune admin center as pop-up notifications (you can also turn on email notifications). You can customize the built-in alert rules:

- Set conditions and thresholds for triggering alerts.
- Define the severity of alerts.
- Turn each alert rule on or off.
- Configure each alert to notify you in the console and/or by email.

If emails are turned on, when an alert rule is triggered, one email is sent to the designated email address. After the alert is resolved, if it's triggered again, another email is sent to the designated address.

## Requirements

To see alerts, your account must meet the following requirements:

- Windows 365 Enterprise
- One of the following roles:
    - Intune Administrator
    - Windows 365 Administrator

## View alerts

To view the list of recent alerts, sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Tenant administration** &gt; **Cloud PC Alerts**.

![Screenshot of view alerts](media/alerts/view-alerts.png)

### Filters

By default, only active alerts are shown. You can use the **Add filter** option to filter by:

- Severity
    - Informational
    - Warning
    - Critical
- State
    - Active
    - Resolved

### Alert summary

You can select an alert from the list to see a summary of that alert.

![Screenshot of view alert.](media/alerts/alert-summary.png)

Select the link next to **Reports** to see more details.

## Customize alert rule

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Tenant administration** &gt; **Cloud PC Alerts** &gt; **Alert rules**.

    ![Screenshot of view alert rules.](media/alerts/view-alert-rules.png)
2. Select a rule from the list.
3. On the **System rule** page, make any changes that you want in the **Conditions**, **Settings**, and **Notifications** sections.

    ![Screenshot of system rule.](media/alerts/system-rule.png)
4. Select **Apply** to save the changes to the rule.
