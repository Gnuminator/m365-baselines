---
source: https://learn.microsoft.com/security/zero-trust/manage-devices-with-intune-app-protection
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "5bkS/UvQ3kgMladBriO5B2HpRMQ="
last_modified: Fri, 04 Dec 2026 08:56:20 GMT
learn_updated_at: 2026-04-08T22:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/manage-devices-with-intune-app-protection
sha256: 26981e4a45fe9f2d1dcc0b3aa07261096fba952c8b236938bb4579e996d24e66
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 1. Implement App Protection Policies

Microsoft Intune app protection policies, sometimes referred to as Mobile Application Management (MAM), protect corporate data even if a device itself is not managed. This allows you to enable bring-your-own (BYO) and personal devices at work where users might be reluctant to "enroll" their device into management. App protection policies ensure corporate data in the apps you specify can't be copied and pasted to other apps on the device.

[![Steps for creating App Protection Policies to separate organization and personal data on a device.](media/devices/intune-app-steps.png)](media/devices/intune-app-steps.png#lightbox)

In this illustration:

- With app protection policies, Intune creates a wall between your organization data and personal data. The app protection policies define which apps are allowed to access your data.
- If a user signs in with their organization credentials, Intune applies a policy at the app layer to prevent copy and paste of your organization data to personal apps and to require PIN access to this data.
- After creating an app protection policy, you enforce data protection with a Conditional Access policy.

This configuration greatly increases your security posture with almost no impact on the user experience. Employees can use apps like Microsoft Office and Microsoft Teams, that they know and love, while at the same time your organization can protect the data contained within the apps and devices.

If you have custom line-of-business applications that need protection, currently you can use the app wrapping tool to support using app protection policies with these applications. Or, you can integrate using the Intune App SDK. When your app has app protection policies applied to it, it can be managed by Intune and is recognized by Intune as a managed app.

For more information about protecting your line-of-business applications using Intune, see [Prepare apps for mobile application management with Microsoft Intune](/en-us/mem/intune-service/developer/apps-prepare-mobile-application-management).

## Configuring mobile app protection

This guidance is tightly coordinated with the recommended [Zero Trust identity and device access policies](zero-trust-identity-device-access-policies-overview). After you create the mobile app protection policies in Intune, work with your identity team to configure the Conditional Access policies in Microsoft Entra ID that enforce mobile app protection.

This illustration highlights the two policies (also described in the table following the illustration).

[![Highlighted Zero Trust identity and device access policies to enforce mobile app protection.](media/devices/identity-device-starting-point.svg)](media/devices/identity-device-starting-point.svg#lightbox)

To configure these policies, use the recommended guidance and settings prescribed in [Zero Trust identity and device access policies](zero-trust-identity-device-access-policies-overview). The following table links directly to the instructions for configuring these policies in Intune and Microsoft Entra ID.

| Policy | More information | Licensing |
| --- | --- | --- |
| [Apply application protection policies for data protection](zero-trust-identity-device-access-policies-common#app-protection-policies) | One Intune App Protection policy per platform (Windows, iOS/iPadOS, Android). | Microsoft 365 E3 or E5 |
| [Require approved apps and app protection](zero-trust-identity-device-access-policies-common) | Enforces mobile app protection for phones and tablets using iOS, iPadOS, or Android. | Microsoft 365 E3 or E5 |
