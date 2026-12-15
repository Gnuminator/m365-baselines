---
source: https://learn.microsoft.com/windows/deployment/update/update-policies
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "aGI5mmSx2prP3bfQRID5p31dP4Q="
last_modified: Fri, 04 Dec 2026 08:28:06 GMT
learn_updated_at: 2026-07-02T18:05:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/update/update-policies
sha256: 87b8f4c37425c80d9bd3dc20368c6ba6151d302f5afe38f69cc674b2ba7d4bd6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Policies for update compliance and user experience

Keeping devices up to date is the best way to keep them working smoothly and securely.

## Deadlines for update compliance

You can control how strictly devices must reliably keep to your desired update schedule by using update deadline policies. Windows components adapt based on these deadlines. Also, they can make tradeoffs between user experience and velocity in order to meet your desired update deadlines. For example, they can prioritize user experience well before the deadline approaches, and then prioritize velocity as the deadline nears, while still affording the user some control.

### Deadlines

Beginning with Windows 10, version 1903 and with the August 2019 security update for Windows 10, version 1709 and later (including Windows 11), a new policy replaces older deadline-like policies: **Specify deadlines for automatic updates and restarts**.

The older policies started enforcing deadlines once the device reached a `restart pending` state for an update. The new policy starts the countdown for the update installation deadline from when the update is published plus any deferral. In addition, this policy includes a configurable grace period and the option to opt out of automatic restarts until the deadline is reached. Nevertheless, we recommend always allowing automatic restarts for maximum update velocity.

We recommend that you set deadlines with the default values as follows:

- Quality update deadline, in days: 1
- Feature update deadline, in days: 2

Notifications automatically appear to the user at appropriate times. Users can choose to be reminded later, to reschedule, or to restart immediately, depending on how close the deadline is. We recommend that you **don't** set any notification policies. They're automatically configured with appropriate defaults. An exception is kiosks or digital signage.

This policy is configurable down to a minimum of zero days. However, a value lower than the default increases the risk that users might not be properly notified before they're forced to restart their device. The reverse puts devices at critical risk of exposure to security vulnerabilities. Therefore, don’t use more than 7 days between the quality update publishing date and update completion (calculated by deferral + deadline + grace period).

Important

If the device is unable to reach the Internet, it can't determine when Microsoft published the update, so it won't be able to enforce the deadline. Learn more about low activity devices.

### Grace periods

You can set a period of days for Windows to find a minimally disruptive automatic restart time before the restart is enforced. This is especially useful in cases where a user has been away for many days (for example, on vacation) so that the device won't be forced to update immediately when the user returns.

We recommend you set the grace period with the default values as follows:

- Grace period for quality updates, in days: 2
- Grace period for feature updates, in days: 7

Once the deadline and grace period have passed, updates are applied automatically, and a restart occurs regardless of active hours. This policy is configurable down to a minimum of zero days. Longer periods put devices at critical risk of exposure to security vulnerabilities. The number of days between the quality update publishing date and update completion (calculated by deferral + deadline + grace period) should not be greater than 7 days.

### Let Windows choose when to restart

Windows can use user interactions to dynamically identify the least disruptive time for an automatic restart. To take advantage of this feature, ensure **ConfigureDeadlineNoAutoReboot** is set to **Disabled**.

## Device activity policies

Windows typically requires that a device is active and connected to the internet for at least six hours, with at least two hours of continuous activity, in order to successfully complete a system update. The device could have other physical circumstances that prevent successful installation of an update--for example, if a laptop is running low on battery power, or the user has shut down the device before active hours end and the device can't comply with the deadline.

You can use the settings in this section to ensure that devices are available to install updates during the update compliance period.

### Active hours

"Active hours" identify the period of time when a device is expected to be in use. Normally, restarts occur outside of these hours. Windows 10, version 1903 introduced "intelligent active hours," which allow the system to learn active hours based on a user's activities, rather than you as an administrator having to make decisions for your organization or allowing the user to choose active hours that minimize the period when the system can install an update.

Important

If you used the **Configure Active Hours** setting in previous versions of Windows 10, these options must be **Disabled** in order to take advantage of intelligent active hours.

If you do set active hours, we recommend setting the following policies to **Disabled** in order to increase update velocity:

