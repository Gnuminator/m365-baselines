---
source: https://learn.microsoft.com/microsoftteams/teams-encoder-setup
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "bXr0IACEXZh3xq/721/Z7FOdaIM="
last_modified: Fri, 04 Dec 2026 08:59:56 GMT
learn_updated_at: 2026-09-18T22:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/teams-encoder-setup
sha256: 6fa05b79fc0454bca164d9524dc99746e407650b16fae314b4da98ce8b251244
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use an encoder for streaming with Microsoft Teams - Microsoft Teams

Important

Teams live events retired on June 30, 2026. Events scheduled before June 30, 2026 are supported through February 28, 2027. [Learn more about Teams live events retirement](https://go.microsoft.com/fwlink/?linkid=2347480).

We recommend transitioning to the unified Teams events experience, which provides a centralized way to set up and manage digital and hybrid events at scale. Organizers can use templates to schedule town halls and create events from scratch to tailor the experience. To learn more, see [Plan for Teams events](/en-us/microsoftteams/plan-events).

**APPLIES TO:**![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Meetings ![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Events ![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Live events

Video encoders allow users to produce Microsoft Teams meetings and events through external hardware or software-based solutions.

## Overview

An encoder takes audio and video content from various sources you use during a meeting or event, such as a camera, a microphone, or a desktop screen capture. The encoder compresses and converts that media into a suitable digital format, and sends it to Teams for live streaming to your audience. To learn more about how you can use Teams production technologies (such as NDI) with external encoders, see our [Custom Production playbook](https://aka.ms/CustomProductionVEP).

## Prerequisites

Users must have a Teams meeting policy that has RTMP-In or SRT-In enabled. To learn more, see [Manage RTMP-In for Teams meetings and events](meetings-rtmp-in) and [Manage SRT-In for Teams meetings and events](meetings-events-srt-in).

## Production workflow when using an encoder

Here's the workflow for producing a Teams event using an encoder.

The organizer must turn on **RTMP-In** or **SRT-In** in their **Meeting options**.

- **RTMP-In** creates an RTMP endpoint, which is provided with an RTMP(S) URL and corresponding stream key. The encoder uses the URL and stream key to connect to the RTMP endpoint for the scheduled event.
- **SRT-In** creates an SRT endpoint, which is provided with an SRT URL. The encoder uses the URL to connect to the SRT endpoint for the scheduled event.

## Common video encoders used for live streaming

Microsoft validated the following video encoders for live streaming with Teams.

### Supported encoders

| Encoder | Encoder Type | RTMP | SRT |
| --- | --- | --- | --- |
| AJA HELO Plus | Hardware | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) |  |
| AWS Elemental Live | Hardware | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) |  |
| Blackmagic Web Presenter HD | Hardware | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) |  |
| Blackmagic ATEM Mini with streaming engine | Hardware | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) |  |
| BrandLive | Service | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) |  |
| Epiphan video Pearl Nano | Hardware | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) |
| FFmpeg | Software | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) |
| Haivision | Hardware | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) |
| Kiloview E3 | Hardware |  | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) |
| Live Arena AI Producer | Service | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) |  |
| Magewell Ultra Encode AIO | Hardware | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) |
| Matrox Monarch EDGE Series | Hardware | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) |
| Newtek TriCaster 2 Elite | Hardware | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) |  |
| Open Broadcaster Software (OBS Studio) | Software | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) |
| Socialive | Service | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) |  |
| StreamYard | Service | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) |  |
| Telestream Wirecast | Software | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) |  |
| Teradek Prism Flex | Hardware | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) |
| vMix | Software | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) |
| XSplit Broadcaster | Software | ![Image of a checkmark for yes.](/en-us/office/media/icons/success-teams.png) |  |
