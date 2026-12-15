---
source: https://learn.microsoft.com/microsoftteams/devices/mtra-panels-deploy
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "BoeObDiMzdeEyugdMv8axBqEfoE="
last_modified: Fri, 04 Dec 2026 08:58:42 GMT
learn_updated_at: 2025-11-26T03:45:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/devices/mtra-panels-deploy
sha256: 15358295a57395c0de7b07ba30802fa51f22440e25f367e041f91b34d4786dbb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Deploy Teams Rooms on Android and Teams panels - Microsoft Teams

This article gives you an overview of how to deploy Teams panels and Microsoft Teams Rooms on Android using Conditional Access and Intune.

Important

Device Administrator has been deprecated for Teams Android devices. Devices running the latest firmware will enroll using AOSP (Android Open Source Project) Device Management, follow the instructions to configure [AOSP Device Management enrollment](/en-us/microsoftteams/devices/teams-aosp-enrollment).

## Conditional Access

Conditional Access is a Microsoft Entra feature that helps you to ensure devices accessing your Office 365 resources are properly managed and secure. If you apply Conditional Access policies to the Teams service, all devices including Teams phones, Teams displays, Teams panels, and Microsoft Teams Rooms on Android need to be enrolled into Intune and their settings need to comply with your organizational policies. If the device isn't enrolled into Intune, or if its enrolled, but its settings don't comply with your policies, Conditional Access prevents a user from signing in or using the Teams app on the device.

Typically, compliance policies defined within Intune are assigned to groups of users. This means that if you assign an Android compliance policy to user@contoso.com, that policy applies equally to their Android smartphone and to any Android-based Teams device that user@contoso.com signs into.

If you use Conditional Access, which requires Intune enrollment to be enforced, in your organization, there are a couple things you need to set up to allow for a successful Intune enrollment:

- **Intune license** The user signing into the Teams device must be licensed for Intune. As long as the Teams device is signed in to a user account that has a valid Intune license, the device is automatically enrolled in Microsoft Intune as part of the sign in process.
- **Configure Intune** You must have a properly configured Intune tenant set up for Android Device Administrator enrollment.

Teams Android-based devices including Teams panels and Teams Rooms on Android are managed by Intune using Android Device Administrator (DA) management.

## Configure Intune to enroll Teams Android-based devices

Customers must enroll their devices using Android Device Administrator. Before devices can be enrolled into Intune, there are a few basic steps to perform. If you're already managing devices with Intune today, you probably have already done all these things. If not, here's what to do:

Note

- If tenant admins want common area phones to be enrolled into Intune, they need to add an Intune license to the account and follow the steps for Intune enrollment.
- If the user account used to sign into a Teams device isn't licensed for Intune, Intune compliance policies and enrollment restrictions need to be disabled for the account.
- If the user account used to sign into a Teams device is licensed for Intune, the Teams device will be automatically enrolled in Intune.

1. Set Intune MDM (mobile device management) Authority.

    If you've never used Intune before, you need to set the MDM authority before you can enroll devices. For more information, see [Set the mobile device management authority](/en-us/mem/intune/fundamentals/mdm-authority-set). This is a one-time step that has to be done upon creating a new Intune tenant.
2. Enable Android device administrator enrollment.

    Android-based Teams devices are managed as device administrator devices with Intune. Device administrator enrollment is off by default for newly created tenants. See [Android device administrator enrollment](/en-us/mem/intune/enrollment/android-enroll-device-administrator).
3. Assign licenses to users.

    Users of Teams devices enrolling to Intune must be assigned a valid Intune license. For more information, see [Assign licenses to users so they can enroll devices in Intune](/en-us/mem/intune/fundamentals/licenses-assign).
4. Assign Device Administrator compliance policies.

    1. Create an Android Device Administrator compliance policy.
    2. Assign it to the Microsoft Entra group that contains the users that are signing into the Teams devices. See [Use compliance policies to set rules for devices you manage with Intune](/en-us/mem/intune/protect/device-compliance-get-started).
