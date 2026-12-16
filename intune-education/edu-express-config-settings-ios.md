---
source: https://learn.microsoft.com/intune-education/edu-express-config-settings-ios
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "R1uXSo6MLu8h0mVCl0qnpGWGNC8="
last_modified: Sat, 05 Dec 2026 20:45:07 GMT
learn_updated_at: 2026-06-12T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune-education/edu-express-config-settings-ios
sha256: 48c482bd67a849d65be83148e632c56e8692f20d76a68ef34e944923d5e424ce
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Default iOS settings in Express Configuration - Intune for Education

Express Configuration includes preset iOS setting suggestions to help you quickly set up a group of devices or users. Intune for Education chooses settings that are both Microsoft-recommended and best for school environments. Make changes to fit your school's rules and policies, or proceed through the settings page to apply the recommendations.

For the complete list of settings and descriptions, see [All iOS settings in Intune for Education](all-edu-settings-ios).

Important

If iOS configurations are disabled when you launch Express Configuration, check to make sure you set up both your MDM Apple Push certificate and DEP token. If you have both of these, make sure that neither is expired. For more information about setting up iOS device management, see [Set up iOS device management](setup-ios-device-management).

## App Store, iTunes Store, and Book Store

| Setting | Description |
| --- | --- |
| Block App Store | Block students from accessing the App Store on school devices. |
| Block in-app purchases | Block attempts to make store purchases from within a running app. |
| Block explicit content in App Store and iTunes Store | Block students from accessing content rated as adult in the App Store. |
| Block downloading Apple Books content flagged as erotica | Block students from downloading books classified as erotica. |

## Built-in apps

| Setting | Description |
| --- | --- |
| Block Camera | Block use of the camera on the device. |
| Block FaceTime | Block use of the FaceTime app on the device. |
| Block Game Center | Block use of the Game Center app on devices. |
| Block Apple Music | Block use of the music streaming component of the Apple Music app on the device. |
| Block Messages app | Block use of the Messages app on the device. |
| Block Apple Books | Block students from browsing and purchasing books in the Book Store. |

## Device restrictions

| Setting | Description |
| --- | --- |
| Block changing device name | Block students from changing the name of the device. |
| Block changing wallpaper | Block students from changing the device lock screen and home screen image. |
| Block changing notification settings | Block students from changing the device notification settings. |
| Block changes to content and privacy restrictions | Block students from changing restrictions (parental controls) and Screen Time settings on the device. |
| Block button that erases all content and settings | Block students from erasing all content and settings on the device. The erase button becomes unavailable and can't be selected. |

## iCloud

| Setting | Description |
| --- | --- |
| Block iCloud backup | Block students from backing up devices to iCloud. |
| Block syncing documents to iCloud | Block documents from syncing to an iCloud storage space. |
| Block iCloud Photo Library | Block students from storing photos and videos in the cloud. Photos that aren't fully downloaded from iCloud Photo Library are removed from local storage. |

## Lock screen and wallpaper

| Setting | Description |
| --- | --- |
| Block notifications on lock screen | Block students from viewing notifications when the device is locked. |
| Block access to Wallet from lock screen | Block students from accessing the Wallet app when the device is locked. |
| Set device lock screen image | Select a custom image to appear as the wallpaper for the device's lock screen. |
| Set device home screen image | Select a custom image to appear as the wallpaper for the device's home screen. |

## Passcode, Touch ID, and Face ID

| Setting | Description |
| --- | --- |
| Require passcode | Require students to enter a passcode to unlock the device. |
| Block changing passcode | Block students from changing, adding, or removing the device passcode. |
| Number of failed passcode attempts before wiping device | When someone exceeds the allowed number of sign-in attempts, the device erases all content and settings from the device, such as personal data, iOS software, email accounts, system and app settings, downloaded apps, and media. The device is restored to the way it was when it was first turned on. To configure this setting, enter the maximum number of sign-in attempts allowed. |
| Block Touch ID and Face ID | Block students from using a fingerprint or facial recognition to unlock devices. |

## Siri and search

| Setting | Description |
| --- | --- |
| Block Siri | Block students from using Siri, the iOS voice assistant. |

## Reset default settings

To restore all settings to their default values, select **Reset to suggested defaults**.
