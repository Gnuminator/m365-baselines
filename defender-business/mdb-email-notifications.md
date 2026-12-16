---
source: https://learn.microsoft.com/defender-business/mdb-email-notifications
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ck9ozV/uPBOYSg914foJTg7ho3Y="
last_modified: Sat, 05 Dec 2026 08:46:40 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-business/mdb-email-notifications
sha256: 756e348c1a49e8dcabc47fcfe8d21819ca6bb8c10b6ab293584dacee0fd0fb9c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up Email Notifications for Your Security Team - Microsoft Defender for Business

This article describes how to set up email notifications for your security team.

![Visual depicting step 4 - set up email notifications for your security team.](media/mdb-setup-step4.png)

When you set up email notifications for your security team, they get notified by email whenever any alerts are generated, or new vulnerabilities are discovered.

## Types of email notifications

When you set up email notifications, you can choose from the following types:

- **Vulnerabilities**: When new exploits or vulnerability events are detected.
- **Alerts & vulnerabilities**: When detected threats on devices generate alerts, or when new exploits or vulnerability events are detected.

Tip

**Email notifications aren't the only way your security team can find out about new alerts or vulnerabilities**. For example:

- Whenever your security team signs in to the Microsoft Defender portal, they see cards that highlight new threats, alerts, and vulnerabilities. Microsoft Defender for Business is designed to highlight important information that your security team cares about as soon as they sign in.
- The **Incidents** page. To learn more, see [View and manage incidents in Defender for Business](mdb-view-manage-incidents).

## View and edit email notifications

To view or edit email notification settings for your company, follow these steps:

1. Go to the Microsoft Defender portal (https://security.microsoft.com) and sign in.
2. In the navigation pane, select **Settings**, and then select **Endpoints**. Then, under **General**, select **Email notifications**.
3. Review the information on the **Alerts** and **Vulnerabilities** tabs.

    - If you don't see any items listed on the **Alerts** tab, create a rule for people to be notified when alerts are generated. See [Create rules for alert notifications](/en-us/defender-xdr/configure-email-notifications).
    - If you don't see any items listed on the **Vulnerabilities** tab, create a rule for people to be notified whenever a new vulnerability is discovered. See [Create rules for vulnerability events](/en-us/defender-endpoint/configure-vulnerability-email-notifications).
    - If you do have rules created, select a rule to edit it. You can also delete a rule.

Important

When you set up email notifications in Defender for Business, assign the notification rules to specific users. Defender for Business doesn't use [role-based access control like Defender for Endpoint does](/en-us/defender-endpoint/rbac).

You can't apply email notifications to device groups in Defender for Business.
