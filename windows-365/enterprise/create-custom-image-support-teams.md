---
source: https://learn.microsoft.com/windows-365/enterprise/create-custom-image-support-teams
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "8W23BTXx7V/F5eA4SGs/hd/NRec="
last_modified: Sat, 05 Dec 2026 08:16:02 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/create-custom-image-support-teams
sha256: 58eefc78c5d89b176b73216196b0232e2122cefd0911828679c98d6c34e33146
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create a custom Cloud PC image to support Microsoft Teams

During the initial setup of your tenant, we recommend that you provision your Cloud PCs with the Windows 10/11 Enterprise + Microsoft 365 images available in the image gallery. These images give you the benefit of having all the Office applications optimized and pre-installed without the need for any extra level of configuration.

If you want to create custom images that don’t include the optimizations for Microsoft Teams, you'll need you perform the following steps in your custom image. These steps make sure your image has the correct registry settings and policies to support Teams.

The following steps are only needed when you aren’t using the Windows 365 gallery images with Microsoft 365 pre-installed. You can also use the gallery image to create your custom image. If you do so, you also don’t have to perform the steps below.

1. Create the following registry setting key required custom images in HKEY\_LOCAL\_MACHINE\SOFTWARE\Microsoft\Teams:
    - Name: IsWVDEnvironment
    - Type: DWORD
    - Value: 1
2. Install the [latest Visual C++ runtime](/en-us/cpp/windows/latest-supported-vc-redist). This runtime is required for the Teams WebRTC protocol redirection to work.
3. Install the [WebRTC Redirector (websocket) plugin](https://aka.ms/msrdcwebrtcsvc/msi). For instructions on how to install, see [Install the Teams WebSocket Service](/en-us/azure/virtual-desktop/teams-on-avd#install-the-teams-websocket-service). The plugin is required for Teams to function properly in a Cloud PC environment with the optimizations.

Note

Don’t install the Microsoft Teams desktop application. If you want Microsoft Teams on the Cloud PC, install Microsoft 365 Apps + Teams by using Microsoft Intune.

## Verify that Teams optimizations loaded successfully

If you need to verify that Teams optimizations are working on a Cloud PC (for an end user, for example), tell the Cloud PC user to follow these steps:

1. In Microsoft Teams, select the ellipses (**…**) in the menu bar &gt; **About** &gt; **Version**.
2. Confirm that **WVD Media Optimized** is listed alongside the version. If it is, you’re ready to test the better experience.

If media optimizations loaded successfully, the audio devices and cameras available locally are listed in the device menu. If the menu shows **Remote audio**, follow these steps:

1. Quit the Teams app and try again.
2. If the devices still don't appear in the menu, check the **Privacy settings** on your local PC. Make sure that **Allow apps to access your microphone** (under **Settings** &gt; **Privacy** &gt; **App permissions – Microphone**) is **On**.
3. Disconnect from the remote session.
4. Reconnect and check the audio and video devices again.

To join calls and meetings with video, you must also grant permission for apps to access your camera.
