---
source: https://learn.microsoft.com/security-exposure-management/armis-data-connector
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "6oowFsFRDGYNoDPThtUuW6DgLAA="
last_modified: Fri, 04 Dec 2026 08:25:42 GMT
learn_updated_at: 2026-10-09T17:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security-exposure-management/armis-data-connector
sha256: 8a01cb8ee6431778882513a1c130993cbe4a71871f18f93dc9fe303e0c7db624
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Integrate the Armis OT data connector in Microsoft Security Exposure Management - Microsoft Security Exposure Management

The Armis OT data connector lets you bring OT data from Armis into Microsoft Security Exposure Management.

## Prerequisites

Before you configure the Armis OT data connector, make sure you have:

- [Access to the Microsoft Defender portal](prerequisites).
- [Permissions to manage data connectors](configure-data-connectors#roles--permissions).
- Your Armis **Tenant Hostname**, **Client ID**, and **Client Secret**.

## Data retrieved by the connector

The Armis OT data connector retrieves the following asset and device properties:

- Device ID
- Device name
- Device category
- Device type
- Brand or vendor
- Model
- Operating system details, including OS name and OS version
- Firmware version
- Serial numbers
- Site or location
- Network interfaces
- Visibility information
- First seen
- Last seen

## Connect the Armis OT data connector

1. Sign in to the [Microsoft Defender portal](https://security.microsoft.com/).
2. Go to **System** &gt; **Data management** &gt; **Data connectors**.
3. In **Unified connectors**, select **Catalog**.
4. Select **Armis**.
5. Select **Add new instance**.
6. In **Connector name**, enter a name for the connector instance.
7. In **Tenant Hostname**, enter your Armis tenant hostname without the `http://` or `https://` prefix.
8. In **Client ID**, enter the client ID from Armis.
9. In **Client Secret**, enter the client secret from Armis.
10. Select **Next**.
11. Confirm that **MSEM (Microsoft Security Exposure Management)** is selected.
12. Select **Next**.
13. Review the connector details.
14. Select **Connect**.

## Verify the connection

1. In the Microsoft Defender portal, go to **System** &gt; **Data management** &gt; **Data connectors**.
2. In **Unified connectors**, select **My connectors**.
3. Confirm that the Armis connector instance appears with a connected status.
