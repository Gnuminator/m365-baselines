---
source: https://learn.microsoft.com/defender-xdr/m365d-threat-analytics-notifications
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "M/fpZsTCzCqr0006Cv8KB08VUiM="
last_modified: Sat, 05 Dec 2026 09:23:55 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/m365d-threat-analytics-notifications
sha256: 5fbfdf235eb84c88050bfdf655842e79206441fa1984ebcc8a064da515a5ba04
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Get email notifications for Threat analytics updates - Microsoft Defender XDR

You can set up email notifications that send you updates on [threat analytics](threat-analytics) reports. These notifications alert security administrators and analysts when new threat analytics reports are published or existing reports are updated in Microsoft Defender XDR. This article walks you through creating a notification rule, choosing which report types or tags to track, and adding recipients.

## Set up email notifications for report updates

To set up email notifications for threat analytics reports, perform the following steps:

1. In the navigation pane of the Microsoft Defender portal, select **Settings &gt; Microsoft Defender XDR**. Under **General**, select **Email notifications**.
2. In the **Threat analytics** tab, select **+ Create a notification rule**. A flyout appears.
3. Follow the steps listed in the flyout. First, give your new rule a name. The description field is optional, but a name is required. You can toggle the rule on or off using the checkbox under the description field.

    Note

    The name and description fields for a new notification rule only accept English letters and numbers. Punctuations like spaces, dashes, underscores, aren't supported.

    ![Screenshot of the notification rule naming step with rule details entered and the rule enabled](media/m365d-threat-analytics-notifications/ta_create_notification_2.png)
4. Choose the reports you want to be notified about. You can choose to be updated about all newly published or updated reports or only those reports of a certain type or with a specific tag.

    ![Screenshot of the notification configuration step with Ransomware tags selected and notification types available for selection](media/m365d-threat-analytics-notifications/ta_create_notification_3.png)
5. Add at least one recipient to receive the notification emails. You can also use this screen to send a test email to check the notification settings.

    ![Screenshot of the recipients step showing three recipients and confirmation that a test email was sent](media/m365d-threat-analytics-notifications/ta_create_notification_4.png)
6. Review your new rule. Select **Edit** at the end of each subsection to change any of the settings. Once your review is complete, select **Create rule**.

    ![Screenshot of the review step showing the option to edit the notification rule before creation](media/m365d-threat-analytics-notifications/ta_create_notification_5.png)
7. Select **Done** to complete the process and close the flyout.

    ![Screenshot of the rule created screen showing green checkmarks along the sidebar and a green check in the main area](media/m365d-threat-analytics-notifications/ta_create_notification_6.png)

Your new rule now appears in the list of Threat analytics email notifications.
