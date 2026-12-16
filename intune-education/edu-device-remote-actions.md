---
source: https://learn.microsoft.com/intune-education/edu-device-remote-actions
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "OuSGoLDkxlg68BZVQQbZud7HGzE="
last_modified: Sat, 05 Dec 2026 03:31:50 GMT
learn_updated_at: 2026-06-12T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune-education/edu-device-remote-actions
sha256: 6041a8aeac6970113140f9d53d45716681c17ec5cad1a5049335584cfdfc4e2a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Remote device actions in Intune for Education - Intune for Education

**Applies to**:

- iOS
- Windows

If you're in a different location than a device or its user, and need to help them troubleshoot, use the remote actions in Intune for Education.

## Remote actions for devices

Sign in to [Intune for Education](https://intuneeducation.portal.azure.com) and go to **Devices**. Select the device that you want to manage. Available remote actions include:

- **Sync**: Sync the device with Intune to get up-to-date settings, app assignments, and group memberships. This action can help if you're trying to troubleshoot a device.
- **Restart**: Power off the device and restart it.
- **Rename**: Give the device a new name. The new name updates in Intune and locally on the device. You must restart your Windows device for the new name to take effect.
- **Autopilot Reset**: Remove all user data, including user-installed apps and personal settings, and keep the Windows device enrolled in Intune. The device is kept up-to-date with the latest apps, policies, and settings. A notification appears when the reset is initiated. The device resets the next time it connects to the internet. For more information, see [Autopilot Reset](autopilot-reset).
- **Factory reset**: Remove the device from Intune management and remove all data and settings from the device.
- **Lost**: Remotely locate lost or stolen Windows devices. A notification is sent to the target device to inform anyone using it that the lost action is active. Once the device is located, you can view its location on a map in Intune for Education. Location services must be enabled for this feature to work.
- **Delete**: This action unenrolls the device from Intune for Education and removes the device from Microsoft Entra ID. A deleted device can no longer access your school's resources.

You can perform remote actions on a single device or in bulk on up to 2,000 devices at a time. To make a bulk selection, manually select devices from the devices list, or hold the Control or Command key to select multiple devices at once.

[![Example screenshot showing several devices selected, with bulk action confirmation.](media/bulk-selection-1909-intune-edu.png)](media/bulk-selection-1909-intune-edu-expanded.png#lightbox)

To rename a group of devices, apply a naming template to them. Each device is renamed with a custom prefix that's appended by a unique identifier, such as a serial number, a counter, or a Wi-Fi Mac address.

[![Example screenshot showing devices selected and rename devices blade and settings.](media/bulk-rename-1909-intune-edu-expanded.png)](media/bulk-rename-1909-intune-edu-expanded.png#lightbox)

## Remote actions for users

Use the **Reset password** action to reset an old, lost, or forgotten password on a user's device.

1. Sign in to [Intune for Education](https://intuneeducation.portal.azure.com) and go to **Users**.
2. Select the user that you want to manage.
3. Select **Reset password**.
