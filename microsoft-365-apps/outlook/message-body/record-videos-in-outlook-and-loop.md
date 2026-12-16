---
source: https://learn.microsoft.com/microsoft-365-apps/outlook/message-body/record-videos-in-outlook-and-loop
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "vKUl1tdzVdV4iuUDtSq9id2cI6E="
last_modified: Sat, 05 Dec 2026 21:20:34 GMT
learn_updated_at: 2026-12-02T21:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/message-body/record-videos-in-outlook-and-loop
sha256: c2b9e67025ab7708998b1cd7d8da14d6cc619f06f64aa4a98c9493ad11f74321
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Record videos in Outlook and Loop

Enterprise users can now [record videos](/en-us/microsoft-365-apps/outlook/message-body/record-videos-in-outlook-and-loop) in Microsoft Outlook and [Microsoft Loop](https://support.microsoft.com/office/get-started-with-microsoft-loop-9f4d8d4f-dfc6-4518-9ef6-069408c21f0c). If a user records a video in an email message or a Loop page, the recording will transform into an [embedded video player](/en-us/outlook/troubleshoot/message-body/embed-playback-videos-in-outlook-and-loop).

Note

This feature is being rolled out gradually and might not yet be available in your organization.

For information about how you can insert video links that transform into embedded video players, see [Embed and play back videos in Outlook and Loop](/en-us/outlook/troubleshoot/message-body/embed-playback-videos-in-outlook-and-loop).

## Who can use the new feature

Only enterprise users can use the new feature.

If an enterprise user records a video in an email message, recipients within the organization can watch the video in the video player that's embedded in the message. External recipients will see a link instead of the embedded video player.

If an enterprise user records a video in a Loop page, users within the organization can watch the video in the embedded video player that's embedded in the page. Loop doesn't currently support guest or external user access to Loop pages.

## Limiting who can use the feature

By default, all enterprise users can use the new feature. However, as an admin, you have the following options to limit who can use the feature:

- To restrict usage to only some enterprise users, configure [Microsoft 365 Groups for Cloud Policy](/en-us/microsoft-365/loop/loop-components-configuration#microsoft-365-groups-for-cloud-policy).

    Note

    You can't restrict video recording in Outlook for Android.
- To turn off the feature for all enterprise users, disable the following policy in the [Cloud Policy service for Microsoft 365](/en-us/deployoffice/admincenter/overview-cloud-policy): **Record a video from within supported Microsoft 365 applications**.

    Note

    When the policy is disabled, users won't be able to record videos in Loop or most Outlook versions. You can't disable video recording in Outlook for Android.

## Location of recorded videos

Outlook and Loop store recorded videos in the user folder in OneDrive for work or school. The folder path is **My files** &gt; **Recordings** &gt; **Video Clips**.

## Access to recorded videos

The default permissions policy for your work or school organization applies to videos that are recorded in Outlook or Loop. For more information about access permissions, see [Access to embedded videos](/en-us/outlook/troubleshoot/message-body/embed-playback-videos-in-outlook-and-loop#access-to-embedded-videos).

## Duration of recorded videos

Videos that are recorded in Outlook or Loop have a maximum duration of five minutes. Users can record longer videos in [Microsoft Clipchamp](https://support.microsoft.com/office/microsoft-clipchamp-screen-recorder-e98d8791-2b82-4dc7-889a-959724e3cbad).

Users can embed an unlimited number of recorded videos in a Loop page or an email message in Outlook for Android.

Other versions of Outlook use Loop components to embed recorded videos in email messages. The existing limit of five Loop components per email message applies. Recorded videos that are added after the fifth video in an email message won't transform into embedded video players.

## Deleting a video recording

If a user records a video in an email message or Loop page, but later removes the embedded player from the message or page, the source video file isn't deleted. To delete the recording, the user should delete the source video file.

## Email message size

When a user records a video in an email message, the video file is automatically saved to the user's OneDrive folder and doesn't affect the size of the email message. Embedded video players link to video files and don't create copies of the files or add them as email attachments.

## Send feedback

To report issues or provide feedback about the new feature, select the applicable option for your product:

- In Outlook versions except Outlook for Android, select **Feedback** from the **Help** menu.
- In Outlook for Android, see [Get in-app help for Outlook for iOS and Android](https://support.microsoft.com/office/get-in-app-help-for-outlook-for-ios-and-android-218a22d1-9fa5-4889-b689-de1c63493243).
- In Loop, see [Want to give feedback?](https://support.microsoft.com/office/get-started-with-microsoft-loop-9f4d8d4f-dfc6-4518-9ef6-069408c21f0c#ID0EDR)
