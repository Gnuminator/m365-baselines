---
source: https://learn.microsoft.com/intune/user-help/enrollment/enroll-intune-app-android
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "IPpPvfx3T4FuTkh3k8FqLtZvyxY="
last_modified: Fri, 04 Dec 2026 08:30:22 GMT
learn_updated_at: 2026-11-16T23:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/user-help/enrollment/enroll-intune-app-android
sha256: 3fcc4a4da4619ead4eb16677066ba87dd83f6897eb9a18c7b186abca354891de
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enroll corporate device with Microsoft Intune app - Microsoft Intune

Enroll your corporate-owned Android device to get secure access to work email, apps, and other data that your organization makes available. The Microsoft Intune app supports corporate-owned devices running Android 8.0 and later. It is automatically installed on new and factory-reset devices during enrollment.

There is more than one way to enroll a device for work or school. Your organization should let you know which option to use.

- Near Field Communication (NFC)
- Token
- QR Code
- Google Zero Touch

## Enroll device

Complete these steps to set up and enroll your device.

Note

The Android version or device manufacturer might require you to complete additional steps that aren't covered in this procedure. The colors and text you see in the screenshots might also appear different on your device.

1. Turn on your new or factory-reset device.
2. On the **Welcome** screen, select your language. If your workplace or school instructs you to enroll with a QR code or NFC, do that now. Your options:

    - NFC: Tap your NFC-supported device against a programmer device to connect to your organization's network. Follow the onscreen prompts. When you reach the screen for Chrome's Terms of Service, continue to step 5.
    - QR code: Complete the steps in QR code enrollment.

    If they instruct you to use another method, continue to step 3.
3. Connect to Wi-Fi and tap **NEXT**. Follow the step that matches your enrollment method.

    - Token: When you get to the Google sign-in screen, complete the steps in Token enrollment.
    - Google Zero Touch: After you connect to Wi-Fi, your organization can recognize your device. Continue to step 4 and follow the onscreen prompts until setup is complete.
4. Review the terms from Google. Then tap **ACCEPT & CONTINUE**.
5. Review Chrome's Terms of Service. Then tap **ACCEPT & CONTINUE**.
6. On the sign in screens, sign in with your work or school account.

    a. Enter your email and tap **Next**. b. Enter your password and tap **Sign in**.
7. Depending on your organization's requirements, you might be prompted to update settings, such as screen lock or encryption. If you see these prompts, tap **SET** and follow the onscreen instructions.
8. To install work apps on your device, tap **INSTALL**. After installation is complete, tap **NEXT**.
9. Tap **START** to open the Microsoft Intune app and register your device.
10. Tap **SIGN IN** and then tap **NEXT** to begin registration. When you see the message that registration is complete, tap **DONE**.
11. When you see the message that your device is ready, tap **DONE**.

If you have trouble accessing your organization's resources, you might need to update other settings on your device. Sign in to the Microsoft Intune app to check for required updates.

## QR code enrollment

Scan your company-provided QR code.

1. On the **Welcome** screen, tap the screen five times to start QR code setup.
2. Follow any onscreen instructions to connect to Wi-Fi.
3. If your device doesn't have a QR code scanner, the setup screens show the installation progress for a scanner. Wait for installation to complete.
4. When prompted, scan the enrollment profile QR code that your organization gave you.
5. Return to Enroll device step 4 to continue setup.

## Token enrollment

Enter your company-provided token.

1. On the Google sign-in screen, in the **Email or phone** box, type **afw#setup**. Tap **Next**.
2. Choose **Install** for the **Android Device Policy** app. Continue through the installation. Depending on your device, you might need to review and accept other terms.
3. On the **Enroll this device** screen, select **Next**.
4. Select **Enter code**.
5. On the **Scan or enter code** screen, type in the code that your organization gave you. Then select **Next**.
6. Return to Enroll device step 4 to continue setup.

## Sign in with your Google Workspace account

Your organization might also require Google Workspace authentication on a corporate-owned fully managed device, a corporate-owned device with a work profile, or a personally owned device with a work profile. This is separate from the Microsoft work or school account sign-in during enrollment.

1. Open the **Sign in with your work account** prompt on your device.
2. Add your managed Google Account from your organization's Google Workspace domain, and complete authentication.

Until you complete authentication, the Gmail app, if installed, is disabled. If you don't know which Google Workspace account to use, contact your IT support person.
