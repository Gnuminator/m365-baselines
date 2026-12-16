---
source: https://learn.microsoft.com/defender-cloud-apps/admin-settings
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "OqPug2R3mR/0eDgecMryABSq1JQ="
last_modified: Mon, 14 Dec 2026 12:17:07 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-cloud-apps/admin-settings
sha256: 6a2369717f049119b0aaabdd9ca2c2e2c3a3bca1d7c0b700d9dc1d1ffc07201e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure admin notifications - Microsoft Defender for Cloud Apps

Microsoft Defender for Cloud Apps allows you to customize admin email notification settings. As an administrator, you can configure which policy violation alerts trigger email notifications and set the minimum severity level for those notifications. Email notifications are sent to the email alias associated with your administrator account. Notifications aren't sent for Microsoft Entra IPC events.

## Customize admin email notification settings

Use the following steps to customize your admin email notification settings in the Microsoft Defender Portal:

1. In the Microsoft Defender Portal, select **Settings**. Then choose **Cloud Apps**.
2. Under **My account**, select **My email notifications**.
3. In the **My email notifications** page, set the email notification preferences for emails you receive from the system. You can set the severity that determines which alerts and violations you want to receive emails. The severity is set per policy. When violations are triggered, you receive email notification depending on the setting here and the Severity setting in the policy that was violated. Emails are sent to the alias associated with the administrator user account you used to sign in to Defender for Cloud Apps.

    Note

    - Notifications are not sent for Microsoft Entra IPC events.

    ![Screenshot of the email notification settings page showing severity and notification preference options.](media/notification-settings.png)
4. When you're done, select **Save**.
