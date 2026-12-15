---
source: https://learn.microsoft.com/windows-365/enterprise/teams-on-cloud-pc
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "N/9LSwp0bPpSvD1Q0Yj+ID+wNPM="
last_modified: Fri, 04 Dec 2026 08:55:05 GMT
learn_updated_at: 2026-11-04T21:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/teams-on-cloud-pc
sha256: 574cd4ae2c694667ae61d096e1c783cd38354115406216011fe045ad7b1d9b35
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Teams on Cloud PCs

Microsoft Teams is one of the core Microsoft 365 applications used with Windows 365. The [Windows 10/11 images optimized for Microsoft 365 apps](device-images#gallery-images) available in the Windows 365 image gallery support Teams chat, presence, calling, and meeting optimizations. Gallery images use the new [Microsoft Teams](/en-us/microsoftteams/new-teams-desktop-admin).

Using Microsoft Teams on a Cloud PC is different from using it on a physical PC. You'll need to do the following to provide the best Teams experiences from Cloud PCs:

- Read the [requirements and limitations](/en-us/MicrosoftTeams/vdi-2) for using Microsoft Teams in virtualized environments.
- [Prepare your network](/en-us/microsoftteams/prepare-network/) for Microsoft Teams.
- Confirm that [required components](/en-us/azure/virtual-desktop/teams-on-avd) for Microsoft Teams optimizations are installed.
- Conform to [Cloud PCs sizing requirements](cloud-pc-size-recommendations) for Microsoft Teams.
- Conform to [End-user hardware requirements](../end-user-hardware-requirements) for Microsoft Teams.

## Teams optimizations

The [Windows 10/11 images](device-images#gallery-images) in the gallery are pre-configured with required optimization components. When you install and use new Microsoft Teams in your cloud PC, you get an optimized experience. These optimization components enable peer-to-peer audio and video calls from your physical endpoint to the other person's endpoint. This situation creates the same experience as you would have on a physical endpoint running Microsoft Teams.

Some of the key benefits of the optimizations are:

- High-performance peer-to-peer streaming facilitated by WebRTC and rendered directly on the endpoint.
- Devices are redirected as the same hardware device, resulting in better hardware redirection support.
- Windows 10/11 and macOS endpoints get all the benefits of the modern media stack, including HW video decoding.
- Teams optimization VDI 2.0 is currently supported, in preview, for macOS.

### Supported endpoints

Media optimization for Microsoft Teams is available on the following endpoints:

- [Windows App for Windows](/en-us/azure/virtual-desktop/teams-on-avd) via the Microsoft Store (ideally the latest version).
- Windows App for Windows, version 1.2.1026.0 or later.
- Windows App for macOS, version [11.13.2 MAU client](https://go.microsoft.com/fwlink/?linkid=868963) or later.
- Windows App for iOS and iPadOS, version 11.2.5 or later.
- Windows App for Android version 11.0.0.78 or later.

Note

Microsoft Teams installs during the first sign in to the Cloud PC. Installation can take a couple of minutes. Make sure to restart Teams to activate the AV optimizations that redirect audio and video. You can also sign out and in again to your Cloud PC to gain the same result.

## Collect Teams logs for Microsoft support

If you encounter issues with the Teams desktop app in your Windows 365 environment, collect client logs on the Cloud PC under

```
%appdata%\Microsoft\Teams\logs.txt
```

If you encounter issues with calls and meetings, collect Teams Web client logs with the key combination Ctrl + Alt + Shift + 1. Logs will be written on the Cloud PC to

```
%userprofile%\Downloads\MSTeams Diagnostics Log DATE_TIME.txt
```

### Contact Microsoft Teams support

For information on contacting Microsoft Teams support, see [Microsoft 365 admin center](/en-us/microsoft-365/admin/contact-support-for-business-products).
