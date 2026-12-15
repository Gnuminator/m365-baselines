---
source: https://learn.microsoft.com/microsoftteams/enable-or-disable-sending-emails-when-their-settings-change-in-teams
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "0Mw9cS9yENsOJaGzZxSa8cyD91Q="
last_modified: Fri, 04 Dec 2026 08:58:49 GMT
learn_updated_at: 2025-03-04T21:26:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/enable-or-disable-sending-emails-when-their-settings-change-in-teams
sha256: e8f603491ea4d537734c00b5dd1c176f44d6fbdea9ce0c5739026abebb464664
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Email options when Audio Conferencing settings change - Microsoft Teams

An email is sent to users when they're enabled for Audio Conferencing. There might be times when you want to reduce the number of emails that are sent to Microsoft Teams users. In these cases, you can disable sending emails.

If you disable sending emails, Audio Conferencing emails aren't sent to your users. Emails for when users are enabled or disabled for audio conferencing, when their PIN is reset, and when the conference ID and the default conferencing phone number changes aren't sent.

Here's an example of the email that is sent to users when they're enabled for Audio Conferencing:

![Example of an Audio Conferencing email message.](media/teams-emails-sent-to-users-when-settings-change-image1.png)

## When are emails being sent to your users?

- There are several emails that are sent to users in your organization after they're enabled for audio conferencing:

    - When an **Audio Conferencing** license is assigned to them.
    - When you manually reset the user's audio conferencing PIN.
    - When you manually reset the user's conference ID.
    - When the **Audio Conferencing** license is removed from them.
    - When the audio conferencing provider of a user is changed from Microsoft to another provider or **None**.
    - When the audio conferencing provider of a user is changed to Microsoft.

## Enable or disable email from being sent to users

You can use Microsoft Teams or Windows PowerShell to enable or disable email sent to users.

### Using the Microsoft Teams admin center

1. In the left navigation, go to **Meetings** &gt; **Conference Bridges**.
2. At the top of the **Conference Bridges** page, select **Bridge settings**.
3. In the **Bridge settings** pane, enable or disable **Automatically send emails to users if their dial-in settings change**.
4. Select **Save**.

Note

We are frequently updating how you can manage features, so the steps here might be a little different from what you see.

### Using Windows PowerShell

You can also use the Microsoft Teams PowerShell module and run:

```PowerShell
Set-CsOnlineDialInConferencingTenantSettings -AutomaticallySendEmailsToUsers $true|$false
```

You can use the [Set-CsOnlineDialInConferencingTenantSettings](/en-us/powershell/module/teams/set-csonlinedialinconferencingtenantsettings) to manage other settings for your organization, including email.

For more information, see [Microsoft Teams PowerShell reference](/en-us/powershell/module/teams/).

## Want to know more about Windows PowerShell?

Windows PowerShell is all about managing users and what users are allowed or not allowed to do. With Windows PowerShell, you can manage Microsoft 365 or Office 365 using a single point of administration that can simplify your daily work when you have multiple tasks to do. To get started with Windows PowerShell, see these articles:

- [Why you need to use Office 365 PowerShell](/en-us/microsoft-365/enterprise/why-you-need-to-use-microsoft-365-powershell)
- [Best ways to manage Office 365 with Windows PowerShell](/en-us/previous-versions//dn568025%28v=technet.10%29)

For more information about Windows PowerShell, see the [Microsoft Teams PowerShell reference](/en-us/powershell/module/teams).
