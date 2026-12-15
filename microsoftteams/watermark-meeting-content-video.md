---
source: https://learn.microsoft.com/microsoftteams/watermark-meeting-content-video
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "tgx3z0TrmQX2v6MdKrr7ruy6UzM="
last_modified: Fri, 04 Dec 2026 03:14:44 GMT
learn_updated_at: 2026-07-09T19:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/watermark-meeting-content-video
sha256: 4a602fc6f737f64e019413f23e6faeb98342e59a14ed349d0d04b388fa2cb969
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Require a watermark for sensitive Teams meetings - Microsoft Teams

**APPLIES TO:**![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Meetings ![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Events

![Information icon.](media/info.png)**Some features described in this article require [Teams Premium](/en-us/MicrosoftTeams/enhanced-teams-experience).**

Note

In Teams events, this feature is available only in events with up to 1,000 attendees.

As an admin, can allow organizers with a Teams Premium license to turn on watermarks in Teams meetings both for content shared on screen and for participant's video. The watermark displays the email address of the meeting participant. Each participant sees their own email address overlaid on the meeting video or shared content. Watermarks deter participants from taking unauthorized screenshots of the meeting content. To understand how your organizers use watermarks, see [Watermark for Teams meetings](https://support.microsoft.com/office/watermark-for-teams-meetings-a9166432-f429-4a19-9a72-c9e8fdf4f589).

Watermarks are supported on Teams desktop, mobile, and Microsoft Teams Rooms. Watermarks are also supported on live share, PowerPoint Live, and Excel Live. Users joining meetings from unsupported platforms have an audio-only experience.

The following participants have an audio-only experience when a watermark is in use:

- Virtual Desktop Infrastructure (VDI) participants
- Anonymous participants
- Overflow participants
- Older Teams clients
- [Direct Guest Join on Microsoft Teams Rooms devices](/en-us/microsoftteams/rooms/third-party-join)

[![Screenshot of Contoso Education's meeting theme featuring their brand logo, image, and colors.](media/watermark-small.png)](media/watermark-expand.png#lightbox)

Note

Meeting settings in sensitivity labels and custom meeting templates require a Teams Premium license.

Meeting watermarks are managed in the Teams admin center. After you turn on watermarks, organizers with a Teams Premium license can add them to their meetings, or you can enforce watermarks with a template or sensitivity label.

The following table shows where watermarks are configured:

| Setting | Admin policy | Sensitivity label | Template | Meeting organizer |
| --- | --- | --- | --- | --- |
| Apply a watermark to shared content | Yes | Yes | Yes | Yes |
| Apply a watermark to everyone's video feed | Yes | Yes | Yes | Yes |

When a watermark is being used in a meeting, the following features are turned off:

- Large gallery
- Content from camera

## Watermarks for sensitive and highly sensitive meetings

Watermarks can be useful for protecting confidential information shared in meetings. This is most useful when sharing information with users who don't normally have access to the information. For example, a member in the finance organization might use watermarks when sharing quarterly estimates with managers from different divisions.

Watermarks are designed to reduce the chances that confidential information being transferred out. Using watermarks in meetings where all the participants have direct access to the content being shared might not add to security.

For information about using watermarks with other meeting features to help protect confidential information in meetings, see [Configure Teams meetings with protection for highly sensitive data](/en-us/microsoftteams/configure-meetings-highly-sensitive-protection).

## Meeting recordings

If a meeting with a watermark is recorded, Microsoft Stream applies the watermark at playback time. Viewers of the recording see their own email address as a watermark on the video. If the recording file is edited or moved, the watermark isn't available at playback time.

By default, download of the meeting recording (.mp4) file is turned off for watermarked meeting recordings. However, the user who recorded the meeting can change that permission. Downloaded .mp4 files don't contain a watermark.

## Manage watermarks

You can turn on watermarks for your organizers in the Teams admin center. You can use sensitivity labels to enforce watermarks even if you turn them off for the meeting organizer in this meeting policy.

To manage watermarks for meetings, follow these steps:

1. In the left navigation of the Teams admin center, go to **Meetings** &gt; **Meeting policies**.
2. Select an existing policy or create a new one.
3. Within your chosen policy, go to the **Content Protection** section.
4. For watermarks on attendee video, turn the **Watermark videos** toggle **On** (default) or **Off**.
5. For watermarks on content shared on screen in a meeting, turn the **Watermark shared content** toggle **On** or **Off**.
6. To set the watermark pattern or transparency, or see a preview, select **Edit settings**. Select **Apply** if you make changes.
7. Select **Save**.

    You can also turn watermarks on or off by using PowerShell. Use the [Set-CsTeamsMeetingPolicy](/en-us/powershell/module/teams/set-csteamsmeetingpolicy) cmdlet with the **`-AllowWatermarkForCameraVideo`** and **`-AllowWatermarkForScreenSharing`** parameters.

    For example:

    ```powershell
    Set-CsTeamsMeetingPolicy -Identity Global -AllowWatermarkForCameraVideo $True

    Set-CsTeamsMeetingPolicy -Identity Global -AllowWatermarkForScreenSharing $True
    ```

## Platform support

To view the list of platforms that support this feature, see [Microsoft Teams Premium - Overview for admins](enhanced-teams-experience#platform-support-for-advanced-management-for-meetings).
