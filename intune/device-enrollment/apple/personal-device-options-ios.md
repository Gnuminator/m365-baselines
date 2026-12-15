---
source: https://learn.microsoft.com/intune/device-enrollment/apple/personal-device-options-ios
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "8Q+53A31o54jOsp/qHTvw5UyMv4="
last_modified: Fri, 04 Dec 2026 08:29:17 GMT
learn_updated_at: 2026-11-12T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-enrollment/apple/personal-device-options-ios
sha256: f8090708585767d0433b9e042166aaa0f9173dc829e74abe480efdd37be1d5f1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Overview of Apple device enrollment in Microsoft Intune - Microsoft Intune

*Apple device enrollment* lets employees and students enroll new and existing personal devices for work or school. It unlocks essential iOS/iPadOS management capabilities for you in the Microsoft Intune admin center, while also protecting the personal data of employees and students. This article provides an overview of the Apple device enrollment features and functionality supported by Microsoft Intune.

## App or web based enrollment

Device enrollment supports an app based enrollment experience and web based enrollment experience. In the admin center, your device enrollment options are:

- **Device enrollment with Company Portal**
- **Web based device enrollment**

Create an enrollment policy in the admin center to select and configure enrollment types. Go to **Devices** &gt; **By platform** &gt; **iOS/iPadOS** &gt; **Device onboarding** &gt; **Enrollment** and select **Enrollment types**.

Web-based enrollment utilizes just in time (JIT) registration with the Apple single sign-on (SSO) extension to facilitate Microsoft Entra registration within the employee's work apps and reduce the number of times they have to authenticate. We recommend web enrollment using JIT registration with SSO as the most secure enrollment method for device attestation. We also recommend enabling web-based enrollment for devices because it doesn't require employees and students to install the Company Portal app. Post-enrollment functionality remains the same as with app-based enrollment. To enable JIT registration in enrollments, [create a device configuration profile with an SSO app extension policy](setup-web-based-ios#step-1-set-up-just-in-time-registration).

The following table provides details about app and web-based enrollment.

| Specification | App-based enrollment | Web-based enrollment |
| --- | --- | --- |
| Supported version | iOS/iPadOS 14 and later | iOS/iPadOS 15 and later |
| BYOD and personal devices | ✔️ | ✔️ |
| Device associated with single user | ✔️ | ✔️ |
| Device reset required | ❌ | ❌ |
| Enrollment initiated by device user | ✔️ | ✔️ |
| Supervision | ❌ | ❌ |
| Just-in-time registration | ✔️ | ✔️ |
| Required apps | Intune Company Portal app for iOS  Microsoft Authenticator | Microsoft Authenticator |
| Enrollment location | App-based enrollment takes place in the Company Portal app, Safari, and device settings app. | Web-based enrollment takes place in Safari and the device settings app. |

## Supported settings

Microsoft Intune supports a subset of device management options for devices enrolled via Apple device enrollment. If a pre-existing configuration profile is applied to a device, only the settings supported by Apple device enrollment take effect.

## User experience

Employees and students can access management options for their personal devices in the Intune Company Portal app or on the Company Portal website. Supported actions include:

- Rename
- Remove
- Remote lock
- Check status

Note

The *rename* action that's available to device users changes the display name in Company Portal. It doesn't rename the device in the Microsoft Intune admin center.

For more information about how employees and students can access these actions in the web version, see [Using the Intune Company Portal website](../../user-help/company-portal/website).

## Certificates

This enrollment type supports the Automated Certificate Management Environment (ACME) protocol. When new devices enroll, the management profile from Intune receives an ACME certificate. The ACME protocol provides better protection than the SCEP protocol against unauthorized certificate issuance through robust validation mechanisms and automated processes, which helps reduce errors in certificate management.

Devices that are already enrolled do not get an ACME certificate unless they re-enroll into Microsoft Intune. Acme is supported on devices running:

- iOS 16.0 or later
- iPadOS 16.1 or later

This capability is also supported in [GCC High tenants](../../fundamentals/government-service).

## Known issues and limitations

Intune enrollment with Apple device enrollment has the following known issues and limitations.

- Due to Apple restrictions, device users going through web based device enrollment must download the management profile in Safari.
- Just like Company Portal enrollment, once the management profile downloads, users have a limited amount of time to go to the Settings app and install the profile. If they wait too long, they must download the management profile again to continue.
- Device users may be unable to access work apps if they try signing in on their newly enrolled device while Microsoft Authenticator is still trying to deploy. Users should wait a few minutes while Authenticator catches up with the Intune service, and then try to sign in to their work app again.
- Web-based device enrollment can be used without JIT registration. We recommend using the web version of Company Portal instead of Company Portal for iOS to deploy apps to the device. If you are planning to use the Company Portal app for app deployment, MS Authenticator and the SSO extension policy must be sent to the device post web enrollment.
- There is a known issue with web-based enrollment and JIT registration that prevents the Company Portal app from recognizing enrolled devices. When a user tries to sign in to Company Portal for iOS on a device that doesn't have the SSO extension policy, Company Portal is unable to determine that the device has been enrolled. We are actively working to resolve this issue. To avoid this issue, we recommend deploying the SSO extension policy to enrolling devices. Or, as a temporary workaround, you can deploy a web clip for the web version of Company Portal, as described under [Best practices for web enrollment](setup-web-based-ios#best-practices).
