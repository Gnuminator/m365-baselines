---
source: https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-profiles-channels
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "nDV6s8R+x2afRrfAffViC6sINTY="
last_modified: Fri, 04 Dec 2026 04:11:51 GMT
learn_updated_at: 2026-10-14T05:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/admin-center/cloud-update-profiles-channels
sha256: ac982990bd2000b88d0b6ea11b0f729dd760ff569d8123df65d50cb0d18fa81a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure profile and channel assignment - Microsoft 365 Apps

Note

The [new profile assignment and channel experience](/en-us/microsoft-365-apps/admin-center/cloud-update-enhancements#new-profile-assignment-and-channel-experience) is rolling out gradually and might not be available in your tenant right away. If this experience isn’t available in your tenant, see [Channel to profile mapping](/en-us/microsoft-365-apps/admin-center/cloud-update-old-overview#channel-to-profile-mapping) and [Switch device update channel](/en-us/microsoft-365-apps/admin-center/inventory#switch-device-update-channel) for profile assignment and channel management.

Profile assignment defines which devices cloud update manages. Profiles exist for Current Channel and Monthly Enterprise Channel. A profile becomes active when one or more groups are assigned to it.

Channel management is part of profile assignment. When an eligible device is assigned to a profile, cloud update will change the device’s target update channel to match the profile. This behavior helps you move devices between supported update channels without using a separate channel-change workflow.

This article explains how to assign devices to profiles, move devices between update channels, resolve profile conflicts, offboard devices, and choose a profile assignment approach for common deployment scenarios

## Assign devices to a profile

Use **device selection criteria** to define which devices are managed by a profile. You don’t create profiles or manually enable them. Instead, you assign Microsoft Entra groups or built-in channel groups to an existing profile.

- Devices must be available in Inventory before cloud update can onboard them.
- You can assign profiles by using Microsoft Entra groups or built-in channel groups:
    - **Microsoft Entra groups** are created and maintained by admins. Use these groups to target specific users or devices, such as a pilot group, a department, or devices that are already managed through an existing group strategy.
    - **Built-in channel groups** are dynamic groups created and maintained by cloud update. Each group includes all devices in Inventory that use the corresponding update channel, such as Current Channel or Monthly Enterprise Channel. For example, the Current Channel built-in group includes all devices in Inventory that are currently on Current Channel. You can't modify these groups. Use them to onboard devices that are already on a specific channel or to move devices in bulk by assigning the group to a destination profile.
- Cloud update evaluates group membership at least once per day.

To assign devices to a profile, follow these steps:

1. Sign in to the Microsoft 365 Apps admin center with an account that has permission to manage cloud update.
2. In the left navigation, expand **Cloud Update**, and then select the profile that you want to manage.
3. On the profile page, select the **Settings** tab.
4. Select **Device selection criteria**.
5. Select **+ Add groups** to add Microsoft Entra groups or select **+ Add channels** to add built-in channel groups.
6. Select the groups that contain the users or devices that you want to onboard and manage with the profile.
7. Select **Save**.

## Move devices to another update channel

Each profile maps to an update channel. If an eligible device is assigned to a profile and the device isn’t already on that profile’s update channel, cloud update changes the device’s target update channel to match the profile.

- Use the destination profile for the channel you want devices to move to.
- Use the same configuration steps that you use to assign devices to a profile. The difference is that you select the destination profile for the update channel that you want devices to use.
- After the target update channel is changed, the device continues to be managed by the destination profile.

To move devices to another update channel, use the steps in Assign devices to a profile and choose the destination profile that matches the update channel that you want the devices to use. For a visual illustration, refer to the scenario.

Important

After you assign devices to the destination profile, Cloud update changes the channel when each device becomes eligible, based on the destination profile's [rollout configuration](/en-us/microsoft-365-apps/admin-center/cloud-update-waves-deadline). To move devices sooner, review the following settings for the destination profile:

- **Current**
    - Update deadline: consider shortening this value to enforce changes sooner.
- **Monthly Enterprise**
    - Update deadline: consider shortening this value to enforce changes sooner.
    - Rollout waves: consider assigning devices to the first rollout wave.

## Profile conflict resolution

If a device is assigned to multiple profiles, cloud update applies the following rules in order:

1. **Microsoft Entra group assignment has the highest priority**.
    - For example, if a device is included in both the Current and Monthly Enterprise profiles, and is also a direct member of a Microsoft Entra group assigned to the Monthly Enterprise profile, the device is managed by the Monthly Enterprise profile and set to Monthly Enterprise Channel.
2. **The faster update channel has the next priority**.
    - For example, if a device is included in multiple profiles through built-in channel groups, the device is managed by the profile associated with the faster update channel.

## Offboard devices from a profile

Cloud update offboards a device from a profile when the device no longer matches any profile assignment. To offboard a device, remove all group references that include the device or the signed-in user from all profiles. After the device is offboarded, it returns to the next highest-priority management source for Microsoft 365 Apps.

Exclusions are a separate control from profile assignment. Use exclusions when you want to prevent a group of users or devices from being managed by cloud update. For more information, see [Configure exclusions](/en-us/microsoft-365-apps/admin-center/cloud-update-exclusions).

## Common setup scenarios

Choose one of the following common setup scenarios to learn more:

- Pilot cloud update
- Onboard existing devices by update channel
- Move devices to another update channel

You can combine these approaches. For example, you can use built-in channel groups to onboard existing devices by update channel, and then use Microsoft Entra groups to move specific users or devices between update channels.

### 1. Pilot cloud update

Use a Microsoft Entra group to onboard a small set of users or devices first. This approach lets you validate Cloud Update before expanding to a larger rollout.

To start with a pilot group, follow these steps:

1. Create a Microsoft Entra group and add the users or devices that you want to include in the pilot.
2. In the Microsoft 365 Apps admin center, expand **Cloud Update**, and then select the profile that you want to manage.
3. On the profile page, select the **Settings** tab.
4. Select **Device selection criteria**.
5. Select **+ Add groups**, add your Microsoft Entra group, and then select **Save**.

The following screenshot shows an example of this configuration:

[![Screenshot of the Microsoft 365 Apps admin center showing the Monthly Enterprise profile Settings tab. The Device selection criteria section displays a Microsoft Entra group assigned to the profile, allowing devices in the group to be managed by the Monthly Enterprise Channel profile. Buttons to Add groups and Add channels are available above the assigned group list.](media/cloud-update/channelmgmt-figure7-dsc-pilot-sm.png)](media/cloud-update/channelmgmt-figure7-dsc-pilot-lg.png#lightbox)

If devices in the pilot group aren't already on the profile's update channel, cloud update changes their target update channel to match the profile. As you expand your deployment, add more users or devices to the Microsoft Entra group.

### 2. Onboard existing devices by update channel

Use built-in channel groups to onboard devices already on Current Channel or Monthly Enterprise Channel. This ensures that their current update channel doesn’t change. New devices discovered in inventory on these update channels are then automatically onboarded, reducing the need to manage Microsoft Entra group membership.

To onboard existing devices by update channel, follow these steps:

1. Open the Monthly Enterprise Channel profile and go to **Settings** &gt; **Device selection criteria**.
2. Select **+ Add channels**, add the Current Channel group, and then select **Save**.
3. Open the Monthly Enterprise Channel profile and go to **Settings** &gt; **Device selection criteria**.
4. Select **+ Add channels**, add the Monthly Enterprise Channel group, and then select **Save**.

The following screenshot shows an example of this configuration:

[![Screenshot of the Microsoft 365 Apps admin center showing the Monthly Enterprise profile Settings tab. The Device selection criteria section displays the built-in Monthly Enterprise Channel device collection, which contains onboarded devices assigned to the profile. Options to Add groups and Add channels are available above the device collection list.](media/cloud-update/channelmgmt-figure8-dsc-onboard-sm.png)](media/cloud-update/channelmgmt-figure8-dsc-onboard-lg.png#lightbox)

### 3. Move devices to another update channel

Use Microsoft Entra groups or built-in channel groups to move eligible devices to another update channel. Assign the group to the destination profile. Devices in the group that don't match the profile's update channel have their target update channel changed to match the profile and are managed by that profile.

The following screenshot shows an example of this configuration. The **Monthly Enterprise Channel** built-in group automatically includes devices that are already on Monthly Enterprise Channel. The **Cloud Update - Assign to Monthly Enterprise Channel** Microsoft Entra group provides a mechanism to move additional devices to Monthly Enterprise Channel by managing group membership.

[![Screenshot of the Microsoft 365 Apps admin center showing the Monthly Enterprise profile Settings tab. The Device selection criteria section includes both the built-in Monthly Enterprise Channel device collection and a Microsoft Entra group assigned to the profile. Devices from either source are managed by the Monthly Enterprise profile. Options to Add groups and Add channels are available above the assignment list.](media/cloud-update/channelmgmt-figure6-dsc-move-sm.png)](media/cloud-update/channelmgmt-figure6-dsc-move-lg.png#lightbox)
