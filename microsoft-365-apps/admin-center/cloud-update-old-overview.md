---
source: https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-old-overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "5mBkj/ijYD2G2+GLy4Ey218mcJU="
last_modified: Fri, 04 Dec 2026 04:11:53 GMT
learn_updated_at: 2026-06-15T07:15:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/admin-center/cloud-update-old-overview
sha256: 37201096ee45e5855261da00c494299ca66cc8aa64e6e930f5aa4092be10074b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Archived overview of cloud update in the Microsoft 365 Apps admin center - Microsoft 365 Apps

Important

This documentation is being archived and will not be updated with the latest [changes coming to cloud update](/en-us/microsoft-365-apps/admin-center/cloud-update-enhancements). For the latest guidance, see the [updated documentation for cloud update](/en-us/microsoft-365-apps/admin-center/cloud-update). This article will remain available for reference during the transition period.

Cloud update provides a modern update management solution for Microsoft 365 Apps. Use cloud update to address common servicing needs with features such as custom rollout waves, exclusion windows, pause, and rollback. It works for organizations of any size, handling compatibility concerns for larger environments while offering simpler controls for smaller businesses. In addition, cloud update makes [Copilot readiness](../updates/change-channel-for-copilot) easier by maintaining monthly updates with minimal administrative effort.

## Getting started with cloud update

Cloud update is the recommended tool for servicing Microsoft 365 Apps. Use the following resources to prepare, enable, configure, and monitor cloud update for your organization.

1. Review the requirements for using cloud update to ensure your environment is ready.
2. Review how cloud update works with other management tools and verify that you don't have any conflicts.
3. Review how cloud update uses channel to profile mapping for identifying eligible devices and onboarding them for update management.
4. Learn more about the controls and settings available with cloud update.
5. Follow the guide to [enable and configure cloud update](../best-practices/adopting-cloud-update).
6. Refer to the troubleshooting section for more advanced topics.

## Requirements

### Supported built-in admin roles

You can use the following built-in Microsoft Entra roles for accessing and managing the feature:

Important

Microsoft recommends that you use roles with the fewest permissions. This helps improve security for your organization. Global Administrator is a highly privileged role that should be limited to emergency scenarios when you can't use an existing role.

| Role | Description |
| --- | --- |
| Office Apps Administrator (**Recommended**) | This role can manage Office apps cloud services, including policy and settings management, and manage the ability to select, unselect, and publish 'what's new' feature content to end-user's devices. |
| Security Administrator | This role can read security information and reports and manage configuration in Microsoft Entra ID and Office 365. |
| Global Administrator | This role can manage all aspects of Microsoft Entra ID and Microsoft services that use Microsoft Entra identities. |

Note

Global Reader is another built-in role supported by the Microsoft 365 Apps admin center, but it does not support some features like cloud update or the Modern App Settings page.

### Licensing requirements

Your user must be assigned to one of the following subscription plans:

| Type | Subscription Plan |
| --- | --- |
| Education | - Microsoft 365 A3<br>- Microsoft 365 A5 |
| Business | - Microsoft 365 Business Standard<br>- Microsoft 365 Business Premium |
| Enterprise | - Office 365 E3<br>- Office 365 E5<br>- Microsoft 365 E3<br>- Microsoft 365 E5 |

Important

The following plans are not supported:

- Microsoft 365 operated by 21Vianet
- Microsoft 365 GCC
- Microsoft 365 GCC High and DoD

### Product version requirements

You can manage Microsoft 365 Apps on Windows with the following version requirements:

- [Supported version of Microsoft 365 Apps](/en-us/officeupdates/update-history-microsoft365-apps-by-date)
- [Supported version of Microsoft Windows 10/11](/en-us/windows/release-health/supported-versions-windows-client)
- [Supported version of Windows Server that supports Microsoft 365 Apps](../end-of-support/windows-server-support)

### Network requirements

Devices running Microsoft 365 Apps require access to the following endpoints:

| Environment | Microsoft service | URLs required on allowlist |
| --- | --- | --- |
| Commercial and GCC | Microsoft 365 Apps admin center | - login.live.com<br>- `*.office.com`<br>- `*.office.net`<br>- `*.config.office.com`<br>- `*.config.office.net` |
| GCC High | Microsoft 365 Apps admin center | - `*.office365.us` |
| DoD | Microsoft 365 Apps admin center | - `*.apps.mil`<br>- `*.office365.us` |

