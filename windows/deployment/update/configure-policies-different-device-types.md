---
source: https://learn.microsoft.com/windows/deployment/update/configure-policies-different-device-types
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "VUW1QWpIp6H+EVD9Efc/Nv3xhcc="
last_modified: Fri, 04 Dec 2026 18:40:23 GMT
learn_updated_at: 2026-04-27T06:20:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/update/configure-policies-different-device-types
sha256: 50f2568129bd047bb720f8ec202fa8f63a0e9ae8f89df9533edefd9849826573
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Windows Update policies for different device types

## Use the defaults

The default experience is often the best experience for user productivity and device security. By default, devices scan daily, automatically download and install applicable updates at optimized times, and automatically try to restart when the user is away. For most scenarios, this is the best experience. It's already the standard experience for Windows home and personal computers.

Common use cases in various organizations require additional supported controls. These are policies that you can use in order to meet that scenario’s specific user experience requirements.

Find all policies documented here in the following paths:

- **Group Policy path**: …/Windows Components/Windows Updates/Manage end user experience
- **CSP database**: [Policy CSP - Update](/en-us/windows/client-management/mdm/policy-csp-update)

[![Screenshot that shows policy settings for managing user experience as they appear under Windows Update settings in the Local Group Policy Editor](media/configure-policies-different-device-types/pasted-image-c51a1e4e.png)](media/configure-policies-different-device-types/pasted-image-c51a1e4e.png#lightbox)

## Managing single-user devices

Single-user devices are user-owned or corporate-owned devices used by a single person. In addition to personal computing tasks, these devices serve for hybrid work activities including meetings, presentation, and other tasks. For any of these tasks, interruption hinders productivity. Given that these devices often connect to corporate networks and access sensitive information, they must stay secure. Heightened need for security calls for some supported policies.

Characteristics of this scenario:

- Avoid disruptions during the workday or when actively using the device.
- Avoid taking down devices during meetings and presentations.
- Save all data.
- Exercise some level of control over their device.
- Meet a specific compliance standard for each device.

Note

The default experience achieves all the requirements, except for ensuring that devices meet a specific compliance standard.

### Specify deadlines for automatic updates and restarts

| Control category | Control name |
| --- | --- |
| **GP** | Specify deadlines for automatic updates and restarts |
| **GP Setting** | *For quality updates*: Deadline (days), Grace period (days) *For feature updates*: Deadline (days), Grace period (days) |
| **CSP** | *For quality updates*: [ConfigureDeadlineForQualityUpdates](/en-us/windows/client-management/mdm/policy-csp-update#update-configuredeadlineforqualityupdates), [ConfigureDeadlineGracePeriod](/en-us/windows/client-management/mdm/policy-csp-update#update-configuredeadlinegraceperiod) *For feature updates*: [ConfigureDeadlineForFeatureUpdates](/en-us/windows/client-management/mdm/policy-csp-update#update-configuredeadlineforfeatureupdates), [ConfigureDeadlineGracePeriodForFeatureUpdates](/en-us/windows/client-management/mdm/policy-csp-update#update-configuredeadlinegraceperiodforfeatureupdates) |

*Description*: This policy specifies the number of days before an update is forced to install on the device during active hours. That’s when the user might be present.

*Recommendation*: This policy is always recommended for commercial or education environments. It addresses compliance needs and helps keep devices secure. Deadlines are a great way to enforce security.

[![Screenshot that shows specifying deadlines for automatic updates and restarts through policy](media/configure-policies-different-device-types/pasted-image-a41015c8.png)](media/configure-policies-different-device-types/pasted-image-a41015c8.png#lightbox)

## Multi-user devices

Multi-user devices are shared and used by multiple people over a period of time. This is a common scenario for devices like a Hololens or a PC in a laboratory or library setting. There might be a set period when these devices are available for use. For example, if they are plugged in overnight in a laboratory and don’t allow access after 12 AM, you can confidently update them at that time. Additionally, you want to avoid users scheduling the update. If they inconveniently schedule it during a time another user is present, the result is a poor experience.

Characteristics of this scenario:

- Avoid notifications during the period of use.
- Prevent automatic restarts during the period of use.
- Users shouldn’t be able to schedule the restart.
- Allow scheduling automatic wake and restart for a specific time.
- Devices stay secure and protected.

Note

The default experience with no policies configured achieves most of the above characteristics.

If the default experience isn’t meeting your needs, consider the following settings.

### Configure automatic updates

| **Control category** | **Control name** |
| --- | --- |
| **GP** | Configure Automatic Updates |
| **GP Setting** | Schedule install time: Daily at X time |
| **CSP** | [AllowAutoUpdate](/en-us/windows/client-management/mdm/policy-csp-update#update-allowautoupdate) = 3, [ScheduledIsntallTime](/en-us/windows/client-management/mdm/policy-csp-update#update-scheduledinstalltime) |

*Description*: This policy manages automatic update behavior. Schedule install time (3) restricts the device to installing updates at that specified time until deadline is reached.

*Recommendation*: If you don’t configure this policy, users get the default behavior (automatic installation and restart). If you don’t specify day and time, the default is 3 AM daily. This policy is only recommended if there's a regular specific window when the multi-user device isn’t in use.

### Remove access to use all Windows Update features

| **Control category** | **Control name** |
| --- | --- |
| **GP** | Remove access to use all Windows Update features |
| **GP Setting** | Not applicable |
| **CSP** | [Update/SetDisableUXWUAccess](/en-us/windows/client-management/mdm/policy-csp-update#update-setdisableuxwuaccess) |

*Description*: This policy removes the user’s ability to scan, download, or install updates from the Windows Update settings page.

*Recommendation*: Only use this policy if there are users who configure update settings and cause disruptive update behaviors to other users who share the device.

### Turn off auto-restart for updates during active hours

| **Control category** | **Control name** |
| --- | --- |
| **GP** | Turn off auto-restart for updates during active hours |
| **GP Setting** | Active hours: Start, End |
| **CSP** | [ActiveHoursStart](/en-us/windows/client-management/mdm/policy-csp-update#update-activehoursstart), [ActiveHoursEnd](/en-us/windows/client-management/mdm/policy-csp-update#update-activehoursend) |

*Description*: This policy specifies the hours during which a device should not restart. It overrides the default intelligent active hours, calculated based on user usage of the device.

*Recommendation*: Use this policy if the intelligent active hours aren’t capturing a time during which the device is allowed to be used or during which restarts are unacceptable. For example, if this is a device in a library or a lab, set active hours to the working hours of that building to ensure that the device doesn’t update until it's no longer in use. If possible, however, simply use the default, built-in intelligent active hours that are calculated on the device.

### Specify deadlines for automatic updates and restarts

| **Control category** | **Control name** |
| --- | --- |
| **GP** | Specify deadlines for automatic updates and restarts |
| **GP Setting** | *For quality updates*: Deadline (days), Grace Period (days) *For feature updates*: Deadline (days), Grace Period (days) |
| **CSP** | *For quality updates*: [ConfigureDeadlineForQualityUpdates](/en-us/windows/client-management/mdm/policy-csp-update#update-configuredeadlineforqualityupdates), [ConfigureDeadlineGracePeriod](/en-us/windows/client-management/mdm/policy-csp-update#update-configuredeadlinegraceperiod) *For feature updates*: [ConfigureDeadlineForFeatureUpdates](/en-us/windows/client-management/mdm/policy-csp-update#update-configuredeadlineforfeatureupdates), [ConfigureDeadlineGracePeriodForFeatureUpdates](/en-us/windows/client-management/mdm/policy-csp-update#update-configuredeadlinegraceperiodforfeatureupdates) |

*Description*: This policy allows you to specify the number of days before an update is forced to install on the device during active hours, when the user may be present.

*Recommendation*: This policy is always recommended for commercial or education environments. It addresses compliance needs and helps keep devices secure. Deadlines are a great way to enforce security.

## Education devices

Education devices are designed for students and teachers in a classroom setting. These can be personal devices or devices stored in a computer cart in the classroom for shared use. For this scenario, any form of notification might be extremely disruptive to learning activities.

Characteristics of this scenario:

- Prevent notifications during the school day.
- Prevent automatic restarts during the school day.
- Devices must stay secure and protected.

Default settings can be enough to prevent automatic restarts during the school day. However, consider the following controls to help enforce devices protections while preventing notifications during the school day.

### Display options for update notifications

| **Control category** | **Control name** |
| --- | --- |
| **GP** | Display options for update notifications |
| **GP Setting** | Turn off notifications. Check the box for “Apply only during active hours.” |
| **CSP** | [UpdateNotificationLevel](/en-us/windows/client-management/mdm/policy-csp-update#update-updatenotificationlevel), [NoUpdateNotificationsDuringActiveHours](/en-us/windows/client-management/mdm/policy-csp-update#noupdatenotificationsduringactivehours) |

*Description*: This policy defines what Windows Update notifications users see. You can use it to turn off all notifications, including restart warnings.

*Recommendation*: Configure “Apply only during active hours” to turn off Windows update notifications during active hours only. For those on [supported versions of Windows](/en-us/windows/release-health/supported-versions-windows-client), we don’t recommend configuring this. Instead, use the default experience.

### Specify deadlines for automatic updates and restarts

| **Control category** | **Control name** |
| --- | --- |
| **GP** | Specify deadlines for automatic updates and restarts |
| **GP Setting** | *For quality updates*: Deadline (days), Grace Period (days) *For feature updates*: Deadline (days), Grace Period (days) |
| **CSP** | *For quality updates*: [ConfigureDeadlineForQualityUpdates](/en-us/windows/client-management/mdm/policy-csp-update#update-configuredeadlineforqualityupdates), [ConfigureDeadlineGracePeriod](/en-us/windows/client-management/mdm/policy-csp-update#update-configuredeadlinegraceperiod) *For feature updates*: [ConfigureDeadlineForFeatureUpdates](/en-us/windows/client-management/mdm/policy-csp-update#update-configuredeadlineforfeatureupdates), [ConfigureDeadlineGracePeriodForFeatureUpdates](/en-us/windows/client-management/mdm/policy-csp-update#update-configuredeadlinegraceperiodforfeatureupdates) |

*Description*: This policy specifies the number of days before an update is forced to install on the device during active hours. That’s when the user might be present.

*Recommendation*: This policy is always recommended for commercial or education environments. It addresses compliance needs and helps keep devices secure. Deadlines are a great way to enforce security.

### Turn off auto-restart for updates during active hours

| **Control category** | **Control name** |
| --- | --- |
| **GP** | Turn off auto-restart for updates during active hours |
| **GP Setting** | Active hours: Start, End |
| **CSP** | [ActiveHoursStart](/en-us/windows/client-management/mdm/policy-csp-update#update-activehoursstart), [ActiveHoursEnd](/en-us/windows/client-management/mdm/policy-csp-update#update-activehoursend) |

*Description*: This policy specifies the hours during which a device should not restart. This overrides the default intelligent active hours, calculated based on user usage of the device.

*Recommendation*: Use this policy if the intelligent active hours aren’t capturing a time during which the device is allowed to be used or during which restarts are unacceptable. For example, if this is a device in a library or a lab, set active hours to the working hours of that building to ensure that the device doesn’t update until it's no longer in use. If possible, however, simply use the default, built-in intelligent active hours that are calculated on the device.

[![Screenshot that shows display options for user update notifications](media/configure-policies-different-device-types/pasted-image-8645af53.png)](media/configure-policies-different-device-types/pasted-image-8645af53.png#lightbox)

## Kiosks and billboards

Kiosks are simple user interfaces that are designed to accomplish a specific task or get information without requiring training or documentation. One example is an automated teller machine (ATM). These devices are often unattended for long periods of time. There's no user that interacts with it to trigger a restart. Similarly, billboards display or get interaction from the user, but don’t have users interacting with the updates. Nevertheless, these devices need to stay secure and up to date. No one walking or driving by needs to see “Restart now” notifications across the screen.

Characteristics of this scenario:

- Prevent notifications.
- Prevent automatic restarts during certain periods.
- Schedule the restart for a specific time during low visibility and usage.
- There’s no user interaction.

By default, the device automatically restarts outside of active hours, after update installation is complete. However, to help ensure that there are no notification disruptions, we recommend the following policies.

### Display options for update notifications

| **Control category** | **Control name** |
| --- | --- |
| **GP** | Display options for update notifications |
| **GP Setting** | Turn off notifications |
| **CSP** | [UpdateNotificationLevel](/en-us/windows/client-management/mdm/policy-csp-update#update-updatenotificationlevel) |

*Description*: This policy defines what Windows Update notifications users see. You can use it to turn off all notifications, including restart warnings.

*Recommendation*: Use this policy for devices that don’t have active users. Avoid notifications that can be disruptive for the displayed information and defeats the purpose.

### Configure automatic updates

| **Control category** | **Control name** |
| --- | --- |
| **GP** | Configure Automatic Updates |
| **GP Setting** | Schedule install time: Daily at X team |
| **CSP** | [AllowAutoUpdate](/en-us/windows/client-management/mdm/policy-csp-update#update-allowautoupdate) = 3, [ScheduledInstallTime](/en-us/windows/client-management/mdm/policy-csp-update#update-scheduledinstalltime) |

*Description*: This policy manages automatic update behavior. Schedule install time (3) restricts the device to installing updates at that specified time until deadline is reached.

*Recommendation*: If you don’t configure this policy, the device follows the default behavior (automatic installation and restart). If you don’t specify day and time, the default is 3 AM daily. Use this policy when there's a specific period of low usage or visibility of the kiosk or billboard. Alternatively, you can achieve a similar result by configuring active hours (see next section).

### Turn off auto-restart for updates during active hours

| **Control category** | **Control name** |
| --- | --- |
| **GP** | Turn off auto-restart for updates during active hours |
| **GP Setting** | Active hours: Start, End |
| **CSP** | [ActiveHoursStart](/en-us/windows/client-management/mdm/policy-csp-update#update-activehoursstart), [ActiveHoursEnd](/en-us/windows/client-management/mdm/policy-csp-update#update-activehoursend) |

*Description*: This policy specifies the hours during which a device should not restart. It overrides the default intelligent active hours, calculated based on usage of the device.

*Recommendation*: Configure active hours to the time window when the device is most likely in use or visible. This will help ensure that restarts occur outside of that window, minimizing disruption.

### Specify deadlines for automatic updates and restarts

| **Control category** | **Control name** |
| --- | --- |
| **GP** | Specify deadlines for automatic updates and restarts |
| **GP Setting** | *For quality updates*: Deadline (days), Grace Period (days) *For feature updates*: Deadline (days), Grace Period (days) |
| **CSP** | *For quality updates*: [ConfigureDeadlineForQualityUpdates](/en-us/windows/client-management/mdm/policy-csp-update#update-configuredeadlineforqualityupdates), [ConfigureDeadlineGracePeriod](/en-us/windows/client-management/mdm/policy-csp-update#update-configuredeadlinegraceperiod) *For feature updates*: [ConfigureDeadlineForFeatureUpdates](/en-us/windows/client-management/mdm/policy-csp-update#update-configuredeadlineforfeatureupdates), [ConfigureDeadlineGracePeriodForFeatureUpdates](/en-us/windows/client-management/mdm/policy-csp-update#update-configuredeadlinegraceperiodforfeatureupdates) |

*Description*: This policy specifies the number of days before an update is forced to install on the device during active hours. That’s when the user might be present.

*Recommendation*: This policy is always recommended for commercial or education environments. It addresses compliance needs and helps keep devices secure. Deadlines are a great way to enforce security.

## Factory machines, rollercoasters, and infrastructure

Machines on the factory floor, rollercoasters at amusement parks, and other critical infrastructure can all require updates. It's critical that these devices stay secure, stay functional, and aren’t interrupted in the middle of a task. Often these devices are in the final wave when rolling out an update. Update them after everything else has been validated.

Characteristics of this scenario:

- Users must initiate an update or update at a specific time.
- Prevent automatic restarts.

Note

Automatic updates are never acceptable in this scenario. Therefore, it’s one of the only use cases where we don’t recommend compliance deadlines.

### Configure automatic updates

| **Control category** | **Control name** |
| --- | --- |
| **GP** | Configure Automatic Updates |
| **GP Setting** | Schedule install time: Daily at X team OR Notify to download / Notify to install |
| **CSP** | [AllowAutoUpdate](/en-us/windows/client-management/mdm/policy-csp-update#update-allowautoupdate) = 3, [ScheduledInstallTime](/en-us/windows/client-management/mdm/policy-csp-update#update-scheduledinstalltime) OR [AllowAutoUpdate](/en-us/windows/client-management/mdm/policy-csp-update#update-allowautoupdate) = 0 |

*Description*: This policy manages automatic update behavior. Schedule install time (3) restricts the device to installing updates at that specified time until the deadline is reached. **Notify to download (0)** requires the user to download the update (via notifications or the settings page).

*Recommendation*: Use **Schedule install time** when a device isn’t in use for a specific period. Only use **Notify to download** or **Notify to install** in scenarios where unexpected updates not triggered by a user have negative consequences. If you need full control, disable automatic updates by disabling this policy. The user then manually initiates scans, downloads, installations, and restarts. Only disable this policy in specific cases that require high-touch management of updates. Devices remain at high risk of becoming insecure and missing updates.

## Microsoft Teams Rooms devices

Microsoft actively manages Microsoft Teams Rooms “out-of-box.” This enables you to have a hands-off approach. No policies are needed for Microsoft Teams Rooms to successfully stay up to date with validated updates. By default, only updates that Microsoft has validated are offered to the device and are automatically installed.

Don’t configure any policies on a Microsoft Teams Rooms device. Offering policies especially are likely to conflict with what the Microsoft Teams Rooms management already has in place. These conflicts can lead to a degradation of experience. [Learn more about Microsoft Teams Rooms update management](/en-us/microsoftteams/rooms/update-management).
