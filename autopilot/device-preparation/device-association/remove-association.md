---
source: https://learn.microsoft.com/autopilot/device-preparation/device-association/remove-association
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "PaqIhfGgh0927zply2xJ3rdbSWE="
last_modified: Fri, 04 Dec 2026 03:57:12 GMT
learn_updated_at: 2026-09-11T22:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/autopilot/device-preparation/device-association/remove-association
sha256: f312e38c3ae69e681429bf1c82f2afa378dfa691073d10a519ba13fa0b60e54f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Remove a Windows Autopilot device association

When a device permanently leaves your organization—for example, when it's decommissioned or transferred to another organization—remove its Windows Autopilot device association so the device is no longer tied to your tenant. For an associated device, removal clears the trusted tenant affiliation from the device's UEFI storage. How you remove the association depends on whether the device has completed association in the out-of-box experience (OOBE).

Note

Removing a device from the **Device association** list in Intune doesn't clear the tenant affinity that's stored on an already associated device. To fully remove the association from an associated device, clear the association information on the device itself, and then delete the device from the **Device association** list.

## Remove device in a pre-associated state

If the device hasn't completed association in OOBE yet (its state is **Pre-associated**), delete it directly from the device list:

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Go to **Devices** &gt; **Enrollment** &gt; **Device association** &gt; **Devices**.
3. Select the device, and then select **Delete**.

The device is removed from the list immediately.

## Remove device in an associated state

If the device already completed association (its state is **Associated**), the tenant affinity is stored in the device's UEFI firmware. Clear the association information on the device first, and then delete the device from Intune.

Before clearing the association, make sure the device is no longer enrolled with its mobile device management (MDM) provider as part of your decommissioning process. If the device remains enrolled, the MDM provider attempts to re-associate it on its next check-in.

The association is stored in the **Device Link** UEFI namespace. Clear all of the following variables to remove the association:

| UEFI namespace | Variable |
| --- | --- |
| `{B3DE75DA-819C-4FD5-9F01-C3D49E8CBBD7}` | `DeviceLinkId` |
| `{B3DE75DA-819C-4FD5-9F01-C3D49E8CBBD7}` | `DeviceLinkJwtCompressed` |
| `{B3DE75DA-819C-4FD5-9F01-C3D49E8CBBD7}` | `DeviceLinkJwtLastWrite` |
| `{B3DE75DA-819C-4FD5-9F01-C3D49E8CBBD7}` | `DeviceLinkCreationTimeUtc` |

Important

Clearing the Device Link UEFI variables only removes the association. It doesn't reset the TPM, unenroll the device, or delete the device's Microsoft Entra ID or Intune records.

### Delete the device from Intune

After you clear the association information on the device, remove the device record from Intune:

1. In the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), go to **Devices** &gt; **Enrollment** &gt; **Device association** &gt; **Devices**.
2. Select the device. The **Association state** changes to **Pending removal**.
3. Select **Delete** to remove the device from the list.

    Note

    The **Pending removal** state indicates that the removal request was submitted. The device disappears from the list once the process completes.
