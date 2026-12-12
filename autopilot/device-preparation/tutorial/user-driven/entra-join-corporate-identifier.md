---
source: https://learn.microsoft.com/autopilot/device-preparation/tutorial/user-driven/entra-join-corporate-identifier
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "iMP8IvUrSG7aQJxvu2Bq8sabtrE="
last_modified: Fri, 04 Dec 2026 21:38:57 GMT
learn_updated_at: 2026-08-27T17:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/autopilot/device-preparation/tutorial/user-driven/entra-join-corporate-identifier
sha256: 245ee7539d1e1a53d0e5c070d52549b13bf4b31f27675860f5bba21aaded2c49
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Windows Autopilot device preparation user-driven Microsoft Entra join - Step 7 - Add Windows corporate identifier to device

Windows Autopilot device preparation user-driven Microsoft Entra join steps:

- Step 1: [Set up Windows automatic Intune enrollment](entra-join-automatic-enrollment)
- Step 2: [Allow users to join devices to Microsoft Entra ID](entra-join-allow-users-to-join)
- Step 3: [Create an assigned device group](entra-join-device-group)
- Step 4: [Create a user group](entra-join-user-group)
- Step 5: [Assign applications and PowerShell scripts to device group](entra-join-assign-apps-scripts)
- Step 6: [Create Windows Autopilot device preparation policy](entra-join-autopilot-policy)

- **Step 7, option 1: Add Windows corporate identifier to device**

For an overview of the Windows Autopilot device preparation user-driven Microsoft Entra join workflow, see [Windows Autopilot device preparation user-driven Microsoft Entra join overview](entra-join-workflow#workflow).

## Add Windows corporate identifier for devices

Corporate identifiers in Intune allows pre-uploading of Windows device identifiers (serial number, manufacturer, model) and ensures only trusted Windows devices can be enrolled in Intune. If Intune enrollment restrictions are being used to block personal device enrollments, corporate identifiers need to be uploaded for all devices that are enrolled through Windows Autopilot device preparation before deployment. To add corporate identifier for devices in Intune, see [Add Windows corporate identifiers](/en-us/intune/device-enrollment/add-corporate-identifiers#add-windows-corporate-identifiers).

Note

Adding corporate identifiers is **one** of two ways to make sure only trusted devices are prepared. The other way is [device association](entra-join-device-association), which is optional. You don't need to use both. If you associate devices, they're automatically treated as corporate-owned, so you **don't** need to upload corporate identifiers for those devices. To use device association instead, see [Step 7, option 2: Associate devices](entra-join-device-association).

Important

This step of adding Windows corporate identifiers for devices is specific to Intune enrollments and isn't required if personal devices aren't being blocked in the environment. If personal devices aren't being blocked in the environment, this step can be skipped. The next step would instead be to deploy the device.

For more information, see:

- [Identify devices as corporate-owned](/en-us/intune/device-enrollment/add-corporate-identifiers).
- [What are enrollment restrictions?](/en-us/intune/device-enrollment/restrictions).
- [Create device platform restrictions](/en-us/intune/device-enrollment/create-platform-restrictions).

Once the corporate identifier is added for the device, then proceed with deploying the device.
