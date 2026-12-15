---
source: https://learn.microsoft.com/microsoftteams/manage-the-audio-conferencing-settings-for-a-user-in-teams
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Zjw8UueXEIsteanAcKZoOb3xLwM="
last_modified: Fri, 04 Dec 2026 08:59:10 GMT
learn_updated_at: 2026-10-23T08:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/manage-the-audio-conferencing-settings-for-a-user-in-teams
sha256: 87328dfb92a1d50068ced70afc82e8fc48722cf6d296d9d60d03d1ac3106dfe2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage the Audio Conferencing settings for a user in Microsoft Teams - Microsoft Teams

As an admin, you can edit Audio Conferencing settings for each user in your organization. To edit settings for your organization, see [Manage the Audio Conferencing settings for your organization](manage-the-audio-conferencing-settings-for-my-organization-in-teams).

## Using the Microsoft Teams admin center

1. Open the Teams admin center.
2. Expand **Users** from the navigation pane and select **Manage users**.
3. Select the name of the user you want to manage.
4. Under the **Audio Conferencing** section in the **Account** tab, edit any of the following settings:

[![Screenshot of Audio Conferencing settings for a user in the Microsoft Teams Admin Center.](media/new-ac-user-small.png)](media/new-ac-user-expand.png#lightbox)

| Setting | Description |
| --- | --- |
| **Send conference info in email** | Select this link to instantly send an email to the user with their audio conferencing phone number. This email doesn't include the PIN. For more information, see [Send an email to a user with their Audio Conferencing information](send-an-email-to-a-user-with-their-dial-in-information-in-teams). |
| **PIN** | Select **Reset PIN** if you need to reset the PIN for the user. For more information, see [Reset the Audio Conferencing PIN](reset-the-audio-conferencing-pin-in-teams). |
| **Default conferencing toll phone number** (required) | Set the numbers on the audio conferencing bridge and format them as you want them to appear in Teams meeting invitations. To change the default toll number, select **Edit** next to **Audio Conferencing.** In the **Audio Conferencing** pane, choose a number under **Toll number.** You can also set phone numbers by adding them to the **`-Set-CsTeamsAudioConferencingPolicy`** and assigning the policy to your users. Phone numbers added to the policy take precedence over numbers set using the **Default conferencing Toll phone number**. If no phone numbers are added to the **`-Set-CsTeamsAudioConferencingPolicy`**, the phone number set with **Default conferencing Toll phone number** is shown on Microsoft Teams meeting invitations. |
| **Invites from this user can include toll-free number** | This setting can only be changed using the **`-Set-CsTeamsAudioConferencingPolicy`**. |
| **Dial-out permissions** | To change this setting, select **Edit** next to **Audio Conferencing** and in the **Audio Conferencing** pane, choose an option under **Dial-out from meetings**. |

Note

We are frequently updating how you can manage features, so the steps here might be a little different from what you see.
