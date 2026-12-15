---
source: https://learn.microsoft.com/microsoftteams/enable-1080p-video-resolution
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "v4CIeLZzkvjFrOGaEMjFfjeMgVU="
last_modified: Fri, 04 Dec 2026 08:58:49 GMT
learn_updated_at: 2026-10-06T20:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/enable-1080p-video-resolution
sha256: 29153aeb9f11d6fd8e2052ea910edbec484c7e0b8c6cebaf49e0e8108fd70e08
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enable 1080p video resolution for Teams events - Microsoft Teams

**APPLIES TO:**![Image of a x for no](/en-us/office/media/icons/cancel-teams.png)Meetings ![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Events

Important

**Licensing update for Teams Premium and Teams Enterprise**

As of April 1, 2026, some features that were previously only available with Teams Premium are now included with Teams Enterprise. Teams Premium continues to offer advanced meeting protection, advanced communication (like the Queues app), branding and personalization, and intelligence capabilities. [Learn more](https://techcommunity.microsoft.com/blog/microsoftteamsblog/licensing-updates-extend-access-to-advanced-capabilities-in-microsoft-teams-and-/4488312).

Customers who purchased Teams Premium licenses before April 1, 2026 will continue to have access to all the previously included Teams Premium features and product experiences included with these licenses until they expire.

To manage Teams Premium features, your tenant must have at least one active [Teams Premium license](/en-us/microsoftteams/teams-add-on-licensing/licensing-enhance-teams).

Note

In Teams events, this feature is available only in events [optimized for large audiences](/en-us/microsoftteams/plan-events).

Attendees can experience Teams events in 1080p resolution with up to 30 frames per second, which provides a more engaging and visually stunning experience. 1080p resolution is supported for both [Ultra-Low Latency (ULL)](ultra-low-latency-streaming-events) streaming and HTTPS Live Streaming (HLS).

For resiliency at scale, we recommend using an enterprise content delivery network (eCDN). 1080p resolution with ULL streaming is supported only with Microsoft eCDN. Third-party eCDN solutions will use HLS.

## Set up 1080p resolution

1. In [SetCsTeamsEventsPolicy](/en-us/powershell/module/microsoftteams/set-csteamseventspolicy), set the `-TownhallMaxResolution` parameter to `Max1080p`.
2. Apply the policy tenant-wide or assign it to specific event organizers in your organization.
3. Hold a test event and use [Teams events insights](https://support.microsoft.com/office/town-hall-insights-in-microsoft-teams-def99575-61bf-4ea2-ad0e-c6e75dce7741) to confirm the resolution for attendees.

## FAQ

### Do I need to use a policy to manage 1080p resolution in events?

Yes. In [SetCsTeamsEventsPolicy](/en-us/powershell/module/microsoftteams/set-csteamseventspolicy), set the `-TownhallMaxResolution` parameter to `Max1080p`. Then apply the policy tenant-wide or assign it to specific organizers who need access to 1080p events. Policy changes aren't reflected immediately for users. It might take up to 24 hours for changes to take effect.

### What are the bandwidth requirements for 1080p?

1080p requires about 4 Mbps per stream.

### What happens if I enable 1080p resolution and my network can't support it?

Teams events use adaptive resolution, which downshifts to 720p or 540p if network conditions can't sustain 1080p. We recommend that you test your network ahead of time to ensure it can support 1080p resolution reliably. Keep in mind that downshifting resolution interrupts the streaming experience for attendees.

### What attendee platforms support 1080p?

The Teams desktop client, macOS, iOS, Android, MTR-A devices, and web browsers support 1080p resolution.

### How does split tunneling in my network affect 1080p resolution?

If your split tunneling is configured according to the guidance in [Special considerations for Teams events in VPN environments](/en-us/microsoft-365/enterprise/microsoft-365-vpn-stream-and-live-events), you're ready for 1080p broadcasts.

### Where can I confirm that attendees are seeing 1080p resolution?

[Teams events insights](https://support.microsoft.com/office/town-hall-insights-in-microsoft-teams-def99575-61bf-4ea2-ad0e-c6e75dce7741) contain near real-time information that includes attendee resolution.
