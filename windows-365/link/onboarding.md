---
source: https://learn.microsoft.com/windows-365/link/onboarding
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "uiuOr1oxRzHaSL8SOsbVnkH5sJQ="
last_modified: Sat, 05 Dec 2026 08:16:33 GMT
learn_updated_at: 2026-11-26T18:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/link/onboarding
sha256: 6b1e90b50677135a555c2d04297e430b6bea9694727f4c9270897d6fb8a1713a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Onboard Windows 365 Link devices into your organization's environment

After [setting up your organization's environment to support Windows 365 Link](deployment-overview), you can decide how you want to onboard the devices to your organization's environment.

Windows 365 Link devices are designed for sharing. The first time a Windows 365 Link boots, it loads the Out of Box Experience (OOBE) to guide a user through a simplified process that joins the device to Entra ID and enrolls into Intune management. After this process completes, the device shows only the sign-in screen for any user to authenticate and connect to their own Cloud PC.

With the right permissions, a standard user can onboard Windows 365 Link devices using the OOBE process. Alternatively, you can choose to have admins onboard Windows 365 Link devices and complete the onboarding before delivering the devices to users. You can have admins onboard some devices and users onboard others. To help you decide, consider the following recommendations:

| Considerations | Admin driven onboarding | User driven onboarding |
| --- | --- | --- |
| The device is for multiple different users. | Yes |  |
| The device is for one user. |  | Yes |
| Users aren't allowed to join or register devices. | Yes |  |
| Devices are shipped directly to users. |  | Yes |

## Admin driven onboarding

When onboarding devices shared by multiple users, you can use an account that is designated as a [Device Enrollment Manager](/en-us/mem/intune/enrollment/device-enrollment-manager-enroll) (DEM). This account doesn't need admin privileges in the tenant but is allowed to enroll up to 1,000 devices in Intune.

A Device Enrollment Manager is still subject to the limit on the number of devices that can be joined to Entra ID. For more information, see [Join Windows 365 Link to Microsoft Entra](join-microsoft-entra). Consider increasing the **Maximum number of devices per user** to a value you expect a DEM to enroll.

Using this DEM account to onboard Windows 365 Link devices:

- Bypasses Intune enrollment restrictions for platforms and device limits that may be in place.
- Doesn't require any changes to allow personal Windows devices.
- Sets the DEM account as the primary user for the device.

To set up a DEM account to onboard Windows 365 Link devices, follow these steps:

1. Create an account to use for Windows 365 Link device onboarding.
2. Assign the required licensing (like Microsoft Entra Premium, Intune, and Windows).
3. Make sure the user has permissions to join devices to Microsoft Entra ID.
4. Add the user to the list of Device Enrollment Managers.
5. To validate connectivity, provision a Cloud PC for this DEM account.

To onboard Windows 365 Link devices using the DEM account, follow these steps:

1. Power on the Windows 365 Link.
2. Sign in with the DEM account. Follow all the authentication steps to join the device to Microsoft Entra and enroll in Intune.
3. After you're connected to the Cloud PC, disconnect and then restart the Windows 365 Link to install any available updates.
4. Shut down the Windows 365 Link.
5. The Windows 365 Link is now ready for any users in the organization to use with their own Cloud PC.

## User driven onboarding

Rather than having an administrative person onboard each Windows 365 Link, users can complete the OOBE to join them to Microsoft Entra and enroll them in Intune. Using this method:

- The user is designated as the primary user of the device.
- The Windows 365 Link appears in their list of devices (for example, in the Company Portal).
- Any user from the same organization can use the device to connect to their own Cloud PC.

To use this onboarding method, make sure each user:

- Has the required licensing (Microsoft Entra Premium, Intune, Windows and Windows 365).
- Has permissions to join devices to Microsoft Entra ID.
- Doesn't exceed the maximum number of devices that can be joined.
- Isn't blocked from Intune enrollment by any restrictions or device limits.
- Has a Cloud PC provisioned and consented to single sign-on.

To onboard Windows 365 Link devices using this method, follow these steps:

1. Deliver the Windows 365 Link to the user.
2. Power on the Windows 365 Link.
3. Sign in with the user's account. Follow all authentication steps to join the device to Microsoft Entra and enrolls it in Intune.
4. After the user connects to their Cloud PC, disconnect and then restart the Windows 365 Link to install any available updates.
5. Shut down the Windows 365 Link.
6. The Windows 365 Link is now ready for any users in the organization to use with their own Cloud PC.

If a user does not have a Windows 365 License during enrollment, then enrollment will complete successfully if the other pre-requisites are met, however they will receive an error message that their organization hasn't assigned them a license, as no Cloud PC will exist for them to connect to.
