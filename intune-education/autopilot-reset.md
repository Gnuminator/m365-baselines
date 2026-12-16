---
source: https://learn.microsoft.com/intune-education/autopilot-reset
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ILXpA9VcHWr2UylJgr9/zzINhkY="
last_modified: Sat, 05 Dec 2026 20:45:04 GMT
learn_updated_at: 2026-06-12T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune-education/autopilot-reset
sha256: dc13db76b691e2066ce86b6a90d34fec80e79646c075357e7377f8a348e87a86
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use Autopilot Reset to reconfigure devices with Intune for Education - Intune for Education

**Applies to**:

- Windows

Important

On October 14, 2025, Windows 10 reached end of support and no longer receives quality and feature updates. Windows 10 is an allowed version in Intune. Devices running this version can still enroll in Intune and use eligible features, but functionality isn't guaranteed and can vary.

Use Autopilot Reset to remove personal files, apps, and settings from your devices. The devices remain enrolled in Intune and return to a fully configured or known IT-approved state.

You can trigger a reset locally on the device or remotely from the Intune for Education portal. The remote option lets you reconfigure devices for a new student or classroom without IT staff visiting each one.

After a reset, the original settings are applied to the device and it syncs with Intune to get the latest policies. Autopilot Reset removes the device's primary user. The next user who signs in after the reset is set as the primary user.

## Requirements

Using Autopilot Reset locally is available for devices running Windows 10 version 1709 or later.

Using Autopilot Reset remotely is available for devices running Windows 10 build 17672 or later.

## Use Autopilot Reset locally

If you need to wipe a single device, you can do so directly on the device. On the device, press CTRL+WIN+R. After pressing CTRL+WIN+R, authenticate with admin credentials to trigger the reset.

## Use Autopilot Reset remotely for a single device

1. Sign in to the [Intune for Education portal](https://intuneeducation.portal.azure.com) and go to **Groups**.
2. Select a device group.
3. Expand **Group members**, and then select **Devices**.
4. Select a device &gt; **Autopilot Reset**. To confirm the reset, select **Autopilot Reset** again.

A message appears when the reset is initiated. The device resets the next time it connects to the internet.
