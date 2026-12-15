---
source: https://learn.microsoft.com/microsoftteams/end-user-reporting-security
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "bqLkz0ecdS+PkSqHar0NSxGoliU="
last_modified: Fri, 04 Dec 2026 08:58:50 GMT
learn_updated_at: 2026-07-31T20:49:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/end-user-reporting-security
sha256: 160f812db693c80805892cb9fb347425280dc77dfb4cb53a530978c6b0b16973
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# End user reporting for security - Microsoft Teams

In organizations with Microsoft Defender for Office 365 Plan 2 or Microsoft Defender XDR, admins can decide whether users can report malicious messages in Microsoft Teams. Security admins can also get visibility into the Teams messages that users are reporting.

Users can report messages in Teams from chats and channels for security concern and for incorrect detection.

## User experience in Teams – Report a Message for Security Concern

Users who see a concerning chat or a channel message in Teams can report it as a security risk. To report a message:

1. Go to chat or channel message and select **… &gt; Report this message**.
2. Select **Security concern.** Depending on the organization settings, you maybe asked to choose a reason for reporting the message.
3. Review the selections and select **Report**.

[![Screenshot of selecting 'Report this message'.](media/report-this-msg.png)](media/report-this-msg.png#lightbox)

[![Screenshot of 'Report message as security risk'.](media/report-msg-security-risk.png)](media/report-msg-security-risk.png#lightbox)

## User experience in Teams - Report an External User for Security Concern

User can report suspicious external users while blocking them in Teams, from external chat requests and user profile cards. Use **Report user** when you want to report the sender rather than a specific message.

To report a user from an external chat request:

1. Open the external chat request.
2. Select **Block, Delete or Leave**, depending on the chat type and your organization's settings, and follow the prompt to block the user.
3. Click **Report this person** checkbox and confirm.

To report a user from profile card:

1. Open the user's profile card.
2. Open the menu option and select **Block contact**
3. Click **Report this person** checkbox and confirm.

[![Screenshot of 'Report an external user during blocking'.](media/end-user-reporting-security/report-user-dialog.png)](media/end-user-reporting-security/report-user-dialog.png#lightbox)

## User reporting settings for Teams messages – Security Concern

'Report a security concern' reporting of messages and users in Teams is made of two separate settings:

- **In the Teams admin center**: 'On' by default and controls whether users are able to report messages and user from Teams. When this setting is turned off, users can't report messages or users within Teams, so the corresponding setting in the Microsoft Defender portal is irrelevant.
- **In the Microsoft Defender portal**: 'On' by default for new tenants. Existing tenants need to enable it. If "Report a security concern" is turned on in the Teams admin center, it also needs to be turned on in the Defender portal for user reported messages to show up correctly on the **User reported** tab on the **Submissions** page. Only user reporting of messages is supported in Microsoft Defender as of now. User reporting of external users is not yet supported in Microsoft Defender.

## Turn off or turn on user reporting for security concerns in Teams admin center

1. Sign in to the Teams Admin Center at [https://admin.teams.microsoft.com](https://admin.teams.microsoft.com/).
2. In the left navigation, select **Messaging policies**.
3. Select a policy.
4. Turn on the setting: **Report a security concern**.
5. Select **Save** to apply the changes.

[![Screenshot of turning on user reporting for security concerns in Teams admin center.](media/user-report-security-teams-admin-center.png)](media/user-report-security-teams-admin-center.png#lightbox)

Learn about turning off or turning on user reporting of Teams messages in the [Defender portal](/en-us/defender-office-365/submissions-teams#turn-off-or-turn-on-user-reporting-of-teams-messages-in-the-defender-portal).

Note

To access this policy in the new experience, go to **Settings & policies**. To learn more, see [Unified policies and settings management in the Teams admin center](unified-policies-settings-management-teams-admin-center).

## User experience in Teams – Report Not a Security Concern

Users can report messages in Teams chats or channels that are incorrectly flagged by Link Protection as containing malicious URLs.

To report a message as not a security concern:

1. In the Teams chat or channel, locate the message that was flagged.
2. Hover over the message without selecting it.
3. Select **... More options** &gt; **Report this message**.
4. In the report dialog that opens, select **Not a security concern**.
5. Select **Report** to submit your feedback.

[![Screenshot of 'Report this message' for 'report not a security concern.](media/report-not-security-option-menu.png)](media/report-not-security-option-menu.png#lightbox)

[![Screenshot of 'Report not a security concern'.](media/report-not-security-concern.png)](media/report-not-security-concern.png#lightbox)

## User reporting settings for Teams messages – Not a Security Concern

Incorrect detection (Not a security concern) reporting of messages in Teams is made of two separate settings:

- **In the Teams admin center**: The setting controls whether users are able to report incorrect detections on messages flagged as security risks from Teams. When this setting is turned off, users can't report messages within Teams, so the corresponding setting in the Microsoft Defender portal is irrelevant.
- **In the Microsoft Defender portal**: 'On' by default for new tenants. Existing tenants need to enable it. If user reporting of messages is turned on in the Teams admin center, it also needs to be turned on in the Defender portal for user reported messages to show up correctly on the **User reported** tab on the **Submissions** page.

## Turn off or turn on user reporting for incorrect detections concerns in Teams admin center

1. Sign in to the Teams Admin Center at [https://admin.teams.microsoft.com](https://admin.teams.microsoft.com/).
2. In the left navigation, select **Messaging settings**.
3. Scroll down to **Messaging safety** settings.
4. Turn on the setting: **Report incorrect security detections**.
5. Select **Save** to apply the changes.

[![Screenshot of turning on 'Report incorrect security detections'.](media/report-incorrect-security-detections.png)](media/report-incorrect-security-detections.png#lightbox)

Learn about turning off or turning on user reporting of Teams messages in the [Defender portal](/en-us/defender-office-365/submissions-teams#turn-off-or-turn-on-user-reporting-of-teams-messages-in-the-defender-portal).
