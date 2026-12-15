---
source: https://learn.microsoft.com/microsoftteams/devices/planning-teams-rooms-panels
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "0Osl1bKKWRxxdfELDJXVK77C7UA="
last_modified: Fri, 11 Dec 2026 11:40:38 GMT
learn_updated_at: 2026-12-11T00:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/devices/planning-teams-rooms-panels
sha256: 2e3b18ced385dfff022ab9b25885a05b4893ae92633fea8f79d77984dc453d8c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Planning for Teams Rooms and Teams panels - Microsoft Teams

Microsoft Teams Rooms and Teams panels work together to provide meeting and room scheduling experiences in shared spaces. Teams Rooms enhance hybrid meetings with audio, video, content sharing, and meeting controls. Teams panels provide room availability, meeting details, and room reservation experiences outside meeting spaces.

This article walks through the planning process for Teams Rooms and Teams panels, from defining requirements and selecting devices to deployment and ongoing operations.

[Diagram showing the Teams Rooms and Teams panels deployment lifecycle](media/planning-teams-rooms-panels/teams-rooms-console.png)

Teams panels are touchscreen devices mounted outside meeting spaces that display room availability and reservation information. Organizations often deploy Teams panels alongside Teams Rooms systems to provide a complete meeting room and room scheduling solution.

## Deployment planning lifecycle

Most organizations follow a similar process when planning and deploying Teams Rooms and Teams panels.

1. Define business goals and meeting experiences.
2. Identify project stakeholders.
3. Inventory spaces and assess readiness.
4. Select devices and peripherals.
5. Plan licensing and resource accounts.
6. Procure equipment and services.
7. Prepare rooms and infrastructure.
8. Deploy and validate devices.
9. Operate, support, and optimize the environment.

![Teams room console](media/planning-teams-rooms-panels/teams-rooms-deployment-lifecycle.png)

## Step 1 - Define business goals and meeting experiences

Before selecting devices or preparing spaces, determine what your organization wants to accomplish with Teams Rooms and Teams panels.

Consider:

- Hybrid meeting requirements
- Room scheduling requirements
- Space utilization goals
- Accessibility requirements
- Meeting equity goals
- Content sharing requirements
- User experience expectations
- Device management requirements

### Identify room types

Document the spaces that will receive Teams Rooms devices, Teams panels, or both.

Examples include:

- Huddle rooms
- Small meeting rooms
- Medium meeting rooms
- Large conference rooms
- Training rooms
- Multipurpose spaces
- Spaces that require only room scheduling functionality

For Teams Rooms, consider different t-shirt sizes as the reference to different size spaces within your organization and select meeting equipment which can be consistently used in spaces of that size.

For each room, record its current capabilities and the capabilities you want it to have in the future, such as intelligent cameras, whiteboarding, or a content camera. These requirements feed directly into device selection.

### Outcomes

- Business requirements documented
- Success criteria established
- Room scenarios identified

## Step 2 - Identify project stakeholders

Successful deployments require coordination across multiple teams.

Common stakeholders include:

- IT administrators
- Facilities teams
- AV teams
- Network teams
- Security teams
- Procurement teams
- Executive sponsors
- Help desk teams
- Adoption and training teams

### Stakeholder involvement by activity

| **Activity** | **Typical stakeholders** |
| --- | --- |
| Room inventory | Facilities, AV, and IT teams |
| Capability planning | IT project team |
| Device selection | IT and AV teams |
| Procurement | IT and AV teams |
| Site readiness | Facilities, AV, and IT teams |
| Resource accounts | IT administrators |
| Deployment | Facilities, AV, and IT teams |
| User adoption | Facilities, AV, and IT teams |
| Operations and maintenance | AV and IT teams |

### Outcomes

- Stakeholders identified
- Roles and responsibilities assigned
- Governance established

## Step 3 - Inventory spaces and assess readiness

Evaluate existing meeting spaces before selecting hardware.

Assess:

- Room sizes and capacities
- Existing displays
- Existing audio and video equipment
- Power availability
- Network connectivity
- Cabling requirements
- Furniture and room layout
- Physical mounting locations
- Accessibility requirements

### Network considerations

Check that your network meets Teams devices requirements:

- Open all required ports and destinations, not just the Teams endpoints.
- Bypass proxies and deep packet inspection. Teams devices don't support proxy authentication.
- Don't install proxy apps on the devices.

### Teams Rooms considerations

For Teams Rooms, evaluate:

- Room acoustics, including echo
- Background noise, such as air conditioning
- Camera sight lines, including furniture or chairs that might block the camera view
- Power for displays and the Teams Rooms system
- Existing audio and video equipment that can be reused or needs to be replaced

Your audio-visual team or partner can advise on these and other room factors.

### Teams panels considerations

For Teams panels, evaluate:

- Room entrances
- Hallway visibility
- Mounting surface availability
- Power availability
- Accessibility requirements

Large conference rooms with multiple entrances can use multiple Teams panels that share the same room resource account.

### Outcomes

- Room inventory completed
- Infrastructure requirements documented
- Readiness gaps identified

## Step 4 - Select devices and peripherals

