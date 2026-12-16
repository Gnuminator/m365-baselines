---
source: https://learn.microsoft.com/intune-education/all-edu-settings-ios
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "VI12QcPtQvpt3I4LMQoS9TorJhY="
last_modified: Sat, 05 Dec 2026 20:45:02 GMT
learn_updated_at: 2026-06-12T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune-education/all-edu-settings-ios
sha256: 586419c6d2f160866ade0e0ee60ab5394b9f5fc68be38409f025bb8fc9c0e390
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# All iOS device settings - Intune for Education

Important

Can't see any iOS settings? [Set up iOS device management in Intune](setup-ios-device-management) to make them visible.

This article lists and describes all iOS device settings in Intune for Education.

## Apply settings to groups

Apply [group settings](about-group-settings-edu) to establish access and security boundaries on devices throughout your school. You can assign the same settings across all groups in your school, or you can customize the classroom experience and apply settings to individual groups.

## Configuration options

Many settings in Intune for Education are configured to block or allow functionality. For some settings, **Not configured** is an option. When toggled to **Not configured**, the assigned device either:

- Uses the default setting.
- Allows the device user (student or teacher) to customize the setting from their device.

## App Store, iTunes Store, and Book Store

| Setting | Description |
| --- | --- |
| Block App Store | Block students from accessing the App Store on school devices. |
| Require password to access App Store | Require the student to enter a password before they can access the App Store. |
| Block automatically downloading apps purchased on other devices | Block apps that were purchased on another school device from being downloaded to another device. |
| Block in-app purchases | Block attempts to make store purchases from within a running app. |
| Block explicit content in App Store and iTunes Store | Block students from accessing content rated as adult in the App Store. |
| Block downloading Apple Books content flagged as erotica | Block students from downloading books classified as erotica. |
| Block apps by age rating | Block students from downloading apps that don't meet the selected age rating, or allow all age ratings. |

## Built-in apps

| Setting | Description |
| --- | --- |
| Block Camera | Block use of the camera on the device. |
| Block FaceTime | Block use of the FaceTime app on the device. |
| Block Game Center | Block use of the Game Center app on devices. |
| Block adding friends in Game Center | Block students from adding friends in the Game Center app. |
| Block Apple Music | Block use of the music streaming component of the Apple Music app on the device. |
| Block Radio in Apple Music | Block use of Radio in the Apple Music app on the device. |
| Block Messages | Block use of the Messages app on the device. |
| Block Apple News | Block use of the Apple News app on the device. |
| Block Apple Books | Block students from browsing and purchasing books in the Book Store. |
| Block Podcasts | Block use of the Podcasts app on the device. |
| Block changes to Find My Friends settings | Block students from changing settings for the Find My app. |

## Device restrictions

| Setting | Description |
| --- | --- |
| Block screenshots and screen recordings | Block students from capturing the contents of the screen as an image. |
| Block changing device name | Block students from changing the name of the device. |
| Block app removal | Block students from uninstalling apps on their device. |
| Block changing wallpaper | Blocks students from changing the device lock screen and home screen image. |
| Block changing notification settings | Block students from changing the device notification settings. |
| Block changes to diagnostic data submission settings | Block students from changing if or how the device sends diagnostic data. |
| Block changes to content and privacy restrictions | Block students from changing restrictions (parental controls) and Screen Time settings on the device. |
| Block manually installing configuration profiles | Block students from manually installing additional configuration profiles on the device. |
| Block button that erases all content and settings | Block students from erasing all content and settings on the device. The erase button becomes unavailable and can't be selected. |
| Block untrusted TLS certificates | Block untrusted Transport Layer Security (TLS) certificates on the device. |
| Block trusting apps from enterprise developers | Block use of the **Trust Enterprise Developer** button. When blocked, students can't trust and install apps from new enterprise authors. Students won't lose access to their existing enterprise apps. They can also still receive enterprise apps that are pushed through Intune. If you don't block this setting, students can trust and download apps from anyone. |
| Block changes to enterprise developer trust settings​ | Block students from changing the certificate trust and app installation settings. |
| Block changes to device account settings​ | Block students from changing account-specific settings in the Settings app. Students can't create new device accounts or change their user name, password, or other settings associated with their account. |
| Block remote screen observation through Classroom app​ | Block teachers from using the Classroom app to view their students' screens. |
| Block unprompted screen observation through Classroom app​ | Block teachers from using the Classroom app to view their students' screen, without student notification and approval. |
| Require students to request permissions to join Classroom app classes | When set to **Require**, students must get teacher approval before joining a class in the Classroom app. If **Not configured**, students can join a class at any time without teacher approval. |
| Require students to request permission to leave Classroom app classes | When set to **Require**, students must get teacher approval before leaving a class in the Classroom app. If **Not configured**, students can leave a class at any time without teacher approval. |
| Allow Activation Lock | Enables Activation Lock on supervised devices when students and teachers turn on Find My iPhone. Activation Lock is an iOS feature that prevents people from reactivating a lost or stolen phone. When Activation Lock is on, the device user's Apple ID password is required to turn off Find My iPhone, erase the device, or reactivate the device. |

