---
source: https://learn.microsoft.com/microsoftteams/rooms/rooms-plan
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "5bZYNjKHbk2at0CI4G+oiyQlFgQ="
last_modified: Sat, 05 Dec 2026 03:45:06 GMT
learn_updated_at: 2026-12-05T00:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/rooms/rooms-plan
sha256: 2ca8c2f5dc7056b97608b6bffde0ae8589c03abedda277f5d44c95a68fa79a2c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Plan for Microsoft Teams Rooms - Microsoft Teams

This article introduces an end-to-end approach to planning, delivering, and operating Microsoft Teams Rooms as part of your overall meeting and conference room strategy.

The planning information covers the recommended approach and key decisions that you need to make, with links to supporting technical information. We recommend that you review the Plan, Deploy, and Manage sections even if you're already fully deployed.

## Overview of Microsoft Teams Rooms

Microsoft Teams Rooms provides a complete meeting experience that brings HD video, audio, and content sharing to meetings of all sizes, from small huddle areas to large conference rooms.

![A user taps a Teams Rooms console, with a display in the background.](../media/room-systems-image1.jpg)

[Microsoft Teams Rooms help](https://support.office.com/article/Skype-Room-Systems-version-2-help-e667f40e-5aab-40c1-bd68-611fe0002ba2) is a great resource to find out more about Microsoft Teams Rooms and how it can add value as part of your deployment.

## Microsoft Teams Rooms components

Microsoft Teams Rooms includes the following key components to deliver a great user experience:

- Touchscreen console
- Compute module
- Microsoft Teams Rooms application
- Peripheral devices (camera, microphone, speaker)
- Front of room screens (maximum of two)
- HDMI input

Check out the certified Teams Rooms systems and peripherals in [Teams Rooms certified systems and peripherals](certified-hardware).

## Teams Rooms licensing

Each meeting room needs a Teams Rooms license, such as a Teams Rooms console, Surface Hub, or Teams panel. Teams provides two licenses for Teams Rooms: Microsoft Teams Rooms Pro and Microsoft Teams Rooms Basic.

Microsoft Teams Rooms Pro is great for organizations that have 25 or more meeting room devices or who want the most comprehensive meeting and device management experiences. Hybrid Teams meetings become more immersive with features like Front row, Content camera, AI-powered noise suppression, and other features available with Microsoft Teams Rooms Pro. Teams Rooms admins can centrally manage all their certified Teams Rooms devices from the Pro Management Portal.

Microsoft Teams Rooms Basic is available for organizations that only have a few meeting room devices and who only need basic meeting and management functionality. Microsoft Teams Rooms Basic lets you join meetings, share content and live video, join Zoom and Webex meetings with Direct Guest Join, and perform basic device inventory and monitoring in the Teams Admin Center.

Before you can use a meeting room device, you need to assign a license to it. For more information, see [Microsoft Teams Rooms licenses](rooms-licensing).

Tip

If your meeting room only has a Teams panel, you can use a Teams Shared Device license for the Teams panel resource account. If you add a Teams Rooms device to the space later, you can upgrade to a Teams Rooms Pro license.

Important

A shared meeting device is a device used by users in a shared location to participate in Microsoft Teams meetings. A device used as a shared meeting device requires a Teams Rooms license whether it participates by signing in to a Microsoft Teams client, by anonymous join, or by authenticating a Microsoft 365 identity (such as a resource account) through Azure Communication Services or another integration framework. Enterprise per user Microsoft 365 suite licenses aren't authorized for use on shared meeting devices in any of these configurations. Direct Guest Join (DGJ) and Cloud Video Interoperability (CVI) are designed to enable shared meeting devices to join Teams meetings without requiring a separate Teams meeting license for the joining device or endpoint when implemented through Microsoft-supported interoperability experiences and configurations.

Also, Microsoft Teams Shared Space licenses aren't supported on and won't work with Teams Rooms devices. Teams Rooms devices should only be assigned Teams Rooms Basic or Teams Rooms Pro licenses (Teams Rooms legacy licenses are also valid).

| - | - |
| --- | --- |
| ![decide deployment.](../media/audio_conferencing_image7.png)Decision points | - Are you deploying Microsoft Teams Rooms in your organization?<br>- How do you plan you procure your Microsoft Teams Rooms systems? |
| ![identify activities.](../media/audio_conferencing_image9.png)Next steps | - Identify who performs the key activities throughout your deployment.<br>- Understand where you want to deploy Microsoft Teams Rooms and the peripheral devices that would be appropriate for the room size. |
|  |  |

## Identify who performs the key activities throughout your deployment

Begin with understanding what conference rooms you have and envisioning what would work best for you in the future, then move through selecting and procuring the equipment you need, readying your sites, configuring and deploying your service, managing change and user adoption, and developing operations and maintenance procedures.

[![Begin with understanding what you have and envisioning what would work best for you, then move through selecting and procuring the equipment you need, readying your sites, configuring and deploying your service, managing change and user adoption, and developing operations and maintenance procedures.](../media/room-systems-image2.png)](../media/room-systems-image2.png#lightbox)

You might need to coordinate these activities across several teams. We provide a high-level view of the main activities that you should cover, and also suggestions for the teams who are typically involved in deploying and managing conference room systems, to help you decide who you need to work with.

| Task | Who might undertake the task | Assigned to | Links to this content |
| --- | --- | --- | --- |
| Inventory rooms | Facilities / AV team / IT Project Team |  | Room inventory and capability planning |
| Plan capabilities | IT Project Team |  | Room inventory and capability planning |
| Device selection | IT Project Team / AV Team |  | Device selection |
| Procurement | IT Project Team / AV Team |  | Procurement |
| Site readiness | Facilities / AV team / IT Project Team |  | [Site readiness](rooms-deploy#ordering-equipment-and-site-readiness-for-a-teams-rooms-deployment) |
| Network readiness | IT Project Team |  | [Network readiness](rooms-deploy#preparing-your-corporate-network-for-teams-rooms) |
| Resource accounts | IT Project Team |  | [Creating resource accounts](rooms-deploy#creating-resource-accounts-for-your-microsoft-teams-rooms) |
| Deployment | Facilities / AV team / IT Project Team |  | [Deployment checklist](console) |
| Adoption | Facilities / AV team / IT Project Team |  | Adoption |
| Maintenance and operations | AV team / IT Project Team |  | [Management overview](rooms-manage) |

## Room inventory and capability planning

The first step is to inventory your organization's existing meeting spaces and conference rooms to understand their environment, room size, layout, and purpose. You can then identify the capabilities you want each room to have such as intelligent cameras, whiteboarding, content camera, etc.

After you create an inventory of the equipment and capabilities in each existing room, your requirements for that room feed into your device selection planning to create a rich conferencing solution. The modalities (audio, video) needed for each room—in addition to room size and purpose—all play an important role in deciding which solution is most appropriate for each room.

As part of your discovery, it's key to consider room acoustics and layout. For example, check that the chairs in the room can't block the camera view. Verify that the room doesn't have excessive echo or noisy air conditioning, and that it does have sufficient power for the screens and Microsoft Teams Rooms. There are many factors to consider that your audio-visual (AV) team or partner can advise on.

| - | - |
| --- | --- |
| ![deplyment rooms.](../media/audio_conferencing_image9.png)Next steps | - Review the rooms in scope, and define Microsoft Teams Rooms configurations for them. |

*Sample meeting/conference room inventory*

| Site | Room name | Room type | Number of people | In scope? | Current room capabilities | Future room capabilities |
| --- | --- | --- | --- | --- | --- | --- |
| London HQ | Curie | Medium | 6–12 | Yes | Speakerphone | Single screen, audio, and video plus presentation |
| Sydney HQ | Hill | Large | 12–16 | Yes | Legacy AV unit, single screen, and camera | Dual screens, audio, and video plus presentation |

## Device selection

Evaluate which Microsoft Teams Rooms solution is the most suitable for each room based on the future capabilities you want for the room. Decide which AV peripheral devices are the best fit, depending on room size and layout.

#### Choose the platform and identity model

1. Classify the space as a shared meeting-room scenario and identify whether it also needs a scheduling panel.
2. Compare Teams Rooms on Windows and Teams Rooms on Android against the room’s required features, peripherals, deployment method, management model, update model, and support capability.
3. Validate current feature availability. Core meeting experiences are available on both platforms, but feature timing and peripheral support can differ.
4. Confirm that the room uses a resource account and decide whether an associated Teams panel uses that same account.
5. Record the selected platform, certified system, peripherals, identity model, deployment route, owner, quantity, and rationale for each room type.

For guidance for the type of system and peripheral devices by room type and size, see [Teams Rooms devices by space](https://www.microsoft.com/microsoft-teams/across-devices/spaces) and select your room size. For a list of certified Teams Rooms systems and peripherals, see [Teams Rooms certified systems and peripherals](certified-hardware).

Based on the vendor you prefer, use the information provided in the requirements article to define your Microsoft Teams Rooms and supported peripheral device configuration per room type, and use this as a template for your deployment.

Tip

Some room types might not be applicable for your deployment.

| - | - |
| --- | --- |
| ![rooms in scope.](../media/audio_conferencing_image7.png)Decision points | - Which types of rooms are in scope for your deployment?<br>- Which systems will you deploy for each room type? |
| ![gather material.](../media/audio_conferencing_image9.png)Next steps | - Start to gather key operational material for your chosen systems, and engage your procurement team. |

#### Verify certification and lifecycle

- Confirm that the room system and every required peripheral are currently certified for the selected Teams Rooms platform.
- For Android systems, record the certification end date and the OEM upgrade or replacement path.
- Validate room size, accessibility, regional, cloud, procurement, and support requirements before standardizing a model.
- Recheck certification immediately before purchase and before a large rollout because certification and support status can change.

*Sample Microsoft Teams Rooms deployment template for your organization*

| Room type/size | Number of people | Microsoft Teams Rooms system | Peripheral devices | Displays |
| --- | --- | --- | --- | --- |
| Focus 10' by 9' | 2–4 |  |  |  |
| Small 16' by 16' | 4–6 |  |  |  |
| Medium 18' by 20' | 6–12 |  |  |  |
| Large 15' by 32' | 12–16 |  |  |  |

Tip

Now is a great time to start gathering information about the Microsoft Teams Rooms solution you've chosen.

## Procurement

You can procure your chosen system as a bundle or an integrated solution via device partners.

You can acquire Microsoft Teams Rooms from one of the partners are listed in [Teams Rooms certified systems and peripherals](certified-hardware). Visit the partners' websites to learn more about these solutions and procurement options.

Depending on your deployment scale and approach, you might decide to have the Microsoft Teams Rooms and supported peripheral devices shipped to a central location for initial configuration and assignment. A central location might be a good approach for a staged rollout across many sites. Or, you might choose to ship the bundles directly to your sites.

| - | - |
| --- | --- |
| ![ship components.](../media/audio_conferencing_image7.png)Decision points | - Do you ship the components directly to a site or to a staging facility?<br>- Do you know who manages the staging facility (if you decide to use one)? |
| ![plan operations.](../media/audio_conferencing_image9.png)Next steps | - Plan for operations.<br>- Plan for adoption and change management. |

## Plan for operations

Your organization must execute monitoring, administration, and management tasks on an ongoing basis, and it's key to agree who will undertake these tasks early in your deployment.

Many organizations have an AV team or partner who manages their conference rooms and devices. It's important to decide who manages the Microsoft Teams Rooms devices going forward to monitor performance and deploy software updates and hotfixes.

#### Plan deployment and operations at scale

Define the authoritative management surface for each setting before the pilot. Do not assume that one portal owns every identity, mailbox, device, compliance, update, and room-health configuration.

| Management surface | Primary planning responsibility |
| --- | --- |
| Microsoft 365 admin center | Licenses, service setup, administrative roles, and tenant-level prerequisites. |
| Exchange admin center | Resource mailboxes, calendar processing, room lists, booking behavior, and related Exchange settings. |
| Microsoft Entra admin center | Resource identities, groups, device objects, join state, authentication, and Conditional Access. |
| Microsoft Intune admin center | Supported enrollment, configuration, compliance, certificates, applications, and device actions. |
| Teams Rooms Pro Management Portal | Room inventory, health, incidents, updates, reports, roles, and supported remote-management functions. |
| OEM tools | Manufacturer-specific firmware, peripherals, lifecycle, diagnostics, and settings where current OEM guidance supports them. |

- Choose a representative pilot and define production success, pause, rollback, and escalation criteria.
- Plan administrative scopes, room groups, sites, update rings, alert routing, and helpdesk ownership before production deployment.
- Include room-quality reporting, such as the Quality of Experience Report Power BI template, when licensing and permissions are available.

Consider which helpdesk queue you route Microsoft Teams Rooms-related calls to, and provide an FAQ to the helpdesk team so they can better understand how to use Microsoft Teams Rooms and the key troubleshooting steps they can take. A good starting point for this FAQ is the [user help](https://support.microsoft.com/office/microsoft-teams-rooms-help-e667f40e-5aab-40c1-bd68-611fe0002ba2) and [Known issues](known-issues).

Note

Microsoft Teams Rooms sign in to Microsoft Teams and allows joining meetings hosted by Microsoft Teams services. Microsoft Teams rooms may also connect to third party meeting services anonymously as guest, depending on your configuration of the device.

Skype for Business Server 2019, Skype for Business Server 2015 or earlier platforms like Lync Server 2013 aren't supported by Microsoft Teams Rooms. Microsoft Teams Rooms is not supported in Microsoft 365 operated by 21Vianet.

If you have an on-prem Exchange server, Microsoft Teams Rooms requirements for connecting to Exchange can be found here: [https://learn.microsoft.com/en-us/microsoftteams/exchange-teams-interact](/en-us/microsoftteams/exchange-teams-interact)

| - | - |
| --- | --- |
| ![choose manager.](../media/audio_conferencing_image7.png)Decision points | - Decide who will manage Microsoft Teams Rooms.<br>- Decide which helpdesk queue to route Microsoft Teams Rooms-related calls to. |
| ![prepare host accounts.](../media/audio_conferencing_image9.png)Next steps | - Prepare to host accounts. |

## Plan for adoption and change management

Microsoft Teams Rooms systems introduce new capabilities to your users. It's important that you recognize that Teams Rooms will be a change for your users, and you should ensure your internal marketing campaign identifies the benefits the new system will have for your users and the key talking points leads can use to discuss with their teams.

To inform your users of the new capabilities, consider scheduling show-and-tell events and poster drops at each site. You might also create in-room "quick start guides." Consider finding a meeting champion at each site who can help others get up to speed and start using the devices.
