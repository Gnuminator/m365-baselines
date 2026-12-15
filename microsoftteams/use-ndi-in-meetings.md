---
source: https://learn.microsoft.com/microsoftteams/use-ndi-in-meetings
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "D68UVTBJ3EwCrY+Xozd4N3MVLMA="
last_modified: Fri, 04 Dec 2026 09:00:16 GMT
learn_updated_at: 2026-09-18T22:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/use-ndi-in-meetings
sha256: 9414522c6820d12200645d7f8a884f5edbcb498b75c18fb20643d9cc5f2b33b3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Allow broadcast production in Teams meetings with NDI and SDI hardware - Microsoft Teams

Teams offers two options for broadcasting Teams meeting content:

- Network Device Interface (NewTek NDI®) is a modern solution for connecting multiple media devices, such as studio cameras and mixers, without physical connections. Instead, NDI® technology enables connectivity over a local intranet, including on a local machine. This technology is a widely adopted industry standard for producing live content for streams, with significant awareness and adoption in the professional broadcast world.
- Serial Digital Interface (SDI), known for its reliable long-distance transmission, is a widely used technology for sending video through cables. It's a go-to choice in professional broadcasting because it carries uncompressed, high-quality video along with audio and other data. Hardware devices from AJA Video Systems and Blackmagic Design provide connectivity to legacy broadcast devices that use SDI.

NDI® and SDI technology is supported in all locales.

As an admin, you can allow your users to use NDI® and SDI for broadcast production in their meetings. For the most secure solution, don't turn on this policy as a global setting.

## 1. Turn on the broadcast production policy

To turn on NDI® and SDI broadcast features for a user, you can use the Teams admin center or PowerShell.

### Manage broadcast production in the Teams admin center

1. In the left navigation of the Teams admin center, go to **Meetings** &gt; **Meeting policies**.
2. Select an existing policy or create a new one.
3. Go to the **Audio & video** section.
4. Turn the **Broadcast production with NDI and SDI hardware** toggle **On**.
5. Select **Save**.

### Manage broadcast production in PowerShell

You can use the **`-ContentSharingInExternalMeetings`** parameter in the [**CsTeamsMeetingPolicy**](/en-us/powershell/module/teams/set-csteamsmeetingpolicy) cmdlet to enable broadcast production for your users.

To allow users with this policy to use broadcast production, use the following script:

```powershell
Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowNDIStreaming $true
```

## 2. Instruct your users to turn on production capabilities

Users with an enabled **Broadcast production with NDI and SDI hardware** policy must turn on **Production capabilities** from **Settings** &gt; **App Permissions** in their specific client. For details on how your user can turn on production capabilities, see [Broadcasting audio and video from Teams](https://support.microsoft.com/office/broadcasting-audio-and-video-from-teams-with-ndi-technology-e91a0adb-96b9-4dca-a2cd-07181276afa3).