Choose Teams Rooms systems and Teams panels that align with room requirements.

### Teams Rooms considerations

Evaluate:

- Teams Rooms on Windows or Android
- Cameras
- Microphones
- Speakers
- Audio systems
- Displays
- Touch consoles
- Content sharing requirements

Use Teams Rooms devices by space to find recommended systems and peripherals for each room size. Then define a standard Teams Rooms configuration for each room type that you can reuse as a template across sites.

Decide which features each room needs before you choose a license. Experiences such as Front Row, content camera, and AI-powered noise suppression require Teams Rooms Pro.

### Teams panels considerations

Evaluate:

- Display size
- Mounting options
- Visibility from hallways
- Accessibility requirements
- Number of room entrances

If a room has multiple entrances, determine whether users need a panel at each entrance.

### Review certified hardware

Teams panels and Teams Rooms hardware requirements can vary by manufacturer. Before selecting devices, review the documentation about:

- Mounting options
- Power requirements
- Network requirements
- Physical installation requirements
- Accessibility considerations

### Outcomes

- Device standards selected
- Hardware requirements documented
- Deployment model finalized

To evaluate available hardware options and deployment requirements, see [Certified Teams panels hardware](teams-panels-certified-hardware) and [Plan for Teams panels](teams-panels).

## Step 5 - Plan licensing, resource accounts, and service readiness

Determine the licenses and resource accounts required for each deployment.

### Understand shared meeting device licensing

Shared meeting devices require appropriate Teams Rooms licensing when used in shared spaces. Per-user Microsoft 365 licenses aren't intended for shared meeting devices.

Microsoft-supported interoperability experiences such as Direct Guest Join (DGJ) and Cloud Video Interoperability (CVI) can enable shared meeting devices to participate in Teams meetings under supported configurations.

Related articles:

- [Microsoft Teams Rooms licenses](../rooms/rooms-licensing)
- [Microsoft Teams Shared Space licensing](../teams-add-on-licensing/teams-shared-device-license)
- [How to create and configure resource accounts for Teams Rooms and panels](../rooms/create-resource-account)

### Select the appropriate license

| **Scenario** | **Recommended license** |
| --- | --- |
| Teams panel only | Teams Shared Space |
| Teams Rooms device | Teams Rooms Basic or Teams Rooms Pro |
| Teams Room + Teams panel | Teams Rooms Pro |

If a room only has a Teams panel, use a Teams Shared Space license for the panel resource account. If a Teams Rooms device is added later, upgrade the room to a supported Teams Rooms license.

Teams Rooms Basic is available at no charge for up to 25 rooms and supports joining meetings, sharing content, and joining Zoom and Webex meetings with Direct Guest Join.

Teams Rooms Pro is recommended for organizations with 25 or more meeting room devices, or for organizations that want the most comprehensive meeting and device management experiences.

### Verify supported environments

Teams panels are supported in the following Microsoft cloud environments:

- Worldwide
- GCC
- GCC-H

Organizations should verify environment support requirements before deployment planning begins. For more information, see: [Microsoft Teams panels](teams-panels).

### Plan resource accounts

Determine:

- Naming conventions
- Room mailbox strategy
- Scheduling settings
- License assignment
- Ownership model

Multiple Teams panels deployed at different entrances of the same room can use the same room resource account.

Plan to configure each resource account to:

- Turn off password expiration.
- Automatically accept meeting requests.
- Optionally, assign a phone number for PSTN dialing.

### Plan room metadata

As part of resource account planning, define room information that helps users identify and book spaces.

Examples include:

- Building
- Floor
- Capacity
- Accessibility information
- Room features
- Room type

Maintaining accurate room information improves room discovery experiences in Outlook, Room Finder, and Microsoft Places. For more information, see: [How to create and configure resource accounts for Teams Rooms and panels](../rooms/create-resource-account?tabs=m365-admin-center,graph-powershell-password.)

### Plan device management

Determine how devices will be:

- Configured
- Monitored
- Updated
- Supported throughout their lifecycle

Manage Teams Rooms devices in the [Teams Rooms Pro Management Portal](../rooms/rooms-pro-management), which provides monitoring, remote configuration, device analytics, and proactive management. Devices with a Teams Rooms Basic license support basic inventory and monitoring in the Pro Management Portal.

Plan Intune enrollment, compliance policies, and Conditional Access with your security team before deployment. Policies designed for user devices can block sign-in on shared devices, so plan around both the account and the device type.

### Outcomes

- Licensing strategy finalized
- Resource account plan documented
- Device management approach selected

## Step 6 - Procure equipment and services

Acquire the hardware, licenses, and services required for deployment.

Consider:

- Device availability
- Lead times
- Displays
- Cameras
- Audio peripherals
- Mounting hardware
- Installation services
- Warranty and support agreements
- Room downtime requirements

You can procure Teams Rooms systems as a bundle or an integrated solution through certified device partners. For larger rollouts, decide whether to ship devices to a central staging location for initial configuration, which works well for a staged rollout across many sites, or directly to each site. If you use a staging location, identify who manages it.

### Outcomes

- Procurement plan completed
- Equipment ordered
- Deployment schedule established

