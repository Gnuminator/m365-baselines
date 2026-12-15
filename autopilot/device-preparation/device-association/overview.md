---
source: https://learn.microsoft.com/autopilot/device-preparation/device-association/overview
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "tpqS2oOz3HattkNs8rTzHldGfu8="
last_modified: Fri, 04 Dec 2026 03:57:09 GMT
learn_updated_at: 2026-12-02T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/autopilot/device-preparation/device-association/overview
sha256: 9607b8fdba443019916e789007dacb582239b4a3ca27f3e3b294bd6905a55370
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Overview of Windows Autopilot device association

Device association is a feature of Windows Autopilot device preparation that binds a Windows device to your organization *before* the device enrolls with a mobile device management (MDM) provider, such as Microsoft Intune. It establishes a verifiable link between a physical device and your tenant by writing a tenant affinity marker into the device's UEFI firmware, making the device recognizable and authenticatable by the MDM provider before enrollment begins. By establishing this trusted relationship early in the provisioning process, device association unlocks a streamlined out-of-box experience (OOBE) and strengthens the security of onboarding.

## Benefits

Device association provides the following benefits:

- **Streamlined out-of-box experience (OOBE)** - Because the device is recognized as an organizational device before enrollment, OOBE can present a simpler, more consistent set of pages to the end user. You can preconfigure settings such as language, keyboard layout, and skipping the license and privacy pages.
- **Device naming before enrollment** - Use a device name template or configure a unique name for an individual associated device.
- **Device-based policy targeting** - Target device preparation policies directly to devices instead of relying solely on user group assignments, so the correct policy is applied regardless of which user signs in.
- **Automatic corporate marking** - Associated devices are automatically marked as corporate-owned, so they aren't blocked by [personal device enrollment restrictions](/en-us/intune/device-enrollment/restrictions#personally-owned-devices)—no separate [corporate identifier](/en-us/intune/device-enrollment/add-corporate-identifiers#add-windows-corporate-identifiers) upload needed.
- **Stronger onboarding security** - Device identity is verified before enrollment through hardware-based attestation and TPM-backed cryptographic validation, helping ensure that only trusted devices can access organizational resources.

## How device association works

Device association uses the device's TPM-backed identity to establish a trusted association between the device and your tenant. It involves three lifecycle operations:

| Operation | Performed by | Description |
| --- | --- | --- |
| **Pre-associate** | Administrator in Intune | Stores the intent to create a TPM-backed association between the device and your tenant in a central service before the association is written to UEFI. |
| **Associate** | Automatic—triggered by the technician after pre-associating, or when the device connects to a network in OOBE | Verifies that the device presents the expected TPM-backed identity, and then writes a marker containing tenant affinity information to the device's UEFI. The marker is used to attest the device's affinity at enrollment. |
| **Remove association** | Admin, OEM vendor, or partner, by running a PowerShell script on the device | Deletes the UEFI marker used to verify the device's association, clearing the trusted tenant affiliation from UEFI storage. |

The high-level workflow is:

1. **Create a device preparation policy** with the deployment and OOBE experience settings you want to apply.
2. **Export device information** from the device during OOBE.
3. **Pre-associate the device** in Intune by uploading the exported CSV, and optionally assign a device preparation policy.
4. **Associate the device.** Association happens automatically when the device connects to a network in OOBE. A technician can also trigger it manually in OOBE, immediately after pre-associating. Associating the device stamps the UEFI marker.
5. **Enroll the device.** It receives the device-targeted policy, is marked as corporate-owned, and has the configured OOBE customizations applied.
6. **Remove association** when the device is permanently leaving your tenant, such as when you decommission it.

## Key capabilities

### Device-targeted policy assignment

Assign a device preparation policy directly to a pre-associated device, so the correct policy applies regardless of which user signs in. One user can enroll multiple devices, each with a different policy.

### OOBE customization

Device association enables the following settings in the device preparation user-driven policy, applied before enrollment:

- **Language (Region)** - Select the language to use for the device.
- **Automatically configure keyboard** - When a language is selected, skip the keyboard selection page.

    Note

    When the device uses a Wi-Fi network connection during OOBE, the language and keyboard selection screens aren't hidden.
- **Hide Microsoft Software License Terms** - Skip the End-User License Agreement (EULA) page during OOBE.
- **Hide privacy settings** - Skip the privacy settings page during OOBE. When privacy settings are hidden, location services are disabled by default.
- **Hide change account options** - Prevent change account options from appearing on the company sign-in and domain error pages. This setting requires company branding to be configured in Microsoft Entra ID.
- **Apply device name template** - Name the device during enrollment by using a template. Names can be up to 63 characters long and can contain letters, numbers, and hyphens, but can't contain only numbers. Use `%SERIAL%` to include the device serial number or `%RAND:x%` to include a random numeric string, where `x` is the number of digits.

Note

On Windows Professional editions, the **Personal account / Work and school account** page is hidden by default for all associated devices.

### Configure unique device names for associated devices

You can configure a unique name for each associated device instead of relying on a device name template.

To configure a custom name for an associated device, follow these steps:

1. In the Microsoft Intune admin center, go to **Enrollment** &gt; **Device association** and select a device.
2. For **Associated device name**, enter a custom name.

The device receives the name during Windows Autopilot device preparation in OOBE.

### Device monitoring

Monitor the status of pre-associated and associated devices from the **Device association** blade in Intune under **Devices** &gt; **Enrollment** &gt; **Device association** &gt; **Devices**. The blade shows each device's association state and assigned device preparation policy, and lets you filter by state, policy, manufacturer, and model.

## Limitations

The following limitations apply in the current release:

- Removing association from Intune isn't supported. To remove an association, clear the association information on the device instead. For more information, see [Remove association from a device](remove-association).
- Device association doesn't apply to Windows 365 devices because they're already marked as trusted corporate devices.
