---
source: https://learn.microsoft.com/intune-education/add-devices-ios-edu
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "12KxewpcEfo5yKWJwTFrgdTAv5g="
last_modified: Sat, 05 Dec 2026 20:44:57 GMT
learn_updated_at: 2026-06-12T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune-education/add-devices-ios-edu
sha256: 20416bac9295a07186357c94189299240d75501112dd9e7ae7c83e5390c7ee2d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enroll iOS devices in management - Intune for Education

Devices are ready to power on and enroll in management after you:

- Set up Intune for Education [with school information](what-is-school-data-sync), such as student records, apps, and settings for devices.
- Enable Intune for iOS device management by [setting up the Apple Push MDM certificate and Apple MDM Server tokens](setup-ios-device-management#add-an-mdm-push-certificate).
- [Sync your Apple MDM Server tokens](setup-ios-device-management#sync-managed-devices) with Intune for Education and see a list of ready-to-enroll devices.

Note

Make sure your devices are connected to the Internet and your account has enough Intune for Education device licenses to complete setup. Find out more about licensing in [Assign licenses to users](/en-us/mem/intune/fundamentals/licenses-assign).

## Preconfigured enrollment profile

Intune for Education creates and assigns each synced device a school-optimized enrollment profile.

Enrollment profiles are configured to tell the device how to set itself up and enroll in management. Intune configures the settings to help speed up your enrollment. When you power on the device, the enrollment profile immediately begins setting up your device.

## Preconfigured settings

During initial device setup, devices enroll with the following configurations:

- No user affinity
- Supervised mode enabled
- Blocked from syncing or pairing with other devices
- Locked enrollment, meaning users can't change management settings on their devices

Intune for Education applies a naming scheme to devices that you enroll with an MDM server token. By default, devices are named with their device serial number. You can also add a custom device name when you set up your MDM server token.

The following Setup Assistant settings are hidden during enrollment:

- Passcode setup
- Location Services
- Device restore
- iCloud & Apple ID
- Touch ID setup
- Apple Pay setup
- Display Zoom options
- Siri setup
- Diagnostics Data options

The following Setup Assistant setting is shown during enrollment:

- Terms and Conditions

### What is Setup Assistant?

The first time that you turn on your device, Intune for Education launches the iOS out-of-box experience, called *Setup Assistant*. Setup Assistant walks you through a series of screens and prepares your device for school use.

## Enroll a device

1. Turn on your iOS device.
2. After you select your **Language**, connect your device to Wi-Fi.
3. On the **Set up iOS device** screen, select your **Country/Region**.
4. Follow the instructions on screen to automatically or manually connect to Wi-Fi. After you're connected, the **Configuration** screen appears, with enrollment details.
5. Agree to the **Terms and Conditions**. Then decide if you want to send diagnostic information to Apple.
