---
source: https://learn.microsoft.com/intune-education/about-group-settings-edu
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "m4VLcjvkPhFzZkPKtb9GTv0SEJU="
last_modified: Sat, 05 Dec 2026 20:44:55 GMT
learn_updated_at: 2026-06-12T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune-education/about-group-settings-edu
sha256: 6e2d616d8e9b93e05961339c91a094b55f5100a2a57d40952225dbd7b187b090
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# What are group settings? - Intune for Education

**Applies to**:

- iOS
- Windows

Use group settings to manage how students, teachers, and devices work in your school.

Settings that you assign to users follow the users no matter what devices they use. Similarly, settings that you assign to devices follow the devices, no matter who uses them.

Settings apply to Intune for Education groups. Since groups are set up as hierarchies, with one group above another, all settings you apply to a group are inherited by its subgroups. Inheritance makes it easier to apply settings to large groups of users and devices. For more information, see [What is settings inheritance?](settings-inheritance)

You can manage group settings in Intune for Education in two ways:

- **Express Configuration**: Configure a selection of the most commonly used school settings. Go to **Express Configuration** for a guided setup where you can select and assign group settings. Settings are preconfigured to Microsoft-recommended values but can be changed to fit your school's policies.
- **Groups**: Configure all settings for any group of devices or users. Go to **Groups** and select a group to see the full list of available settings. For more information about available settings, see:

    - [All Windows device settings](all-edu-settings-windows)
    - [All iOS device settings](all-edu-settings-ios)

## Configure Express Configuration settings

Use Express Configuration when:

- You're getting started in the portal.
- You want to make quick changes.

For a detailed look at the Express Configuration steps, see [Express Configuration in Intune for Education](express-configuration-intune-edu).

## Configure settings in Groups

From this page, you can see all available settings categories and configuration options.

1. Sign in to [Intune for Education](https://intuneeducation.portal.azure.com).
2. Go to **Groups**.
3. Select the group you want to configure.
4. Select **Settings** and then select the type of settings you want to configure. Your options:

    - **Windows device settings**
    - **iOS device settings**
5. Select a settings category, such as **Accounts and sign-in** or **Device restrictions** to see all available settings.
6. Modify the settings as needed. Settings you leave unchanged aren't managed by Intune for Education, and devices keep their default OS behavior for those settings.
7. Select **Save**. Settings are automatically updated on all devices in the group.

## Can I ever have settings that don't work together?

Yes. Two types of conflicts can happen:

- Peer-group conflict: A user or device belongs to two groups that have different values for the same setting. For example, if Esperanza is in both *6th Grade* and *Earth Science*, and each group assigns a different homepage, Intune flags the conflict. Review the [settings errors report](what-are-reports) and see [Troubleshoot groups](troubleshoot-groups-intune-for-edu) to resolve it.
- Inheritance conflict: A subgroup inherits a setting from its parent group that's too broad or too restrictive for that subgroup. You can override it by configuring the subgroup directly. For more information, see [Settings inheritance](settings-inheritance).
