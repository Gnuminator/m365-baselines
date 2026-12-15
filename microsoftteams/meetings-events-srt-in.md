---
source: https://learn.microsoft.com/microsoftteams/meetings-events-srt-in
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "XyplO6C4Oqc76dtiacNXh4MlgA8="
last_modified: Fri, 04 Dec 2026 08:59:13 GMT
learn_updated_at: 2026-09-18T22:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/meetings-events-srt-in
sha256: 71e0ed8258375c3dec3948e5bf3f056c3ac5690aec06e8917e6861425da822f1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage SRT-In for Teams meetings and events - Microsoft Teams

**APPLIES TO:**![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Meetings ![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Events

SRT-In enables meeting and event organizers to produce their meetings and events directly from an external hardware or software-based encoder using the Secure Reliable Transport (SRT) protocol. To learn more about how organizers use SRT-In, see [Use SRT-In in Microsoft Teams](https://support.microsoft.com/teams/meetings/use-srt-teams).

As an admin, you can use meeting policies to turn on SRT-In for meeting and event organizers. Organizers with this policy can access the SRT link that they need to start streaming from the encoder through their **Meeting options**. To learn more about encoders, see [Use an encoder for streaming with Microsoft Teams](teams-encoder-setup).

The incoming SRT feed must deliver:

- H.264 Advanced Video Coding (AVC) and H.265 High Efficiency Video Coding (HEVC)
- Constant Bitrate (CBR) and Variable Bitrate (VBR) for 1080p
- Frame rate of least 29.97 fps or 30 fps or higher
- Square Pixel Aspect Ratio (PAR)

## SRT ingest endpoints

As part of the network connectivity principles, make sure that the Microsoft 365 endpoints are reachable as defined in [Microsoft 365 URLs and IP address ranges](/en-us/microsoft-365/enterprise/urls-and-ip-address-ranges).

Verify that you also have the following domain and port:

**Domain**: \*.rtmpingest.mcr.teams.cloud.microsoft **Port**: 49891 (SRT)

## Use the Teams admin center to manage whether organizers can use SRT-In

1. In the left navigation of the Teams admin center, go to **Meetings** &gt; **Meeting policies**.
2. Select an existing policy or create a new one.
3. Go to the **Audio & video** section.
4. For **Allowed streaming media input**, select or clear the **SRT** checkbox from the dropdown.
5. Select **Save**.

## Use PowerShell to manage whether organizers can use SRT-In

To manage whether organizers can use SRT-In, use the **`-AllowedStreamingMediaInput`** parameter within the [**CsTeamsMeetingPolicy**](/en-us/powershell/module/teams/set-csteamsmeetingpolicy) PowerShell cmdlet.

### Turn on SRT-In

To turn on SRT-In for organizers with this policy, run the following command:

```powershell
Set-CsTeamsMeetingPolicy -Identity Global -AllowedStreamingMediaInput "SRT"
```

To turn on RTMP-In and SRT-In for organizers with this policy, run the following command:

```powershell
Set-CsTeamsMeetingPolicy -Identity Global -AllowedStreamingMediaInput "RTMP,SRT"
```

### Turn off SRT-In

To turn off SRT-In for organizers with this policy, use a null value with the `-AllowedStreamingMediaInput` parameter. For example:

```powershell
Set-CsTeamsMeetingPolicy -Identity Global -AllowedStreamingMediaInput ""
```

### View the SRT-In status for a policy

To view the current status of SRT-In for a meeting policy, run the following command:

```PowerShell
Get-CsTeamsMeetingPolicy -Identity <policy name>|fl AllowedStreamingMediaInput
```
