---
source: https://learn.microsoft.com/security-exposure-management/dragos-data-connector
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "XOf0Od7nc+ihboefZ09V3OVaT+U="
last_modified: Fri, 04 Dec 2026 08:25:43 GMT
learn_updated_at: 2026-10-09T17:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security-exposure-management/dragos-data-connector
sha256: e8696105e75c3854d7ae63958abee6aabe29794b093b4975d887b2ef4553d3cd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Integrate the Dragos OT data connector in Microsoft Security Exposure Management - Microsoft Security Exposure Management

The Dragos OT data connector lets you bring OT data from Dragos into Microsoft Security Exposure Management.

## Prerequisites

Before you configure the Dragos OT data connector, make sure you have:

- [Access to the Microsoft Defender portal](prerequisites).
- [Permissions to manage data connectors](configure-data-connectors#roles--permissions).
- Your Dragos **Hostname**, **API Key**, and **API Secret**.

## Data retrieved by the connector

The Dragos OT data connector retrieves the following asset and device properties:

- Device name (hostname)
- IP address
- MAC address
- Domain
- Operating system details, including OS platform, OS platform friendly name, and kernel version
- Vendor
- Model
- Firmware version
- Serial number
- Device type
- Device subtype
- Sensor associations
- Zone
- Dragos criticality

## Connect the Dragos OT data connector

1. Sign in to the [Microsoft Defender portal](https://security.microsoft.com/).
2. Go to **System** &gt; **Data management** &gt; **Data connectors**.
3. In **Unified connectors**, select **Catalog**.
4. Select **Dragos**.
5. Select **Add new instance**.
6. In **Connector name**, enter a name for the connector instance.
7. In **Hostname**, enter your Dragos hostname without the `http://` or `https://` prefix.
8. In **API Key**, enter the API key from Dragos.
9. In **API Secret**, enter the API secret from Dragos.
10. Select **Next**.
11. Confirm that **MSEM (Microsoft Security Exposure Management)** is selected.
12. Select **Next**.
13. Review the connector details.
14. Select **Connect**.

## Verify the connection

1. In the Microsoft Defender portal, go to **System** &gt; **Data management** &gt; **Data connectors**.
2. In **Unified connectors**, select **My connectors**.
3. Confirm that the Dragos connector instance appears with a connected status.
