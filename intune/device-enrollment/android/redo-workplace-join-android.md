---
source: https://learn.microsoft.com/intune/device-enrollment/android/redo-workplace-join-android
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "2CtpWAjIX/IkDEGOYMVcS6LLgjo="
last_modified: Fri, 04 Dec 2026 08:29:14 GMT
learn_updated_at: 2026-11-12T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-enrollment/android/redo-workplace-join-android
sha256: 1d86587506666e431930b086f6e3adfe8fc4bccc73c43d6c043c01348f344c98
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Redo Workplace Join for Android Enterprise devices in Intune - Microsoft Intune

This article describes how to complete Workplace Join (WPJ) on an Android Enterprise device that's already enrolled in Microsoft Intune. Use this guide if a user lands on the **Get Started** enrollment page but their device is already enrolled and they only need to redo the Workplace Join step.

## When does this happen

This scenario can occur when enrollment and Azure AD registration become out of sync. Common situations include:

- A user began web-based enrollment but didn't complete the Workplace Join step.
- A device migrated from the legacy custom DPC management stack to Android Management API, and the registration step didn't complete.
- A user's work account was removed or re-added on the device without fully unenrolling.

## Before you begin

This edge case can affect devices enrolled in any of the following Android Enterprise management types:

- Personally owned work profile (web-based enrollment)
- Personally owned work profile (app-based enrollment)
- Corporate-owned work profile
- Fully managed
- Dedicated

Before starting, confirm that the device is already enrolled in Intune (visible in the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) under **Devices** &gt; **All devices**), the user has their work account credentials available, and Microsoft Authenticator is installed on the device.

## Redo Workplace Join

If a user's device registration becomes out of sync with enrollment, have the user complete the following steps to redo Workplace Join and restore access to work resources.

1. Open the app used to enroll the device (Microsoft Intune for web-based enrollment or Intune Company Portal for app-based enrollment).
2. Select the notification to complete Workplace Join.
3. Follow the on-screen instructions to register the device.
4. Return to the work app, such as Microsoft Outlook or Microsoft Teams, and try accessing it again.

If the user can access work resources again, Workplace Join completed successfully.
