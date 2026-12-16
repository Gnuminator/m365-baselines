---
source: https://learn.microsoft.com/intune/user-help/compliance/validate-compliance-intune-app-android
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "M6anuvBytNn3Kb5VO15rH8hay+E="
last_modified: Fri, 04 Dec 2026 08:30:16 GMT
learn_updated_at: 2026-11-12T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/user-help/compliance/validate-compliance-intune-app-android
sha256: d7e3a5fbeb79e101ef79aade8c5a81255c9061ce917bd2e52286e20389903e4e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Check status in Microsoft Intune app for Android - Microsoft Intune

*Applies to Microsoft Intune app for Android*

Use the Microsoft Intune app for Android to remotely check the status of a device, and confirm or resolve access issues caused by noncompliant settings.

During a status check, the Intune app assesses the *device settings status* on an enrolled device, and reports whether or not the settings are compliant with your organization's requirements. If your device doesn't meet requirements, your organization may limit or restrict it from accessing internal resources. When applicable, the status provides information about how to maintain or regain access.

## Check status

To check the status of a device:

1. Open the Microsoft Intune app for Android.
2. Tap **Devices**, and then select your device.

The status is shown under **Device settings status**. The **Last checked** timestamp shows the date and time the last check occurred.

## Status descriptions

The Intune app reports the following status:

- **Compliant**: Your device is allowed to access work or school resources.
- **This device will soon be unable to access company resources**: Your device is allowed to access work or school resources, but one or more settings don't meet your organization's requirements. Update your device settings by the date shown to keep your access.
- **Noncompliant**: Your device isn't allowed to access work or school resources. Make the required changes to gain access.
