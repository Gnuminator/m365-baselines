---
source: https://learn.microsoft.com/microsoftteams/send-an-email-to-a-user-with-their-dial-in-information-in-teams
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "KXmsCIa7XrzakoYOsBf0lzfFAM8="
last_modified: Fri, 04 Dec 2026 08:59:40 GMT
learn_updated_at: 2026-10-23T11:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/send-an-email-to-a-user-with-their-dial-in-information-in-teams
sha256: 476c80ca43b887455ab1286b23c5d6d37598c0f7b33de14762f588f404093603
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Email a user their Audio Conferencing information - Microsoft Teams

Sometimes, Microsoft Teams users need you to send them their Audio Conferencing information. As an admin, you can do this by selecting **Send conference info via email** under the properties for a user. When you send this email, it contains all of the Audio Conferencing information, including the conference phone or dial in phone number for the user.

Here's an example of the email that is sent:

![Example of a dial-in conferencing email message.](media/teams-send-email-to-user-with-audio-conferencing-image1.png)

Note

We are frequently updating how you can manage features, so the steps here might be a little different from what you see.

## Send an email with Audio Conferencing information to a user

### Sending an email using the Microsoft Teams admin center

1. In the navigation pane, expand **Users** &gt; **Manage users**, and then select the user from the list of available users.
2. In the **Audio Conferencing** section, select **Edit**.
3. Select **Send conference info in email**.

[![Screenshot of Audio Conferencing settings for a user in the Microsoft Teams Admin Center.](media/new-ac-user-small.png)](media/new-ac-user-expand.png#lightbox)

## Audio Conferencing email notifications

There are several emails that are sent to users in your organization after they're enabled for Audio Conferencing:

- When an **Audio Conferencing** license is assigned to them.
- When you manually reset the user's Audio Conferencing PIN.
- When an **Audio Conferencing** license is removed from them.
- When the Audio Conferencing provider for a user is changed from Microsoft to another provider or **None**.
- When the Audio Conferencing provider for a user is changed to Microsoft.

To learn how to manage these email notifications, see [Emails sent to users when their settings change in Microsoft Teams](emails-sent-to-users-when-their-settings-change-in-teams).
