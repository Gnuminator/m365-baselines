---
source: https://learn.microsoft.com/intune-education/take-a-test-profiles
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "YUvtNEc1Ca/kCPPnCOSC94vnI5A="
last_modified: Sat, 05 Dec 2026 20:45:14 GMT
learn_updated_at: 2026-06-12T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune-education/take-a-test-profiles
sha256: 36d64d74577f085cfd4dc086bf3789d23e41620a4bf92aab7006ecf9f8cd4676
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add a Take a Test profile in Intune for Education - Intune for Education

**Applies to**:

- Windows

Important

On October 14, 2025, Windows 10 reached end of support and no longer receives quality and feature updates. Windows 10 is an allowed version in Intune. Devices running this version can still enroll in Intune and use eligible features, but functionality isn't guaranteed and can vary.

Securely administer online tests on your classroom devices by using the *Take a Test* app. This article describes how to create a Take a Test profile and assign it to groups in Intune for Education. The profile creates an assessment link on the device's sign-in screen so that students can easily access the test on test day.

## Take a Test features

When a student launches a test, their desktop locks and the Take a Test app opens in a new window. Take a Test clears the system's clipboard so that students can't copy and paste content.

When a test is active, test takers can't:

- Visit other websites.
- Open or access other apps.
- Change settings.
- Extend the display.
- See notifications.
- Receive app and OS updates.
- Receive text suggestions, unless allowed by school or IT administrator.
- Use Cortana.
- Share, print, or record device screens, unless allowed by school or IT administrator.

Some device features, such as narrator and other assistive technology, remain fully functional while students take a test. For more information about Take a Test features, supported testing scenarios, and technical details, see:

- [Windows for Education - Take a Test technical reference](/en-us/education/windows/take-a-test-app-technical)
- [Windows for Education - Take tests and assessments](/en-us/education/windows/take-tests-in-windows)
- [Windows for Education - Configure Take a Test in kiosk mode](/en-us/education/windows/edu-take-a-test-kiosk-mode)

## Take a Test profile setup

Follow these steps to set up and assign a Take a Test profile to a group in Intune for Education.

1. Sign in to [Intune for Education](https://intuneeducation.portal.azure.com/).
2. Go to **Groups**. Select the group that's receiving the test.
3. Expand **Settings** and select **Windows device settings**.
4. Expand the **Take a Test profiles** category and select **Assign new Take a Test profile**.
5. Enter profile details:
    - **Profile name**: Enter a descriptive name for your Take a Test profile. Students don't see the profile name.
    - **Account name**: Enter the local guest account name used for testing. The account name appears on the local guest account tile on the device's sign-in screen. Students select the tile to launch the test.
    - **Assessment URL**: Enter the URL for the test.
    - **Description**: Enter an optional description for the Take a Test profile. Students don't see the profile description. It only appears in Intune.
6. Configure the profile settings.
    - **Require printer connection**: Students can only access the Take a Test app from devices that are connected to a printer. This setting also makes the app's **Print** button available to students.
    - **Allow screen capture**: Students and teachers can use screen capture and screen recording tools in the Take a Test app. Teachers can use these tools to see what students are doing in the app.
    - **Allow text suggestions**: Students can see text suggestions when using the Take a Test app.
7. Select **Create and assign profile**. The profile is added to your Take a Test profiles list.
8. Select the profile to assign it to your group.
9. Select **Save** to save all Windows setting changes.
