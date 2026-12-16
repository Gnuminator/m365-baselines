---
source: https://learn.microsoft.com/microsoft-365-apps/outlook/administration/architecture-changes-new-outlook
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "eZmdRsq4oVELDBHntPReE4QvF8A="
last_modified: Sat, 05 Dec 2026 21:19:36 GMT
learn_updated_at: 2025-11-20T19:49:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/administration/architecture-changes-new-outlook
sha256: 418b2dc1efff2bf8afb1900b7670bc939ffa372ab0774255b1ab9ad1ebda90c0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Architecture changes in new Outlook

Some of the common steps users took to troubleshoot issues in classic Outlook are no longer needed in new Outlook. For example, creating a new profile or starting Outlook in Safe mode is no longer necessary because of the underlying architecture changes in new Outlook.

## Changes to profile experience

Creating a new profile in classic Outlook is a common troubleshooting step to help resolve various issues such as startup problems, synchronization errors, or slow performance. The underlying architecture change in new Outlook means users only need one Outlook profile, and eliminates the need for the profile picker. By removing the ability to create multiple profiles, new Outlook provides a more seamless and less frustrating experience when dealing with email-related issues.

The change to the profile experience is part of a broader effort by Microsoft to streamline the user experience and improve the stability and reliability of Outlook. The architecture in new Outlook integrates more robust error-handling mechanisms, offers improved support for modern email protocols, reduces the complexity of maintaining and configuring the application, and eliminates the need to create new profiles.

## Safe mode

Safe mode in classic Outlook is a frequently used troubleshooting mode due to the COM extensibility model which created instability. In new Outlook, the extensibility architecture that includes web add-ins is designed to protect Outlook from crashing when a web add-in disrupts Outlook's functionality. The new Outlook architecture, with automatic updates and a built-in safety net, has significantly reduced the need to use a manual switch like Safe mode as a default troubleshooting step. However, there may still be scenarios where it could be required.

Safe mode in new Outlook is a troubleshooting feature that allows users to launch the application with minimal functionality. It provides a temporary, isolated session where users can access essential features like email and calendar while addressing issues or working with Microsoft Support. Safe mode is a transitional state which preserves user settings and restores them when Outlook returns to the normal mode.

Safe mode excludes some functionality including PST, S/MIME, offline usage, and web add-ins. If there are relevant client updates, they are downloaded while Outlook is in Safe mode and applied when the app is launched the next time.

Syntax:

```powershell
olk.exe --safe
```

If you need to run Outlook with the -safe syntax, we recommend working with Microsoft Support to identify opportunities for product improvements.

## Recovery mode

Outlook may enter Recovery mode if it fails five consecutive times to start.

Syntax:

```powershell
olk.exe --recovery
```

Most of the behaviors in Recovery mode are the same as in Safe mode. The disabled capabilities are restored when the app starts again in a normal session.

| Behavior | Safe mode | Recovery mode |
| --- | --- | --- |
| PST support | Disabled | Disabled |
| S/MIME | Disabled | Disabled |
| Offline access | Disabled | Disabled |
| Add-ins | Disabled | Disabled |
| Downloads app updates (if applicable) | Yes | Yes |
| Applies app updates (if applicable) | No | Yes |
| Session can continue indefinitely | No, app will be forced to reboot within 1 day | Yes |

If Outlook enters either Safe mode or Recovery mode successfully, restart the app manually to revert it to the regular startup sequence with all functionalities fully restored.

In the unlikely event that Outlook continues to start in Recovery mode, contact Microsoft Support.
