---
source: https://learn.microsoft.com/intune/user-help/unenrollment/unenroll-ios
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "dcuDW/fQwGV5mg4g50v24pH+4fI="
last_modified: Tue, 08 Dec 2026 23:40:01 GMT
learn_updated_at: 2026-12-08T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/user-help/unenrollment/unenroll-ios
sha256: eb9fd7e2a7f99465463b5cdaaf7205f5b6b6d13e281db0f96a06a525f145bd27
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Remove Your iOS Device from Intune - Microsoft Intune

You can use the Company Portal app for iOS to remove an Intune-enrolled device so that it's no longer managed by your organization. After you remove the device:

- The device is removed from Company Portal.
- You lose access to internal file shares and websites from your device.
- You lose access to school or work apps from your device.
- You might be blocked from connecting to your organization's network by using Wi-Fi or virtual private network (VPN).
- Work or school email profiles are removed from the device.
- You can't install apps for the device from the Company Portal anymore.
- Changes to device settings, such as disabling the camera or requiring a certain password length, are no longer required.

## Remove a device

Follow these steps to remove a device you no longer need for work or school from Intune.

1. Sign in to the Company Portal app and select **Devices**.
2. Select the device you want to remove. If you only have one device, skip to step 3.
3. Next to **Rename**, select the ellipses menu. Then select **Remove device** &gt; **Remove**.

    ![Screenshot of the Company Portal app Devices screen, showing options after user selected Remove, showing Remove Device button, Factory Reset button, and Cancel button.](media/remove-enrollment-ios/cp_ios_unenroll_after_1804_001.png)

    ![Screenshot of the Company Portal app Devices screen, showing options after user selected Remove Device, showing red highlighted Remove button, and blue highlighted Learn More and Cancel buttons.](media/remove-enrollment-ios/cp_ios_unenroll_after_1804_002.png)

## Remove data collected by the Company Portal app

There are three places the Company Portal app stores local data on your device.

- **Information logs**: Standard app activity data that Microsoft collects, such as how long the app was open or if it crashed, is automatically erased when you remove the device from the Company Portal.
- **Apple analytics**: Standard app crash activity data that Apple collects. This information can only be removed by resetting your device back to factory settings. This action erases all personal information on your device. To do this, open **Settings** &gt; **General**. Select the **Transfer or Reset** option, and then select **Erase All Content and Settings**.
- **Keychain**: Your device stores your passwords and other information used for sign-ins in your Keychain. Microsoft apps share your sign-in information across any Microsoft-developed apps that you have on your device, including Microsoft Outlook and Microsoft Authenticator. Like Apple analytics, this information can only be removed by resetting your device back to factory settings. This action erases all personal information on your device. To do this, open **Settings** &gt; **General**. Tap the **Transfer or Reset** option, and then select **Erase All Content and Settings**.
