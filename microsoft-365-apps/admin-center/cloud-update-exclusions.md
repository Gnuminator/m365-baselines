---
source: https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-exclusions
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "zDT3g7+pT+xz62okLr51A45EOWo="
last_modified: Fri, 04 Dec 2026 07:12:30 GMT
learn_updated_at: 2026-06-15T07:15:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/admin-center/cloud-update-exclusions
sha256: 04c0d7cbc76889f4c66fdabe362581b0c9e0cd43dc50d8df2e65255b1b789935
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure exclusions for cloud update - Microsoft 365 Apps

Note

The [new profile assignment and channel experience](/en-us/microsoft-365-apps/admin-center/cloud-update-enhancements#new-profile-assignment-and-channel-experience) is rolling out gradually and might not be available in your tenant right away. If this experience isn’t available in your tenant, see [Channel to profile mapping](/en-us/microsoft-365-apps/admin-center/cloud-update-old-overview#channel-to-profile-mapping) and [Switch device update channel](/en-us/microsoft-365-apps/admin-center/inventory#switch-device-update-channel) for profile assignment and channel management.

Exclude groups allow you to exclude specific users or devices from cloud update management. Use exclusions when devices shouldn't be managed by any cloud update profile, even if the devices or users are included through profile assignment. Exclude groups take the highest priority.

This article explains how exclude groups work, how they differ from profile assignment, and when to use them with cloud update deployment.

## Understand exclude groups

Exclude groups are configured at the tenant level and apply to all cloud update profiles. When a device or user is included in an exclude group, cloud update excludes the device from profile management instead of evaluating it for assignment to a profile.

This behavior is different from not including a device or user in profile assignment. If a device or user isn't included in profile assignment, the device isn't onboarded to that profile. However, the device can still be onboarded later if it's added to another assigned group or matches a built-in channel group. If a device or user is included in an exclude group, cloud update doesn't manage the device from any profile until the exclusion no longer applies.

- Exclude groups require Microsoft Entra groups. Review [group requirements](/en-us/microsoft-365-apps/admin-center/cloud-update-requirements#microsoft-entra-groups-requirements).
- Exclude groups apply across all profiles, not to a single profile.
- Cloud update evaluates group membership at least once per day.
- Excluded devices appear as excluded in Inventory within 24 hours. To confirm that a device was excluded, review the Cloud Update Status column.

## Configure exclude groups

To add or update an exclude group, follow these steps:

1. Sign in to the Microsoft 365 Apps admin center with an account that has permission to manage cloud update.
2. In the left navigation, expand **Cloud Update**, and then select **Settings**.
3. On the Settings page, select **Exclude groups**.
4. Select **Exclude specific groups of devices and/or users**.
5. Select **+ Add group to list**.
6. In the flyout, add the Microsoft Entra group that contains the users or devices that you want to exclude, and then select **Add to list**.
7. Select **Save**.

## Common scenarios

### Exclude devices that must stay outside cloud update management

Use an exclude group when specific devices must remain outside cloud update management, even if those devices are included in profile assignment. This approach is useful for devices that are managed through a separate update process or that must remain on an update channel that cloud update doesn't currently support.

For example, Contoso has 100 non-persistent virtual machines running Monthly Enterprise Channel in a virtual desktop environment. These virtual machines receive updates through a monthly image update process. The Monthly Enterprise Channel built-in group is assigned to the Monthly Enterprise profile, which would otherwise onboard all devices on that channel. To prevent cloud update from managing the virtual machines, the admin adds them to a Microsoft Entra group and then adds that group to the exclude groups list. As a result, cloud update doesn't manage those virtual machines.
