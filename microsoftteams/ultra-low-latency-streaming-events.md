---
source: https://learn.microsoft.com/microsoftteams/ultra-low-latency-streaming-events
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Y5Cal/QBfnfBUFgA66m3jXgCOGA="
last_modified: Fri, 04 Dec 2026 09:00:13 GMT
learn_updated_at: 2026-10-06T20:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/ultra-low-latency-streaming-events
sha256: 02503305dcfb2f5029a3ecb35558396fa70cab99cbfb75c7a9c98d73e0444cc6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Ultra-Low Latency (ULL) streaming for Teams events - Microsoft Teams

**APPLIES TO:**![Image of a x for no](/en-us/office/media/icons/cancel-teams.png)Meetings ![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Events

Important

**Licensing update for Teams Premium and Teams Enterprise**

As of April 1, 2026, some features that were previously only available with Teams Premium are now included with Teams Enterprise. Teams Premium continues to offer advanced meeting protection, advanced communication (like the Queues app), branding and personalization, and intelligence capabilities. [Learn more](https://techcommunity.microsoft.com/blog/microsoftteamsblog/licensing-updates-extend-access-to-advanced-capabilities-in-microsoft-teams-and-/4488312).

Customers who purchased Teams Premium licenses before April 1, 2026 will continue to have access to all the previously included Teams Premium features and product experiences included with these licenses until they expire.

To manage Teams Premium features, your tenant must have at least one active [Teams Premium license](/en-us/microsoftteams/teams-add-on-licensing/licensing-enhance-teams).

Note

In Teams events, this feature is available only in events [optimized for large audiences](/en-us/microsoftteams/plan-events).

Teams events attendees historically viewed the presentation with a 30-second or more delay. With Ultra-Low Latency (ULL), attendees can now watch events at a significantly reduced latency so they can be in sync with the presentation being shared and better engage with the organizers and presenters.

Ultra-Low Latency uses a new streaming protocol for event attendees. Ultra-Low Latency is compatible with the Microsoft Enterprise Content Delivery Network (eCDN). It doesn't support third-party eCDN providers.

All engagement and interactivity features—including reactions, event chat, and more—work regardless of what streaming protocol is used.

No action is required from administrators to enable Ultra-Low Latency in their organization.

Note

Ultra-Low Latency (ULL) might fall back to the HTTPS Live Streaming (HLS) protocol if Microsoft detects a network issue.

## FAQ

### Does it use the same event content delivery networks?

No. Ultra-Low Latency operates its own delivery network within the Microsoft 365 domains and IPs.

### Does Ultra-Low Latency work with Real-Time Messaging Protocol (RTMP)?

Yes, but there's additional inherent latency with the RTMP protocol that isn't reduced by Ultra-Low Latency.

### What determines the location of delivery nodes, and should we expect Ultra-Low Latency in locations such as China?

Delivery nodes are determined by the location of the attendee and are located throughout NOAM, APAC, and EMEA. There are no delivery nodes specifically in China and this traffic would be served from APAC.

### Does Ultra-Low Latency work with events that were scheduled before the rollout to my organization?

Yes, because Ultra-Low Latency usage is decided at runtime rather than during the scheduling process.

### Can Ultra-Low Latency be enabled in meetings options during an event?

Ultra-Low Latency is used by default, and if clients have issues with ULL, there's a fallback to HTTPS Live Streaming (HLS).

### Does Ultra-Low Latency scale to 50,000 and/or 100,000 attendees?

Ultra-Low Latency currently supports up to 20,000 attendees. We're working to scale this support to 50,000 and 100,000 attendees in the future. For now, events with more than 20,000 attendees use HTTPS Live Streaming (HLS) protocol.
