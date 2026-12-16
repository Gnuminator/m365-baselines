---
source: https://learn.microsoft.com/intune/user-help/enrollment/enroll-aosp
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "OseS26kcYrIB6fD0/7YYJThi2DI="
last_modified: Fri, 04 Dec 2026 08:30:20 GMT
learn_updated_at: 2026-04-16T16:28:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/user-help/enrollment/enroll-aosp
sha256: 02f3e61d2ff13782a3ff356fd4c0d5909c9ef19a8adf14f1db92976a1d9812fc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enroll AOSP device with Microsoft Intune app - Microsoft Intune

Enroll your corporate-owned AOSP device to get secure, mobile access to your organization's internal resources. This article describes the enrollment requirements and steps for AOSP devices.

## Prerequisites

AOSP devices must meet the following requirements to enroll:

- New or factory-reset
- Running Android 10.0 or later
- Corporate-owned (not a personal device)
- [A supported device](../../fundamentals/ref-supported-platforms#android)

Additionally, you need the enrollment QR code that's provided by your organization.

## Enroll device

Complete these steps to set up and enroll your device.

1. Turn on your new or factory-reset device.
2. If prompted to, connect to Wi-Fi. Then tap **NEXT**.
3. When you receive the QR code, stop. Then make sure that:

    - The QR code comes from a trusted source, via a trusted channel.
    - You're enrolling your device into the right organization.
4. Scan the QR code.
5. Follow the onscreen prompts to enroll your device.
6. If prompted to, review the device terms and conditions. Then select **ACCEPT & CONTINUE**.
7. The Microsoft Intune app opens. The next step depends on the type of device you're using. Complete the step that matches the screen shown on your device:

    - Tap **START** to begin enrollment.
    - Sign in with your work account.
        1. Enter your email, and then tap **NEXT**.
        2. Enter your password, and then tap **SIGN IN** to begin enrollment.
8. When you see the message that your device is ready, tap **DONE**.

If after enrolling you have trouble accessing your organization's resources, go to the Microsoft Intune app to verify that all of your device settings meet your organization's requirements. For more information about checking compliance, see [Check compliance on your AOSP device](../compliance/validate-compliance-aosp).