## iCloud

| Setting | Description |
| --- | --- |
| Block iCloud backup | Block students from backing up devices to iCloud. |
| Block syncing documents to iCloud | Block documents from syncing to an iCloud storage space. |
| Require iCloud backups to be encrypted | Require any device backups to be encrypted. |
| Block iCloud Photo Library | Block students from storing photos and videos in the cloud. Photos that aren't fully downloaded from iCloud Photo Library are removed from local storage. |
| Block My Photo Stream | Block students from enabling My Photo Stream. My Photo Stream is an iOS feature that syncs recent (within the last 30 days) device photos to iCloud. Students can then view the photo stream on any device that has access to the iCloud account. |
| Block Shared Albums | Block students from subscribing to or publishing shared albums in the Photos app. |
| Block Handoff | Block students from continuing work they started on an iOS device, on another iOS device. |

## Keyboard and dictionary

| Setting | Description |
| --- | --- |
| Block keyboard spell-check | Block use of the device spell checker. |
| Block keyboard shortcuts | Block use of keyboard shortcuts. |
| Block predictive keyboard suggestions | Block use of predictive keyboards that suggest words when typing. |
| Block Dictation | Block students from using voice input to enter text. |
| Block word definition lookup | Block the use of the iOS feature that lets you highlight a word and look up its definition. |
| Block word auto-correction | Block the device from automatically correcting misspelled words. |

## Lock screen, wallpaper, and home screen layout

| Setting | Description |
| --- | --- |
| Block notifications on lock screen | Block students from viewing notifications when the device is locked. |
| Block Siri while device is locked | Block students from using Siri, the iOS virtual assistant, when the device is locked. |
| Block access to Control Center from lock screen | Block students from accessing the Control Center app when the device is locked. |
| Block access to Wallet from lock screen | Block students from accessing the Wallet app when the device is locked. |
| Block Today View on lock screen | Block students from seeing the Today View when the device is locked. |
| Asset tag information | Apply a specific tag to all devices in a group. For example, **Owned by Contoso school district.** The tag appears on the device lock screen. |
| Lock screen footnote | Applies your note or instruction on the lock screen so that if the device is lost and found, it can be returned accordingly. For example, **If found, call the Contoso school district at 555-555-5555.** |
| Set device lock screen image | Choose a custom image to appear as the wallpaper for the device's lock screen. The image must be a .jpg or .png file and no larger than 750 KB. |
| Set device home screen image | Choose a custom image to appear as the wallpaper for the device's home screen. The image must be a .jpg or .png file and no larger than 750 KB. |

### Home screen layout

Assign a Home Screen layout profile to control how apps and folders are arranged on the device's home screen. Select a profile name to edit it, or select **Assign a new Home Screen layout profile** to create one.

