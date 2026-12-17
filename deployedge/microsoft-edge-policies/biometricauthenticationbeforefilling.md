---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/biometricauthenticationbeforefilling
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "Le4QBwtZID03uJhZZv4htvgNqLo="
last_modified: Sun, 06 Dec 2026 11:36:28 GMT
learn_updated_at: 2026-11-03T06:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/biometricauthenticationbeforefilling
sha256: deb74edd4c2c1bb03b56744d3bbc03c000d7614aff4550e483410f08204fbced
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation BiometricAuthenticationBeforeFilling

## Enable Device authentication for password autofill

## Supported versions

- Windows: Not supported
- macOS: Not supported
- Android: ≥ 134
- iOS: ≥ 140

## Description

This policy controls whether users must authenticate with their device password, biometric authentication, or PIN before autofilling saved passwords in web forms. Enabling this setting adds an extra layer of privacy by ensuring only authorized users can use stored credentials.

The feature helps users add an extra layer of privacy to their online accounts by requiring device authentication (as a way of confirming the user's identity) before the saved password is auto filled into a web form. This ensures that nonauthorized persons can't use saved passwords for autofill.

If you enable this policy, the 'Require biometric or PIN' will be enabled and users would be asked to enter their device biometric or PIN while using password autofill. Users can't change it in Microsoft Edge Android.

If you disable or don't configure this policy, the user can turn on/off device authentication when autofilling. By default, the 'Require biometric or PIN' will be disabled and autofill won't have any authentication flow.

True = "Require Biometric or PIN" is mandatory before autofill

False = "Require Biometric or PIN" is optional before autofill

## Supported features

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes
- Per Profile: No
- Applies to a profile that is signed in with a Microsoft account: Yes

## Data type

- Boolean

## Android information and settings

- Preference Key name: BiometricAuthenticationBeforeFilling
- Example value:

```
true
```

## iOS information and settings

- Preference Key name: BiometricAuthenticationBeforeFilling
- Example value:

```xml
<true/>
```