## Step 7 - Prepare rooms and infrastructure

Validate:

- Network connectivity
- Internet access
- Power availability
- Cabling
- Mounting surfaces
- Display installation requirements
- Camera placement
- Audio coverage
- Accessibility considerations
- Resource account readiness
- Panel mounting locations
- Panel power requirements (PoE+ where supported)
- Panel network connectivity

Address readiness issues before deployment whenever possible.

Review the OEM documentation for each selected device to verify installation, mounting, power, and networking requirements. For available panel devices, see [Certified Teams panels hardware](teams-panels-certified-hardware).

### Outcomes

- Physical environment prepared
- Infrastructure validated
- Deployment blockers resolved

## Step 8 - Deploy and validate devices

Install and configure Teams Rooms devices and Teams panels.

Typical tasks include:

- Hardware installation
- Peripheral installation
- Resource account assignment
- License assignment
- Device sign-in
- Policy configuration
- Scheduling configuration

Validate:

- Audio quality
- Video quality
- Content sharing
- Meeting join experiences
- Room scheduling experiences
- Teams panel functionality
- Accessibility requirements

If a room contains multiple Teams panels, verify that all panels display consistent room information and scheduling data.

To reduce on-site setup for Teams Rooms on Windows, use Windows Autopilot with autologin, or one-time passcode (OTP) and remote sign-in. With Windows Autopilot, Teams Rooms setup can take less than 15 minutes.

### Validate Teams Rooms experiences

After deployment, verify that users can:

- Join a scheduled meeting with one-touch join
- Share content wirelessly and through a wired HDMI connection
- Hear remote participants clearly and be heard by them
- See remote participants and meeting content on the front-of-room displays
- Join meetings hosted by other providers, if Direct Guest Join is enabled

Testing should include both scheduled meetings and impromptu meetings.

### Validate Teams panel experiences

After deployment, verify that users can:

- View room availability
- View meeting details
- Reserve available rooms
- See accurate room status indicators
- See updates from Teams and Outlook calendars reflected on the panel

Testing should include both scheduled meetings and ad hoc reservations, see [Microsoft Teams panels](teams-panels).

### Outcomes

- Devices deployed
- Functionality verified
- Rooms ready for production use

Related articles:

[How to use Microsoft Teams panels devices](use-teams-panels)

## Step 9 - Operate, support, and optimize

Planning continues after deployment.

### Plan ongoing operations

Operational planning should include:

- Device health monitoring
- Software and firmware updates
- Resource account management
- License reviews
- Help desk processes
- Device replacement planning
- Room inventory maintenance
- Configuration management

Use update rings in the Pro Management Portal to test updates on a small group of rooms before rolling them out to all rooms. Updates install between 1 and 5 AM local device time.

Before opening a support case, confirm the device runs the latest firmware and Teams app, check known issues, and collect device logs.

Monitor room utilization, device health, and user feedback to identify optimization opportunities.

### Drive user adoption

Help users understand how to:

- Join meetings
- Reserve rooms
- Use Teams panels
- Share content
- Access support

Adoption activities can include:

- User communications
- Quick-start guides
- Training resources
- Support documentation

For Teams Rooms, treat the rollout as a change for your users. Explain the benefits in internal communications, hold show-and-tell events at each site, place quick-start guides in each room, and find a meeting champion at each site who can help others get started.

Give your help desk the [Teams Rooms Guide](https://support.microsoft.com/teams/calls-devices/microsoft-teams-rooms-windows?ui=) which covers how to use the rooms and key troubleshooting steps. The Teams Rooms user help and known issues are a good starting point. covers how to use the rooms and key troubleshooting steps. The Teams Rooms user help and known issues are a good starting point.

### Outcomes

- Operational processes established
- User adoption improved
- Continuous improvement enabled

## Best practices

- **Manage authentication**: Review authentication best practices and establish an approach for password management and sign-in. Teams panels support signing in directly on the device, through the web, or remotely through device management tools.
- **Optimize screen time**: Configure office hours so the display powers down outside of working hours. This helps reduce power consumption and extend device lifespan.
- **Secure panels**: Configure an administrator password and apply device settings through configuration profiles to help secure access to Teams panels settings and management features.
- **Follow OEM installation guidance**: Work with facilities, networking, and audiovisual teams to plan installation. Review guidance from the device manufacturer for mounting, power requirements, wall materials, and network connectivity.
- **Use descriptive room names and resource accounts**: Create room names and resource accounts that are easy for users to recognize when scheduling meetings in Teams, Outlook, Room Finder, and Places.
- **Review device health regularly**: Use Teams device management and Teams Rooms Pro Management to monitor device health, review alerts, manage updates, and troubleshoot issues before they affect users.
- **Standardize room configurations:** Define a standard Teams Rooms configuration for each room type and size, and reuse it across sites to simplify deployment and support.
- **Keep Teams Rooms up to date:** Some deployment and sign-in features require a minimum Teams Rooms app version, so keep devices on a current supported release.
- **Plan for Copilot:** If you plan to use Copilot or intelligent recap in Teams Rooms, review the speaker recognition requirements, including local regulation compliance and how biometric data is protected.
