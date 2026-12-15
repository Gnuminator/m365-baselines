---
source: https://learn.microsoft.com/microsoftteams/overview-meetings-events
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "vKX/5i51UXI2Pwlnd0iTxpOHD7w="
last_modified: Fri, 04 Dec 2026 07:51:49 GMT
learn_updated_at: 2026-07-16T17:59:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/overview-meetings-events
sha256: a11286142abfdbb69bda39bcc76fafea16d707b1b52fd6b216d6ce94f485ec46
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Overview of meetings and events in Microsoft Teams - Microsoft Teams

**APPLIES TO:**![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Meetings ![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Events

Important

**Licensing update for Teams Premium and Teams Enterprise**

As of April 1, 2026, some features that were previously only available with Teams Premium are now included with Teams Enterprise. Teams Premium continues to offer advanced meeting protection, advanced communication (like the Queues app), branding and personalization, and intelligence capabilities. [Learn more](https://techcommunity.microsoft.com/blog/microsoftteamsblog/licensing-updates-extend-access-to-advanced-capabilities-in-microsoft-teams-and-/4488312).

Customers who purchased Teams Premium licenses before April 1, 2026 will continue to have access to all the previously included Teams Premium features and product experiences included with these licenses until they expire.

To manage Teams Premium features, your tenant must have at least one active [Teams Premium license](/en-us/microsoftteams/teams-add-on-licensing/licensing-enhance-teams).

There are multiple ways to meet in Microsoft Teams:

- Meetings
- Events

This article, intended for administrators and IT professionals, describes the differences between meetings and events. Use this information as a first step in planning for these types of virtual meetings and events.

The following sections include more information for planning and configuring these features, and links to information for your end users.

For a detailed look at which features are available in meetings and events, see [Meetings and events feature comparison](meetings-events-feature-comparison).

For more information on limits and specifications, see [Limits and specifications for Microsoft Teams](limits-specifications-teams).

## Manage who can create meetings and events

Use Teams meeting and events policies to manage which users can create meetings and events. For example, you might want to allow all your users to create meetings, but only people in marketing to create events for broader audiences, and only executives to create large-scale events. Anyone invited can attend the meeting or event, but only the users you specify can create them.

For details, see:

- [Manage who can start instant meetings and schedule meetings](manage-who-can-schedule-meetings)
- [Manage who can schedule and attend events in Microsoft Teams](set-up-events)

## Meetings

Meetings are generally best for situations where participants need to interact with each other via voice, video, or chat and where multiple people might be presenting. Microsoft Teams meetings can support up to 11,000 participants. The first 1,000 participants can fully engage with audio, video, and screen sharing. Any extra participants—up to 10,000 more—join in a view-only mode, allowing them to watch the meeting without interacting. Participants don't need to be a member of an organization, or have a Teams account to join a Teams meeting. They can join directly from the calendar invitation via the Join meeting link or call in via audio if available.

In addition to regularly scheduled meetings, your users can create channel meetings. With channel meetings, everybody in a team can see there's a meeting, join the meeting, and use the meeting chat.

For detailed information on how to plan for Teams meetings in your organization, see [Plan for Teams meetings](plan-meetings).

### Teams Premium

With a Teams Premium add-on license, you have access to enhanced administrative and telemetry support, as well as enhanced experiences, security, and protection for your users' meetings. To learn more, see [Microsoft Teams Premium - Overview for admins](enhanced-teams-experience).

To learn how to manage Teams Premium licenses and features for your organization from one place, see [Manage Teams Premium for your organization](teams-premium-dashboard).

### Key meetings training for your users

The following table lists meetings training available to the end users in your organization:

| Training | Description |
| --- | --- |
| [Join a Teams meeting](https://support.office.com/article/078e9868-f1aa-4414-8bb9-ee88e9236ee4) | A quick training video for users who are new to Teams meetings. |
| [Schedule a meeting in Microsoft Teams](https://support.microsoft.com/office/943507a9-8583-4c58-b5d2-8ec8265e04e5) | Article that describes how to schedule different types of meetings. |
| [Participant settings in Microsoft Teams meetings](https://support.microsoft.com/article/53261366-dbd5-45f9-aae9-a70e6354f88e) | Article about managing meeting options. |

## Events

Teams events are designed for structured communications to larger audiences, where organizers, co-organizers, and presenters have defined roles.

They support a range of experiences–from interactive sessions for up to 1,000 attendees to events [optimized for large audiences](plan-events) that provide a more controlled, broadcast-style experience for up to 100,000 attendees. Attendee capabilities vary based on event capacity, and events include features such as registration and granular control over roles and engagement.

For example, organizations can use Teams events for scenarios such as:

- Company-wide updates, including all-hands events and leadership announcements
- Training sessions and onboarding programs
- Customer-facing product launches and demos
- Marketing events and lead generation campaigns
- External communications that include registration and attendee management
- Large events that require controlled delivery and moderated Q&A with limited attendee interaction

The Events app provides a central location for users to create, discover, and manage events. Organizers use a unified creation flow that enables them to choose settings, such as registration and attendee interaction, based on event capacity and scenario, rather than selecting a fixed event type. To learn more, see [Get started with the Microsoft Teams Events app](https://support.microsoft.com/teams/meetings-events/get-started-with-events-app).

Your existing Teams webinar and town hall policies continue to apply, so admins can control who can create events and which capabilities organizers can use without adopting a new policy model. Interactive events up to 1,000 attendees use webinar policy settings, while events optimized for large audiences use town hall policy settings.

For planning guidance, see [Plan for Teams events](plan-events).

For a comparison of features across events, see [Meetings and events feature comparison](meetings-events-feature-comparison).

## Best practices for large meetings and events

This section provides guidance for admins, along with tips that admins can share with their presenters and organizers.

To run a successful meeting or event, follow these practices:

- For the best experience in large meetings and events, Microsoft recommends using the latest version of the Teams desktop client or Teams mobile clients.
- Ensure that all Microsoft [network connectivity principles](/en-us/microsoft-365/enterprise/microsoft-365-network-connectivity-principles) are followed both on-premises and for remote users. The network connectivity principles apply to meetings and events.
- Use [real-time telemetry](use-real-time-telemetry-to-troubleshoot-poor-meeting-quality) to monitor the event and identify any possible issues and its source.

    - Designate meeting monitors to [analyze](use-real-time-telemetry-to-troubleshoot-poor-meeting-quality) telemetry for users facing poor experience caused by metrics exceeding thresholds.
    - Set meeting monitors as presenters to disable rogue video streams, mute accidental live mics, and remove attendees if needed.
