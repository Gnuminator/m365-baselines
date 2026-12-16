---
source: https://learn.microsoft.com/intune-education/add-enrollment-managers
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "SqUs/0xr4MDSBjZEEW0FPAijH/w="
last_modified: Sat, 05 Dec 2026 20:44:58 GMT
learn_updated_at: 2026-06-12T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune-education/add-enrollment-managers
sha256: 2117e53102ad20b6acf0a1c2d13d885bea98f55714c5642b88eff3422033befa
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add enrollment managers - Intune for Education

**Applies to**:

- Windows

Give device enrollment permissions to your existing users. Users with device enrollment manager (DEM) accounts can enroll up to 1,000 Windows devices in Intune for Education.

Enrollment manager accounts are helpful in large organizations that have thousands of shared devices to enroll.

## Requirements

A DEM account requires an associated Microsoft Entra user.

Device enrollment permissions can't be used with these other enrollment methods:

- Apple Configurator with Setup Assistant
- Apple Configurator with direct enrollment
- Apple School Manager
- Apple Automated Device Enrollment

Important

On October 14, 2025, Windows 10 reached end of support and no longer receives quality and feature updates. Windows 10 is an allowed version in Intune. Devices running this version can still enroll in Intune and use eligible features, but functionality isn't guaranteed and can vary.

## Assign enrollment permissions

1. Sign in to [Intune for Education](https://intuneeducation.portal.azure.com) and go to **Enrollment Managers**.
2. Select **Add enrollment manager**.
3. Select the user that you want to assign permissions to. If you know the name of the user, you can search for them in the search field.
4. Choose **Select**.

## Remove enrollment permissions

1. From **Enrollment Managers**, select a user name in the device enrollment manager accounts list.
2. Select **Remove enrollment permissions**.
3. Select **Remove** to confirm. Removing a device enrollment manager doesn't affect enrolled devices.
