---
source: https://learn.microsoft.com/microsoftteams/teams-calling-policy
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "MCrqVQiehQcLUeFVGTwCcHpp1tk="
last_modified: Fri, 04 Dec 2026 03:49:45 GMT
learn_updated_at: 2026-03-16T22:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/teams-calling-policy
sha256: 2c25c2aeac6431eaf38f9f0bddfb27741e7fe6bb24ea84dfb365c9065c7b0488
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure calling policies in Microsoft Teams - Microsoft Teams

In Microsoft Teams, calling policies control which calling and call forwarding features are available to users. Calling policies determine whether a user can make private calls, use call forwarding or simultaneous ringing to other users or external phone numbers, route calls to voicemail, send calls to call groups, use delegation for inbound and outbound calls, and so on.

You can use the global (Org-wide default) policy that's created automatically or create and assign custom policies.

## Create a custom calling policy

Follow these steps to create a custom calling policy.

1. In the left navigation of the Microsoft Teams admin center, go to **Voice** &gt; **Calling policies**.
2. Select **Add**.
3. Turn on or turn off the features that you want to use in your calling policy.
    - For example, to control voicemail for inbound calls, select **On** or **Let users decide** to enable routing of calls to voicemail. To prevent routing to voicemail, select **Off**.
4. Select **Save**.

## Edit a calling policy

Follow these steps to edit an existing calling policy.

1. In the left navigation of the Microsoft Teams admin center, select **Voice** &gt; **Calling policies**.
2. Select the policy or policies that you want to modify, and then select **Edit**.
3. Make the changes that you want, and then select **Save**.

## Assign a custom calling policy to users

You can assign a policy directly to users, either individually or at scale through a batch assignment (if supported for the policy type), or to a group that the users are members of (if supported for the policy type).

To learn about the different ways that you can assign policies to users, see [Assign policies to your users in Teams](policy-assignment-overview).

## Calling policy PowerShell cmdlets

To create, modify, retrieve, assign, and remove calling policies, use the following cmdlets:

- [New-CsTeamsCallingPolicy](/en-us/powershell/module/teams/new-csteamscallingpolicy)
- [Set-CsTeamsCallingPolicy](/en-us/powershell/module/teams/set-csteamscallingpolicy)
- [Get-CsTeamsCallingPolicy](/en-us/powershell/module/teams/get-csteamscallingpolicy)
- [Grant-CsTeamsCallingPolicy](/en-us/powershell/module/teams/grant-csteamscallingpolicy)
- [Remove-CsTeamsCallingPolicy](/en-us/powershell/module/teams/remove-csteamscallingpolicy)

## Calling policy settings

Here are the settings that you can configure for calling policies:

- **Make private calls** - This setting controls all calling capabilities in Teams. Turn this setting off to turn off all calling functionality in Teams.
- **[Cloud recording for calling](call-recording-transcription-captions)**
- **Require participant agreement for recording and transcription -** When this is on, participants must agree to be recorded and transcribed. Participants' audio, video, and content sharing are turned off until they agree to be included in the recording and transcript.
- **[Transcription](call-recording-transcription-captions)**
- **[Routing for PSTN calls](inbound-call-routing)**
- **[Routing for federated calls](inbound-call-routing)**
- **[Call forwarding and simultaneous ringing to people in your organization](user-call-settings)**
- **[Call forwarding and simultaneous ringing to external phone numbers](user-call-settings)**
- **[Voicemail for inbound calls](set-up-phone-system-voicemail)**
- **[Inbound calls can be routed to call groups](call-sharing-and-group-call-pickup)**
- **[Delegation for inbound and outbound calls](user-call-settings)**
- **[Prevent toll bypass and send calls through the PSTN](location-based-routing-enable)**
- **[Music on hold for calls](music-on-hold)**
- **[Busy on busy during calls](inbound-call-routing)**
- **Web PSTN calling** - This setting enables users to call PSTN numbers using the Teams web client. This setting is on by default.
- **[Real-time captions in Teams calls](call-recording-transcription-captions)**
- **Automatically answer incoming meeting invites** - This setting will answer the phone automatically when an inbound meeting invitation is sent to the user.
- **[Spam filtering](configure-call-spam-filtering)**
- **[SIP devices can be used for calls](sip-gateway-configure)**
- **[Open apps in browser for incoming PSTN calls](inbound-call-routing)**
