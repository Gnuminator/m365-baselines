---
source: https://learn.microsoft.com/microsoftteams/rooms/rooms-deploy
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "oLpDI864J3ysfd+EdcA5PAzokkU="
last_modified: Sat, 05 Dec 2026 03:33:58 GMT
learn_updated_at: 2026-12-05T00:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/rooms/rooms-deploy
sha256: 7b9bd79705db3dc76e88bdaed9118654f0d419b83b12551389a7738aa3e31256
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Teams Rooms Deployment Overview - Microsoft Teams

After completing planning for Teams Rooms (see [Planning for Teams Rooms](rooms-plan)), the next phase is deployment. Deploying Teams Rooms is broken down into a few phases:

1. Ordering equipment and confirming that your deployment locations (spaces) meet the deployment dependencies
2. Preparing your network environment and configuration steps to ensure your devices work on your corporate network
3. Creating resource accounts for your Microsoft Teams devices (see [Create and configure resource accounts for Teams devices](rooms-configure-accounts))
4. Enabling the Teams Rooms Pro Management Portal and assigning administrative roles (see [Accessing the Pro Management Portal](enrolling-mtrp-managed-service))
5. Configuring Intune for your Teams Rooms
6. Physically deploying your Teams Rooms devices and completing the initial setup steps

### Use deployment gates for each rollout wave

Treat each deployment wave as a controlled release. Before devices move to production, define the owner, pilot population, success criteria, rollback plan, escalation route, and evidence required to complete the wave.

- Standardize supported room patterns, naming, resource accounts, groups, network profiles, and security baselines.
- Assign owners across Teams, Microsoft 365, Exchange, Microsoft Entra, Intune, network, security, facilities, AV, and support.
- Reserve site access, staging, shipping, mounting, cabling, configuration, and acceptance-testing resources before the installation date.
- Record every space, device, peripheral, resource account, owner, support contact, deployment state, and lifecycle date in a shared inventory.

Tip

