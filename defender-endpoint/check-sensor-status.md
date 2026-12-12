---
source: https://learn.microsoft.com/defender-endpoint/check-sensor-status
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "gP95Ywso+XORtiV40MLFZOTrMZI="
last_modified: Sat, 05 Dec 2026 09:21:41 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/check-sensor-status
sha256: 9d871a5476435db3b8a586d97f14a3317802435126435bd1b1192acaa7c2aa9f
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Check the device health at Microsoft Defender for Endpoint - Microsoft Defender for Endpoint

The **Device health** tile provides information on the individual device's ability to provide sensor data and communicate with the Defender for Endpoint service. It reports how many devices require attention and helps you identify problematic devices and take action to correct known issues.

There are two status indicators on the tile that provide information on the number of devices that aren't reporting properly to the service:

- **Misconfigured** - These devices might partially be reporting sensor data to the Defender for Endpoint service and might have configuration errors that need to be corrected.
- **Inactive** - Devices that have stopped reporting to the Defender for Endpoint service for more than seven days in the past month.

Clicking any of the groups directs you to **Device inventory**, filtered according to your choice.

On **Device inventory**, you can filter the health state list by the following status:

- **Active** - Devices that are actively reporting to the Defender for Endpoint service.
- **Misconfigured**- These devices might partially be reporting sensor data to the Defender for Endpoint service but have configuration errors that need to be corrected. Misconfigured devices can have either one or a combination of the following issues:
    - **No sensor data** - Devices has stopped sending sensor data. Limited alerts can be triggered from the device.
    - **Impaired communications** - Ability to communicate with device is impaired. Sending files for deep analysis, blocking files, isolating device from network and other actions that require communication with the device may not work.
- **Inactive** - Devices that have stopped reporting to the Defender for Endpoint service.

You can also download the entire list in CSV format using the **Export** feature. For more information on filters, see [View and organize the Devices list](machines-view-overview).

Note

Export the list in CSV format to display the unfiltered data. The CSV file will include all devices in the organization, regardless of any filtering applied in the view itself and can take a significant amount of time to download, depending on how large your organization is.

You can view the device details when you click on a misconfigured or inactive device.
