---
source: https://learn.microsoft.com/autopilot/automatic-registration
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "ORJytzM/g5jXmhqs4v3VjtRhjjI="
last_modified: Fri, 04 Dec 2026 08:23:03 GMT
learn_updated_at: 2026-11-16T18:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/autopilot/automatic-registration
sha256: ebce1163ebf1a110dcc9f15be3606e19efd798e439dcdf5af97aecce18cc04fd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Automatic Registration of Existing Devices with Windows Autopilot

You can automatically register existing devices with Windows Autopilot through Intune or another MDM service.

## Requirements

An existing device can automatically register if it meets the following criteria:

- Runs a [supported version](/en-us/windows/release-information/) of Windows
- Enrolled in a mobile device management (MDM) service such as Intune
- A corporate device that isn't already registered with Windows Autopilot

For devices that meet these requirements, the MDM service can request the hardware hash from the device. After it has the hardware hash, it can automatically register the device with Windows Autopilot.

For more information about how to automatically register devices for Windows Autopilot with Microsoft Intune, see [Create a Windows Autopilot deployment profile](profiles#create-a-windows-autopilot-deployment-profile) and review the description of the **Convert all targeted devices to Autopilot** setting. See the following example:

![Screenshot that shows how to convert all targeted devices.](images/convert-devices.png)

Note

Using the **Convert all targeted devices to Autopilot** setting in the Windows Autopilot profile doesn't automatically convert existing hybrid Microsoft Entra devices in the assigned groups into Microsoft Entra devices. The setting only registers the devices in the assigned groups for the Windows Autopilot service. For more information, see [Create a Windows Autopilot deployment profile](profiles#create-a-windows-autopilot-deployment-profile).

## Windows Autopilot for existing devices

When you use the [Windows Autopilot for existing devices](existing-devices) scenario, you don't need to preregister devices with Windows Autopilot. Instead, use a configuration file (AutopilotConfigurationFile.json) that contains the Windows Autopilot profile settings. You can then register the device with Windows Autopilot by using the **Convert all targeted devices to Autopilot** setting.