Source: [Microsoft 365 URLs and IP address ranges](/en-us/microsoft-365/enterprise/urls-and-ip-address-ranges)

### Microsoft Entra groups requirements

Cloud update has multiple features that support the use of [Microsoft Entra groups](/en-us/entra/fundamentals/concept-learn-about-groups). For example, groups can be used to configure custom rollout waves, setup device exclusions or exclude a certain group of devices from updates for a specific time frame.

Using [Microsoft Entra groups](/en-us/entra/fundamentals/concept-learn-about-groups) is supported under the following conditions:

- Both **device objects** and **user objects** can be used and also added to the same group.
- **Device objects** must be Microsoft Entra joined or hybrid joined.
- **User objects** must be present in Microsoft Entra ID and have a supported license assigned.
- Multiple groups can be used, but a single group should contain no more than 20,000 objects.
- Nested groups support up to three levels deep.

## Touring cloud update

### Overview dashboard

The [Updates Overview](https://config.office.com/officeSettings/MPOverview) page for cloud update provides an at-a-glance view of your update progress, health, and management status for all of your channel profiles.

- **Update progress** shows the current update progress for all update channels, filterable by channel profile. Use this view to see how your rollout is progressing for the latest build. Drill down deeper to see all managed or unmanaged devices.
- **Channel overview** shows the active channel profiles for your tenant, including their status, current release, and release date.
- **Update failures** shows all reported failures and issues that might require attention. Drill down deeper to see the individual devices and determine if any other action is required to ensure these devices are active and checking in.
- **Tenant Settings** is a separate tab on the overview page for configuring tenant-level settings, such as exclusion windows and exclude groups.

### Monthly Enterprise profile

[Monthly Enterprise Channel](../updates/overview-update-channels#monthly-enterprise-channel-overview) delivers updates once a month on a predictable schedule (patch Tuesday). With this cadence, the Monthly Enterprise profile is able to support more controls, such as rollout waves.

The [Monthly Enterprise profile](https://config.office.com/officeSettings/MPmecChannel) page for cloud update provides an at-a-glance view of your update progress, management status, and health for devices on Monthly Enterprise Channel.

- **Rollout information** provides you with insights about the active state of the profile and current release details.
- **Update progress** shows the current update progress for devices managed by the Monthly Enterprise profile. Use this view to see how your rollout is progressing for the latest build. Drill down deeper to see all devices managed by this profile.
- **Update failures** shows all reported failures and issues for the Monthly Enterprise profile that might require attention. Drill down deeper to see the individual devices and determine if any other action is required to ensure these devices are active and checking in.
- **Profile settings** is a separate tab on this page for configuring profile-specific settings, such as rollout waves and the update deadline.

### Current profile

[Current Channel](../updates/overview-update-channels#current-channel-overview) delivers updates multiple times a month, on an unset schedule as soon as they're ready for customers. Due to this cadence, the Current profile has a reduced set of features that fit the channel dynamic.

The [Current profile](https://config.office.com/officeSettings/MPCurrentChannel) page for cloud update provides an at-a-glance view of your update progress, management status, and health for devices on Current Channel.

- **Rollout information** provides you with insights about the active state of the profile and current release details.
- **Update progress** shows the current update progress for devices managed by the Current profile. Use this view to see how your rollout is progressing for the latest build. Drill down deeper to see all devices managed by this profile.
- **Potential update issues** shows potential issues that might require more attention to ensure devices are reporting in and receiving their updates. Failure details aren't available for this profile due to the fast-paced nature of Current Channel.
- **Profile settings** is a separate tab on this page for configuring profile-specific settings, such as the update deadline.

Note

Cloud update profile isn't available for Semi-Annual Enterprise Channel.

## Profile controls

Profile controls are management actions available for each individual profile, unless otherwise specified.

### Pause

Note

Pause is only available for devices managed by the Monthly Enterprise profile.

Pause is a feature allowing you to stop all update actions. For example, if the latest update for Microsoft 365 Apps isn't compatible with another app in your environment, you can pause the profile until the issue is resolved. Keep these points in mind when using pause:

- When you pause a cloud update profile, all remaining update deployments are halted. They remain halted until an admin resumes the profile. Resume the profile as soon as possible to prevent blocking your devices from receiving updates.
- When devices are already in the "in progress" state, the update installation continues. Consider issuing a rollback on these devices if necessary.
- When a profile is paused, the rollback feature is still acknowledged.

To pause and resume a profile, follow these steps:

1. Sign in to the [Microsoft 365 Apps admin center](https://config.office.com) with a privileged account.
2. Expand **Cloud Update** from the left navigation and select **Monthly Enterprise Channel**.
3. On the **Overview** tab of the **Monthly Enterprise Channel** profile, select **Pause channel**. After a moment, the button changes to **Resume channel**.
4. Confirm the channel is paused by selecting the **Overview** page from the left navigation and reviewing the **Channel overview** card.
5. Resume the profile by returning to the **Monthly Enterprise Channel** profile page and selecting **Resume channel**.

Note

For rollout waves, the scheduled rollout does not continue when a profile is paused and does restart when the profile is resumed.

### Rollback

Important

Beginning November 2025, rollback now supports by device, by Microsoft Entra ID group, and by all devices for the latest Monthly Enterprise Channel release.

Note

Rollback is available only for devices managed by the Monthly Enterprise profile.

Rollback enables you to roll back a device to a previous version. For example, if a user experiences an issue with their add-in on the latest update, you can roll them back to the previous version. Keep these points in mind when using rollback:

- Devices that are rolled back will stay on the previous version until the next version is released. When a new version is released, devices in a rolled-back state will revert to their regular update schedule. They skip the previous version and update to the latest release.
- If the underlying issue was resolved, you can cancel a rollback action before the next version is released.
- A rollback can still be initiated when a profile is paused.
- You can select one of two builds for the previous version of Monthly Enterprise Channel when rolling back. The default option will include the latest security update.
- Rollback does not change the assigned update channel for the device.
- Group-based rollback evaluates group membership at the time of the rollback. Group processing can add additional time to a rollback action based on membership count.
- Rollback supports Microsoft Entra ID groups that contain user objects. These objects will be matched to their corresponding device for rollback. Users targeted in this way with multiple devices registered in Inventory should expect a rollback to each eligible device.

To trigger a rollback, follow these steps:

1. Sign in to the [Microsoft 365 Apps admin center](https://config.office.com) with a privileged account.
2. Expand **Cloud Update** from the left navigation and select **Monthly Enterprise Channel**.
3. On the **Overview** tab of the **Monthly Enterprise** profile, select **Actions** &gt; **Roll back devices**.
4. On the flyout, select which of the two previous build versions you want to roll back to.
5. Select which device(s) you want to roll back. You have a few options available:
    - Option 1: Toggle **Roll back all devices** to initiate a rollback for all devices on the latest version of Monthly Enterprise Channel. This option also prevents all other devices from proceeding with the update.
    - Option 2: Enter the name of a device. Multiple devices can be entered through this method.
    - Option 3: Enter the name of a Microsoft Entra ID group. Multiple groups can be entered through this method. Group requirements apply.
6. The rollback action can take up to 24 hours to complete, accounting for the device being online, content download, and user postponement if active. You can monitor the status from the **Overview** page by selecting **Actions** &gt; **Manage rolled back devices**.

## Tenant settings

Tenant settings apply to all profiles, unless otherwise specified. Available settings include exclusion windows and exclude groups.

### Exclusion windows

Note

The exclusion windows feature is available only for devices managed by the Monthly Enterprise profile.

Exclusion windows allows you to limit changes in your environment during busy periods, such as tax season or at the end of the fiscal year. Create an exclusion window to prevent devices from downloading updates during specific dates. Keep these points in mind when using exclusion windows:

- By default, exclusion windows affect all devices managed by a corresponding cloud update profile.
- You can set an exclusion window for specific devices or users in a Microsoft Entra group. Only these specified devices or users are excluded from updates, while all other devices follow their regular update schedule.
- Update exclusions start 14 hours before 00:00 UTC and end 36 hours after 00:00 UTC on the specified dates, not local device time. This automatic cushion helps ensure that no impacted devices will receive updates within the specified date range.
- Exclusion windows supports groups. Refer to the Microsoft Entra group requirements for cloud update.

To create and manage an exclusion window, follow these steps:

1. Sign in to the [Microsoft 365 Apps admin center](https://config.office.com) with a privileged account.
2. Expand **Cloud Update** from the left navigation and select **Overview**.
3. On the **Overview** page, select the **Tenant Settings** tab.
4. From **Tenant Settings**, select **Exclusion windows**.
5. Select **Add exclusion window**.
6. From the flyout, provide a name, description, schedule, and scope. Select **Create**.
7. Once an exclusion window is created, you can monitor, edit, and/or delete it from the **Exclusion windows** page.

Note

For rollout waves, the scheduled rollout continues when an exclusion window is active and doesn't restart when updates resume.

### Exclude groups

Cloud update is designed to give you full update coverage across the devices on Current Channel and Monthly Enterprise Channel. However, there could be situations where you need to exclude specific devices or users. For example, you might need to move a device to an update channel that isn't currently available with cloud update. Keep these points in mind when using exclude groups:

- Refer to the Microsoft Entra group requirements for cloud update.
- Exclude groups is a tenant-level setting and applies to all profiles.
- Excluded devices are reflected in your [device inventory](https://config.office.com/officeSettings/inventory/devices) within 24 hours. You can confirm a device was excluded by reviewing the **Cloud Update Status** column.
- Once a device is marked as excluded, the "ignoreGPO=0" update will happen within 24 hours and is effective in excluding the device from Cloud Update management. `HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Microsoft\cloud\office\16.0\Common\officeupdate` `Value: IgnoreGPO=0`

Note

Modifying "IgnoreGPO" locally is not recommended. Cloud Update will continue to see the device is managed until it has been added to an exclusion group.

To add or modify a group exclusion, follow these steps:

1. Sign in to the [Microsoft 365 Apps admin center](https://config.office.com) with a privileged account.
2. Expand **Cloud Update** from the left navigation and select **Overview**.
3. On the **Overview** page, select the **Tenant Settings** tab.
4. From **Tenant Settings**, select **Exclude groups**.
5. Select **Exclude specific groups of devices**.
6. Select **+ Add group to list**.
7. From the flyout, add your Microsoft Entra group or groups and choose **Add to list**.
8. Select **Save**.

## Profile settings

Profile settings are specific to each profile. Available settings include rollout waves, update deadline, and deactivation.

### Rollout waves

Devices managed by the Monthly Enterprise profile can use rollout waves.

Rollout waves let you configure custom waves for your update rollout. For example, you might have a group of early adopters that volunteer to receive changes first, while users in your finance department prefer to get their updates last. Keep these points in mind when using rollout waves:

- Rollout waves support groups. Refer to the Microsoft Entra group requirements for cloud update.
- You don't need to include every user or device in a custom rollout wave. A final wave is included by default that includes all remaining devices in the Monthly Enterprise profile.
- You can configure a delay between waves ranging from 1-5 days.
- Rollout waves aren't enforced for expedited actions, such as rollback and switch device update channel. These actions occur outside of a wave assignment.
- The rollout wave schedule continues even if a profile is paused or during an active exclusion window. For example, if you pause a profile on patch Tuesday and resume 20 days later, all rollout waves pass, and all unpatched devices are eligible for updates.
- A common practice is to use the first two waves for closer monitoring of the new update, and the latter two waves for broad deployment. Often, wave 1 and 2 covers the first 20% of all devices, while the remaining 80% are covered by wave 3 and 4.

To configure rollout waves, follow these steps:

1. Sign in to the [Microsoft 365 Apps admin center](https://config.office.com) with a privileged account.
2. Expand **Cloud Update** from the left navigation and select **Monthly Enterprise Channel**.
3. On the **Monthly Enterprise Channel** page, select the **Settings** tab.
4. From **Settings**, select **Rollout waves**.
5. Select **Yes, create rollout waves**.
6. Select **+ Add waves**, provide the groups you want in wave 1, and choose **Save**. Repeat these steps for waves 2 and 3.
7. Adjust the **Days between waves** slider to meet your needs.
8. Select **Save**.
9. Once your waves are configured, you can monitor the wave rollout from the [Monthly Enterprise Channel](https://config.office.com/officeSettings/MPmecChannel) page by clicking on **View waves overview** beneath the wave chart.

Important

Rollout waves can be used to help reduce network congestion. In addition, cloud update includes built-in update thresholds. These include the following:

- The **Current Channel** profile uses the default rollout schedule defined by the Office Content Delivery Network (CDN), which on average reaches full deployment within 5 days of patch Tuesday.
- The **Monthly Enterprise Channel** profile has a separate threshold that prevents more than 30% of your eligible devices from updating per day. This same enforcement is applied when using custom rollout waves.

### Deadline

Deadline is available for all cloud update profiles.

The update deadline is used to ensure updates are applied in a specified period. Keep these points in mind when configuring your update deadline:

- The update deadline is independently calculated for each device, commencing from the first unsuccessful installation attempt. For example, if open applications prevent the update from installing, the deadline is triggered from this initial failure. The start of the deployment wave and the update's release date doesn't influence this timeline.
- If the deadline passes, a prompt is shown to the user, offering the option to close their applications now or postpone the installation.
- Users can postpone the update installation three times for two hours each, before a final two-hour countdown is shown. If the deadline is around seven hours past already, users can postpone only once.
- When the countdown reaches zero, the system saves open files, closes necessary applications, applies the update, and then reopens the applications and files. User downtime is less than five minutes.
- If the deadline is set to zero, users immediately receive a prompt to update if apps are open, with the option to delay the update.
- When users choose to postpone, the update can still be applied under other conditions. For example, if the device reboots or if [Update Under Lock](https://techcommunity.microsoft.com/t5/microsoft-365-blog/update-under-lock-improved-update-experience-for-microsoft-365/ba-p/3618901) applies.

To configure the deadline, follow these steps:

1. Sign in to the [Microsoft 365 Apps admin center](https://config.office.com) with a privileged account.
2. Expand **Cloud Update** from the left navigation and select an update profile.
3. On the profile page, select the **Settings** tab.
4. From **Settings**, select **Deadline**.
5. Adjust the **Update deadline** slider to your preferred value and select **Save**.

### Cloud update review (deactivation)

Admins have the ability to deactivate a channel profile at any time. Deactivating a profile disables update management for all devices on the corresponding update channel. For example, deactivating the Current profile disables update management for all devices in your tenant that are on Current Channel.

Important

Using the [switch device update channel](inventory#switch-device-update-channel) feature automatically enables all channel profiles, regardless of deactivation state. This feature is dependent on the cloud update service to function.

To deactivate a profile, follow these steps:

1. Sign in to the [Microsoft 365 Apps admin center](https://config.office.com) with a privileged account.
2. Expand **Cloud Update** from the left navigation and select an update profile.
3. On the profile page, select the **Settings** tab.
4. From **Settings**, select **Cloud Update review**.
5. Review the information and select the link to **deactivate the management through cloud update**.
6. Fill out the form and select **submit**.

The cloud update status for devices in inventory on a deactivated profile changes to **Eligible for *ChannelName*** and update management from the service stops. You can change the following registry value to regain control: `HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Microsoft\cloud\office\16.0\Common\officeupdate` `Value: IgnoreGPO=0`

## Compatibility with other management tools

Cloud updates take priority over existing update management settings for Microsoft 365 Apps. For example, if you apply settings through Microsoft Configuration Manager or set policies using Microsoft Intune’s configuration profiles, these settings remain unchanged by the cloud update but aren't enforced anymore. This change affects all devices managed by the cloud update.

Note

Cloud update won't change the update settings of other products, such as Windows or Microsoft Edge. It won't prevent other management solutions from reinstalling Microsoft 365 Apps.

## Channel to profile mapping

With cloud update enabled, devices are automatically mapped to the corresponding profile based on their update channel. For example, all devices on Current Channel map to the Current profile. Once the devices are mapped to a profile, cloud update delivers the appropriate policies to these devices.

Cloud update currently supports management for devices on Current Channel and Monthly Enterprise Channel. Devices on any other update channel won't be managed by cloud update until they're moved to a channel that cloud update supports.

## Microsoft Purview support

Cloud update supports the [Microsoft Purview auditing solutions](/en-us/purview/audit-solutions-overview). When auditing is enabled, any changes to a profile’s configuration, tenant-wide settings, or actions triggered for managed devices are tracked. You can use the portal or PowerShell to [search the audit log](/en-us/purview/audit-search?tabs=microsoft-purview-portal) for such changes. For more information on captured operations and data format, see [activity documentation](/en-us/Purview/audit-log-activities#microsoft-365-apps-admin-services-cloud-update-activities) and [schema reference](/en-us/office/office-365-management-api/office-365-management-activity-api-schema#cloud-update-profile-configuration-schema).

## Troubleshooting

Important

If you're experiencing any issues enabling cloud update or managing the devices in your environment, be sure to review the requirements for cloud update before proceeding.

### Devices are stuck in an onboarding state

With cloud update enabled, the service uses channel to profile mapping to automatically identify and onboard devices to their corresponding profile. Devices on the Monthly Enterprise Channel show a status of **Onboarding to Monthly Enterprise Channel** until a new update is available. Here are the two scenarios where this situation applies:

- When cloud update first discovers a device with the latest Microsoft 365 Apps version for the Monthly Enterprise Channel already installed, it displays **Onboarding to Monthly Enterprise Channel**. This status continues until the next update is released, usually on the upcoming patch Tuesday.
- When cloud update first discovers a device with an outdated Microsoft 365 Apps version for Monthly Enterprise Channel, and is scheduled in a later custom rollout wave, the device displays **Onboarding to Monthly Enterprise Channel**. This status remains until the device's wave begins and the update is released.

### Devices are updating outside of their assigned wave

If you're using custom rollout waves, there could be instances where devices update outside of their assigned wave. Review the following scenarios and take any necessary actions:

- **Add-on app deployments**: When you install an add-on app, such as Project or Visio, it can trigger an update check when the application is retrieved from the Office CDN. Consider updating your XML to included [Version="MatchInstalled"](../deploy/office-deployment-tool-configuration-options#version-attribute-part-of-add-element) to install the same version of Office, even if a newer version is available.
- **Onboarding devices**: Devices that are still in an **Onboarding to [channel-name]** state are managed by your existing settings until cloud update takes control. During this time, other management settings can enforce updates. Consider excluding devices from these other management tools or wait until the next patch Tuesday cycle for cloud update to engage.
- **Channel change**: The [switch device update channel](inventory#switch-device-update-channel) feature triggers an update check. If you initiate a channel change using a group that contains devices already on Monthly Enterprise Channel, those devices won't receive a channel change action, but checks for the latest available update for Monthly Enterprise Channel. Consider removing those devices from the group if you need to ensure they only update within their wave assignment.

### My Device-based group didn't work with *[feature name]*

If you're using a group that contains device objects, the devices must be Microsoft Entra joined or hybrid joined. *Devices that are Microsoft Entra registered/Workplace joined aren't recognized when the group is processed.* As an alternative, consider adding one or more corresponding user objects. For more information, see the requirements for using Microsoft Entra groups.

### I noticed that no Component Object Model (COM) component for Cloud update has been registered on my devices.

The predecessor of Cloud Update, Servicing Profiles, registered [COM objects](/en-us/windows/win32/com/component-object-model--com--portal) on a device to manage Microsoft 365 Apps updates. With Cloud Update, the COM object is no longer necessary, so no such control gets registered anymore and this is expected.

## Report a problem

If you encounter a problem enabling or managing cloud update, first verify that you reviewed the requirements and completed the steps in the troubleshooting section.

If the problem persists after troubleshooting, open a support ticket with Microsoft. For a quick investigation, include the date and time when the issue was discovered, and provide a detailed description of the problem. If it relates to a device, gather the Device ID from your [device inventory](https://config.office.com/officeSettings/inventory/devices). You can find the Device ID by selecting the device name in inventory and reviewing the flyout.

## Send feedback

We value your feedback. To submit feature suggestions and report issues, you can use the Feedback button in the top-right corner of the Microsoft 365 Apps admin center.

[![Screenshot of a feedback form interface with three options on the left side: 'I Like Something' with a happy face emoji, 'I Don't Like Something' with a frowning face emoji, and 'I Have a Suggestion' highlighted in orange with a light bulb emoji. On the right side, there's a section titled 'What do you suggest?' with a large text box prompting 'Please type in your comment' and a smaller box underneath for an optional email address. There's a checkbox labeled 'Include screenshot' and an orange 'Submit' button. In the bottom left corner is a 'Privacy Statement' link.](media/cloud-update/m365aac-feedback.png)](media/cloud-update/m365aac-feedback-1.png#lightbox)
