---
source: https://learn.microsoft.com/windows/configuration/wcd/wcd-cellular
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "i5Q1BDZH4Or+RoSWx93m6z3EvhE="
last_modified: Sat, 05 Dec 2026 08:59:48 GMT
learn_updated_at: 2024-02-05T23:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/wcd/wcd-cellular
sha256: fda0323164dffc41c6e89e09b2f5a6e9321d9786171277e994e5de1de19adbb4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Cellular

Use to configure settings for cellular connections.

Important

These settings are intended to be used only by manufacturers, mobile operators, and solution providers when configuring devices, and are not intended for use by administrators in the enterprise.

## Applies to

| Setting groups | Windows client | Surface Hub | HoloLens | IoT Core |
| --- | --- | --- | --- | --- |
| All settings | ✅ |  |  |  |

## PerDevice

See SignalBarMappingTable

## PerSimSettings

To begin, enter a SIM integrated circuit card identifier (**SimIccid**), and click **Add**. In the **Customizations** pane, select the SimIccid that you just entered and configure the following settings for it.

### AccountExperienceURL

Enter the URL for the mobile operator's web page.

### AppID

Enter the AppID for the mobile operator's app in Microsoft Store.

### BrandingIcon

Browse to and select an .ico file.

### BrandingIconPath

Enter the destination path for the BrandingIcon .ico file.

### BrandingName

Enter the service provider name for the mobile operator.

### DataClassMappingTable

Enter a customized string for the appropriate [data class](/en-us/windows/desktop/api/mbnapi/ne-mbnapi-mbn_data_class).

### NetworkBlockList

Enter a comma-separated list of mobile country code (MCC) and mobile network code (MCC) pairs (MCC:MNC).

### SignalBarMappingTable

Note

SignalBarMappingTable can be configured per device or per sim.

Use the **SignalBarMappingTable** settings to customize the number of bars displayed based on signal strength. Set a signal strength minimum for each bar number.

1. Expand **SignalBarMappingTable**, select a bar number in **SignalForBars**, and select **Add**.
2. Select the signal bar number in **Available customizations**, and enter a minimum signal strength value, between 0 and 31.

### SIMBlockList

Enter a comma-separated list of mobile country code (MCC) and mobile network code (MCC) pairs (MCC:MNC).

### UseBrandingNameOnRoaming

Select an option for displaying the BrandingName when the device is roaming.
