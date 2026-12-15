---
source: https://learn.microsoft.com/microsoftteams/devices/teams-panels-occupancy
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "P6/soaOyFHUTBSv9MRMLLr9EVOg="
last_modified: Fri, 04 Dec 2026 08:58:43 GMT
learn_updated_at: 2025-06-17T20:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/devices/teams-panels-occupancy
sha256: 0e2d32b408cb2f01ba317f77959ec9f53dde8065325ffbd40eff73540b8b26b0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Occupancy state on Teams panels - Microsoft Teams

Teams panels can now smartly utilize signals from Teams Rooms devices and occupancy sensors paired with Teams panels to indicate when a room is in use, so users aren't surprised to find an available room is occupied.

Access to this feature is dependent on the version of Teams panels app installed and the license assigned to the resource account that is signed in to that Teams panel. Verify the following:

- The Teams panel is running on version 1449/1.0.97.2025086303 or later.
- The account signed in on your Teams panel device is assigned a Teams Rooms Pro or Teams Shared Devices license.

If the above requirements are met, this feature is on by default. The room is in use when the room isn't currently reserved, and a user is in a call or casting with a Teams Rooms device (Windows or Android), or the room is detected as occupied through a paired occupancy sensor. You can see which occupancy sensors are currently supported at [What's new in Microsoft Teams devices](/en-us/microsoftteams/devices/devices-release-notes?branch=main&amp;tabs=panels).

When the room is in use, the panel's LED adjusts to the color selected by the admin for the busy state. In addition, the panel's home screen reflects that the room is occupied.

Note

The room can still be reserved on the device itself, through Microsoft Outlook, or through Microsoft Teams.

[![Screenshot of Inventory rooms tab.](media/occupy-reserve-low-res.png)](media/occupy-reserve-hi-res.png#lightbox)

If the device is paired with a Microsoft Teams Rooms on Android, after a user reserves the occupied room from the device, a message will appear on the room display to let the user inside of the room know that the room has been reserved and to exit. This notification will be off by default, and the admin will need to enable it after pairing the device. To utilize this feature, please make sure you are on 1449/1.0.96.2025126202 or higher on Teams Rooms on Android.

An admin can choose to turn off these features from the device in Teams admin settings &gt; *Device settings &gt; Occupied state.* The two settings are *Allow occupied state* and *Allow booking notifications*. If *Allow occupied state* is turned off, the booking notifications will also be turned off.
