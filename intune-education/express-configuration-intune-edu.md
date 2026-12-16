---
source: https://learn.microsoft.com/intune-education/express-configuration-intune-edu
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Djvaq/WSie+dYh3HL9ZJmwHMJ28="
last_modified: Sat, 05 Dec 2026 20:45:08 GMT
learn_updated_at: 2026-06-12T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune-education/express-configuration-intune-edu
sha256: 58488b8398e570290d86daa30befd5b9316fa3917672fbfd2ba7e5db5c95a11b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Express Configuration - Intune for Education

**Applies to**:

- iOS
- Windows

Important

On October 14, 2025, Windows 10 reached end of support and no longer receives quality and feature updates. Windows 10 is an allowed version in Intune. Devices running this version can still enroll in Intune and use eligible features, but functionality isn't guaranteed and can vary.

Use Express Configuration in the [Intune for Education portal](https://intuneeducation.portal.azure.com) to assign settings and apps to users and devices. Many Windows and iOS settings are preconfigured with Microsoft-recommended values, and recommended apps are preselected. Adjust any defaults as needed for your school.

Return to Express Configuration any time you want to make changes to a group's settings or apps.

## Step 1: Launch Express Configuration

To get the most out of Express Configuration, make sure you sync your school data, or the groups you created, in Microsoft Entra ID before you begin.

1. Sign into Intune for Education.
2. Go to **Express configuration**, and then select **Get started**.
3. Optionally, you can go to the School Data Sync website to sync your school's records with Intune for Education. When you're done, or to skip, select **Continue to set up Intune for Education**.

## Step 2: Select a group to configure

In this step, select the group you want to configure. Then select **Next**.

Your Intune for Education subscription includes some precreated groups. Intune for Education populates these groups with information from school records. These groups are:

- All devices
- All users

If you use School Data Sync (SDS) to import your school's records, these groups are also included:

- All teachers
- All students

Select the **All Users** group first. Use this group to assign the settings that all users must have. For example, password requirements and pop-up restrictions are likely the same for all users.

When you configure a top-level group, its subgroups inherit all of its settings.

## Step 3: Select apps

Tip

If iOS configurations aren't available when you launch Express Configuration, you need to upload or renew your Apple MDM Push Certificate, and add an enrollment program token. For more information and steps, see [Add an MDM push certificate](setup-ios-device-management#add-an-mdm-push-certificate).

1. Select one or more apps to assign. You can add the following app types to devices:

    - Web apps (for iOS and Windows)
    - Windows apps
    - iOS apps
2. For each app you select, choose the **Assignment type**. Your options:

    - **Available**
    - **Required**

    When you're ready to apply the assignments, select **Next**. The selected apps are immediately assigned to the group. Intune for Education also shows the most popular Microsoft Store apps for teachers and students.

## Step 4: Select settings

Express Configuration shows you common settings for devices and users. Settings are separated into OS-specific categories: Windows settings and iOS settings.

The default settings are preset with recommended values. Select **Next** without making any changes to keep the recommendations, or adjust the settings to align with your organization's needs. Settings are immediately applied to your group.

Change Express Configuration selections at any time to fit your school's changing policies. For more customization in Intune for Education, view the full list of [Windows](all-edu-settings-windows) and [iOS](all-edu-settings-ios) device settings.

## Step 5: Review settings

1. Review your app and settings selections. Select **Back** to make changes.
2. When your review is complete, select **Save**.