- [Delay automatic reboot](waas-restart#delay-automatic-restart). While it's possible to set the system to delay restarts for users who are logged in, this setting might delay an update indefinitely if a user is always either logged in or shut down. Instead, we recommend setting the following policies to **Disabled**:

    - **Turn off auto-restart during active hours**
    - **No auto-restart with logged on users for scheduled automatic updates**

    Note

    The **No auto-restart with logged on users for scheduled automatic updates installation** policy was never created as a CSP. In Group Policy this policy doesn't work exactly as per description. This policy can result in no quality update reboots period, given many users never log off. The recommendation to replace this would be to leverage compliance deadline and then to configure no-auto reboot to prevent non-user aware reboots prior to the deadline being reached. For server devices, leverage Configure Automatic Updates options 7 - notify to install and notify to reboot.
- [Limit restart delays](waas-restart#limit-restart-delays). By using compliance deadlines, your users receive notifications that updates will occur, so we recommend that you set this policy to **Disabled**, to allow compliance deadlines to eliminate the user's ability to delay a restart outside of compliance deadline settings.
- **Do not allow users to approve updates and reboots**. Letting users approve or engage with the update process outside of the deadline policies decreases update velocity and increases risk. These policies should be set to **Disabled**:

    - [Update/RequireUpdateApproval](/en-us/windows/client-management/mdm/policy-csp-update#update-requireupdateapproval)
        - This policy is a legacy policy and isn't applicable for Windows 11. Legacy policies might be removed in a future release.
    - [Update/EngagedRestartDeadline](/en-us/windows/client-management/mdm/policy-csp-update#update-engagedrestartdeadline)
        - This policy is a legacy policy and isn't applicable for Windows 11. Legacy policies might be removed in a future release.
    - [Update/EngagedRestartDeadlineForFeatureUpdates](/en-us/windows/client-management/mdm/policy-csp-update#update-engagedrestartdeadlineforfeatureupdates)
        - This policy is a legacy policy and isn't applicable for Windows 11. Legacy policies might be removed in a future release.
    - [Update/EngagedRestartSnoozeSchedule](/en-us/windows/client-management/mdm/policy-csp-update#update-engagedrestartsnoozeschedule)
        - This policy is a legacy policy and isn't applicable for Windows 11. Legacy policies might be removed in a future release.
    - [Update/EngagedRestartSnoozeScheduleForFeatureUpdates](/en-us/windows/client-management/mdm/policy-csp-update#update-engagedrestartsnoozescheduleforfeatureupdates)
        - This policy is a legacy policy and isn't applicable for Windows 11. Legacy policies might be removed in a future release.
    - [Update/EngagedRestartTransitionSchedule](/en-us/windows/client-management/mdm/policy-csp-update#update-engagedrestarttransitionschedule)
        - This policy is a legacy policy and isn't applicable for Windows 11. Legacy policies might be removed in a future release.
- [Configure automatic update](waas-wu-settings#configure-automatic-updates). By properly setting policies to configure automatic updates, you can increase update velocity by having clients contact a Windows Server Update Services (WSUS) server so it can manage them. We recommend that you set this policy to **Disabled**. However, if you need to provide values, ensure that you set downloads to install automatically by setting the [Group Policy](waas-manage-updates-wsus#configure-automatic-updates-and-update-service-location) to **4**. If you're using Microsoft Intune, setting the value to [Reset to Default](/en-us/mem/intune/protect/windows-update-settings#user-experience-settings).
- **Allow auto Windows Update to download over metered networks**. Since more devices primarily use cellular data and don't have wi-fi access, consider allowing users to automatically download updates from a metered network. Though the default setting doesn't allow download over a metered network, setting this value to **1** can increase velocity by enabling users to get updates whether they're connected to the internet or not, provided they have cellular service.

Important

Older versions of Windows don't support intelligent active hours. If your device runs a version of Windows prior to Windows 10, version 1903, we recommend setting the following policies:

- [Configure active hours](waas-restart#configure-active-hours). Starting with Windows 10, version 1703, you can specify a maximum active-hour range which is counted from the active hours start time. We recommend setting this value to **10**.
- [Schedule update installation](waas-restart#schedule-update-installation). In the **Configure Automatic Updates** settings, there are two ways to control a forced restart after a specified installation time. If you use **schedule update installation**, do not enable both settings because they will most likely conflict.
    - **Specify automatic maintenance time**. This setting lets you set broader maintenance windows for updates and ensures that this schedule does not conflict with active hours. We recommend setting this value to **3** (corresponding to 3 AM). If 3:00 AM is in the middle of the work shift, pick another time that is at least a couple hours before your scheduled work time begins.
    - **Schedule the install time**. This setting allows you to schedule an installation time for a restart. We do *not* recommend you set this to **Disabled** as it could conflict with active hours.

### Power policies

Devices must actually be available during nonactive hours in order to an update. They can't do this if power policies prevent them from waking up. In our organization, we strive to set a balance between security and eco-friendly configurations. We recommend the following settings to achieve what we feel are the appropriate tradeoffs:

To a user, a device is either on or off, but for Windows, there are states that allow an update to occur (active) and states that don't (inactive). Some states are considered active (sleep), but the user may think the device is off. Also, there are power statuses (plugged in/battery) that Windows checks before starting an update.

You can override the default settings and prevent users from changing them in order to ensure that devices are available for updates during nonactive hours.

Note

One way to ensure that devices can install updates when you need them to is to educate your users to keep devices plugged in during non-active hours. Even with the best policies, a device that isn't plugged in will not be updated, even in sleep mode.

We recommend these power management settings:

- Sleep mode (S1 or S0 Low Power Idle or [Modern Standby](/en-us/windows-hardware/design/device-experiences/modern-standby)). When a device is in sleep mode, the system appears to be off but if an update is available, it can wake up the device in order to take an update. The power consumption in sleep mode is between working (system fully usable) and hibernate (S4 - lowest power level before shutdown). When a device isn't being used, the system will generally move to sleep mode before it goes to hibernate. Issues in velocity arise when the time between sleep and hibernate is too short and Windows doesn't have time to complete an update. Sleep mode is an important setting because the system can wake the system from sleep in order to start the update process, as long as there's enough power.

Set the following policies to **Enable** or **Do Not Configure** in order to allow the device to use sleep mode:

- [Power/AllowStandbyStatesWhenSleepingOnBattery](/en-us/windows/client-management/mdm/policy-csp-power#power-allowstandbystateswhensleepingonbattery)
- [Power/AllowStandbyWhenSleepingPluggedIn](/en-us/windows/client-management/mdm/policy-csp-power#power-selectlidcloseactionpluggedin)

Set the following policies to **1 (Sleep)** so that when a user closes the lid of a device, the system goes to sleep mode and the device has an opportunity to take an update:

- [Power/SelectLidCloseActionOnBattery](/en-us/windows/client-management/mdm/policy-csp-power#power-selectlidcloseactiononbattery)
- [Power/SelectLidCloseActionPluggedIn](/en-us/windows/client-management/mdm/policy-csp-power#power-selectlidcloseactionpluggedin)
- **Hibernate**. When a device is hibernating, power consumption is low and the system can't wake up without user intervention, like pressing the power button. If a device is in this state, it can't be updated unless it supports an ACPI Time and Alarm Device (TAD). That said, if a device supporting Traditional Sleep (S3) is plugged in, and a Windows update is available, a hibernate state is delayed until the update is complete.

Note

This does not apply to devices that support Modern Standby (S0 Low Power Idle). You can check which system sleep state (S3 or S0 Low Power Idle) a device supports by running `powercfg /a` at a command prompt. For more, see [Powercfg options](/en-us/windows-hardware/design/device-experiences/powercfg-command-line-options#option_availablesleepstates).

The default timeout on devices that support traditional sleep is set to three hours. We recommend that you don't reduce these policies in order to allow Windows Update the opportunity to restart the device before sending it into hibernation:

- [Power/HibernateTimeoutOnBattery](/en-us/windows/client-management/mdm/policy-csp-power#power-hibernatetimeoutonbattery)
- [Power/HibernateTimeoutPluggedIn](/en-us/windows/client-management/mdm/policy-csp-power#power-hibernatetimeoutpluggedin)

## Old or conflicting policies

Each release of Windows client can introduce new policies to make the experience better for both administrators and their organizations. When we release a new client policy, we either release it purely for that release and later or we backport the policy to make it available on earlier versions.

Important

If you are using Group Policy, note that we don't update the old ADMX templates and you must use the newer (1903) ADMX template in order to use the newer policy. Also, if you are using an MDM tool (Microsoft or non-Microsoft), you can't use the new policy until it's available in the tool interface.

As administrators, you have set up and expect certain behaviors, so we expressly don't remove older policies since they were set up for your particular use cases. However, if you set a new policy without disabling a similar older policy, you could have conflicting behavior and updates might not perform as expected.

Important

We sometimes find that administrators set devices to get both Group Policy settings and MDM settings from an MDM server such as Microsoft Intune. Policy conflicts are handled differently, depending on how they are ultimately set up:

- Windows updates: Group Policy settings take precedence over MDM.
- Microsoft Intune: If you set different values for the same policy on two different groups, you will receive an alert and neither policy will be set until the conflict is resolved. It is crucial that you disable conflicting policies in order for devices in your organization to take updates as expected. For example, if a device is not reacting to your MDM policy changes, check to see if a similar policy is set in Group Policy with a differing value. If you find that update velocity is not as high as you expect or if some devices are slower than others, it might be time to clear all policies and settings and specify only the recommended update policies. See the Policy and settings reference for a consolidated list of recommended policies.

The following are policies that you might want to disable because they could decrease update velocity or there are better policies to use that might conflict:

- **Defer Feature Updates Period in Days**. For maximum update velocity, it's best to set this to **0** (no deferral) so that the feature update can complete and monthly security updates are offered again. Even if there's an urgent quality update that must be quickly deployed, it's best to use **Pause Feature Updates** rather than setting a deferral policy. You can choose a longer period if you don't want to stay up to date with the latest feature update.
- **Defer Quality Updates Period in Days**. To minimize risk and maximize update velocity, the maximum time you might want to consider while evaluating the update with a different ring of devices is two to three days.
- **Pause Feature Updates Start Time**. Set to **Disabled** unless there is a known issue requiring time for a resolution.
- **Pause Quality Updates Start Time**. Set to **Disabled** unless there's a known issue requiring time for a resolution.
- **Deadline No Auto Reboot**. Default is **Disabled - Set to 0** . We recommend that devices automatically try to restart when an update is received. Windows uses user interactions to dynamically identify the least disruptive time to restart.

There are also additional policies that are no longer supported or have been superseded.