As a companion to this article, we recommend using the [Microsoft Teams Rooms automated setup guide](https://go.microsoft.com/fwlink/?linkid=2224463) when signed in to the Microsoft 365 admin center. This guide will customize your experience based on your environment. To review best practices without signing in and activating automated setup features, go to the [Microsoft 365 setup portal](https://go.microsoft.com/fwlink/?linkid=2222974).

## Ordering equipment and site readiness for a Teams Rooms deployment

Before ordering Teams Rooms equipment, review your physical meeting room spaces to determine the style of meetings that occur in the space and the equipment that fits the need. For more information, see [meeting room guidance](room-planning-guidance). Then, order your desired equipment from the [Teams devices store](/en-us/microsoftteams/devices/device-store) or from your reseller partner.

Work with your network, facilities, and audio-video (AV) teams to make sure that deployment dependencies are met. Ensure each site and space is ready in terms of power, networking, and furniture. In addition, make sure the physical installation requirements are met. For physical installation considerations, consult with your vendor and use the experience of your AV team when installing and mounting screens and running cabling.

| - | - |
| --- | --- |
| ![confirm sites.](../media/audio_conferencing_image7.png)Decision points | - Select and order your Microsoft Teams Rooms equipment.<br>- Confirm that your sites meet the physical installation requirements for Microsoft Teams Rooms. |
| ![plan device deployment.](../media/audio_conferencing_image9.png)Next steps | - Prepare your network for Teams Rooms. |

## Preparing your corporate network for Teams Rooms

Teams Rooms devices have specific network requirements which may require adjustments to your corporate network from bandwidth, firewall & proxy, or installing certificates. All of these requirements are things you want to consider as you deploy Teams Rooms. For more information on the networking requirements, see these links:

- [Prepare your network](rooms-prep)
- [Enable Teams Rooms QoS](/en-us/microsoftteams/devices/qos-on-teams-devices)
- [Review Teams Rooms IPs and URLs](security?tabs=Windows#network-security)
- [Enable 802.1x for Teams Rooms](security?tabs=Windows#network-security)

## Creating resource accounts for your Microsoft Teams Rooms

Teams Rooms devices need resource accounts to be able to successfully sign into Teams and allow end users to book and ensure join buttons appear on the rooms calendar. Each physical meeting room needs its own Teams Rooms resource account. Teams devices dedicated for that space can share the same resource account, meaning a Teams Room with two Teams panels at different doors can all share the same Teams Rooms resource account. This sharing ensures they're all in sync from a calendar perspective and automatic check-in/booking for meetings works correctly.

For each resource account, there are features an IT admin can enable for different business needs. You want to consider the features outlined here as you create your Teams Rooms resource accounts following this guide: [How to create and configure resource accounts for Teams devices](create-resource-account).

| Scenario | Description | Microsoft Teams Rooms service account feature |
| --- | --- | --- |
| Bookable for meetings | Using voice, video, and screen sharing; making the Microsoft Teams Rooms a bookable resource | Enabled for Microsoft Teams; enabled for Exchange calendaring |
| Meet Now | Allowing a "Meet Now" from the Teams Rooms device | Configure a Teams Meeting policy allowing Meet Now |
| Outbound/inbound Calling | Enable the Microsoft Teams Rooms console to make and receive Public Switched Telephone Network (PSTN) calls | Enabled for Phone System |

| - | - |
| --- | --- |
| ![scenario support.](../media/audio_conferencing_image7.png)Decision points | - Decide which Teams Rooms scenarios you support.<br>- Identify licensing requirements for your Microsoft Teams Rooms resource accounts. |
| ![prepare host machine.](../media/audio_conferencing_image9.png)Next steps | - Prepare the Pro Management Portal. |

## Enabling the Pro Management Portal

Teams Rooms devices are best managed in the Teams Rooms Pro Management Portal. Once you have a Teams Rooms Pro license available in your Microsoft 365 tenant, you can enable the Teams Rooms Pro Management Portal following the guidance here: [Accessing the Pro Management Portal](enrolling-mtrp-managed-service).

While in the Pro Management Portal it's important to define various administrative roles for your meeting room admins. The Pro Management Portal supports granular role-based access control (RBAC), you can follow the steps here for how to configure RBAC: [Role-based access control in the Microsoft Teams Rooms Pro Management Portal](rooms-pro-rbac).

| - | - |
| --- | --- |
| ![scenario support.](../media/audio_conferencing_image7.png)Decision points | - Activate the Pro Management Portal.<br>- Define RBAC inside of the Pro Management Portal |
| ![prepare host machine.](../media/audio_conferencing_image9.png)Next steps | - Configuring Intune for your Teams Devices. |

## Configuring Intune for your Teams Devices

Teams Rooms on Windows devices can be managed in Intune to expand device management capabilities and for Intune compliance checks to ensure Teams Rooms on Windows devices are compliant with organizational requirements. Teams Rooms on Android and Teams panels devices automatically enroll into Intune when they're logged in for the first time providing more controls and Intune compliance checks as well.

For Teams Rooms on Windows devices, Intune enrollment can be completed using [AutoPilot + AutoLogin](autopilot-autologin) or in one of several other manually [enrollment methods offered by Intune](/en-us/mem/intune/fundamentals/deployment-guide-enrollment-windows).

Teams Rooms on Android and Teams panels use Android Open Source Project (AOSP) Device Management when Intune enrollment applies. Create the Teams AOSP enrollment profile and any supported compliance policy before device sign-in. Teams Rooms Basic doesn’t include Intune licensing; Intune licensing is not present, the device will not enroll in Intune, in that case, do not require the device to be marked compliant in conditional access.

| - | - |
| --- | --- |
| ![scenario support.](../media/audio_conferencing_image7.png)Decision points | - Enabling Teams Rooms on Windows devices to enroll in Intune<br>- Enabling Teams Rooms on Android and Teams panels to enroll in Intune |
| ![prepare host machine.](../media/audio_conferencing_image9.png)Next steps | - Physically deploying your Teams Rooms devices and completing the initial setup |

### Plan Conditional Access and compliance

Design access around both the resource account and the device platform. Use only controls that the target Teams Rooms platform can satisfy, and keep Windows and Android policy designs separate.

- Inventory existing Conditional Access policies that can affect room resource accounts.
- Use dedicated resource-account groups and tested device groups or filters when room-specific targeting is required.
- Do not require user-interactive multifactor authentication or registration prompts that an unattended room cannot complete.
- If compliance is required, confirm that licensing, enrollment, and the assigned platform-specific compliance policy can produce a compliant device.
- Start in report-only mode, validate with pilot rooms, use the What If tool and sign-in logs, and document rollback before broad enforcement.

## Physically deploying and configuring your Teams Rooms devices

### Choose the setup path

Choose a platform-specific setup path before equipment arrives. Use the maintained Windows or Android procedure for click-by-click setup; the checkpoints below connect those procedures to the deployment plan.

- For Teams Rooms on Windows, choose Windows Autopilot and Autologin where it fits your supported provisioning model or manual first-time setup path.
- For Teams Rooms on Android, use the OEM first-time setup experience, prepare AOSP enrollment and compliance when they apply, and choose local or supported remote sign-in.
- Do not use one platform’s enrollment, compliance, configuration, or update assumptions for the other platform.

### Device deployment

After creating your resource accounts and enabling the management portal, it's time to ship devices. Create your plan to ship the devices and their assigned peripherals to your rooms, and then proceed to installation and configuration.

| - | - |
| --- | --- |
| ![manage site-by-site deployment.](../media/audio_conferencing_image7.png)Decision points | - Decide who manages the site-by-site deployment.<br>- Identify the resources to install Microsoft Teams Rooms on site and undertake the configuration and testing. |
| ![start device testing.](../media/audio_conferencing_image9.png)Next steps | - Start device testing. |

*Sample deployment table*

| Site | Room name | Room type | Microsoft Teams Rooms system | Peripheral devices | Microsoft Teams Rooms computer name | Microsoft Teams Rooms resource account |
| --- | --- | --- | --- | --- | --- | --- |
| London HQ | Curie | Medium |  |  |  |  |
| Sydney HQ | Hill | Large |  |  |  |  |

### Microsoft Teams Rooms application and peripheral device configuration

At initial power on of your Teams Rooms device, you need to configure the Microsoft Teams Rooms application to use the matching Microsoft Teams Rooms resource account and password to sign in to Microsoft Teams.

Once signed in, you can configure settings each Microsoft Teams Rooms system. For a Teams Rooms on Windows device, you can use a centrally stored, XML configuration file to manage the application settings. For more information about how to use the XML configuration file, see [Manage a Microsoft Teams Rooms console settings remotely with an XML configuration file](xml-config-file).

| - | - |
| --- | --- |
| ![decision point configure.](../media/audio_conferencing_image7.png)Decision points | - Decide whether to manually configure each Microsoft Teams Rooms system or use a central XML file. |
| ![next steps remote approach.](../media/audio_conferencing_image9.png)Next steps | - Test your new Teams Rooms devices. |

#### Teams Rooms on Windows setup checkpoints

- Confirm the resource account, license, password, network, certificates, proxy, peripherals, and room inventory record are ready.
- Register hardware and assign the intended Autopilot, device, enrollment, configuration, compliance, and Conditional Access profiles when those services are part of the design.
- Complete the selected first-time setup path, sign in with the room resource account, and verify Microsoft Entra join and Intune enrollment states where used.
- Confirm the room appears in Teams administration and the Pro Management Portal, receives the intended configuration and updates, and can restart without user intervention.

#### Teams Rooms on Android setup checkpoints

- Confirm the certified room system, OEM-supported firmware, peripherals, resource account, license, and network dependencies.
- Create the Teams AOSP enrollment profile and supported compliance policy before sign-in when Intune enrollment applies.
- Complete OEM setup and resource-account sign-in, then verify the device appears in Teams administration, Intune when used, and the Pro Management Portal.
- Apply supported OEM and Teams configuration, update to the approved software and firmware baseline, and validate restart and sign-in behavior.

#### Optional voice, face, and people recognition

If the selected room supports recognition experiences, validate certified hardware, licensing, privacy requirements, administrator configuration, and the end-user enrollment experience before enabling them broadly.

- Document whether recognition is enabled, who can use it, how users enroll or remove profiles, and how support teams validate or disable the experience.

### Testing

After Teams Rooms is deployed, you should test it. Check that the capabilities listed in [Microsoft Teams Rooms help](https://support.microsoft.com/office/microsoft-teams-rooms-help-e667f40e-5aab-40c1-bd68-611fe0002ba2?ui=en-us&amp;rs=en-us&amp;ad=us) are working on the deployed device. We recommend that the deployment team check that Microsoft Teams Rooms is appearing in Teams Admin Center and in Teams Rooms Pro Management Portal. It's also important that you make several test calls and meetings to check quality.

#### Acceptance test

Before handoff, test the complete unattended lifecycle rather than only a single meeting.

- Confirm calendar synchronization, booking behavior, time zone, one-touch join, audio, video, content sharing, calling, and every required peripheral.
- Confirm the room appears in the approved inventory, Teams administration surfaces, Intune when used, and the Pro Management Portal.
- Restart the device and verify that sign-in, compliance, calendar, management, and meeting functions recover without user intervention.
- Confirm the device receives the intended configuration and update ring, and record the tested software, firmware, network, and policy state.
- Have operations accept the room with a named owner, alert route, support path, and rollback or recovery procedure.

### Asset management

As part of the deployment, you may want to update your asset register with the room name, Microsoft Teams Rooms name, Microsoft Teams Rooms resource account, and assigned peripheral devices.

*Sample asset table*

| Site | Room name | Room type | Microsoft Teams Rooms serial no. | Peripheral devices/ Serial nos./ Ports | Microsoft Teams Rooms computer name | Microsoft Teams Rooms service account | Date deployed |
| --- | --- | --- | --- | --- | --- | --- | --- |
| London HQ | Curie | Medium |  |  |  |  |  |
| Sydney HQ | Hill | Large |  |  |  |  |  |
