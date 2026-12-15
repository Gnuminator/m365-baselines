---
source: https://learn.microsoft.com/microsoftteams/set-up-the-call-me-feature-for-your-users
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "y9hsgONCGjfUCYXMgOySjHKYiRQ="
last_modified: Fri, 04 Dec 2026 08:59:42 GMT
learn_updated_at: 2026-10-23T08:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/set-up-the-call-me-feature-for-your-users
sha256: 6d0719d4d65743ad46ed2d473c033474d9a4d6793a0ab7e5defdb66d4429ade4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up the Call me feature for your users - Microsoft Teams

In Microsoft Teams, the **Call me** feature allows participants to join meeting audio through their phone, which is useful when they can't use computer audio. Participants listen to the meeting audio on their phone and watch the meeting content that others share through their computer.

Note

We are frequently updating how you can manage features, so the steps here might be a little different from what you see.

## Setting up the call me feature

Your users can use the **Call me** feature once you set up the following prerequisites:

- Audio Conferencing is enabled for users in your organization who schedule meetings (meeting organizers). To learn more, see [Set up Audio Conferencing for Teams](set-up-audio-conferencing-in-teams) and [Manage the Audio Conferencing settings for a user in Teams](manage-the-audio-conferencing-settings-for-a-user-in-teams).
- Meeting organizer can dial-out from meetings. To learn more, see [Manage the Audio Conferencing settings for a user in Teams](manage-the-audio-conferencing-settings-for-a-user-in-teams).

If the meeting organizer doesn't have dial-out from meetings enabled, the **Phone audio** option on the **Choose your video and audio options** screen isn't available to anyone, and other participants can't receive a call to join them to the meeting. For participants with dial-out enabled, once they join the meeting, they can join others dialing their number from the **Show participants** icon.

## The user experience

### Join a meeting by using phone for audio

Select **Join** to join a meeting &gt; **Phone audio** on the **Choose your video and audio options** screen &gt; select **Join now**. From here, participants can join the meeting call or dial in manually to the meeting.

![Screen shot of the Phone audio option.](media/set-up-the-call-me-feature-for-your-users-phone-audio.png)

#### Use phone for audio

Users have two ways to join the meeting audio via phone.

##### 1. Receive a call

On the **Use phone for audio** screen, the user enters their phone number, and then selects the **Call me** button. The meeting calls the user to join the meeting.

![Screen shot of the Call me option on the Use phone for audio screen.](media/set-up-the-call-me-feature-for-your-users-call-me.png)

##### 2. Dial in manually

Another way to join is to dial in directly to the meeting. On the **Use phone for audio** screen, select **Dial in manually** to get a list of phone numbers to use to dial in to the meeting.

![Screen shot of the Dial in manually option.](media/set-up-the-call-me-feature-for-your-users-dial-in.png)

### Receive a meeting callback for audio issues

If a user experiences audio issues when using their computer during a meeting, the user can easily switch to using their phone for audio. Teams detects when an audio or device issue occurs and redirects the user to use their phone by displaying a **Call me back** option.

Here's an example of the message and the **Call me back** option that Teams displays when no microphone is detected:

![Screen shot of the Call me back option.](media/set-up-the-call-me-feature-for-your-users-no-mic.png)

The user selects the **Call me back** button, which brings up the **Use phone for audio** screen. From here, they can enter their phone number and select **Call me back**, or select **Dial in manually**.
