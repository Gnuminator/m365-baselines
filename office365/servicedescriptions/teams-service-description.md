---
source: https://learn.microsoft.com/office365/servicedescriptions/teams-service-description
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "U7eJzQOmBsU9YDEFtOtgJAr/gH0="
last_modified: Fri, 04 Dec 2026 03:00:43 GMT
learn_updated_at: 2026-10-12T14:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/office365/servicedescriptions/teams-service-description
sha256: c5a67412e9d274ec38fc368ded5f65beb65e105dcef5d23ce9362acec8bf7d6b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Teams service description - Service Descriptions

Microsoft Teams is the AI-powered platform for work. Teams brings together chat, audio and video calling, online meetings, and web conferencing with file sharing, collaboration, and extensibility — with the ability to integrate closely with Microsoft 365 and a broad ecosystem of Microsoft and partner apps across desktop, web, and mobile.

## Available plans

Microsoft Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU. For detailed plan information on subscriptions that enable users for Teams, see the [Microsoft 365 Business plan comparison](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/education/Modern-Work-Plan-Comparison-SMB.pdf) and [Microsoft 365 Enterprise plan comparison](https://aka.ms/M365EnterprisePlans).

## Feature availability

The following table lists the major Teams features available across plans. Certain caveats apply. See the footnotes for further information. This table may change without notice. Refer to Microsoft 365 Message Center notifications for core service change messaging and to the [Microsoft licensing terms reference documentation](https://www.microsoft.com/licensing/product-licensing/products).

| Feature | Teams Business plans | Teams Enterprise plans | GCC | GCC - High | DOD | Education |
| --- | --- | --- | --- | --- | --- | --- |
| Teams Apps | Yes | Yes | Yes | Yes^1^ | Yes^1^ | Yes |
| Audio conferencing | Yes | Yes | Yes | Yes^2^ | Yes^2^ | Yes |
| Channels - Standard | Yes | Yes | Yes | Yes | Yes | Yes |
| Channels - Private | Yes | Yes^3^ | Yes | Yes | Yes | Yes |
| Channels - Shared | Yes | Yes | Yes | No | No | Yes^4^ |
| Chat | Yes | Yes | Yes | Yes | Yes | Yes |
| Meetings | Yes | Yes | Yes | Yes | Yes | Yes |
| Screen sharing PowerPoint Audio/Video Desktop | Yes | Yes | Yes | Yes | Yes | Yes |
| Teams | Yes | Yes | Yes | Yes | Yes | Yes |
| PTSN calling enablement (via Teams Phone)^6^ | Yes | Yes | Yes | Yes^2^ | Yes^2^ | Yes |
| Teams events^7,8^ | Yes | Yes | Yes | Yes | Yes | Yes |
| Town halls (Teams events) | Yes | Yes | Yes | Yes | Yes | Yes |
| Webinars (Teams events) | Yes | Yes | Yes | Yes | No | Yes^5^ |
| VoIP calling | Yes | Yes | Yes | Yes^2^ | Yes^2^ | Yes |
| Loop Integrations | Yes | Yes | Yes | Yes | Yes | Yes |

^1^ Third-party applications and application publishing aren't available in these clouds at this time. ^2^ Direct routing must be configured for Teams voice and audio conferencing to work in GCCH and DoD. ^3^ Microsoft Planner isn't currently available to access in private channels. ^4^ Shared channels aren't supported with Class teams. ^5^ For Education A1, plans only support up to 300 person limit for webinars. ^6^ Requires Teams Phone license and a PSTN connection via Microsoft Calling Plans, Operator Connect, or Direct Routing. An appropriate “Teams Phone Resource Account license” is required to be assigned to all Teams Phone Resource Accounts. ^7^ Teams events has replaced Teams live events. Existing Teams live events that are already scheduled will continue to run through February 28, 2027. ^8^ Available in Business Standard and Business Premium.

## Additional Services

### Microsoft Teams Rooms

Teams Rooms turns any meeting space into an easy-to-use and inclusive collaboration space where everyone has a place at the table, regardless of where they sit. Teams Rooms enable a diverse set of experiences for in-person and remote meeting attendees, from more engaging meetings using intelligent audio and video experiences to powerful analytics for how meeting spaces are used and deployed by IT admins, and everything in-between. For more information, please visit [Teams Rooms licenses - Microsoft Teams | Microsoft Learn](/en-us/microsoftteams/rooms/rooms-licensing).

### Queues app

Queues app is a Teams-native solution designed to empower organizations to manage customer engagements efficiently, unlocking a set of advanced call functionalities for Teams Phone call queues and auto attendants. For more information, see [Use Queues app for Microsoft Teams](https://support.microsoft.com/office/use-the-queues-app-for-microsoft-teams-370ad83e-c2c1-4a9f-8a59-16c98be102e9).

Queues app requires Teams, Teams Phone, and Teams Premium licenses, and is independent of Teams Phone call queue and auto attendant functionality.

### Microsoft eCDN

[Microsoft eCDN](/en-us/ecdn/how-to/enable-microsoft-ecdn-for-your-tenant) (enterprise Content Delivery Network) is a webRTC-based solution that reduces bandwidth usage and the load on the corporate network for delivering seamless live video streaming in Teams events. Its mesh networks are self-balancing and automatically scale as the number of viewers increases. The technology doesn't require additional installation on user endpoints or changes to the physical network infrastructure.

Microsoft eCDN is available as part of the Microsoft Enterprise license.

For more information, go to [Microsoft eCDN](/en-us/ecdn/how-to/enable-microsoft-ecdn-for-your-tenant) or [Introducing Microsoft eCDN for a New Era of Communications - Microsoft Tech Community](https://techcommunity.microsoft.com/t5/microsoft-teams-blog/introducing-microsoft-ecdn-for-a-new-era-of-communications/ba-p/3615306).

## Learn more

**Teams Rooms:** Learn more about plans, pricing, capabilities, and certified devices at [Teams Rooms | Calling & Meeting Room Solutions](https://www.microsoft.com/en-us/microsoft-teams/microsoft-teams-rooms) with additional information on service capabilities on [Microsoft Learn](/en-us/microsoftteams/rooms/).

**Microsoft Teams Essentials:** Teams Essentials is a standalone Teams subscription that provides an all-in-one solution with meetings, chat, and collaboration for small businesses. Learn more about Teams Essentials and how to get started [here](/en-us/microsoftteams/teams-overview).

**Microsoft Teams subscriptions:** All supported subscription plans are eligible for access to the Teams web client, desktop clients, and mobile apps. Teams is available as part of qualifying Microsoft 365 offerings and as a standalone SKU.

- **Live Events:** Teams Live Events remain available until retirement on June 30, 2026. Events scheduled before that date will continue to be supported through February 28, 2027. We recommend transitioning to Teams events for large-scale digital and hybrid events. For more information, see [Overview of meetings, webinars, and town halls](/en-us/microsoftteams/overview-meetings-webinars-town-halls).
- **Cloud voice features:** For audio conferencing, your organization must buy and assign an audio-conferencing license to each user who will be setting up dial-in meetings. For Teams features that require calling plans, each user needs a phone system and a domestic or domestic and international calling plan. To learn more, see [Microsoft Teams add-on licenses](/en-us/microsoftteams/teams-add-on-licensing/microsoft-teams-add-on-licensing).
- For detailed product feature implementation guidance, see the [Teams admin documentation](/en-us/MicrosoftTeams). This service description details the key differences between services provided across the various cloud installations.
- Teams feature availability and compliance capabilities vary by subscription and license. To learn more, see [Security and compliance in Teams](/en-us/microsoftteams/security-compliance-overview) and the [Microsoft 365 and Office 365 platform service description](office-365-platform-service-description/office-365-platform-service-description).

**Microsoft Teams technical information:** For technical information about Teams, refer the following resources:

- Teams is built on Microsoft 365 groups, Microsoft Graph, and with the same enterprise-level security, compliance, and manageability as the rest of Office 365. Teams leverages identities stored in Microsoft Entra ID. These services are delivered from Microsoft datacenters and are accessible to users on a wide range of devices from inside a corporate network or over the Internet. For more information, see the [Teams IT architecture and telephony solutions posters](/en-us/microsoftteams/teams-architecture-solutions-posters).
- Begin planning your Teams deployment by visiting the [Teams technical documentation](https://aka.ms/SuccessWithTeams).
- To understand more about Teams features by operating system platform, review the [Teams features by platform support article](https://aka.ms/teamsfeaturesbyplatform).
- Stay up to date on Teams features and capabilities by [joining our community and visiting our Microsoft Teams blog](https://aka.ms/TeamsBlog).
- For more information about Teams limits, see [Limits and specifications for Teams](/en-us/microsoftteams/limits-specifications-teams).

## Accessibility

Microsoft remains committed to the security of your data and the [accessibility](https://www.microsoft.com/trust-center/compliance/accessibility) of our services. For more information, see the [Microsoft Trust Center](https://www.microsoft.com/trust-center) and the [Office Accessibility Center](https://support.office.com/article/ecab0fcf-d143-4fe8-a2ff-6cd596bddc6d).

## Licensing terms

For licensing terms and conditions for products and services purchased through Microsoft Commercial Volume Licensing Programs, see the [Product Terms site](https://www.microsoft.com/licensing/terms/).

## Messaging

To keep track of upcoming changes, including new and changed features, planned maintenance, or other important announcements, visit the Message Center. For more information, see [Message center](/en-us/microsoft-365/admin/manage/message-center).

Note

On July 1, 2025, the Microsoft 365 Live Event Assistance Program (LEAP) will transition from a complimentary preview offer to a paid service provided by Microsoft Unified that will be known as Teams Events Hosting Assistance.

We're also expanding our services to include Microsoft Teams Events Advanced Production Services, which will provide production and broadcasting services for town halls, webinars, and events.

For more information, see [Microsoft 365 Live Event Assistance Program – Microsoft Adoption](https://adoption.microsoft.com/en-us/virtual-event-guidance/assistance/).
