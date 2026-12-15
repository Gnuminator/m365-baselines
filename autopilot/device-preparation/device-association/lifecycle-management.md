---
source: https://learn.microsoft.com/autopilot/device-preparation/device-association/lifecycle-management
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "10+CpxkJe+ME2gQz7DRbVN05ykg="
last_modified: Fri, 04 Dec 2026 08:23:04 GMT
learn_updated_at: 2026-09-01T17:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/autopilot/device-preparation/device-association/lifecycle-management
sha256: 239c929f4460c2e69f52daf351377cc613d6d79e516401c4245762577f002a2e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Device association lifecycle management

This article describes how to manage common events throughout the device association lifecycle.

## Resetting an associated device

The tenant affinity created by device association is stored in the device's UEFI firmware, so it persists across a device reset, a Windows reinstall, and enrollment removal. Resetting the device alone doesn't remove the association.

To fully remove the association, clear the tenant affinity on the device itself by clearing the association information—for example, by running a PowerShell script to remove association. This requires physical access to the device. For instructions, see [Remove association from a device](remove-association).

Important

Physical access to the device is required to clear the device's tenant affinity. The person with physical access to a device is treated as its owner from an association security perspective.

## Removing association locally on a device

If the association information is cleared locally on the device—for example, by running a PowerShell script to remove association—the behavior depends on whether the device is still enrolled with its mobile device management (MDM) provider:

- **The device is still enrolled with its MDM provider.** The MDM provider attempts to re-associate the device on its next check-in.
- **The device is no longer enrolled with its MDM provider.** The MDM provider doesn't know that the association information was removed, so the device's association record remains stale.

## Uploading a new CSV file for an already pre-associated device

If a device already has a pre-association record in your tenant and you upload a new CSV for the same device:

- **If the device's hardware identity hasn't changed**, the existing pre-association record is updated. For example, if you're assigning a different device preparation policy, the record is updated in place.
- **If the device's hardware identity has changed**—which happens when someone clears UEFI via PowerShell script, resets the BIOS/UEFI settings, or toggles Secure Boot—the service can no longer match the new submission to the original device. In this case, a new pre-association record is created and the original record becomes stale. The new record is associated during OOBE as normal.

## Pre-associating a device that is registered for Windows Autopilot

If a device is already registered for Windows Autopilot, you can still pre-associate it. When the device goes through OOBE, the device association takes precedence. The device is enrolled using the device preparation policy. For guidance on exporting device information from an existing device, see [How do I get the DeviceLink CSV for a device that's already set up?](faq#how-do-i-get-the-devicelink-csv-for-a-device-thats-already-set-up).

## Managing stale records

A pre-association record becomes stale when:

- A new pre-association record is created for the same device because the hardware identity changed.
- The device was pre-associated and then associated with a different tenant.

Note

Stale pre-associated device records are automatically deleted after 360 days. No manual cleanup is required.

## Decommissioning a device

You only need to remove association when the device is permanently leaving your tenant. To do so, follow the steps in [Remove association from a device](remove-association).
