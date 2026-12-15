---
source: https://learn.microsoft.com/microsoftteams/stream-teams-meetings
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "MWf7LuHKbfAFEu1jf73spPso940="
last_modified: Fri, 04 Dec 2026 03:29:40 GMT
learn_updated_at: 2026-07-09T19:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/stream-teams-meetings
sha256: 17fb7278f88790db3d739154d055125b7b23c282758fd952f67066e8c9674b31
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Allow live streaming with RTMP-Out for Teams meetings and events - Microsoft Teams

**APPLIES TO:**![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Meetings ![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Events

Live streaming allows organizers in your organization to expand their reach and provide a unique experience for meeting and event attendees. As an admin, when you allow live streaming, your organizers can stream meetings and events to external endpoints by providing a Real-Time Messaging Protocol out (RTMP-Out) URL and key to the built-in [Custom Streaming app](https://appsource.microsoft.com/product/office/WA200006865) in Teams.

To learn more about how your organizers can use RTMP to live stream meetings and events, see [Broadcast audio and video from Teams with RTMP](https://support.microsoft.com/office/broadcast-audio-and-video-from-teams-with-rtmp-11d5707b-88bf-411c-aff1-f8d85cab58a0).

Note

Organizers can't stream live events.

## Manage live streaming for your users

You can use the Teams admin center or PowerShell to manage whether organizers with this assigned policy can live stream their meetings and events through RTMP-Out.

### Manage live streaming in the Teams admin center

Follow these steps to manage live streaming in the Teams admin center:

1. In the left navigation of the Teams admin center, go to **Meetings** &gt; **Meeting policies**.
2. Select the policy that you want to edit.
3. Under **Audio & video**, set **Live streaming** to **On** from the dropdown.
4. Select **Save**.

### Manage live streaming with PowerShell

To manage whether organizers with this policy can live stream their meetings and events through RTMP, use the **`-LiveStreamingMode`** parameter within the PowerShell [**CsTeamsMeetingPolicy**](/en-us/powershell/module/teams/set-csteamsmeetingpolicy) cmdlet.

To allow organizers with this policy to stream their meetings through RTMP, use the following script:

```PowerShell
Set-CsTeamsMeetingPolicy -Identity Global -LiveStreamingMode Enabled
```

For information on how to assign policies with PowerShell, see [Assign policies in Teams](policy-assignment-overview).