| Setting | Description |
| --- | --- |
| Layout name | Enter a unique name for the home screen layout profile. |
| Grid size | Select the number of app positions available per row on the home screen. Apps fill positions row by row. Any positions you leave empty are filled with the student's other installed apps in the order they install on the device. |
| Home Screen | Configure which apps and folders appear on the home screen. Select a position to assign a specific app or folder to that location. |
| Dock | Configure which apps appear in the dock at the bottom of the screen. Select a position to assign a specific app or folder to that location. |

## Network and connectivity

Configure network and connectivity settings for school devices.

### Wireless connections

| Setting | Description |
| --- | --- |
| Block changing Bluetooth settings | Block students from changing Bluetooth settings on the device. |
| Block Personal Hotspot | Block students from using the device as a personal hotspot. |
| Block AirDrop | Block the use of the AirDrop feature. Students can't exchange content with nearby devices. |

### Wi-Fi profiles

Select iOS Wi-Fi profiles to assign them to your group. For step-by-step instructions to create and assign an iOS Wi-Fi profile, see [Add a Wi-Fi profile](add-wi-fi-profile#create-ios-wi-fi-profile).

A list of Wi-Fi profiles that you created appears within this section and is ready to assign. Visible details include the **Profile name**, **Network name (SSID)**, **Security type**, and **Description**.|

Select **Assign a new (iOS) Wi-Fi profile** to create a profile. For a description of each field, see [Add a Wi-Fi profile](add-wi-fi-profile#create-ios-wi-fi-profile).

## Passcode, Touch ID, and Face ID

| Setting | Description |
| --- | --- |
| Require passcode | Require students to enter a passcode to unlock the device. |
| Block changing passcode | Block students from changing, adding, or removing the device passcode. |
| Minutes of inactivity before the screen locks | After the device remains idle for too long, its screen locks. To configure this setting, enter the maximum number of minutes that the device can be idle. |
| Minutes to wait before requiring passcode on lock screen | After the device remains idle for too long, the user must re-enter the device password to regain access. To configure this setting, enter the maximum number of minutes that the device can be idle. |
| Number of failed passcode attempts before wiping device | When someone exceeds the allowed number of sign-in attempts, the device erases all content and settings from the device, such as personal data, iOS software, email accounts, system and app settings, downloaded apps, and media. The device is restored to the way it was when it was first turned on. To configure this setting, enter the maximum number of sign-in attempts allowed. |
| Block Touch ID and Face ID | Block students from using a fingerprint or facial recognition to unlock devices. |
| Block changing Touch ID and Face ID settings | Block students from changing, adding, or removing Touch ID and Face ID settings. |

## Safari

| Setting | Description |
| --- | --- |
| Block Safari | Block the Safari browser on the device. |
| Block AutoFill | Block students from changing AutoFill settings in the browser. |
| Block pop-ups | Block pop-ups that appear in the browser. |
| Block cookies | Block the browser from using cookies. |
| Require fraudulent website warnings | Show fraud warnings in the browser. |

## Siri and search

| Setting | Description |
| --- | --- |
| Block Siri | Block students from using Siri, the iOS voice assistant. |
| Block Siri profanity filter | Block Siri from dictating or speaking profane language. |
| Block Siri from searching for user-generated content | Block Siri from accessing websites to answer questions. |
| Block Spotlight from returning Internet search results | Block Spotlight search from connecting to the Internet to provide further results. |

## Update restrictions

| Setting | Description |
| --- | --- |
| Prevent devices from updating specific times | Stop device updates according to your day and time selections. Select **Configure** to reveal additional settings. |

Configure the following settings to define the update restriction window:

| Setting | Description |
| --- | --- |
| Days to prevent updates | Select the days of the week during which updates are blocked. |
| Time zone | Select the time zone used to determine the update restriction window. |
| Start time | Select the time of day when the update restriction period begins. |
| End time | Select the time of day when the update restriction period ends. |

Note

User, app, and device settings differ from [tenant settings](edu-tenant-general-settings). Tenant settings target the subscription and management settings at the organization's administrative level.
