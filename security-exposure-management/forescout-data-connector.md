---
source: https://learn.microsoft.com/security-exposure-management/forescout-data-connector
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "W7qu74OUPeHpaPpPKXx7zhFKalc="
last_modified: Fri, 04 Dec 2026 08:25:44 GMT
learn_updated_at: 2026-10-09T17:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security-exposure-management/forescout-data-connector
sha256: e6e5c8ba43c2cd4e7d1646c7c724e6d4e55941ba3460176b1d073a3a77e4e7b7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Integrate the Forescout OT data connector in Microsoft Security Exposure Management - Microsoft Security Exposure Management

The Forescout operational technology (OT) data connector lets you bring OT asset and vulnerability data from Forescout into Microsoft Security Exposure Management.

## Prerequisites

Before you configure the Forescout OT data connector, make sure you have:

- [Access to the Microsoft Defender portal](prerequisites).
- [Permissions to manage data connectors](configure-data-connectors#roles--permissions).
- Your Forescout **Endpoint** and **API Key**.

## Data retrieved by the connector

The Forescout OT data connector retrieves the following asset and device properties:

- Device name (hostname)
- MAC addresses
- IP addresses
- Operating system details
- Vendor
- Model
- Firmware version
- Device category or type
- Serial number
- Device criticality
- Associated edge collectors
- Last seen

## Connect the Forescout OT data connector

1. Sign in to the [Microsoft Defender portal](https://security.microsoft.com/).
2. Go to **System** &gt; **Data management** &gt; **Data connectors**.
3. In **Unified connectors**, select **Catalog**.
4. Select **Forescout**.
5. Select **Add new instance**.
6. In **Connector name**, enter a name for the connector instance.
7. In **Endpoint**, enter your Forescout endpoint without the `http://` or `https://` prefix.
8. In **API Key**, enter the API key from Forescout.
9. Select **Next**.
10. Confirm that **MSEM (Microsoft Security Exposure Management)** is selected.
11. Select **Next**.
12. Review the connector details.
13. Select **Connect**.

## Verify the connection

1. Sign in to the [Microsoft Defender portal](https://security.microsoft.com/).
2. Go to **System** &gt; **Data management** &gt; **Data connectors**.
3. In **Unified connectors**, select **My connectors**.
4. Confirm that the Forescout connector instance appears with a connected status.
