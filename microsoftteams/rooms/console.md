---
source: https://learn.microsoft.com/microsoftteams/rooms/console
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "NTgdDEtgp3poe5pIV/MU3/kRMUU="
last_modified: Fri, 04 Dec 2026 08:59:29 GMT
learn_updated_at: 2026-11-04T18:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/rooms/console
sha256: 379c2f07b2e8c171c1b4e3e02d08b2986b03e7012beffc3acd80d71c69224417
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# OEM image creation for Teams Rooms - Microsoft Teams

Caution

This information is intended for manufacturers to create images. This article doesn't allow creation of a "build your own" Teams Room, deploying an image created with this method on a device not certified for Teams Rooms won't function.

Note

If you're recovering a device, contact your Original Equipment Manufacturer (OEM) for support. The following steps should only be used when creating a [WIM-based image](/en-us/windows-hardware/manufacture/desktop/capture-and-apply-an-image) for mass deployment.

## Prepare the installation media

Creating the Microsoft Teams Rooms installation media requires a USB storage device with at least 32 GB of capacity. There should be no other files on the device; any existing files on the USB storage will be deleted. The script requires a specific Windows ISO in order to generate the installation media. That ISO is available only through [Volume Licensing Service Center](https://www.microsoft.com/Licensing/servicecenter/).

Note

The process below is for creating installation media to image new Microsoft Teams Rooms devices. New devices out of the box automatically update to the latest Teams Rooms and Windows versions. Devices already deployed update automatically using the Pro Management Portal.

1. Download the [CreateSrsMedia.ps1 script](https://go.microsoft.com/fwlink/?linkid=867842).
2. Run the CreateSrsMedia.ps1 script from an elevated prompt on a Windows machine.
3. Follow the script's instructions to create a Microsoft Teams Rooms USB setup disk.

Tip

Each time the CreateSrsMedia.ps1 script starts, the screen output includes the name of a log file or transcript for the session. If there are issues with running the script, make sure to have a copy of that transcript available when requesting support.

When finishes, you can safely eject and remove the USB disk from your computer and proceed to [Install Windows and the Microsoft Teams Rooms console app](console#Reimage).

## Install Windows and the Microsoft Teams Rooms console app

You now need to apply the installation media.

Important

Installation is supported only on [certified Microsoft Teams Rooms on Windows hardware](certified-hardware?tabs=Windows). The Teams Rooms application won't operate and isn't supported on noncertified device.

1. If the target device is installed in a dock (for example, a Surface Pro), disconnect it from the dock.
2. Ensure the target device isn't connected to the network.
3. Ensure the target device is connected to power.
4. Plug your USB setup disk into the target device.
5. Boot to the USB setup disk. Refer to the manufacturer instructions. If your target device is a Surface Pro, use the following steps to boot to the USB setup disk:

    a. Press and continue to hold the volume down (-) button. b. Press and release the power button. c. Once Windows setup is booted, release the volume down (-) button.
6. The system shuts down once installation is complete.

After the system shuts down, it's safe to remove the USB installation media. A drive image can now be captured from this device, for use in bulk deployment of identical hardware if necessary.
