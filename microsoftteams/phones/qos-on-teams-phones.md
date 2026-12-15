---
source: https://learn.microsoft.com/microsoftteams/phones/qos-on-teams-phones
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "5FrwkHUZhVZzIYDUoZyrRhkxKSw="
last_modified: Fri, 04 Dec 2026 08:59:20 GMT
learn_updated_at: 2025-02-20T23:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/phones/qos-on-teams-phones
sha256: 59bd8f21297f88516f982e852b6f53104f455263796cc3e3ff02cd8d3547d2bc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Quality of service (QoS) configuration on Teams phones - Microsoft Teams

Deploying one or many Microsoft Teams phone devices requires planning. One of the key considerations is your organization's network capacity and quality of service (QoS) configuration.

This article explains:

1. How much bandwidth does a Microsoft Teams phone device use?
2. How to control that bandwidth usage?
3. How to ensure your devices are optimized with the right quality of service (QoS) configuration to align to your organizations requirements?

Wired network connectivity is recommended for Microsoft Teams phone devices. If wireless network connectivity is the only option, see best practice guidance [here](prepare-network-teams-phones#wireless-network-considerations).

## How much bandwidth does a Microsoft Teams phone device use?

Microsoft Teams phone is designed to give the best audio experience regardless of your network conditions.

The following table provides rough estimates of bandwidth utilized for the various streams in *kbps* (down/up)

| Feature | Standard | Advanced |
| --- | --- | --- |
| Audio | 58/58 | 76/75 |

## How do I control Microsoft Teams phone bandwidth usage?

If you wish to implement a bandwidth policy on your common area phones, we recommend allocating 100 kbps to each Teams phone resource account. This implementation can be accomplished by assigning a Teams meeting policy with a media bitrate limit configured. When setting the meeting policy at 100 kbps, Teams phones still only use the bandwidth required for the call, and dynamically adjusts if its network connection isn't able to sustain 100 kbps. For user signed in devices, the meeting policy assigned to the users account will also apply to the Teams phone device.

For information on how to configure a Teams meeting policy, see [Meeting policy settings for audio and video](../meeting-policies-audio-and-video). You want to create a custom policy and assign it to all Microsoft Teams phone resource accounts, with the limit for media bitrate configured for 100 kbps.

## Quality of Service (QoS) with Microsoft Teams phones

Microsoft Teams Rooms supports Quality of Service (QoS) Differentiated Services Code Point (DSCP) markings to ensure you can manage the media traffic on your corporate network.

We recommend the following QoS markings and port ranges for the audio, video, and application/screen sharing types of media traffic:

**Audio**:

- Client source port range: **50,000-50,019**
- Protocol: **TCP/UDP**
- DSCP value: **46**
- DSCP class: **Expedited Forwarding (EF)**

**Calling and Meetings Signaling**:

- Client source port range: **50,070-50,089**
- Protocol: **UDP**
- DSCP value: **40**
- DSCP class: **CS5**

For more information on Teams Media and implementing QoS, see [Implement Quality of Service (QoS) in Microsoft Teams](../qos-in-teams).

For Teams phones, you need to configure your Microsoft Teams tenant to insert QoS markings. Teams phone devices honor this policy and apply the markings defined earlier in this document.

For instructions on how to configure your tenant to insert QoS markings, see [Teams settings and policies reference](../settings-policies-reference).
