---
source: https://learn.microsoft.com/microsoftteams/devices/multistream-intelliframe
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "BwAXgTKxzdy3by1/htcBQHU8v70="
last_modified: Fri, 04 Dec 2026 06:06:12 GMT
learn_updated_at: 2026-09-16T02:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/devices/multistream-intelliframe
sha256: d0a6f9c1f08e4ba3a70a0b7d362b58ab3cc003bb0dbede8d22951c1dcc9fd804
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# What is Microsoft Multi-Stream IntelliFrame and Intelligent Camera? - Microsoft Teams

Microsoft Teams Multi-Stream IntelliFrame is an AI (Artificial Intelligence) platform, which allows in-room users to inspire and share experiences for remote users.

IntelliFrame provides an immersive video experience for remote users through a better meeting understanding by identifying the active speaker and a view of the room.

Microsoft Teams Multi-Stream IntelliFrame certified devices, include a speaker, microphone, and an AI camera that can produce multiple video streams and AI-powered active speaker tracking by recognizing facial movements and gestures. The multiple video streams from a multi-stream camera enable the Teams service to match the participant captured on video to their enrolled face profile and display a name label below their video frame. This is an improvement over a regular Teams Rooms camera, which only displays the room name attributed to the video stream.

## Prerequisites

- Microsoft Teams Rooms on Windows device
- Microsoft Teams Rooms Pro license
    - Microsoft Teams Rooms with Pro license is required to enable IntelliFrame, and people recognition features on Microsoft Teams Rooms.
    - Basic license doesn't support IntelliFrame or people recognition. If you have Teams Rooms Basic license, the camera shows only active speaker and panoramic views.
    - Check [this link](/en-us/microsoftteams/rooms/rooms-licensing#rooms-view) to determine if you have the right license.
- End users policy configured to allow [Voice and Face Enrollment](/en-us/microsoftteams/rooms/voice-and-face-recognition).

## Step 1: Confirm that your Teams Room meets the requirements

These Microsoft Teams Rooms devices support Multi-Stream IntelliFrame and people recognition. Additional cameras may become certified over time. Check with your camera manufacturer for additional details.

- Jabra Panacast 50
- Lenovo ThnkSmart Bar 180
- Yealink SmartVision 40
- Yealink SmartVision 60
- Yealink MVC S90 Bundle

## Step 2: Connect and configure a supported camera

Connect the supplied USB cable to the USB port on your Microsoft Teams Room device.

Sign in to Microsoft Teams Rooms settings as an admin and ensure your camera is selected. You may need to adjust OEM specific camera settings to ignore displays or set tracking zones if you have glass walls in your conference room. Refer to your camera documentation for device specific guidance.

## Step 3: Prepare for people recognition

In order for people recognition to function, you need to prepare your organizations by enabling Face enrollment and People recognition.

Important

- You're responsible for compliance with local laws and regulations when you install an AI intelligent camera and use Face Enrollment and People Recognition in a particular jurisdiction, including with respect to obligations around notice, consent, and data retention.
- Please install appropriate signage outside any meeting room, where you install an AI intelligent camera, advising people about the people recognition, face enrollment, and voice recognition features.
- You must first enroll for Voice recognition before you can enroll for Face recognition.

## Step 4: Enable voice and face enrollment

A multi-stream IntelliFrame camera uses face and voice profile information of an enrolled user to recognize who is speaking from the room to enable the following features:

- Name labels on room participant stage videos.
- Roster entry under call room participants.
- Live transcription with recognition (who said what).

`CsTeamsAIPolicy` is enabled by default to allow end user face enrollment. Learn more here about this policy along with Voice enrollment: [Voice and Face Enrollment](/en-us/microsoftteams/rooms/voice-and-face-recognition#end-user-enrollment).

![Screenshot that shows the voice recognition.](../media/enroll-user-override.png)

## Step 5: Enable people recognition

Enabling people recognition requires configuration within the Teams Rooms device settings or the tenant `CsTeamsMeetingPolicy` **roomPeopleNameUserOverride** to be "**On**" and **roomAttributeUserOverride** to be **Attribute** for allowing individual voice and face profiles to be used for recognition in meetings.

For more information on setting meeting policies, see [Enable People Recognition](/en-us/microsoftteams/rooms/teams-rooms-people-recognition#enable-teams-rooms-to-recognize-participants) and [Microsoft Teams PowerShell](../teams-powershell-overview).

## Step 6: Prepare users to be identified in meetings

When you schedule a meeting, the users who wish to be identified must be invited to meeting or meeting forwarded to them before the meeting transcription is started. Identification only works for Face-enrolled users, everyone else will be treated as a participant.

Note

Adhoc or 1:1 meetings won't have face identifications, where there's no Outlook appointment with a list of participants. Always schedule a meeting to use features like IntelliFrame and People recognition.

## Known issues

| # | Behavior | Mitigation |
| --- | --- | --- |
| 1 | When the view from the room is an Active speaker view and not IntelliFrame view, the **Name** label is missing on the participant video. | N/A |
| 2 | Intermittently room participants fail to get added to the Roster. | Option 1: Stop and Start the camera. Option 2: Restart device |
| 3 | The purple bounding box around the room is always highlighted even when there's no voice or sound from the Room. | N/A |
| 4 | Time taken to switch from IntelliFrame to Active speaker, after IntelliFrame toggle, and for **Name** labels to appear/disappear after people recognition toggle is five to seven seconds. | N/A |
| 5 | For people Identification, the Outlook invite supports a total of 64 users, which includes both users attending online and up to 12 concurrent users in the room for **Name** labels. | N/A |
| 6 | Room participants get identified: - If they're part of the Outlook meeting invite<br>- If the meeting invite was forwarded to a participant before 30 minutes of the meeting. | N/A |
