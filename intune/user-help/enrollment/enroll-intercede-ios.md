---
source: https://learn.microsoft.com/intune/user-help/enrollment/enroll-intercede-ios
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "BL2MnqjeEjrlbt8O/nKoJKlb0Rs="
last_modified: Fri, 04 Dec 2026 08:30:21 GMT
learn_updated_at: 2026-11-15T23:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/user-help/enrollment/enroll-intercede-ios
sha256: aae179e19572c67a075890723f823965d5e08f4dbf482b9d35fff59df1a6c96c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enroll iOS or iPadOS device with Intune Company Portal and Intercede - Microsoft Intune

Enroll your device with the Intune Company Portal app to gain secure, mobile access to your organization's email, files, and apps. After your device is enrolled, it becomes *managed*. Your organization can assign policies and apps to the device through a mobile device management (MDM) provider, such as Intune.

During enrollment, you'll also install a derived credential on your device. Your organization might require you to use the derived credential as an authentication method when accessing resources, or for signing and encrypting emails.

You likely need to set up a derived credential if you use a smart card to:

- Sign in to school or work apps, Wi-Fi, and virtual private networks (VPN)
- Sign and encrypt school or work emails using S/MIME certificates

In this article, you will:

- Enroll a mobile iOS or iPadOS device with Intune Company Portal.
- Get a derived credential from your organization's derived credential provider, [Intercede](https://www.intercede.com/).

## What are derived credentials?

A derived credential is a certificate that's derived from your smart card credentials and installed on your device. It grants you remote access to work resources, while preventing unauthorized users from accessing sensitive information.

Derived credentials are used to:

- Authenticate students and employees who sign in to school or work apps, Wi-Fi, and VPN
- Sign and encrypt school or work emails with S/MIME certificates

Derived credentials are an implementation of the National Institute of Standards and Technology (NIST) guidelines for Derived Personal Identity Verification (PIV) credentials as part of Special Publication (SP) 800-157.

## Prerequisites

To complete enrollment, you must have:

- Your school or work-provided smart card
- Access to a computer or self-service kiosk where you can sign in with your smart card
- Your mobile device
- The Intune Company Portal app for iOS and iPadOS installed on your device

## Enroll device

1. Open the Company Portal app for iOS/iPadOS on your mobile device and sign in with your work account.
2. Write down the code that appears on screen.

    ![Example image of Company Portal app with onscreen message and code.](media/enroll-intercede-ios/copy-code-intercede.png)
3. Switch to your smart card-enabled device and go to https://microsoft.com/devicelogin.
4. Enter the code you previously wrote down.
5. Insert your smart card to sign in.
6. Return to the Company Portal app on your mobile device and follow the onscreen instructions to enroll your device.
7. After enrollment is complete, Company Portal will notify you to set up your smart card. Tap the notification. If you don't get a notification, check your email.

    ![Example screenshot of the Company Portal push notification on device home screen.](media/enroll-intercede-ios/action-required-in-app-intercede.png)
8. On the **Setup mobile smart card access** screen: a. Tap the link to your organization's setup instructions. If your organization doesn't provide additional instructions, you are sent to this article. b. Tap **Begin**.

    ![Example screenshot of the Company Portal Set up mobile smart card access screen.](media/enroll-intercede-ios/smart-card-info-intercede.png)
9. Switch to your smart card-enabled device or self-service kiosk and open the MyID app. Sign in with your work credentials.
10. Select the option to request your ID.
11. When asked what profile you want to use, select the option to activate with a mobile credential. A QR code appears.
12. Return to your mobile device. On the Company Portal &gt; **Get QR code** screen, tap **Continue**.

    ![Example screenshot of the Company Portal Get QR code screen.](media/enroll-intercede-ios/get-qr-code-intercede.png)
13. Tap **Use Camera** &gt; **OK**.

    ![Example screenshot of a Company Portal prompt, asking permission to allow camera access.](media/enroll-intercede-ios/allow-cp-camera-access-intercede.png)
14. Scan the image of the QR code that's on your smart card-enabled device.
15. Wait for Company Portal to finish setting up your device.
