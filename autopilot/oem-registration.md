---
source: https://learn.microsoft.com/autopilot/oem-registration
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "m9yTbqiFclYMy7wAvLoJLhAhzIM="
last_modified: Fri, 04 Dec 2026 08:23:09 GMT
learn_updated_at: 2026-11-16T18:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/autopilot/oem-registration
sha256: 3a51d907cd54bad50d750037d4638af34cc9ccd2010f6e4ecd83fc1113efe88b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows Autopilot OEM Registration Process

Windows Autopilot OEM registration lets manufacturers register devices on your behalf.

## Device registration process

When devices are purchased from an OEM, the manufacturer can automatically register the devices with the Windows Autopilot. For the list of manufacturers that support registration, see the **Participant device manufacturers and resellers** section of the [Windows Autopilot page](https://aka.ms/windowsautopilot).

Note

While the hardware hashes, also known as hardware IDs, are generated as part of the device manufacturing process, the hardware hashes aren't normally provided directly to customers or Cloud Solution Partners (CSPs). Instead, the manufacturer should register devices on the customer's behalf. In cases where CSPs register devices, manufacturers might provide PKID information to those partners to support the device registration process.

Manufacturers must follow [device guidelines](autopilot-device-guidelines) for Windows Autopilot devices.

### Service data

Microsoft manages and maintains Windows Autopilot. This service provides the backend database that associates hardware hashes with customer tenants. When an manufacturer registers devices for a customer, they're writing that data to this database and not directly to the customer's tenant. No permissions to the customer's tenant are granted or required for manufacturers to register devices on the customer's behalf.

### Customer consent

Before manufacturer can register devices for an organization, the organization's Microsoft Entra Global Administrator must approve the OEM. For more information, see [OEM authorization](registration-auth#oem-authorization).

Important

The [Microsoft Entra Global Administrator](/en-us/entra/identity/role-based-access-control/privileged-roles-permissions) role is a highly privileged role that should only be used when another role can't be used. This feature requires the Global Administrator role. For other features, Microsoft recommends using roles with the fewest permissions.

## Microsoft Surface registration

For Surface devices, see [Surface registration support for Windows Autopilot](/en-us/surface/surface-autopilot-registration-support).
