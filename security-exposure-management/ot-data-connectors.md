---
source: https://learn.microsoft.com/security-exposure-management/ot-data-connectors
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "gXyqjIV+0ITP3O9CMTF8UUykv8A="
last_modified: Fri, 04 Dec 2026 08:25:45 GMT
learn_updated_at: 2026-10-09T17:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security-exposure-management/ot-data-connectors
sha256: bcfd66b96717b564b025fc73dfb4c75c9dfc1e67299b4a86435b03b41fbd36b7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# OT data connectors in Microsoft Security Exposure Management - Microsoft Security Exposure Management

Operational technology (OT) data connectors let you bring OT asset and vulnerability data from supported third-party OT platforms into [Microsoft Security Exposure Management](microsoft-security-exposure-management).

After an OT connector is configured, Exposure Management uses the ingested data to enrich device inventory, improve asset context, and help security teams investigate exposure across IT and OT environments.

## Supported OT data connectors

Microsoft Security Exposure Management supports the following OT data connectors:

- [Armis](armis-data-connector)
- [Dragos](dragos-data-connector)
- [Forescout](forescout-data-connector)

## OT data in Exposure Management

OT data connectors bring OT device, asset, and vulnerability data from supported third-party OT platforms into the Defender portal. This data helps security teams view OT assets alongside other devices and investigate OT exposure without switching between separate tools.

OT connectors can provide data such as:

- OT device and asset information
- Device identifiers, such as hostnames, IP addresses, MAC addresses, and serial numbers
- Device type, subtype, vendor, model, firmware, and operating system details
- Location, zone, site, sensor, or network association information
- Asset criticality or device importance values from the connected OT platform
- Vulnerability findings associated with OT devices

The exact properties depend on the OT platform and connector.

## OT device visibility

OT data connectors enrich device inventory with OT device details from supported third-party OT platforms. This helps security teams view IT, IoT, and OT devices in a single inventory experience.

In device inventory, OT data can help you:

- Identify OT devices discovered by third-party OT platforms.
- View OT-specific device details, such as device type, vendor, model, firmware, and site.
- Filter devices by OT-related properties, such as discovery source, firmware version, and site.
- Open a device page to review available OT context for a specific asset.

[![Screenshot of OT devices in device inventory.](media/ot-data-connectors/ot-device-inventory.png)](media/ot-data-connectors/ot-device-inventory.png#lightbox)

## OT vulnerability visibility

OT data connectors can also bring vulnerability findings associated with OT devices into Defender portal vulnerability experiences.

This helps security teams:

- View OT vulnerabilities together with other vulnerability data.
- Search for CVEs and review affected OT devices.
- Open a device page to review vulnerabilities discovered for that device.
- Understand vulnerability impact across IT and OT environments.

[![Screenshot of OT vulnerabilities in the Defender portal.](media/ot-data-connectors/ot-vulnerabilities.png)](media/ot-data-connectors/ot-vulnerabilities.png#lightbox)
