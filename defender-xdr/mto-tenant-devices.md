---
source: https://learn.microsoft.com/defender-xdr/mto-tenant-devices
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Q3xicf523EP8I43Xlpppl5nFGAQ="
last_modified: Sat, 05 Dec 2026 09:24:00 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/mto-tenant-devices
sha256: 6f0dd3bd7a295aa1eb303a475c6a2eedfab3fbad09795e915105ced9e4f3c7c0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Devices in multitenant management - Microsoft Defender XDR

**Applies to:**

- [Microsoft Defender XDR](/en-us/defender-xdr/microsoft-365-defender)

The **Devices** page in multitenant management enables you to quickly manage tenants and devices.

## Tenant device list

The Tenants page in multitenant management lists each tenant you have access to. Each tenant page includes details such as the number of devices and device types, the number of high value and high exposure devices, and the number of devices available to onboard:

[![Screenshot of the Microsoft Defender XDR tenants list in the Devices page](media/mto-tenant-devices/devices-tenant-view.png)](media/mto-tenant-devices/devices-tenant-view.png#lightbox)

At the top of the page, you can view the number of tenants and the number of devices onboarded or discovered, across all tenants. You can also see the aggregate number of devices identified as:

- High risk
- High exposure
- Internet facing
- Can be onboarded
- Newly discovered
- High value

Select a tenant name to navigate to the device inventory for that tenant in the [Microsoft Defender XDR](https://security.microsoft.com/machines) portal where all data and inventory-related actions are available.

## Device inventory

The Device inventory page lists all the devices in each tenant that you have access to. The page is like the [Defender for Endpoint device inventory](/en-us/defender-endpoint/machines-view-overview) with the addition of the **Tenant name** column. Moreover, the device inventory page doesn't have the network, IOT, and uncategorized devices tabs.

You can navigate to the device inventory page by selecting **Assets &gt; Devices** in Microsoft Defender XDR's navigation menu.

[![Screenshot of the Microsoft Defender XDR Devices page for multitenant management](media/mto-tenant-devices/devices-device-inventory.png)](media/mto-tenant-devices/devices-device-inventory.png#lightbox)

The total number of devices, critical assets, high risk devices, and internet-facing devices for all tenants are shown at the top of the page.

You can search a specific device with the search function. You can sort and filter the device list according to the following fields to customize your view:

- Tenant name
- Risk level
- Criticality level
- Mitigation status
- Cloud platforms
- Operating system (OS) platforms
- Windows OS version
- Sensor health state
- Antivirus status
- Tags
- First seen
- Internet facing
- Group
- Exclusion state
- Managed by

To manage a device, select a specific device from the list. Device management tasks like managing tags, device exclusion, and reporting inaccuracy becomes available at the top of the device list.

[![Screenshot of choosing a device from the device inventory list](media/mto-tenant-devices/devices-choose-device.png)](media/mto-tenant-devices/devices-choose-device.png#lightbox)

Selecting a device by clicking on the device name opens the device page in a new tab. You can further apply other actions on the device in the new tab.
